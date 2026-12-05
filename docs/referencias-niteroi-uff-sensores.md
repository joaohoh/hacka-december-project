# Referências: Caso Niterói/UFF (`PDPA`) e Sensores de Movimentação de Solo

Documento complementar a [referencias.md](referencias.md), reunindo o estudo de caso público nacional de sensores de baixo custo em Niterói (RJ) e o levantamento comparativo de tecnologias e faixas de custo para monitoramento geotécnico de encostas.

> **Nota de transparência:** Os resumos abaixo são paráfrases das fontes consultadas em 04–05/12/2026. Como não existe tabela pública única de preços para instrumentação geotécnica no Brasil, as faixas em reais (`R$`) representam estimativas médias de mercado levantadas junto a fornecedores e literatura técnica, variando conforme profundidade, fabricante, importação e telemetria.

---

## 1. Estudo de Caso Nacional `B2G`: Sensores de Baixo Custo em Niterói (`PDPA` — Prefeitura de Niterói + UFF + FEC)

### Links oficiais e reportagem de referência
- **Portal PDPA — Prefeitura de Niterói:** https://pdpa.niteroi.rj.gov.br/organizada-e-segura/sistema-de-monitoramento-de-estabilidade-de-encostas-e-focos-de-incendios-com-sensores-de-baixo-custo/
- **Portal Institucional da UFF (06/04/2022):** https://www.uff.br/06-04-2022/pesquisadores-da-uff-desenvolvem-sensor-de-baixo-custo-para-monitoramento-de-catastrofes-em-niteroi/
- **Reportagem O Globo:** https://oglobo.globo.com/rio/bairros/uff-cria-sensor-para-monitorar-catastrofes-que-sera-usado-pela-defesa-civil-de-niteroi-25468664

### Ideia principal e arquitetura
- Iniciativa desenvolvida no âmbito do **PDPA (Programa de Desenvolvimento de Projetos Aplicados)** em parceria entre a **Prefeitura de Niterói** (Secretaria Municipal de Defesa Civil e Geotecnia), a **Universidade Federal Fluminense (UFF)** (Escola de Engenharia e Departamento de Engenharia Agrícola e Ambiental) e a **Fundação Euclides da Cunha (FEC)**.
- Desenvolveu protótipos funcionais de código aberto (*open-source*) e baixo custo para dois eixos: monitoramento da estabilidade de encostas (deslizamentos) e detecção de focos de incêndio.
- **Arquitetura de hardware descrita nas fontes:** Microcontroladores acessíveis (`Arduino` / `ESP32`), acelerômetros/sensores de inclinação e vibração (como módulos MEMS), sensores de umidade do solo em diferentes profundidades, transmissão sem fio de longo alcance (`LoRa`) e alimentação autônoma (bateria + painel solar em versões aprimoradas).
- **Implantação e autonomia operacional:** Testado em áreas piloto de Niterói (como Morro da Boa Vista, Bonfim, Jurujuba e Parque da Cidade), prevendo capacitação técnica dos servidores da Defesa Civil local para fabricar, instalar e manter os dispositivos.

### Limites e o que não extrapolar no pitch
- Os projetos-piloto em Niterói atenderam áreas específicas selecionadas; as fontes não atestam cobertura fixa integral de todas as encostas do município nem operação sem manutenção periódica.
- Não afirmar que os protótipos da UFF substituem sondagens geotécnicas profundas ou obras definitivas de contenção.

### Como contribui para o nosso projeto (`Bloco de Viabilidade B2G`)
- **Prova institucional brasileira:** Demonstra que uma Defesa Civil municipal real no Brasil já adotou hardware aberto de poucas centenas de reais em substituição parcial a equipamentos importados de dezenas de milhares de reais, reduzindo o risco de rejeição jurídica/técnica no modelo `B2G`.
- **Evolução para a realidade de Salvador (`433+` áreas):** Em vez de replicar sensores fixos por toda a cidade (o que multiplicaria custos, furtos e manutenção), nossa proposta adapta o conceito para um **lote tático e rotativo de medidores de abertura de rachadura (fissurômetros)**, alocados sob demanda nas encostas em agravamento crítico e realocados após o reparo.

---

## 2. Levantamento Técnico e Comparativo de Custos de Sensores de Movimentação de Solo

Na engenharia geotécnica, os sensores dividem-se entre **cinemáticos** (medem o deslocamento ou inclinação física) e **hidromecânicos precursores** (medem água e pressão nos poros antes da ruptura). Em solos residuais e argilosos tropicais (como o *massapê* em Salvador), a ruptura costuma ser frágil e rápida, tornando essencial combinar indicadores prévios ou medir fendas de tração já abertas.

