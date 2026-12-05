# Referências: Monitoramento de Encostas em Salvador (`CODESAL`, `CEMADEN`, `SGB`, `GeoSalvador`) e Marco Legal

Documento complementar a [referencias.md](referencias.md), consolidando os órgãos, sistemas existentes, bases cartográficas abertas, gatilhos operacionais e marcos legais levantados sobre a gestão de risco geológico em Salvador (BA).

> **Nota de transparência:** Informações compiladas a partir de buscas em portais institucionais públicos e literatura técnica consultados em 04–05/12/2026. Os conteúdos servem como base de consulta e delimitação realista do escopo, evitando duplicidade com o que a Prefeitura já opera.

---

## 1. Defesa Civil de Salvador (`CODESAL`) e Centro de Monitoramento (`CEMADEC`)

### Links de referência
- **Portal oficial da CODESAL:** http://www.codesal.salvador.ba.gov.br/
- **Portal da Prefeitura Municipal de Salvador:** https://www.salvador.ba.gov.br/

### Dados e operação levantados
- **Central de Monitoramento (`CEMADEC`):** Opera 24 horas por dia, 7 dias por semana, integrando **114 Plataformas de Coleta de Dados (PCDs)** ativas em Salvador:
  - **81** estações pluviométricas automáticas;
  - **15** estações geotécnicas (`PCDs-Geo`);
  - **14** estações meteorológicas;
  - **4** estações hidrológicas.
- **Limiares operacionais de chuva (`PPDC` — Plano Preventivo de Defesa Civil):**
  - **>= 80 mm acumulados em até 72h:** Eleva o estágio para **Atenção** (intensifica vistorias de campo e acompanhamento em áreas críticas).
  - **>= 150 mm acumulados em até 72h:** Eleva para **Alerta / Alerta Máximo**, associado à emissão de avisos e possibilidade de acionamento de sirenes comunitárias e evacuação preventiva.
- **Atendimento e gestão de ocorrências:** Canal de emergência **199** integrado ao **SGDC (Sistema de Gestão da Defesa Civil)**, que georreferencia chamados e ajuda a escalonar o nível de severidade da cidade conforme volume de chuva e quantidade de ocorrências abertas.
- **Alertas à população:** Envio de SMS (cadastro gratuito no **40199**), notificações por *Cell Broadcast* (*Defesa Civil Alerta*) e sistema de sirenes em áreas de alto risco.
- **Drones e planos estruturantes:** A equipe da CODESAL (capacitada inclusive com a Guarda Civil Municipal) já utiliza drones com fotogrametria para gerar ortofotos e modelos 3D pontuais voltados a **Planos de Ações Estruturantes (PAEs)**, além de ferramentas de campo como `QGIS` e `Avenza Maps`.
- **Piloto do Curralinho e ações de contenção:** A região do Curralinho (situada entre Imbuí, Stiep e eixos viários de encosta/acesso) possui histórico real de vistorias da CODESAL e intervenções de contenção/mitigação executadas pelo município (`SUCOP`) e Estado (`CONDER`), como geomantas, solo grampeado e drenagem pluvial.

### Como contribui para o projeto
- Mostra à banca domínio real sobre o que Salvador **já tem**, evitando vender como novidade o uso genérico de pluviômetros ou voos pontuais de drone.
- Evidencia o **ponto cego operacional**: o sistema atual reage fortemente à chuva acumulada e a chamados reativos no `199`, deixando lacunas no acompanhamento dinâmico contínuo em **tempo seco** (vazamentos de água/esgoto, cortes irregulares na base de taludes, sobrecarga de lajes e rasgos em lonas/geomantas).

---

## 2. `CEMADEN` — Projeto `RedeGeo` e Plataforma `GeoRisk` (MCTI / Governo Federal)

### Links de referência
- **Portal institucional do CEMADEN:** https://www.gov.br/cemaden/pt-br
- **Mapa Interativo e Dados Abertos de Estações:** https://mapainterativo.cemaden.gov.br/

### Ideia principal e dados verificados
- **Projeto `RedeGeo` (`PCDs-Geo`):** Em parceria com a CODESAL, o CEMADEN instalou em bairros críticos de Salvador estações geotécnicas que combinam pluviômetro automático e **sensores de umidade do solo em múltiplas profundidades**, medindo a saturação do terreno em tempo real.
- **Plataforma `GeoRisk`:** Sistema preditivo utilizado junto às defesas civis para estimar suscetibilidade de deslizamentos com antecedência (janela de até 72h) a partir de modelos numéricos de precipitação e limiares geológicos.

### Como contribui para o projeto
- Fornece **fonte aberta real de dados pluviométricos** para alimentar a Camada 1 do sistema sem depender de APIs fechadas (como ordens internas da Embasa ou registros pessoais do `199`, sujeitos a sigilo e LGPD).
- Reforça que o diferencial da nossa solução não é "inventar um pluviômetro", mas **transformar diagnósticos estáticos de solo/risco em índice dinâmico vivo de prioridade de vistoria 365 dias/ano** (inclusive sem chuva).

