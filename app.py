import json
import os
import re
import sqlite3
from datetime import datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from typing import Any, Dict
from urllib.parse import parse_qs, urlparse

from backend_engine import (
    AUTO_MONITOR,
    DB_LOCK,
    DB_PATH,
    get_conn,
    ingest_soil_reading,
    init_db,
)

STATIC_DIR = os.path.join(os.path.dirname(__file__), "static")


def rows_to_dicts(rows: Any) -> list:
    return [dict(r) for r in rows]


class GeoCCOHandler(BaseHTTPRequestHandler):
    def _send_json(self, status: int, payload: Dict[str, Any]) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

    def _send_file(self, filepath: str, content_type: str) -> None:
        if not os.path.isfile(filepath):
            self.send_error(404, "Not Found")
            return
        with open(filepath, "rb") as f:
            data = f.read()
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def _read_json(self) -> Dict[str, Any]:
        length = int(self.headers.get("Content-Length", "0"))
        if length == 0:
            return {}
        raw = self.rfile.read(length).decode("utf-8")
        return json.loads(raw)

    def log_message(self, format: str, *args: Any) -> None:
        pass

    def do_OPTIONS(self) -> None:
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/" or path == "/index.html":
            self._send_file(os.path.join(STATIC_DIR, "index.html"), "text/html; charset=utf-8")
            return

        if path == "/teste" or path == "/teste.html":
            self._send_file(os.path.join(STATIC_DIR, "teste.html"), "text/html; charset=utf-8")
            return

        if path == "/api/dashboard":
            qs = parse_qs(parsed.query)
            req_slope_id = int(qs["slope_id"][0]) if "slope_id" in qs else None

            with DB_LOCK:
                conn = get_conn()
                cur = conn.cursor()

                slopes = rows_to_dicts(cur.execute("SELECT * FROM slopes ORDER BY safety_factor ASC").fetchall())
                selected_id = req_slope_id if (req_slope_id and any(s["id"] == req_slope_id for s in slopes)) else (slopes[0]["id"] if slopes else 1)

                telemetry = rows_to_dicts(
                    cur.execute(
                        "SELECT * FROM soil_telemetry WHERE slope_id = ? ORDER BY id DESC LIMIT 24",
                        (selected_id,),
                    ).fetchall()
                )
                events = rows_to_dicts(
                    cur.execute(
                        """
                        SELECT e.*, s.code AS slope_code, s.name AS slope_name
                        FROM soil_events e JOIN slopes s ON e.slope_id = s.id
                        ORDER BY e.id DESC LIMIT 20
                        """
                    ).fetchall()
                )
                actions = rows_to_dicts(
                    cur.execute(
                        """
                        SELECT a.*, s.code AS slope_code, s.name AS slope_name
                        FROM auto_actions a JOIN slopes s ON a.slope_id = s.id
                        ORDER BY a.id DESC LIMIT 18
                        """
                    ).fetchall()
                )
                agg = cur.execute(
                    "SELECT COALESCE(SUM(raw_samples_count), 0) AS raw_sum, COALESCE(SUM(sent_packets_count), 0) AS sent_sum FROM soil_telemetry"
                ).fetchone()
                conn.close()

            raw_sum = int(agg["raw_sum"])
            sent_sum = int(agg["sent_sum"])
            edge_savings_pct = round((1 - (sent_sum / raw_sum)) * 100, 1) if raw_sum > 0 else 0.0

            critical_slopes = sum(1 for s in slopes if s["risk_level"] == "RUPTURA IMINENTE")
            min_fs = min((s["safety_factor"] for s in slopes), default=2.0)
            max_vel = max((s["velocity_mmh"] for s in slopes), default=0.0)
            max_disp = max((s["displacement_mm"] for s in slopes), default=0.0)

            self._send_json(
                200,
                {
                    "slopes": slopes,
                    "selected_slope_id": selected_id,
                    "telemetry": list(reversed(telemetry)),
                    "soil_events": events,
                    "auto_actions": actions,
                    "monitor": {
                        "mode": AUTO_MONITOR.mode,
                        "target_slope_id": AUTO_MONITOR.target_slope_id,
                    },
                    "kpis": {
                        "critical_slopes": critical_slopes,
                        "total_slopes": len(slopes),
                        "min_safety_factor": round(min_fs, 2),
                        "max_velocity_mmh": round(max_vel, 2),
                        "max_displacement_mm": round(max_disp, 2),
                        "edge_savings_pct": edge_savings_pct,
                        "edge_raw_samples": raw_sum,
                        "edge_sent_packets": sent_sum,
                    },
                },
            )
            return

        self.send_error(404, "Endpoint not found")

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        path = parsed.path

        try:
            data = self._read_json()
        except Exception:
            self._send_json(400, {"error": "JSON inválido"})
            return

        if path == "/api/iot/ingest":
            try:
                res = ingest_soil_reading(
                    slope_id=int(data["slope_id"]),
                    moisture_pct=float(data["moisture_pct"]),
                    pore_pressure_kpa=float(data.get("pore_pressure_kpa", float(data["moisture_pct"]) * 0.55)),
                    velocity_mmh=float(data.get("velocity_mmh", float(data.get("tilt_deg", 1.0)) * 1.1)),
                    tilt_deg=float(data["tilt_deg"]),
                    vibration_mms=float(data.get("vibration_mms", 1.0)),
                    rain_24h_mm=float(data["rain_24h_mm"]),
                    raw_samples_count=int(data.get("raw_samples_count", 45)),
                    sent_packets_count=int(data.get("sent_packets_count", 3)),
                )
                self._send_json(200, {"ok": True, **res})
            except Exception as exc:
                self._send_json(400, {"error": str(exc)})
            return

        if path == "/api/monitor/mode":
            mode = data.get("mode", "CONTINUO_NORMAL")
            target_id = int(data.get("target_slope_id", 1))
            if mode not in ("CONTINUO_NORMAL", "CHUVA_INTENSA", "PAUSADO"):
                self._send_json(400, {"error": "Modo inválido"})
                return
            AUTO_MONITOR.set_mode(mode, target_id)
            self._send_json(200, {"ok": True, "mode": mode, "target_slope_id": target_id})
            return

        if path == "/api/slopes":
            with DB_LOCK:
                conn = get_conn()
                cur = conn.cursor()
                now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
                try:
                    count = cur.execute("SELECT COUNT(*) FROM slopes").fetchone()[0]
                    code = data.get("code") or f"ENC-{count + 1:02d}"
                    cur.execute(
                        """
                        INSERT INTO slopes (
                            code, name, region, soil_type, lat, lng, slope_angle_deg, slope_height_m,
                            moisture_pct, pore_pressure_kpa, displacement_mm, velocity_mmh, tilt_deg,
                            vibration_mms, rain_24h_mm, safety_factor, risk_score, risk_level,
                            soil_changes_summary, slope_impact_analysis, updated_at
                        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 36.0, 11.0, 1.2, 0.2, 0.4, 0.3, 15.0, 1.75, 24, 'ESTÁVEL', 'Estação recém-ativada.', 'Maciço dentro dos limites de estabilidade.', ?)
                        """,
                        (
                            code,
                            data["name"],
                            data["region"],
                            data.get("soil_type", "Solo residual argilo-arenoso"),
                            float(data.get("lat", -12.9410)),
                            float(data.get("lng", -38.4720)),
                            float(data.get("slope_angle_deg", 38.0)),
                            float(data.get("slope_height_m", 25.0)),
                            now,
                        ),
                    )
                    new_id = cur.lastrowid
                    conn.commit()
                    conn.close()
                except sqlite3.IntegrityError:
                    conn.close()
                    self._send_json(409, {"error": "Código de encosta já existe"})
                    return
                except Exception as exc:
                    conn.close()
                    self._send_json(400, {"error": str(exc)})
                    return

            eval_res = ingest_soil_reading(new_id, 36.0, 11.0, 0.2, 0.4, 0.3, 15.0, dt_hours=0.02, raw_samples_count=20, sent_packets_count=1)
            self._send_json(201, {"ok": True, "id": new_id, **eval_res})
            return

        if path == "/api/demo/reset":
            AUTO_MONITOR.set_mode("CONTINUO_NORMAL", 1)
            with DB_LOCK:
                if os.path.exists(DB_PATH):
                    os.remove(DB_PATH)
            init_db()
            self._send_json(200, {"ok": True, "message": "Monitoramento geotécnico reiniciado."})
            return

        self.send_error(404, "Endpoint not found")

    def do_DELETE(self) -> None:
        parsed = urlparse(self.path)
        m_slope = re.match(r"^/api/slopes/(\d+)$", parsed.path)
        if m_slope:
            slope_id = int(m_slope.group(1))
            with DB_LOCK:
                conn = get_conn()
                conn.execute("DELETE FROM soil_telemetry WHERE slope_id = ?", (slope_id,))
                conn.execute("DELETE FROM soil_events WHERE slope_id = ?", (slope_id,))
                conn.execute("DELETE FROM auto_actions WHERE slope_id = ?", (slope_id,))
                conn.execute("DELETE FROM slopes WHERE id = ?", (slope_id,))
                conn.commit()
                conn.close()
            self._send_json(200, {"ok": True})
            return
        self.send_error(404, "Endpoint not found")


def main() -> None:
    init_db()
    AUTO_MONITOR.start()
    port = int(os.environ.get("PORT", "8050"))
    server = ThreadingHTTPServer(("127.0.0.1", port), GeoCCOHandler)
    print(f"SoloGuard AI (Salvador-BA) rodando autonomamente em http://127.0.0.1:{port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nEncerrando servidor...")
        server.server_close()


if __name__ == "__main__":
    main()
