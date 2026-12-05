# Referências e contexto do projeto

Arquivo de contexto para quem desenvolve o projeto (pessoas e IA). Resume o desafio do hackathon, a estrutura do pitch e as referências externas, dizendo para cada uma a ideia principal e como ela contribui para a solução.

Links relidos em 05/12/2026. O conteúdo das páginas foi tratado como material de consulta. Os resumos são paráfrases; números que não aparecem na fonte estão marcados.

## 1. O desafio

- **Evento:** Smart City Hack, UNIFACS (Coordenações de Engenharias e Tecnologia). Maratona de 15 horas, de sexta 04/12/2026 às 18h até sábado 05/12/2026 às 7h. Pitches entre 5h e 6h. Equipe 17.
- **Pergunta:** "Como podemos tornar Salvador mais inteligente e resiliente?" Escolher um problema urbano relevante e desenvolver uma solução viável, útil e centrada nas pessoas.
- **Eixos (podem ser combinados):** resiliência climática (alagamentos, deslizamentos, prevenção e alertas); mobilidade inteligente; água e saneamento; energia e eficiência; resíduos e circularidade; dados e cidade inteligente (sensores, IA, conectividade e gestão urbana); cidade inclusiva; sustentabilidade e clima. O importante é delimitar bem o problema e justificar a relevância.
- **O que construir:** problema, solução e protótipo + pitch. Pode ser digital, físico ou híbrido (app, plataforma, automação, IoT, sensores, robótica, análise de dados).
- **Escolha da equipe:** monitoramento automatizado de encostas com IoT, integrado ao novo Centro de Controle de Operações (CCO) da prefeitura, coordenado pela Semit, com Codesal, Guarda Civil, Transalvador e Samu. Eixos principais: resiliência climática + dados e cidade inteligente. Antes a equipe considerou mobilidade com eficiência energética (descartada).

Transcrição completa dos slides e quadros em [contexto-imagens.md](contexto-imagens.md).

## 2. Estrutura do pitch (slide "Estruturação do Pitch")

| Bloco | Perguntas que o pitch deve responder |
|---|---|
| Identificação da equipe | Nome do projeto; nome completo dos integrantes; curso(s) e instituição(ões) |
| Eixo temático e problema urbano | Em qual eixo se enquadra? Qual problema de Salvador? Onde acontece e quem é impactado? Qual a relevância e urgência? |
| Solução proposta | Como funciona? O que tem de inovador? Como contribui para resolver ou reduzir o problema? |
| Viabilidade de implementação | Tecnologias, recursos e infraestrutura necessários; custo estimado; quem poderia implementar ou apoiar; é possível um piloto? |
| Impactos esperados e escalabilidade | Benefícios sociais, ambientais ou econômicos; como medir resultados; pode ser ampliada para outros bairros ou regiões? |
| Demonstração | Protótipo, modelo, fluxo ou desenho; como o usuário ou a cidade usaria a proposta |

## 3. Proposta da equipe: Encostas Inteligentes Salvador

