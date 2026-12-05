import os
import random
import sqlite3
import threading
import time
from datetime import datetime, timedelta
from typing import Any, Dict, List, Tuple

import numpy as np
from sklearn.ensemble import RandomForestRegressor

DB_PATH = os.path.join(os.path.dirname(__file__), "solo_encostas.db")
DB_LOCK = threading.Lock()


def get_conn() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with DB_LOCK:
        conn = get_conn()
        cur = conn.cursor()

        cur.executescript(
            """
            CREATE TABLE IF NOT EXISTS slopes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                code TEXT UNIQUE NOT NULL,
                name TEXT NOT NULL,
                region TEXT NOT NULL,
                soil_type TEXT NOT NULL,
                lat REAL NOT NULL,
                lng REAL NOT NULL,
                slope_angle_deg REAL NOT NULL,
                slope_height_m REAL NOT NULL,
                moisture_pct REAL NOT NULL,
                pore_pressure_kpa REAL NOT NULL,
                displacement_mm REAL NOT NULL,
                velocity_mmh REAL NOT NULL,
                tilt_deg REAL NOT NULL,
                vibration_mms REAL NOT NULL,
                rain_24h_mm REAL NOT NULL,
                safety_factor REAL NOT NULL,
                risk_score INTEGER NOT NULL,
                risk_level TEXT NOT NULL,
                soil_changes_summary TEXT NOT NULL,
                slope_impact_analysis TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS soil_telemetry (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slope_id INTEGER NOT NULL,
                moisture_pct REAL NOT NULL,
                pore_pressure_kpa REAL NOT NULL,
                displacement_mm REAL NOT NULL,
                velocity_mmh REAL NOT NULL,
                tilt_deg REAL NOT NULL,
                safety_factor REAL NOT NULL,
                risk_score INTEGER NOT NULL,
                raw_samples_count INTEGER NOT NULL,
                sent_packets_count INTEGER NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY (slope_id) REFERENCES slopes(id)
            );

            CREATE TABLE IF NOT EXISTS soil_events (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slope_id INTEGER NOT NULL,
                severity TEXT NOT NULL,
                change_type TEXT NOT NULL,
                soil_delta TEXT NOT NULL,
                slope_effect TEXT NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY (slope_id) REFERENCES slopes(id)
            );

            CREATE TABLE IF NOT EXISTS auto_actions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slope_id INTEGER NOT NULL,
                trigger_reason TEXT NOT NULL,
                action_type TEXT NOT NULL,
                engineering_measure TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'EXECUTADA AUTOMATICAMENTE',
                created_at TEXT NOT NULL,
                FOREIGN KEY (slope_id) REFERENCES slopes(id)
            );
            """
        )

        cur.execute("SELECT COUNT(*) FROM slopes")
        if cur.fetchone()[0] == 0:
            now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            slopes_seed = [
                (
                    "ENC-01",
                    "Encosta Plataforma / Alto da Terezinha",
                    "Subúrbio Ferroviário",
                    "Solo argilo-siltoso expansivo (Massapê)",
                    -12.8935,
                    -38.4810,
                    39.0,
                    28.0,
                    58.0,
                    24.5,
                    6.4,
                    1.35,
                    1.4,
                    1.1,
                    44.0,
                    1.34,
                    56,
                    "INSTABILIDADE MODERADA",
                    "Umidade em 58% elevou a poropressão para 24.5 kPa; deslocamento lento contínuo.",
                    "Aumento da pressão intersticial reduz a coesão da argila expansiva, gerando rastejo superficial na meia-encosta.",
                    now,
                ),
                (
                    "ENC-02",
                    "Talude Pau da Lima / São Marcos",
                    "Miolo de Salvador",
                    "Solo residual maduro de gnaisse",
                    -12.9225,
                    -38.4310,
                    41.0,
                    32.0,
                    38.0,
                    11.2,
                    1.8,
                    0.25,
                    0.5,
                    0.3,
                    18.0,
                    1.78,
                    24,
                    "ESTÁVEL",
                    "Baixa variação de umidade e taxa de movimentação residual (<0.3 mm/h).",
                    "Tensão cisalhante dentro do limite elástico; matriz do solo mantém atrito interno adequado.",
                    now,
                ),
                (
                    "ENC-03",
                    "Encosta Águas Claras / Cajazeiras",
                    "Cajazeiras",
                    "Sedimentos areno-argilosos (Formação Barreiras)",
                    -12.8960,
                    -38.4060,
                    37.0,
                    24.0,
                    51.0,
                    18.8,
                    4.1,
                    0.85,
                    1.0,
                    0.7,
                    36.0,
                    1.46,
                    45,
                    "INSTABILIDADE MODERADA",
                    "Infiltração hídrica moderada aumentando o peso específico do pacote arenoso.",
                    "Risco de erosão interna (piping) na base da encosta e perda gradual de sustentação do pé do talude.",
                    now,
                ),
                (
                    "ENC-04",
                    "Encosta Baixa de Quintas / Liberdade",
                    "Liberdade",
                    "Aterro heterogêneo sobre embasamento alterado",
                    -12.9540,
                    -38.4945,
                    43.0,
                    35.0,
                    62.0,
                    27.0,
                    7.8,
                    1.65,
                    1.6,
                    1.3,
                    50.0,
                    1.28,
                    61,
                    "INSTABILIDADE MODERADA",
                    "Saturação na zona de contato aterro-rocha elevando poropressão e inclinação.",
                    "Plano preferencial de escorregamento planar no contato entre o solo saturado e o substrato menos permeável.",
                    now,
                ),
                (
                    "ENC-05",
                    "Talude Campinas de Brotas",
                    "Brotas",
                    "Solo residual areno-argiloso compacto",
                    -12.9820,
                    -38.4880,
                    34.0,
                    19.0,
                    31.0,
                    8.5,
                    1.1,
                    0.15,
                    0.3,
                    0.2,
                    12.0,
                    1.92,
                    16,
                    "ESTÁVEL",
                    "Solo drenado com poropressão baixa e deformação praticamente nula.",
                    "Maciço íntegro sem indícios de trincas de tração na crista ou estufamento no pé.",
                    now,
                ),
            ]
            cur.executemany(
                """
                INSERT INTO slopes (
                    code, name, region, soil_type, lat, lng, slope_angle_deg, slope_height_m,
                    moisture_pct, pore_pressure_kpa, displacement_mm, velocity_mmh, tilt_deg,
                    vibration_mms, rain_24h_mm, safety_factor, risk_score, risk_level,
                    soil_changes_summary, slope_impact_analysis, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                slopes_seed,
            )

            # Seed initial telemetry series so charts are populated on first open
            for slope_row in cur.execute("SELECT * FROM slopes").fetchall():
                sid = slope_row["id"]
                for step in range(10):
                    ts = (datetime.now() - timedelta(seconds=(10 - step) * 20)).strftime("%Y-%m-%d %H:%M:%S")
                    factor = 0.85 + step * 0.015
                    cur.execute(
                        """
                        INSERT INTO soil_telemetry (
                            slope_id, moisture_pct, pore_pressure_kpa, displacement_mm,
                            velocity_mmh, tilt_deg, safety_factor, risk_score,
                            raw_samples_count, sent_packets_count, created_at
                        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 40, 3, ?)
                        """,
                        (
                            sid,
                            round(slope_row["moisture_pct"] * factor, 1),
                            round(slope_row["pore_pressure_kpa"] * factor, 1),
                            round(max(0.2, slope_row["displacement_mm"] - (10 - step) * 0.15), 2),
                            round(slope_row["velocity_mmh"] * factor, 2),
                            round(slope_row["tilt_deg"] * factor, 2),
                            round(min(2.2, slope_row["safety_factor"] / factor), 2),
                            max(10, int(slope_row["risk_score"] * factor)),
                            ts,
                        ),
                    )

            cur.execute(
                """
                INSERT INTO soil_events (slope_id, severity, change_type, soil_delta, slope_effect, created_at)
                VALUES (1, 'ATENÇÃO', 'Elevação de Poropressão', '+6.2 kPa em 40 min', 'Redução da resistência ao cisalhamento na camada argilosa superficial.', ?)
                """,
                (now,),
            )
            cur.execute(
                """
                INSERT INTO auto_actions (slope_id, trigger_reason, action_type, engineering_measure, created_at)
                VALUES (1, 'FS caiu para 1.34 com taxa de rastejo em 1.35 mm/h', 'Monitoramento Intensivo + Drenagem', 'Aumento automático da frequência de coleta na borda e recomendação de drenos sub-horizontais.', ?)
                """,
                (now,),
            )

        conn.commit()
        conn.close()


class GeotechnicalAI:
    """Modelo de IA (RandomForestRegressor) para estimar Fator de Segurança (FS) e risco geotécnico."""

    def __init__(self) -> None:
        self.model = self._train()

    def _train(self) -> RandomForestRegressor:
        rng = np.random.default_rng(101)
        n = 1800
        moisture = rng.uniform(15, 98, n)
        pore_kpa = rng.uniform(3, 65, n)
        velocity = rng.uniform(0.0, 12.0, n)
        tilt = rng.uniform(0.0, 7.0, n)
        angle = rng.uniform(22, 52, n)

        # Synthetic geotechnical Factor of Safety (FS) ground truth
        fs = (
            2.35
            - 0.0085 * moisture
            - 0.012 * pore_kpa
            - 0.055 * velocity
            - 0.065 * tilt
            - 0.007 * (angle - 25)
            + rng.normal(0, 0.04, n)
        )
        fs = np.clip(fs, 0.65, 2.30)

        X = np.column_stack([moisture, pore_kpa, velocity, tilt, angle])
        reg = RandomForestRegressor(n_estimators=70, max_depth=8, random_state=101)
        reg.fit(X, fs)
        return reg

    def evaluate(
        self,
        moisture_pct: float,
        pore_pressure_kpa: float,
        velocity_mmh: float,
        tilt_deg: float,
        vibration_mms: float,
        slope_angle_deg: float,
        soil_type: str,
        prev_moisture: float,
        prev_pore: float,
        prev_disp: float,
        new_disp: float,
    ) -> Tuple[float, int, str, str, str]:
        X = np.array([[moisture_pct, pore_pressure_kpa, velocity_mmh, tilt_deg, slope_angle_deg]])
        pred_fs = float(self.model.predict(X)[0])

        # Incorporate vibration micro-tremors penalty
        fs = round(max(0.65, min(2.20, pred_fs - 0.025 * max(0.0, vibration_mms - 1.0))), 2)

        # Convert FS to intuitive 0-99% instability risk score
        risk_score = int(round(max(5, min(99, (2.05 - fs) / 1.25 * 100))))

        if fs < 1.18 or velocity_mmh >= 4.5:
            level = "RUPTURA IMINENTE"
        elif fs < 1.50 or velocity_mmh >= 1.2:
            level = "INSTABILIDADE MODERADA"
        else:
            level = "ESTÁVEL"

        # Explain exact soil changes (deltas)
        d_moist = moisture_pct - prev_moisture
        d_pore = pore_pressure_kpa - prev_pore
        d_disp = new_disp - prev_disp

        changes: List[str] = []
        if abs(d_moist) >= 0.5:
            changes.append(f"umidade {'+' if d_moist > 0 else ''}{d_moist:.1f}% (atual {moisture_pct:.1f}%)")
        if abs(d_pore) >= 0.4:
            changes.append(f"poropressão {'+' if d_pore > 0 else ''}{d_pore:.1f} kPa (atual {pore_pressure_kpa:.1f} kPa)")
        if d_disp >= 0.05:
            changes.append(f"deslocamento +{d_disp:.2f} mm (acumulado {new_disp:.2f} mm a {velocity_mmh:.2f} mm/h)")
        if tilt_deg >= 1.5:
            changes.append(f"basculamento em {tilt_deg:.2f}°")
        if vibration_mms >= 1.8:
            changes.append(f"microtremor granular ({vibration_mms:.1f} mm/s)")

        if not changes:
            changes_summary = (
                f"Parâmetros estáveis: umidade {moisture_pct:.1f}%, poropressão {pore_pressure_kpa:.1f} kPa, "
                f"velocidade {velocity_mmh:.2f} mm/h."
            )
        else:
            changes_summary = "Alterações detectadas no solo: " + "; ".join(changes) + "."

        # Explain physical impact on the slope
        impacts: List[str] = []
        if pore_pressure_kpa >= 32.0:
            impacts.append("pressão de poros elevada reduzindo fortemente a tensão efetiva e o atrito interno")
        elif moisture_pct >= 60.0:
            impacts.append("saturação hídrica aumentando o peso próprio do maciço e diminuindo a coesão")

        if velocity_mmh >= 4.5:
            impacts.append("cisalhamento acelerado indicando formação de superfície de ruptura contínua")
        elif velocity_mmh >= 1.2:
            impacts.append("deformação plástica progressiva (rastejo) com abertura potencial de trincas de tração na crista")

        if tilt_deg >= 2.5:
            impacts.append("rotação significativa do bloco de solo (risco de escorregamento rotacional)")

        if "Massapê" in soil_type and moisture_pct >= 62:
            impacts.append("expansão volumétrica da argila gerando empurramento lateral")
        elif "Barreiras" in soil_type and pore_pressure_kpa >= 26:
            impacts.append("risco de erosão interna (piping) e solapamento da base do talude")

        if not impacts:
            slope_impact = f"Maciço com Fator de Segurança FS={fs:.2f}. Resistência ao cisalhamento supera as forças instabilizantes."
        else:
            slope_impact = f"Impacto na encosta (FS={fs:.2f}): " + "; ".join(impacts) + "."

        return fs, risk_score, level, changes_summary, slope_impact


GEO_AI = GeotechnicalAI()


def ingest_soil_reading(
    slope_id: int,
    moisture_pct: float,
    pore_pressure_kpa: float,
    velocity_mmh: float,
    tilt_deg: float,
    vibration_mms: float,
    rain_24h_mm: float,
    dt_hours: float = 0.08,
    raw_samples_count: int = 40,
    sent_packets_count: int = 3,
) -> Dict[str, Any]:
    """Pipeline ETL + IA totalmente automatizado para movimentação do solo e impacto na encosta."""
    with DB_LOCK:
        conn = get_conn()
        cur = conn.cursor()

        cur.execute("SELECT * FROM slopes WHERE id = ?", (slope_id,))
        slope = cur.fetchone()
        if not slope:
            conn.close()
            raise ValueError("Encosta não encontrada")

        clean_moisture = max(5.0, min(99.0, float(moisture_pct)))
        clean_pore = max(2.0, min(75.0, float(pore_pressure_kpa)))
        clean_vel = max(0.0, min(20.0, float(velocity_mmh)))
        clean_tilt = max(0.0, min(15.0, float(tilt_deg)))
        clean_vib = max(0.0, min(12.0, float(vibration_mms)))
        clean_rain = max(0.0, min(350.0, float(rain_24h_mm)))

        new_disp = round(float(slope["displacement_mm"]) + clean_vel * dt_hours, 2)

        fs, risk_score, level, changes_summary, slope_impact = GEO_AI.evaluate(
            clean_moisture,
            clean_pore,
            clean_vel,
            clean_tilt,
            clean_vib,
            slope["slope_angle_deg"],
            slope["soil_type"],
            slope["moisture_pct"],
            slope["pore_pressure_kpa"],
            slope["displacement_mm"],
            new_disp,
        )

        now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        cur.execute(
            """
            UPDATE slopes
            SET moisture_pct = ?, pore_pressure_kpa = ?, displacement_mm = ?,
                velocity_mmh = ?, tilt_deg = ?, vibration_mms = ?, rain_24h_mm = ?,
                safety_factor = ?, risk_score = ?, risk_level = ?,
                soil_changes_summary = ?, slope_impact_analysis = ?, updated_at = ?
            WHERE id = ?
            """,
            (
                clean_moisture,
                clean_pore,
                new_disp,
                clean_vel,
                clean_tilt,
                clean_vib,
                clean_rain,
                fs,
                risk_score,
                level,
                changes_summary,
                slope_impact,
                now,
                slope_id,
            ),
        )

        cur.execute(
            """
            INSERT INTO soil_telemetry (
                slope_id, moisture_pct, pore_pressure_kpa, displacement_mm,
                velocity_mmh, tilt_deg, safety_factor, risk_score,
                raw_samples_count, sent_packets_count, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                slope_id,
                clean_moisture,
                clean_pore,
                new_disp,
                clean_vel,
                clean_tilt,
                fs,
                risk_score,
                raw_samples_count,
                sent_packets_count,
                now,
            ),
        )

        # Keep telemetry table compact
        cur.execute(
            """
            DELETE FROM soil_telemetry
            WHERE id NOT IN (SELECT id FROM soil_telemetry ORDER BY id DESC LIMIT 300)
            """
        )

        # Automated event detection when soil shifts notably or level escalates
        d_pore = clean_pore - float(slope["pore_pressure_kpa"])
        d_vel = clean_vel - float(slope["velocity_mmh"])
        prev_level = slope["risk_level"]
        triggered_actions: List[str] = []

        if level != prev_level or d_pore >= 4.0 or d_vel >= 0.8:
            sev = "CRÍTICO" if level == "RUPTURA IMINENTE" else ("ATENÇÃO" if level == "INSTABILIDADE MODERADA" else "INFO")
            change_type = (
                "Ruptura Iminente / Cisalhamento"
                if level == "RUPTURA IMINENTE"
                else ("Aceleração de Rastejo" if d_vel >= 0.8 else "Elevação de Poropressão")
            )
            cur.execute(
                """
                INSERT INTO soil_events (slope_id, severity, change_type, soil_delta, slope_effect, created_at)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (
                    slope_id,
                    sev,
                    change_type,
                    f"ΔPoropressão: {d_pore:+.1f} kPa | Vel: {clean_vel:.2f} mm/h | Desloc: {new_disp:.2f} mm",
                    slope_impact,
                    now,
                ),
            )

        # Automated engineering & alert actions
        if level == "RUPTURA IMINENTE":
            cur.execute(
                "SELECT created_at FROM auto_actions WHERE slope_id = ? AND action_type LIKE 'Protocolo Crítico%' ORDER BY id DESC LIMIT 1",
                (slope_id,),
            )
            last_act = cur.fetchone()
            should_fire = True
            if last_act:
                last_dt = datetime.strptime(last_act["created_at"], "%Y-%m-%d %H:%M:%S")
                if (datetime.now() - last_dt).total_seconds() < 45:
                    should_fire = False

            if should_fire:
                measure = (
                    "Acionamento automático de alerta geotécnico máximo + bloqueio preventivo da base do talude + "
                    "ordem imediata de drenagem profunda (DHP) e contenção com solo grampeado/tirantes."
                )
                cur.execute(
                    """
                    INSERT INTO auto_actions (slope_id, trigger_reason, action_type, engineering_measure, created_at)
                    VALUES (?, ?, 'Protocolo Crítico Automático', ?, ?)
                    """,
                    (
                        slope_id,
                        f"FS={fs:.2f} (<1.18) | Movimentação {clean_vel:.2f} mm/h | Poropressão {clean_pore:.1f} kPa",
                        measure,
                        now,
                    ),
                )
                triggered_actions.append(f"Protocolo Crítico Automático disparado para {slope['code']} (FS={fs:.2f})")

        elif level == "INSTABILIDADE MODERADA" and prev_level == "ESTÁVEL":
            cur.execute(
                """
                INSERT INTO auto_actions (slope_id, trigger_reason, action_type, engineering_measure, created_at)
                VALUES (?, ?, 'Ajuste Automático de Borda + Drenagem', 'Frequência de leitura IoT elevada para modo contínuo; recomendada limpeza de canaletas e cobertura impermeável provisória.', ?)
                """,
                (slope_id, f"FS caiu para {fs:.2f} | Umidade {clean_moisture:.1f}%", now),
            )
            triggered_actions.append(f"Borda IoT elevada para modo intensivo em {slope['code']}")

        conn.commit()
        conn.close()

    return {
        "slope_id": slope_id,
        "safety_factor": fs,
        "risk_score": risk_score,
        "risk_level": level,
        "soil_changes_summary": changes_summary,
        "slope_impact_analysis": slope_impact,
        "triggered_actions": triggered_actions,
    }


class AutonomousSoilMonitor:
    """Daemon contínuo que simula leitura automática dos sensores IoT de solo nas encostas de Salvador."""

    def __init__(self) -> None:
        self.mode = "CONTINUO_NORMAL"  # CONTINUO_NORMAL | CHUVA_INTENSA | PAUSADO
        self.target_slope_id = 1
        self._stop = False
        self._thread = threading.Thread(target=self._loop, daemon=True)

    def start(self) -> None:
        if not self._thread.is_alive():
            self._thread.start()

    def set_mode(self, mode: str, target_slope_id: int = 1) -> None:
        self.mode = mode
        self.target_slope_id = target_slope_id

    def _loop(self) -> None:
        tick = 0
        while not self._stop:
            time.sleep(3.0)
            if self.mode == "PAUSADO":
                continue
            try:
                with DB_LOCK:
                    conn = get_conn()
                    slopes = [dict(r) for r in conn.execute("SELECT * FROM slopes").fetchall()]
                    conn.close()

                if not slopes:
                    continue

                # Cycle through slopes automatically, prioritizing target during heavy rain
                if self.mode == "CHUVA_INTENSA":
                    s = next((x for x in slopes if x["id"] == self.target_slope_id), slopes[0])
                    new_moist = min(96.0, s["moisture_pct"] + random.uniform(3.5, 6.5))
                    new_pore = min(64.0, s["pore_pressure_kpa"] + random.uniform(3.2, 5.8))
                    new_vel = min(9.5, s["velocity_mmh"] + random.uniform(0.65, 1.35))
                    new_tilt = min(6.8, s["tilt_deg"] + random.uniform(0.35, 0.75))
                    new_vib = min(6.5, s["vibration_mms"] + random.uniform(0.3, 0.7))
                    new_rain = min(220.0, s["rain_24h_mm"] + random.uniform(8.0, 16.0))
                    ingest_soil_reading(
                        s["id"], new_moist, new_pore, new_vel, new_tilt, new_vib, new_rain,
                        dt_hours=0.15, raw_samples_count=60, sent_packets_count=6
                    )
                else:
                    s = slopes[tick % len(slopes)]
                    tick += 1
                    new_moist = max(20.0, min(72.0, s["moisture_pct"] + random.uniform(-0.8, 1.1)))
                    new_pore = max(5.0, min(32.0, s["pore_pressure_kpa"] + random.uniform(-0.6, 0.9)))
                    new_vel = max(0.05, min(2.0, s["velocity_mmh"] + random.uniform(-0.1, 0.15)))
                    new_tilt = max(0.1, min(2.0, s["tilt_deg"] + random.uniform(-0.05, 0.08)))
                    new_vib = max(0.1, min(1.8, s["vibration_mms"] + random.uniform(-0.1, 0.12)))
                    new_rain = max(5.0, min(65.0, s["rain_24h_mm"] + random.uniform(-0.5, 1.2)))
                    ingest_soil_reading(
                        s["id"], new_moist, new_pore, new_vel, new_tilt, new_vib, new_rain,
                        dt_hours=0.05, raw_samples_count=50, sent_packets_count=2
                    )
            except Exception:
                pass


AUTO_MONITOR = AutonomousSoilMonitor()