---

## 3. Plano Diretor de Encostas (`PDE`), `SGB/CPRM` e `GeoSalvador` (`SEFAZ`)

### Links de referência
- **Repositório Institucional de Geociências (`RIGeo` — Serviço Geológico do Brasil / `SGB-CPRM`):** https://rigeo.sgb.gov.br/ *(Cartas de Suscetibilidade a Movimentos Gravitacionais de Massa e Inundação de Salvador — pacote vetorial e MDE)*
- **Infraestrutura Municipal de Dados Espaciais (`GeoSalvador` / `SICAD` — SEFAZ Salvador):** https://geosalvador.salvador.ba.gov.br/
- **Portal Salvador Dados:** https://dados.salvador.ba.gov.br/

### Fatos técnicos levantados
- **Plano Diretor de Encostas (`PDE`):** Consolidado originalmente entre 2002 e 2004, catalogou inicialmente cerca de **433 áreas de risco** (superando mil pontos críticos), servindo de referência ao ordenamento urbano, mas alvo recorrente de cobranças (inclusive recomendações do Ministério Público da Bahia — MPBA) por atualização dinâmica contínua diante do adensamento urbano informal.
- **Geologia e solos de Salvador:** Relevo marcado pela escarpa da Falha de Salvador, vales e cumeadas íngremes, com predominância de solos residuais gnáissicos, sedimentos da Formação Barreiras e argilas expansivas (como o *massapê*), altamente sensíveis à variação de umidade, infiltrações pontuais e cortes sem contenção.
- **Base cartográfica e altimetria (`LiDAR`):** A SEFAZ/GeoSalvador mantém ambiente SIG corporativo com levantamentos aerofotogramétricos e **nuvem de pontos `LiDAR` / Modelo Digital de Terreno (`MDT`)**, essenciais para calcular declividade real livre de vegetação e telhados.
- **Classificação legal obrigatória (`R1` a `R4`):** Seguindo o padrão federal do Ministério das Cidades / IPT / SGB-CPRM, áreas de risco geológico são enquadradas em quatro graus discretos (**R1 Baixo, R2 Médio, R3 Alto, R4 Muito Alto**), critério exigido para captação de verbas federais e planos de contingência.

### Como contribui para o projeto
- Garante base cartográfica aberta real (`SGB/CPRM` + `GeoSalvador`) para o piloto do Curralinho e para a escala municipal.
- Impõe uma regra de engenharia no projeto: qualquer índice interno de priorização dinâmica (ex.: queda de integridade `80% -> 60%`) deve operar **acoplado às classes oficiais `R1–R4`**, preservando a validade legal dos laudos da CODESAL.

---

## 4. Marco Legal e Limites Físicos de Sensoriamento Orbital (`Copernicus / ESA`)

### Links de referência
- **Lei Federal nº 12.608/2012 (Política Nacional de Proteção e Defesa Civil — PNPDEC):** https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12608.htm
- **Copernicus Data Space Ecosystem (`Sentinel-1` e `Sentinel-2` — ESA):** https://dataspace.copernicus.eu/

### Diretrizes que blindam a arquitetura do projeto
1. **Validação humana antes do alerta de evacuação (`Lei 12.608/2012`):** A emissão de ordem oficial de evacuação e acionamento de alarme público é atribuição indelegável da Defesa Civil. Por isso, sensores IoT de campo não devem disparar "Modo Pânico" autônomo na comunidade: eles enviam **Pré-Alerta Crítico imediato ao plantão 24h do CCO**, onde o operador humano confirma e dispara o protocolo oficial em **1 clique**.
2. **Uso realista de satélites gratuitos (`Sentinel-1` e `Sentinel-2`):**
   - O `Sentinel-2` (óptico multiespectral) possui pixels de **`10 m × 10 m`** (visível/NIR) e **`20 m × 20 m`** (SWIR/umidade), com revisita nominal de **5 dias**, não atravessa nuvens (frequentes no período chuvoso de Salvador entre abril e julho) nem telhados/lajes.
   - O `Sentinel-1` (radar SAR Banda C) atravessa nuvens, com resolução padrão IW SLC de **`5 m × 20 m`** e revisita orbital de **6 a 12 dias**, sofrendo distorções geométricas (*layover/foreshortening*) em encostas muito íngremes e perda de coerência interferométrica em vegetação densa.
   - **Conclusão prática:** Dados orbitais são válidos apenas para monitorar **mudança macro de cobertura vegetal e expansão de bordas construídas** ao longo dos meses — nunca para substituir a vistoria em becos na detecção de vazamentos ocultos ou rupturas rápidas de talude que ocorrem em poucas horas.