- **Link:** https://claude.ai/artifact/SDkaXj41crkMGquFWaNiom (Claude Doc)
- **Ideia principal:** instrumentar encostas críticas com sensores IoT de baixo custo (umidade do solo em 2 a 3 profundidades, inclinômetro MEMS, piezômetro, pluviômetro local, extensômetro, câmera com IA), ligados por LoRaWAN ao CCO. Uma IA calcula um índice de risco de 0 a 100 por encosta, e o CCO despacha alertas segmentados (sirene, SMS 40199, cell broadcast, líderes comunitários) e aciona Codesal, Guarda Civil, Transalvador e Samu.
- **Problema citado:** cerca de 1,2 milhão de pessoas em área de risco (nota técnica do Cemaden); o alerta atual depende de chuva acumulada (atenção a partir de 80 mm e alerta a partir de 150 mm em 72 h) e de vistoria manual. **Correção (05/12):** a proposta dizia não haver rede de sensores geotécnicos em Salvador, mas já existem **15 estações geotécnicas (PCDs-Geo)** instaladas pelo Cemaden com a Codesal em 2021, que medem chuva e umidade do solo em pontos selecionados ([Cemaden, 2021](https://www.gov.br/cemaden/pt-br/assuntos/noticias-cemaden/cemaden-instala-plataformas-geotecnicas-em-salvador-para-ampliar-o-monitoramento-e-a-prevencao-de-deslizamentos-em-areas-urbanas); ver [referencias-salvador-codesal.md](referencias-salvador-codesal.md)). Elas não medem abertura de trincas nem cobrem cada encosta, que é a lacuna do Encosta Viva.
- **CCO:** Boa Vista do Lobato, R$ 130 milhões, coordenado pela Semit, previsão de conclusão em março (entendido como março de 2027).
- **Camadas:** triagem por InSAR (Sentinel-1) e drone; sensores na encosta; conectividade LoRaWAN/NB-IoT com reserva 4G; plataforma e IA; cidadão como sensor (WhatsApp/formulário, Nupdec); alerta e resposta pelo CCO. Padrões abertos (MQTT, CAP).
- **Piloto:** São Tomé de Paripe (Subúrbio), 3 encostas, 20 nós, custo estimado de R$ 315 mil a 625 mil; modo sombra na Operação Chuva 2027 (abr a jun).
- **Métricas:** antecedência de pelo menos 2 h, 30% menos alarmes falsos, 50% das vistorias guiadas pelo índice, disponibilidade acima de 95%, dobrar cadastros no SMS 40199, zero mortes.
- **Demo:** "encosta de mesa" (caixa com terra, sensor capacitivo de umidade, MPU-6050, mini pluviômetro, ESP32), painel web do CCO simulado com mapa, alerta no celular via Telegram/WhatsApp.
- **Contribuição:** é a fonte principal do escopo. As outras referências abaixo servem para justificar e calibrar esta proposta.

## 4. Referências externas

### 4.1 Blatten, Suíça: monitoramento que permitiu evacuar antes do colapso

- **Link:** https://www.swissinfo.ch/por/adaptacao-climatica/tecnologia-su%C3%AD%C3%A7a-prev%C3%AA-colapsos-em-geleiras-e-salva-vilarejos/89570294 (swissinfo, Luigi Jorio, 15/08/2025)
- **Ideia principal:** a geleira Birch e o Kleines Nesthorn (Valais) eram monitorados desde os anos 1990. Em 28/05/2025 parte da geleira desabou e um deslizamento soterrou quase todo o vilarejo de Blatten, mas a população já tinha sido retirada graças ao monitoramento. O sistema, da Geopraevent (grupo Hexagon), usa radar interferométrico que detecta movimentos de até 1 mm a até 5 km, câmera de deformação fotografando continuamente, e IA que filtra sinais irrelevantes (por exemplo, distingue material em movimento de um esquiador). Os equipamentos têm energia própria (solar e célula de combustível) e satélite como comunicação reserva. Um radar custa de dezenas a centenas de milhares de francos suíços. A empresa tem cerca de 280 instalações no mundo.
- **O que o texto não informa:** antecedência exata do alerta e número de evacuados. Não usar números para isso no pitch sem outra fonte.
- **Lições citadas:** combinar tecnologias funciona melhor que um sensor só; energia, comunicação e gente para operar e manter importam tanto quanto o equipamento; sistemas podem acionar ações automáticas (como bloquear estradas); cultura de prevenção é essencial.
- **Como contribui:** é o caso de sucesso para abrir o pitch ("monitorar e evacuar a tempo salva vidas"). Justifica a combinação sensor + câmera + IA, a energia autônoma e a comunicação redundante. O preço do radar justifica usar radar de satélite gratuito (InSAR) na triagem e sensores baratos na encosta.

### 4.2 OMPI/WIPO, Green Technology Book: capítulo sobre deslizamentos

- **Link:** https://www.wipo.int/web-publications/green-technology-book-solutions-for-confronting-climate-disasters/en/landslides.html
- **Ideia principal:** catálogo de tecnologias para prevenção, monitoramento, alerta precoce e mitigação de deslizamentos. O capítulo cobre tipos e gatilhos de deslizamento, monitoramento (sensores de superfície e subsuperfície, satélite), big data e IA, estabilização de solo (engenharia e soluções baseadas na natureza), manejo de detritos e exemplos (Tbilisi, Índia, Suíça).
- **Classificação por maturidade:** as soluções são agrupadas em **Proven** (comprovadas), **Frontier** (fronteira) e **Horizon** (horizonte), com nível tecnológico, tipo de contratação e disponibilidade.
- **Tecnologias relevantes:** inclinômetros, piezômetros, extensômetros, tiltmeters, células de pressão, GNSS, InSAR (deslocamento milimétrico), drones com fotogrametria ou LiDAR; modelo LHASA da NASA (risco global atualizado a cada 30 minutos); exemplos nomeados como sensor de inclinação LoRa sem fio com nuvem IoT (NI310-TIL, Next Industries), Smart Barrier System (Hong Kong), piezômetro multinível de corda vibrante (Roctest), extensômetros (Sisgeo), serviços de InSAR.
- **Como contribui:** dá respaldo internacional de que cada camada da solução já existe e em que maturidade está. Útil no bloco "Viabilidade" do pitch: sensores de inclinação sem fio e extensômetros são comprovados; InSAR, drone e LHASA são fronteira; nowcasting hiperlocal é horizonte, que é onde entra a inovação do índice por encosta.
- **Observação:** a releitura de 05/12 obteve o índice e um resumo do restante; a tabela de maturidade por tecnologia na proposta (seção "O que o mundo já faz") veio da pesquisa anterior.

### 4.3 BGS, PRIME: geofísica de baixo custo com energia solar

- **Link:** https://www.bgs.ac.uk/geology-projects/global-geological-risk/geophysical-technologies-for-landslide-monitoring/ (British Geological Survey, projeto na Índia)
- **Ideia principal:** o PRIME é um sistema de imagem geoelétrica (tomografia de resistividade elétrica, ERT) desenvolvido pelo BGS. É de baixo custo e baixo consumo, funciona com um pequeno painel solar e é controlado e transmite dados pela rede de telefonia móvel; o BGS o descreve como adequado a países em desenvolvimento. Busca entender os processos hidráulicos dentro da encosta (por onde a água entra) para identificar precursores de ruptura.
- **Implantação:** encosta perto de Munnar, Gates Ocidentais (Índia), com 3.500 a 5.500 mm de chuva por ano, em parceria com o Amrita Center for Wireless Networks and Applications. Quatro linhas paralelas de 32 eletrodos; duas coletam dados diários desde nov/2017, e as outras duas foram ligadas ao PRIME em 2019. O local tem, desde 2009, rede sem fio com sensores de poropressão, umidade do solo, deformação, inclinação e estação meteorológica.
- **Resultados:** preliminares (contrastes de resistividade, modelo 3D inicial). Limiares de ruptura ainda são pesquisa.
- **Como contribui:** mostra que monitoramento contínuo do interior da encosta pode ser barato, solar e com telemetria celular, em contexto tropical de chuva intensa parecido com Salvador. A rede de Munnar é quase a mesma arquitetura da camada de sensores da proposta. Usar como referência técnica, não como prova de alerta eficaz. Sugestão: uma linha de ERT na encosta mais crítica, em parceria com universidade.

### 4.4 Rede Raam de umidade do solo, Holanda

- **Link:** https://research.wur.nl/en/publications/the-raam-regional-soil-moisture-monitoring-network-in-the-netherl/
- **Artigo:** Benninga, Carranza, Pezij, van Santen, van der Ploeg, Augustijn e van der Velde (2018), "The Raam regional soil moisture monitoring network in the Netherlands", *Earth System Science Data* 10, 61–79, DOI 10.5194/essd-10-61-2018, licença CC BY.
- **Ideia principal:** 15 estações (14 em campos agrícolas e 1 em grama natural) com sensores Decagon 5TM a 5, 10, 20, 40 e 80 cm, medindo umidade e temperatura do solo. Doze estações na bacia do Raam (223 km²). Precisão de 0,02 m³/m³ após calibração específica por tipo de solo. Dados abertos via repositório da Universidade de Twente. Finalidade: gestão hídrica e validação de umidade estimada por satélite e modelos.
- **Dados vindos da pesquisa anterior (não confirmados no resumo relido):** leitura a cada 15 minutos, 96% de dados completos após 12 meses, área de cerca de 495 km² e erro antes da calibração de 0,03 a 0,07 m³/m³. Confirmar no PDF do artigo antes de citar no pitch.
- **Como contribui:** é o modelo de desenho da rede de sensores: várias profundidades por nó, intervalo de leitura fixo, calibração em laboratório por tipo de solo (no piloto: laboratório de geotecnia da UFBA), meta de disponibilidade e dados abertos. Ajuda a responder "como garantir que o dado é confiável" no bloco de viabilidade.

## 5. Como usar este arquivo

- Antes de escrever código, slides ou textos, confira aqui o escopo, a estrutura do pitch e o que cada referência permite afirmar.
- Não invente números: use os que estão aqui com a fonte, e marque como estimativa o que for estimativa da equipe.
- Pontos em aberto: área do piloto (São Tomé de Paripe na proposta, "Curralinho" no quadro da equipe); antecedência e número de evacuados em Blatten; dados de intervalo e disponibilidade da rede Raam.