### 2.1. Inclinômetros e Tiltímetros (`MEMS`)
- **Função:** Medem variação angular em relação à gravidade. Inclinômetros profundos operam dentro de tubos ranhurados até a rocha sã para achar a profundidade da superfície de cisalhamento; tiltímetros medem rotação superficial em muros de arrimo, postes ou blocos.
- **Faixas estimadas de custo (mercado brasileiro / referência técnica):**
  - **Sonda inclinômetro portátil profissional (cabo + leitora):** `R$ 25.000 – R$ 60.000+` *(tubo ABS ranhurado: `R$ 60 – R$ 150/metro`, além da perfuração)*.
  - **Inclinômetro *In-Place* (IPI) industrial automático:** `R$ 3.500 – R$ 12.000` por nível/profundidade instalada.
  - **Tiltímetro industrial (IP67 / saída RS485):** `R$ 900 – R$ 2.500` por unidade.
  - **Nó IoT com MEMS de baixo custo (`ESP32` + chip MEMS + `LoRa` + bateria):** `R$ 300 – R$ 900` por ponto completo *(exige compensação de deriva térmica via software)*.

### 2.2. Extensômetros e Fissurômetros (*Crackmeters*)
- **Função:** Medem o afastamento linear (`mm/h`) entre dois pontos ancorados atravessando uma trinca ou entre a crista estável e o bloco em movimento.
- **Faixas estimadas de custo:**
  - **Mecânico manual (régua/paquímetro de trinca):** `R$ 400 – R$ 1.500`.
  - **Eletrônico industrial de superfície (corda vibrante / potenciométrico):** `R$ 2.500 – R$ 7.000` *(modelos profundos de múltiplas hastes: `R$ 8.000 – R$ 25.000`)*.
  - **Fissurômetro de fio IoT (baixo custo com encoder/sensor vedado):** `R$ 250 – R$ 800` por ponto.
- **Justificativa técnica no projeto:** Ancorar um fissurômetro portátil nos dois lados de uma **trinca de tração já aberta na crista ou em muro** capta mecanicamente a movimentação ligada ao plano profundo de ruptura (`1,5 m – 5 m`), evitando os alarmes falsos de uma estaca rasa de `20–40 cm` fincada em terra solta e dispensando sondagem cara para instalação tática.

### 2.3. Piezômetros, Tensiômetros e Sensores de Umidade do Solo
- **Função:** Medem poropressão positiva do lençol freático (piezômetros), sucção matricial em solo não-saturado (tensiômetros) ou umidade volumétrica por camada (sondas capacitivas/FDR/TDR).
- **Faixas estimadas de custo:**
  - **Piezômetro tubo aberto (Casagrande, leitura manual):** `R$ 300 – R$ 1.000` em material básico.
  - **Piezômetro elétrico / corda vibrante (automação):** `R$ 3.000 – R$ 8.000` (apenas o sensor, sem sondagem/datalogger).
  - **Tensiômetro:** `R$ 2.500 – R$ 6.500` (industrial) ou `R$ 500 – R$ 1.500` (eletrônico com cápsula porosa).
  - **Sensor de umidade industrial (`RS485 Modbus`, IP68):** `R$ 180 – R$ 500` por sonda *(sensores capacitivos de hobby/jardinagem com PCB exposta não são recomendados: oxidam rapidamente em solos ácidos, esgoto e maresia)*.

### 2.4. Outras Tecnologias Avaliadas (GNSS RTK, TDR Coaxial e Radar `GB-InSAR`)
- **GNSS RTK OEM de baixo custo** (ex.: receptores baseados em `u-blox ZED-F9P` + antena multibanda): `R$ 1.800 – R$ 3.500` por ponto *(receptores geodésicos comerciais: `R$ 25.000 – R$ 70.000`)*. Limitação em Salvador: obstrução de céu e multicaminhamento do sinal em vielas estreitas entre construções empilhadas.
- **Cabo Coaxial TDR:** Cabo no furo é barato (`R$ 15 – R$ 50/metro`), mas o leitor/interrogador dedicado custa `R$ 20.000 – R$ 90.000+` (ou `R$ 200.000+` em fibra óptica distribuída).
- **Radar Interferométrico Terrestre (`GB-InSAR`):** Precisão submilimétrica contínua à distância, porém com custo proibitivo para distribuição urbana em massa (`R$ 1.500.000+` ou locação mensal elevada, típico de mineração e grandes cavas).

### 2.5. Custos Ocultos e Restrições Operacionais em Campo (Salvador)
- **Sondagem em becos e escadarias:** Perfuração portátil com tripé manual em locais onde caminhão não acessa custa tipicamente **`R$ 5.000 – R$ 20.000+` por furo**.
- **Fornecedores nacionais de referência consultados para balizamento de mercado:** *Commetro*, *G5 Instrumentos*, *Go Ground*, *MecRoc* e *Solotest*.
- **Telecom, energia e regulamentação:**
  - Rádios `LoRa 915 MHz` (`AU915/LA915`) operados pelo poder público requerem módulo **homologado pela ANATEL**.
  - Encostas densas sofrem sombreamento por construções e árvores, prejudicando mini-painéis solares e atraindo furto; baterias internas seladas de longa duração (`LiSOCl2`) reduzem visibilidade e falhas por sombra.
  - Em vales fechados ("grotas"), paredes de alvenaria e morros atenuam o sinal `LoRa` (*NLOS*); aproveitar a altura e energia de reserva das torres de sirenes já instaladas pela CODESAL reduz o risco de blecaute de comunicação.
