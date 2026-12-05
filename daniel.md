# SoloGuard AI — Ideias Principais do Projeto

Documento-síntese estruturado a partir da concepção inicial do projeto (quadro de ideação) e da evolução para o MVP autônomo aplicado às encostas de **Salvador — BA**.

---

## 1. Problema
* **Riscos de deslizamentos** causados por fatores naturais (chuvas intensas, saturação do terreno) ou antrópicos (infiltração, cortes de talude, sobrecarga) em encostas urbanas.
* Falta de visibilidade contínua em tempo real sobre **o que está mudando dentro do solo** antes que o colapso aconteça.

---

## 2. Solução (Proposta de Valor)
Uso de tecnologia autônoma ponta a ponta para **identificação, previsão e resposta técnica** a movimentações de solo e instabilidade de encostas:
* **Foco geotécnico contínuo:** Acompanhar em tempo real as alterações físicas do solo e traduzir automaticamente **como cada alteração afeta a estabilidade da encosta** (via cálculo de **Fator de Segurança — `FS`**).
* **Máxima automação:** Sem depender de acionamento manual constante — a coleta na borda, o ETL com IA, o diagnóstico de impacto e o disparo de protocolos preventivos/de engenharia ocorrem de forma autônoma.

---

## 3. Arquitetura do Sistema (Borda → Back-end/IA → Painel)

### A. Camada de Borda (IoT Geotécnico de Baixo Custo)
* **Sensores no maciço:**
  * **Umidade volumétrica do solo (%)** — sensor capacitivo anticorrosão.
  * **Poropressão intersticial (kPa)** — piezômetro para medir pressão de água nos poros do solo.
  * **Movimentação / Rastejo (`mm` e `mm/h`)** — extensômetro / sensor de deslocamento.
  * **Basculamento / Inclinação (`°`) e Microtremor (`mm/s`)** — módulo IMU (acelerômetro/giroscópio como MPU6050).
* **Processamento na Borda (Edge Computing):** Filtra amostras redundantes no microcontrolador (ESP32 + LoRaWAN) e transmite apenas pacotes relevantes, reduzindo drasticamente o volume de dados e o consumo energético.

### B. Camada Back-end (CRUD + Banco de Dados + ETL com IA)
* **ETL Contínuo:** Sanitiza ruídos dos sensores e calcula os deltas físicos (`ΔUmidade`, `ΔPoropressão`, `ΔDeslocamento`, `ΔVelocidade`).
* **Modelo Preditivo (`RandomForestRegressor`):** Estima o **Fator de Segurança (`FS`)** da encosta em tempo real:
  * `FS ≥ 1.50` → **ESTÁVEL**
  * `1.18 ≤ FS < 1.50` → **INSTABILIDADE MODERADA** (rastejo/deformação plástica)
  * `FS < 1.18` (ou velocidade `≥ 4.5 mm/h`) → **RUPTURA IMINENTE**
* **Tradução Solo → Impacto na Encosta:** Converte dados numéricos em diagnóstico físico-mecânico (ex.: *elevação da poropressão reduzindo atrito interno*, *risco de piping na Formação Barreiras*, *expansão de argila Massapê*, *formação de superfície de ruptura rotacional/planar*).

### C. Camada Front-end (Painel Geotécnico Autônomo)
* **Mapa Georreferenciado (Salvador-BA):** Monitoramento simultâneo de regiões críticas (ex.: *Subúrbio Ferroviário/Plataforma*, *Miolo/Pau da Lima*, *Cajazeiras/Águas Claras*, *Liberdade/Baixa de Quintas* e *Brotas*).
* **Série Temporal ao Vivo:** Gráficos contínuos de deslocamento (`mm`), poropressão (`kPa`) e Fator de Segurança (`FS`) frente ao limite crítico.
* **Ações Autônomas de Contenção & Engenharia:** Geração automática de eventos e recomendações técnicas imediatas (aumento da frequência de coleta na borda, drenagem profunda DHP, solo grampeado/tirantes, bloqueio preventivo da base do talude).

---

## 4. Análise SWOT (Do Quadro Inicial) & Mitigações

| Quadrante | Pontos Levantados | Como o Projeto Endereça |
| :--- | :--- | :--- |
| **Forças** | • Amplia a segurança preventiva<br>• Facilita acesso a dados geotécnicos pela prefeitura/órgãos técnicos | Painel único com `FS`, diagnóstico físico claro e histórico contínuo por região. |
| **Fraquezas** | • Grande volume de dados<br>• Possibilidade de alto custo com material | **Filtro na Borda (Edge)** reduzindo >90% dos pacotes transmitidos + hardware aberto de baixo custo (ESP32 + LoRa). |
| **Oportunidades** | • Muitas áreas passíveis de deslizamento | Alta demanda municipal (Salvador e cidades brasileiras com relevo acidentado) para monitoramento capilar. |
| **Ameaças** | • Possibilidade de não aprovação pública<br>• Soluções parcialmente já aplicadas | Posicionamento como **módulo acoplável de baixo custo** (via API) para preencher lacunas de micro-monitoramento em solo onde alertas climáticos genéricos não chegam. |

---

## 5. Viabilidade, Escalabilidade e Modelo de Negócio
* **Viabilidade Técnica:** Componentes comerciais acessíveis, comunicação LoRa de longo alcance (1 gateway cobre múltiplos pontos de uma encosta) e stack open-source leve.
* **Escalabilidade:** Arquitetura modular por estação geotécnica — basta cadastrar novas coordenadas (`lat/lng`), tipo de solo e inclinação do talude para incorporar novas áreas ao monitoramento.
* **Modelo de Negócio (B2G / GovTech):**
  * **SaaS + Hardware como Serviço (HaaS):** Assinatura mensal por ponto/encosta monitorada para Prefeituras, Defesas Civis e Secretarias de Infraestrutura (ou concessionárias de rodovias/ferrovias e mineradoras).
  * **Proposta de ROI público:** O custo de instrumentar dezenas de encostas preventivamente é uma fração do custo de uma única obra emergencial ou recuperação pós-deslizamento.

---

## 6. Resumo do MVP Desenvolvido (`SoloGuard AI`)
* **Arquivos principais:**
  * `backend_engine.py`: Banco SQLite, daemon autônomo contínuo (3s), ETL e modelo de IA geotécnica (`scikit-learn`).
  * `app.py`: Servidor HTTP e API REST para telemetria, simulação de frente chuvosa e cadastro de encostas.
  * `static/index.html`: Painel com mapa real de Salvador-BA (Leaflet + OpenStreetMap), 6 indicadores físicos do solo, gráfico em tempo real e feeds autônomos.
  * `edge_simulator.py`: Simulador opcional de nó IoT de borda enviando pacotes progressivos.
