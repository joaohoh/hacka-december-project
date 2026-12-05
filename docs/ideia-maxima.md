# Ideia máxima: Encosta Viva, o mensageiro das encostas

Versão consolidada de todas as propostas da equipe, revisada em 05/12/2026 às 01h55 a pedido do João. Quando houver conflito entre arquivos, **vale o que está aqui**.

## 0. Definição do escopo (decisão do João)

> O projeto é um **mensageiro**. Ele automatiza um processo que hoje é manual: **coletar métricas do solo, tratar esses dados e entregá-los à prefeitura**. O núcleo é **comunicar e informar alterações de estado, para pior ou para melhor**. Explicar a causa ou propor a solução não é o foco do software. Indicar uma possível solução pode ser um incremento futuro.

Consequências práticas:
- O software **não decide** se a encosta vai cair nem qual obra fazer. Ele diz **o que mudou, onde, quando e quanto**, e para quem isso precisa chegar.
- Os limites que definem cada estado (normal, atenção, crítico) são **configurados pela Codesal**, não inventados por nós.
- **Melhora também é notícia.** Avisar que uma encosta voltou ao normal (depois de uma obra, de uma lona trocada ou do fim da chuva) é tão importante quanto avisar que piorou: libera equipe, fecha ocorrência e devolve tranquilidade ao morador.

---

## 1. O que cada proposta traz, à luz do novo escopo

