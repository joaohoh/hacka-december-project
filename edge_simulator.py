"""Simulador opcional de Nó IoT de Borda (Extensômetro + Piezômetro + Inclinômetro) para Salvador-BA."""

import json
import time
import urllib.request

API_URL = "http://127.0.0.1:8050/api/iot/ingest"


def send_packet(slope_id: int, moisture: float, pore: float, vel: float, tilt: float, vib: float, rain: float) -> None:
    payload = json.dumps(
        {
            "slope_id": slope_id,
            "moisture_pct": moisture,
            "pore_pressure_kpa": pore,
            "velocity_mmh": vel,
            "tilt_deg": tilt,
            "vibration_mms": vib,
            "rain_24h_mm": rain,
            "raw_samples_count": 60,
            "sent_packets_count": 4,
        }
    ).encode("utf-8")
    req = urllib.request.Request(API_URL, data=payload, headers={"Content-Type": "application/json"}, method="POST")
    with urllib.request.urlopen(req, timeout=5) as resp:
        data = json.loads(resp.read().decode("utf-8"))
        print(
            f"[BORDA -> IA] Encosta #{slope_id} | FS={data['safety_factor']:.2f} ({data['risk_level']}) | "
            f"{data['slope_impact_analysis']}"
        )


if __name__ == "__main__":
    print("Iniciando envio de leituras geotécnicas progressivas na Encosta #1...")
    stages = [
        (64.0, 29.0, 1.8, 1.6, 1.4, 58.0),
        (73.0, 36.0, 3.1, 2.3, 2.1, 82.0),
        (82.0, 44.0, 4.9, 3.2, 3.0, 112.0),
        (89.0, 52.0, 6.8, 4.4, 4.1, 145.0),
    ]
    for m, p, v, t, vb, r in stages:
        send_packet(1, m, p, v, t, vb, r)
        time.sleep(2.5)
    print("Simulação concluída.")
