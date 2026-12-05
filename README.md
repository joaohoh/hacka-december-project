# SoloGuard AI — Monitoramento Autônomo de Solo e Encostas (Salvador/BA)

Software autônomo focado em **movimentação do solo, alterações geotécnicas e impacto físico na encosta**, com mapa real de Salvador-BA e telemetria contínua sem necessidade de operação manual.

## Como executar

```powershell
python app.py
```

Acesse: `http://127.0.0.1:8050`

## O que o sistema faz automaticamente

1. **Coleta Autônoma Contínua (a cada 3s):** Lê automaticamente sensores simulados de umidade volumétrica (%), poropressão (kPa), movimentação/rastejo (mm e mm/h), basculamento (°) e microtremores (mm/s) nas 5 regiões de Salvador (Subúrbio Ferroviário, Miolo, Cajazeiras, Liberdade e Brotas).
2. **IA Geotécnica (`RandomForestRegressor`):** Calcula em tempo real o **Fator de Segurança (`FS`)** e traduz os deltas do solo em impacto físico na encosta (perda de coesão, *piping*, rastejo plástico, escorregamento rotacional/planar).
3. **Ações Autônomas de Engenharia:** Ao detectar aceleração de rastejo ou `FS < 1.18`, registra automaticamente as alterações detectadas e dispara protocolos de drenagem/contenção sem intervenção humana.
4. **Modo Pitch (`🌧️ Simular Chuva Automática na Região`):** Acelera a infiltração hídrica na região selecionada até atingir ruptura iminente automaticamente diante dos avaliadores.