Arquivos originais: [adaime.md](propostas/adaime.md), [daniel-sologuard.md](propostas/daniel-sologuard.md), [chatgpt-mvp.md](propostas/chatgpt-mvp.md), [kawan-roadmap-apresentacao.md](propostas/kawan-roadmap-apresentacao.md), a proposta Encostas Inteligentes ([resumo](referencias.md#3-proposta-da-equipe-encostas-inteligentes-salvador)) e os quadros ([contexto-imagens.md](contexto-imagens.md)).

| Proposta | O que fica no núcleo | O que vai para evolução futura | O que sai |
|---|---|---|---|
| **Encostas Inteligentes** (Claude Doc) | Coleta automática por IoT com LoRaWAN. Integração com o CCO (Semit, Codesal, Guarda, Transalvador, Samu). Padrões abertos (MQTT, CAP). Piloto, modo sombra, custos e métricas. Casos internacionais. | Modelo de IA que prevê risco nas próximas 6 a 24 h. | Rede fixa em todas as encostas, câmeras, painel solar visível, sirene disparada pelo sensor. |
| **Adaime** | Diagnóstico do que Salvador já tem. Registro do fiscal pelo celular (offline, 3 botões). Lote rotativo de sensores de trinca, discretos, via torres de sirene. Pré-alerta ao CCO com confirmação humana. Tela pública sem nota da rua. Regras que evitam promessas falsas. | Ordens de serviço preventivas (lona, canaleta, ofício à Embasa). Índice de piora e fila de vistoria ordenada por risco. | Nada, mas o escopo de três telas é grande para a demo. |
| **SoloGuard AI (Daniel)** | Filtro na borda (só transmite o que mudou). Arquitetura borda → back-end/ETL → painel. Painel com série temporal. Modelo SaaS + hardware como serviço. | Tradução do dado em diagnóstico físico. | Fator de Segurança calculado por IA. Ações de engenharia automáticas. |
| **chatgpt.md** | **É o mais alinhado ao novo escopo**: leitura chega, fica gravada e gera aviso de onde, quando e quanto mudou. Linguagem "mudança detectada". Custo recorrente de manutenção. | | Ponto fictício único (usamos áreas reais). |
| **Roadmap (Kawan)** | Roteiro de pitch, perguntas da banca, cronograma, uso de dados públicos para mapa base, validação com histórico. | **Tese da ocupação (SN + IPA)**, fator dominante e intervenção sugerida. Viram o "módulo de diagnóstico". | Cinco níveis próprios de risco. |
| **Quadros da equipe** | Arquitetura IoT na borda → back-end (CRUD, banco, ETL com IA) → front-end do CCO. Transparência. Balança de custo. B2G. | "Conserto de encostas" como saída do sistema. | "Quanto tempo a encosta aguenta" e "modo pânico" automático. |

---

## 2. A ideia

### Nome

**Encosta Viva** (recomendado): o estado de cada encosta fica sempre atualizado, para pior ou para melhor. Alternativas: **Vigia de Encosta**, **Morro Atento**, **SoloGuard Salvador**.

### Frase-síntese

> **Hoje a informação sobre o solo das encostas chega à prefeitura aos pedaços, à mão e muitas vezes tarde. O Encosta Viva coleta essas medições automaticamente, trata os dados e avisa a Codesal e o CCO sempre que uma encosta muda de estado, seja para pior ou para melhor.**

### O problema que o mensageiro resolve

Salvador tem cerca de 1,2 milhão de pessoas em área de risco (Cemaden), e a Codesal fez 4.933 vistorias na Operação Chuva 2026. A cidade já mede muita coisa:
- pluviômetros automáticos;
- **15 estações geotécnicas (PCDs-Geo)** do Cemaden com a Codesal, que medem chuva e umidade do solo em pontos selecionados ([Cemaden, 2021](https://www.gov.br/cemaden/pt-br/assuntos/noticias-cemaden/cemaden-instala-plataformas-geotecnicas-em-salvador-para-ampliar-o-monitoramento-e-a-prevencao-de-deslizamentos-em-areas-urbanas));
- estágios de atenção a partir de **80 mm** e de alerta a partir de **150 mm em 72 h**;
- áreas enquadradas na classe legal **R1 a R4**.

Não vendemos nada disso como novidade. A lacuna está entre esses pontos: a informação de **cada encosta** **não flui sozinha**.
- O acompanhamento entre uma vistoria e outra é manual: o fiscal volta ao local, mede a trinca com régua, anota, e o dado vira relatório depois.
- O que o morador vê (trinca abrindo, água minando) só chega por telefone ao 199.
- Estações, vistorias e chamados ficam em fontes separadas. Ninguém recebe um aviso único de que **aquela encosta mudou**.
- Quando a situação **melhora** (obra concluída, lona trocada, chuva parou), isso também não é comunicado de forma automática, e a área continua ocupando atenção da equipe.

### Como funciona: coletar, tratar, avisar

| Etapa | O que faz | Detalhes |
|---|---|---|
| **1. Coletar** | Junta as medições do solo de três fontes, sem digitação manual. | (a) **Sensores táticos**: lote rotativo de 100 a 200 nós ESP32 + LoRa (fissurômetro de fio, tiltímetro MEMS, umidade opcional), instalados nas encostas que a Codesal indicar, numa trinca existente, com caixa laranja discreta, sem câmera e sem painel solar (bateria interna de longa duração). Os nós transmitem para **gateways LoRa em prédios municipais** (escolas, postos, sedes administrativas) e nas torres de sirene da Codesal, sempre com rádio homologado pela Anatel. (b) **Estações que já existem**: pluviômetros e as 15 PCDs-Geo da Codesal e do Cemaden, integradas, sem duplicar. (c) **Registro de campo**: fiscal (app offline, 3 botões) e morador (botão "reportar"). |
| **2. Tratar** | Limpa e organiza. | Filtro na borda (só transmite quando muda). **Compensação térmica** no sensor de trinca e no tiltímetro: o sensor mede a temperatura junto com a leitura e desconta a dilatação causada pelo calor do dia, para que o sol não pareça uma trinca abrindo. No back-end: remove ruído, corrige deriva, associa cada leitura ao ponto e à encosta, guarda o histórico e calcula a variação em relação à referência (mm, graus, %, mm/h). |
| **3. Classificar o estado** | Compara com os limites definidos pela Codesal. | Cada ponto fica em **normal, atenção ou crítico**, conforme limites configuráveis por tipo de métrica (ex.: abertura de trinca em mm/h). O software não inventa limiar: ele aplica o da Codesal. Esse estado é **do ponto medido**. Ele não substitui a classe legal R1–R4 da área nem os estágios oficiais da Codesal (atenção a partir de 80 mm e alerta a partir de 150 mm em 72 h), que aparecem ao lado no painel. |
| **4. Avisar a mudança** | Notifica **toda mudança de estado**, nos dois sentidos. | **Piorou** (ex.: normal → atenção): aviso no painel do CCO e da Codesal. **Crítico**: pré-alerta ao plantão 24 h, e um operador confirma em 1 clique antes de qualquer alerta público (Lei 12.608/2012). Depois da confirmação, a mesma tela aciona Guarda Civil, Transalvador, Samu e o SMS 40199. **Melhorou** (ex.: crítico → atenção → normal): aviso de "situação estabilizada", com o histórico que comprova, para encerrar ocorrência e liberar equipe. |

Cada aviso responde a quatro perguntas: **onde** (ponto e encosta), **quando**, **o que mudou** (métrica e variação) e **para qual estado**.

### Duas telas, o mesmo dado

- **CCO e Codesal (interna):** mapa com o estado de cada ponto, linha do tempo de mudanças (pioras e melhoras), série histórica de cada sensor e botão de confirmar alerta. Também deixa registro rastreável de que a prefeitura foi informada e agiu.
- **Morador (pública):** estágio de alerta do bairro, data da última vistoria, aviso de "situação estabilizada" quando houver, abrigo mais próximo e botão para reportar. **Não mostra nota da rua.**

### O que fica para evolução futura (fora do núcleo)

1. **Diagnóstico de causa**: índice de pressão da ocupação (densidade, crescimento, perda de vegetação, esgoto, cortes) e suscetibilidade natural, com base em LiDAR, ortofotos, Sentinel e Censo (roadmap do Kawan).
2. **Indicação de solução**: intervenção sugerida conforme a mudança dominante (esgoto → saneamento, corte → contenção).
3. **Fila de vistorias ordenada por risco** e índice de prioridade de 0 a 100 (Adaime).
4. **Ordens de serviço automáticas** (lona, canaleta, ofício à Embasa).
5. **Previsão** de risco para as próximas horas, com IA calibrada no histórico.

Esses módulos usam os mesmos dados que o mensageiro já coleta. Por isso o núcleo é a base deles.

### O que não prometemos

- Não dizemos quanto tempo a encosta aguenta.
- O sensor não dispara a sirene sozinho.
- Satélite não acha vazamento em beco.
- O software não substitui a vistoria nem a decisão da Codesal: ele faz a informação chegar mais rápido e sem trabalho manual.

### Área do piloto

**São Tomé de Paripe** (recomendado), no Subúrbio:
- em out/2026 o MP-BA recomendou retirar ao menos 50 famílias, com 84 imóveis ameaçados e 8 pontos críticos;
- a recomendação pede monitoramento diário nas chuvas, que é exatamente o trabalho manual que o mensageiro automatiza;
- fica perto do CCO.

O **Curralinho** (escolha do quadro) entra como segunda área da demo. A informação que temos sobre ele ainda não tem fonte conferida.

---

## 3. O pitch, bloco a bloco

**Identificação.** Nome do projeto, **nome completo de todos os integrantes, curso de cada um e instituição** (UNIFACS), equipe 17. Este bloco é obrigatório no regulamento.

**Eixo e problema.**
- Eixos: resiliência climática + dados e cidade inteligente.
- A informação do solo chega à prefeitura de forma manual, fragmentada e tardia, e a melhora quase nunca é comunicada.
- Números: 1,2 milhão em risco e 4.933 vistorias em 2026.
- Urgência: São Tomé de Paripe e o CCO abrindo em março. Se ele nascer sem dados das encostas, continua vendo só chuva e câmera.

**Solução.** Coletar, tratar, avisar. O que é inovador:
- automatiza o acompanhamento entre vistorias;
- junta sensores, estações e registros de campo num único fluxo;
- avisa **piora e melhora**;
- confirmação humana no CCO;
- sensor barato e rotativo.

**Viabilidade.**
- Hardware aberto já usado por uma Defesa Civil brasileira (Niterói/UFF).
- Estações da Codesal e do Cemaden já existentes.
- Referências: Blatten (monitorar e avisar a tempo salva vidas) e BGS/Munnar (monitoramento barato, solar, com telemetria celular).
- Quem implementa: Semit (plataforma e CCO), Codesal (limites e fiscais), Nupdecs, UFBA/IFBA, Hub do Subúrbio.
- Modelo B2G: implantação mais assinatura por ponto monitorado (SaaS + HaaS).

| Custo estimado do piloto (estimativa da equipe) | R$ |
|---|---|
| Plataforma, app do fiscal e integração ao CCO (6 meses) | 100.000 a 200.000 |
| 30 nós táticos, R$ 300 a 900 cada | 9.000 a 27.000 |
| 2 gateways LoRa em prédios municipais ou torres de sirene | 16.000 a 30.000 |
| Instalação e treinamento de fiscais e Nupdec | 20.000 a 40.000 |
| **Total** | **cerca de 145.000 a 297.000** |

Para comparar: uma única contenção em Castelo Branco custou quase R$ 900 mil.

**Piloto.**
- dez/2026 a jan/2027: escolha dos pontos com a Codesal e definição dos limites;
- fev a mar/2027: instalação e treinamento;
- abr a jun/2027: modo sombra na Operação Chuva;
- jul/2027: avaliação.

**Impactos e escala.**

| Métrica | Meta do piloto (estimativa da equipe, a validar no piloto) |
|---|---|
| Tempo entre a mudança no solo e a informação na tela da Codesal | De dias (próxima vistoria) para minutos |
| Medições de trinca feitas manualmente nos pontos do piloto | 80% a menos |
| Mudanças de estado comunicadas, de piora e de melhora | 100% registradas e notificadas |
| Leituras recebidas no prazo | Acima de 95% |
| Ocorrências encerradas com base em aviso de melhora | Medir a linha de base no piloto |

Escala: novos pontos entram só com cadastro (o formato da leitura já traz o identificador do sensor). Depois, as 14 áreas com sirene, todas as áreas mapeadas e outras capitais. Os módulos de diagnóstico e solução entram como evolução.

**Demonstração.** Ver seção 4.

---

## 4. MVP para as próximas horas

**Status (02h40):** pronto em [prototipo/index.html](../prototipo/index.html). Veja o roteiro da demo em [plano-implementacao.md](plano-implementacao.md). Sem maquete nem sensores reais, por decisão da equipe.

Pitches às 5h. O núcleo do mensageiro cabe em umas 2 horas.

**Obrigatório**
1. **Recebimento automático**: um simulador de sensor (dados 100% sintéticos) envia leituras com identificador do sensor, horário e valor. O back-end recebe, grava e associa ao ponto.
2. **Estado por ponto**: normal, atenção ou crítico, conforme limites configuráveis.
3. **Painel do CCO**: mapa com os pontos (São Tomé de Paripe e Curralinho), última leitura, gráfico histórico e **linha do tempo de mudanças**.
4. **Aviso de piora e de melhora**: "Ponto A, São Tomé de Paripe, 10h02: trinca +0,8 mm/h, normal → atenção" e, depois, "10h10: atenção → normal, situação estabilizada".
5. **Crítico com confirmação**: pré-alerta e botão "confirmar". Depois do clique aparece "alerta enviado: Codesal, Guarda Civil, Transalvador, Samu, moradores".
6. Dados **continuam lá** depois de atualizar a página.

**Desejável**
- Mensagem real no Telegram para o celular do jurado.
- Tela pública do morador.

**Roteiro da demo (1 minuto)**
1. Painel com os pontos em normal.
2. O sensor do ponto A manda leituras, a trinca abre e o estado vai para atenção, com aviso.
3. Continua abrindo, vira crítico, aparece o pré-alerta, e o operador confirma.
4. Equipe "troca a lona", as leituras estabilizam e chega o **aviso de melhora**: crítico → atenção → normal.
5. Fechamento: "Hoje esse acompanhamento é feito à mão. Com o Encosta Viva, a prefeitura fica sabendo na hora quando piora e quando melhora."

**Stack.** Uma página HTML com JavaScript puro e Leaflet opcional, partindo do visual do painel SoloGuard (branch `front`). O Fator de Segurança e o Random Forest daquele código ficaram de fora. Valores e limites da demo são ilustrativos.

---

## 5. Pendências

1. **Nome:** Encosta Viva (decidido pelo João às 02h20).
2. **Piloto:** São Tomé de Paripe, com Curralinho como segunda área (decidido).
3. Nomes completos, cursos e instituições para o slide 1.
4. Fontes no slide para os números de Salvador.
