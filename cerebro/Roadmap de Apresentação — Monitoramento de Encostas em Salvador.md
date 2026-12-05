# Roadmap de Apresentação — Monitoramento de Encostas em Salvador

Dec 5, 2026 · @Kawan

## Visão geral

**Tese central:** a modificação antrópica altera a estabilidade do solo e predispõe a encosta ao deslizamento. Cortes de talude, aterros sem compactação, impermeabilização, esgoto infiltrado, retirada de vegetação e lixo nas encostas deixam o solo mais frágil. A chuva é apenas o **gatilho** — não é o objeto principal de estudo. Hoje o monitoramento em Salvador olha principalmente para a chuva; nosso sistema detecta a mudança acumulada pela ocupação.

**Escopo do que medimos:** o projeto visa **captar se o terreno analisado sofreu mudanças ao longo do tempo**, causadas principalmente por fatores antrópicos, e o quanto isso eleva o risco. **Não visa entender a causa dessas mudanças** (por que a ocupação ocorreu, motivações sociais, econômicas ou políticas). Detectamos *que* o terreno mudou e *quais alterações físicas* pesam no risco; não investigamos *por que* essas alterações aconteceram.

**Problema:** em áreas periféricas, a ocupação desordenada modifica o solo de formas que um alerta baseado só em chuva não captura. Duas encostas com a mesma declividade e a mesma chuva podem ter desfechos diferentes conforme a pressão antrópica.

**Solução:** um sistema que cruza topografia, erosão e ocupação ao longo do tempo, calcula o risco de cada área e o classifica em cinco níveis: seguro, risco leve, risco moderado, risco intenso ou risco iminente. A prefeitura recebe alertas e a indicação de **quais alterações físicas** mais pesam na área (para priorizar intervenção técnica) — sem pretender explicar a origem social da ocupação.

**Proposta de valor para a prefeitura:**

- Saber **quais mudanças antrópicas** deixaram a área mais frágil, não só **quando** pode cair.
- Priorizar obras, vistorias e remoções com base em dados.
- Aproveitar dados que já existem (MDT LiDAR, ortofotos, estações geotécnicas, drones da Codesal) em vez de exigir equipamento novo.

**Nome do projeto:** a definir pela equipe.

## Roteiro do pitch

O roteiro abaixo cabe em 5 minutos; ajustem os tempos se o hackathon der outro limite.

| # | Slide | Tempo | O que falar |
| --- | --- | --- | --- |
| 1 | Abertura | 0:20 | Uma imagem de encosta ocupada em Salvador e a pergunta: "por que a mesma chuva derruba uma encosta e não a outra?" |
| 2 | Problema | 0:40 | Salvador tem centenas de áreas de risco e todo ano a Operação Chuva faz milhares de vistorias. O alerta atual é guiado principalmente pela chuva; a ocupação que fragiliza o solo quase não é medida. |
| 3 | O que ninguém mede | 0:40 | Como a ocupação modifica o solo ao longo do tempo: cortes, aterros, impermeabilização, esgoto infiltrado, perda de vegetação, lixo. Detectamos a mudança; não investigamos por que ela ocorreu. |
| 4 | Nossa solução | 0:40 | Sistema que cruza topografia, erosão e ocupação no tempo, classifica cada área em cinco níveis (seguro → iminente) e aponta quais alterações físicas mais pesam. |
| 5 | Como funciona | 0:40 | Fluxo: coleta de dados → suscetibilidade natural (SN) + Índice de Pressão Antrópica (IPA) → nível de risco → alerta e fatores físicos dominantes. Chuva só como gatilho no topo da escala. |
| 6 | Demo | 1:00 | Duas encostas com a mesma declividade; a que mais mudou pela ocupação sobe na escala de risco. Mostrar o fator físico dominante do IPA e a intervenção técnica sugerida. |
| 7 | Dados reais | 0:20 | MDT LiDAR e ortofotos públicas da prefeitura, satélites Sentinel, Censo 2022, histórico da Codesal. |
| 8 | Impacto e próximos passos | 0:30 | Indicação de qual intervenção técnica ataca a alteração física dominante; piloto em uma comunidade com histórico de deslizamento. |
| 9 | Fechamento | 0:10 | Frase-síntese: "Detectamos se o terreno mudou pela ocupação. Não explicamos por que mudou — medimos o efeito na estabilidade." |

Divisão sugerida: uma pessoa conduz problema e solução, outra apresenta a demo, uma terceira responde perguntas técnicas.

## MVP no hackathon

O MVP prova a tese em uma tela: a mesma condição natural gera riscos diferentes conforme a ocupação. Tudo roda localmente com dados preparados, sem depender de internet nem de dados em tempo real.

### Funcionalidades

| # | Funcionalidade | O que demonstra | Prioridade |
| --- | --- | --- | --- |
| 1 | Mapa com as áreas coloridas por nível (seguro → iminente) | Visão geral da cidade | Obrigatória |
| 2 | Ficha da área: nota natural, IPA, alterações físicas que mais pesam e intervenção técnica sugerida | Quais mudanças elevam o risco | Obrigatória |
| 3 | Simulador de chuva acumulada em 72h | Gatilho secundário: sobe quem já está frágil pela ocupação | Obrigatória |
| 4 | Comparador lado a lado de duas encostas parecidas | A tese central: ocupação muda a estabilidade | Obrigatória |
| 5 | Painel de alertas da prefeitura (horário, área, nível, ação recomendada) | O fluxo do alerta | Obrigatória |
| 6 | Antes e depois da ocupação (ortofoto antiga × imagem atual) | A expansão desordenada | Desejável |
| 7 | Relatório da área em PDF | A entrega para a prefeitura | Desejável |

### Roteiro da demo (1 minuto)

Os valores abaixo são de exemplo; troquem pelos dados preparados pela equipe.

1. Abrir o mapa: as 5 áreas aparecem coloridas conforme SN + IPA (seguro a intenso).
2. Clicar numa área do Subúrbio: a ficha mostra IPA alto, com esgoto e cortes de talude como fatores principais.
3. Abrir o comparador: duas encostas com a mesma declividade, uma com IPA 0,3 e outra com 0,8 — níveis diferentes sem mudar a chuva.
4. Subir a chuva para 120 mm: a encosta ocupada sobe para iminente; a outra permanece em leve ou moderado.
5. O alerta aparece no painel da prefeitura com a intervenção recomendada.

### Stack e estrutura

Streamlit com streamlit-folium para o mapa, Pandas e GeoPandas para os dados, Plotly para os gráficos da ficha. As áreas ficam num GeoJSON e os indicadores num CSV.

```
projeto/
├── app.py              # telas: mapa, ficha, comparador, alertas
├── risco.py            # cálculo de SN, IPA, nível e intervenção
├── dados/
│   ├── areas.geojson   # polígonos das áreas escolhidas
│   └── indicadores.csv # valores de cada indicador por área
└── README.md
```

### Cronograma

1. **Primeiros 10% do tempo:** escolher as áreas (incluindo uma com pouca ocupação como controle) e preencher o CSV de indicadores.
2. **Até 40%:** `risco.py` funcionando e testado com as 5 áreas.
3. **Até 70%:** mapa, ficha e comparador no Streamlit.
4. **Até 85%:** simulador de chuva e painel de alertas.
5. **Últimos 15%:** congelar o código, gravar vídeo da demo e ensaiar o pitch.

### Divisão por papel

- **Dados/geo:** escolher as áreas, desenhar os polígonos e preencher os indicadores.
- **Back-end:** `risco.py`, regras de nível e de intervenção.
- **Front-end:** telas do Streamlit e simulador.
- **Pitch:** slides, narrativa, vídeo da demo e ensaio.

### Pronto quando

- As 5 funcionalidades obrigatórias funcionam sem internet.
- O roteiro da demo roda em menos de 1 minuto sem travar.
- Toda área mostra por que tem aquele nível, não só a cor.

## Modelo de risco

O risco de cada área combina duas notas de 0 a 1. O núcleo da avaliação é a **pressão antrópica** sobre a estabilidade do solo; a chuva entra só como gatilho secundário no topo da escala. Os pesos abaixo são um ponto de partida para o protótipo; na implantação seriam calibrados com o histórico de ocorrências da Codesal.

### Camada 1 — Pressão antrópica (núcleo)

Indicadores que medem como a ocupação altera a estabilidade:

| Indicador | Peso | O que indica | Como ler (exemplos) | Fonte |
| --- | --- | --- | --- | --- |
| Densidade de construções | 0,25 | Carga e impermeabilização | % de área edificada, dens. de construções/ha | Ortofotos, CDGV da prefeitura |
| Crescimento da ocupação no tempo | 0,20 | Expansão desordenada recente | Δ cobertura construída entre anos | Ortofotos antigas × satélite atual |
| Perda de vegetação (NDVI) | 0,20 | Menos proteção e mais erosão | Δ NDVI, % de desmate | Sentinel-2 |
| Falta de esgoto e drenagem | 0,20 | Infiltração que satura o solo | % sem rede, densidade de lançamentos | Censo 2022 (IBGE) |
| Relevo alterado (cortes e aterros) | 0,15 | Talude artificial e solo solto | Volume/altura de corte, Δ MDT no tempo | MDT 2017 × levantamento recente |

Opcional no protótipo: resíduos em encosta (peso extra + erosão), se houver dado preparado.

Esses indicadores formam o **Índice de Pressão Antrópica (IPA)** de 0 a 1: quanto maior, mais a ocupação já comprometeu a estabilidade.

### Camada 2 — Suscetibilidade natural (base do terreno)

O que a encosta já era, antes da ocupação:

- Declividade (graus ou %)
- Tipo de solo / geologia (coesão, permeabilidade)
- Forma do talude (altura, comprimento, concavidade)
- Histórico de rupturas na área (Codesal) — âncora de validação

Isso vira o **SN** (0–1). Segurança não é só IPA: um solo frágil + IPA médio já é crítico.

### Camada 3 — Gatilhos ao vivo (secundários)

Não são a tese, mas entram na decisão de alerta:

- Chuva acumulada (ex.: 72 h) e intensidade
- Umidade do solo em profundidade
- Poropressão / nível freático
- Deslocamento / inclinação (inclinômetro, InSAR, extensômetro)

### Risco base

```latex
R = 0{,}5 \cdot SN + 0{,}5 \cdot IPA
```

### Classificação de segurança (cinco níveis)

| Nível | Faixa de \(R\) | Cor no mapa | Leitura | Ação sugerida |
| --- | --- | --- | --- | --- |
| **Seguro** | \(R < 0{,}20\) | Verde | Pouca suscetibilidade e pouca pressão antrópica | Relatório de monitoramento rotineiro |
| **Risco leve** | \(0{,}20 \le R < 0{,}40\) | Amarelo | Ocupação começa a pressionar, ainda controlável | Planejamento e vistoria programada |
| **Risco moderado** | \(0{,}40 \le R < 0{,}60\) | Laranja | Solo já fragilizado pela ocupação | Prioridade de obra / intervenção do fator dominante do IPA |
| **Risco intenso** | \(0{,}60 \le R < 0{,}80\) | Vermelho | Alta predisposição antrópica | Vistoria urgente + contenção/saneamento |
| **Risco iminente** | \(R \ge 0{,}80\) **ou** gatilho crítico* | Roxo / alerta | Ruptura possível em curto prazo | Alerta imediato à Codesal e aos moradores |

\*Gatilho crítico (secundário): chuva acumulada alta **e** \(R\) já em risco intenso; ou deslocamento/inclinação detectado. A chuva **não** define sozinha o nível — só sobe quem já está frágil pela ocupação.

As faixas são ponto de partida do protótipo; na implantação calibram com o histórico da Codesal.

### Diagnóstico por área (alteração física, não causa social)

O fator de maior peso no IPA indica **qual mudança física** mais eleva o risco e sugere intervenção técnica. Isso não explica *por que* a ocupação ou o corte ocorreram — só *o que* mudou no terreno:

- Esgoto/drenagem → saneamento
- Perda de vegetação → reflorestamento
- Cortes/aterros → contenção
- Densidade/crescimento → contenção de ocupação / vistoria urbanística
- Lixo → coleta

## Fontes de dados

A maior parte do que o sistema precisa já é pública ou já pertence à prefeitura.

| Dado | Fonte | Acesso |
| --- | --- | --- |
| Relevo (MDT, de LiDAR, 2017) | [Mapeamento Cartográfico de Salvador](https://cartografia.salvador.ba.gov.br/wp-content/uploads/2025/08/Metadado_MDT_Por_Folha.pdf) | Público, citar a prefeitura, uso não comercial |
| Ortofotos | [Mapeamento Cartográfico de Salvador](https://cartografia.salvador.ba.gov.br/wp-content/uploads/2025/08/Metadado_Ortoimagens_-_Formato_JPG-Verso_20.pdf) | Público |
| Imagens de drone das áreas de risco | Codesal | Parceria ou Lei de Acesso à Informação |
| Sensores no solo (estações geotécnicas) | [Codesal](https://www.bahianoticias.com.br/noticia/259582-salvador-ganha-estacoes-geotecnicas-para-monitoramento-de-areas-de-risco) | Parceria |
| Movimento do solo (InSAR) | Sentinel-1 (Copernicus) | Gratuito |
| Vegetação e ocupação recente | Sentinel-2 (Copernicus) | Gratuito |
| Esgoto, drenagem, comunidades urbanas | Censo 2022 (IBGE) | Gratuito |
| Chuva | Cemaden e Codesal | Gratuito |
| Histórico de deslizamentos | Codesal (relatórios anuais) | Público em parte |

## Implantação pós-hackathon

O projeto só avança de fase quando passa pelo portão anterior; prazos ficam para definir com a prefeitura.

&#91;embedded content: implantação · 4 fases, 3 portões&#93;

A fase 1 é o que entregamos no hackathon. O portão mais importante é o segundo: o mapa precisa apontar como risco alto as áreas onde já houve deslizamento.

## Perguntas prováveis da banca

| Pergunta | Resposta |
| --- | --- |
| De onde vêm os dados? | MDT e ortofotos públicos da prefeitura, satélites Sentinel gratuitos, Censo 2022 e dados da Codesal. Nada exige equipamento novo no início. |
| Como vocês validam a previsão? | Comparando o mapa de risco com o histórico de deslizamentos da Codesal: as áreas onde já houve ocorrência devem sair com risco alto (intenso ou iminente). |
| Os pesos não são arbitrários? | No protótipo, sim, e dizemos isso. Na implantação eles seriam calibrados com o histórico, por exemplo com um modelo de Random Forest. |
| O que muda em relação ao que a Codesal já faz? | A Codesal alerta principalmente por chuva. Nós detectamos mudanças antrópicas no terreno ao longo do tempo e indicamos quais alterações físicas mais elevam o risco. |
| Vocês explicam por que a encosta foi ocupada? | Não. O escopo é captar se o terreno mudou (principalmente por causas antrópicas) e o efeito disso na estabilidade. Não investigamos a origem social, econômica ou política dessas mudanças. |
| Por que a chuva não é o foco? | Porque a chuva é o gatilho. O que diferencia duas encostas sob a mesma chuva é a mudança antrópica no solo. É essa mudança que detectamos. |
| O alerta chega a tempo? | Risco iminente vai direto para a Codesal e para os moradores; seguro, leve e moderado viram planejamento; intenso pede vistoria urgente. |
| Quanto custa? | O núcleo usa dados gratuitos e software livre. O custo maior é integração com os sistemas da prefeitura e, se quiserem, sensores em áreas críticas. |
| E a privacidade dos moradores? | Trabalhamos com dados de área (setor, encosta), não de pessoas ou imóveis individuais. |

## Checklist final

- [ ] Nome do projeto definido e no primeiro slide
- [ ] Demo roda do início ao fim sem internet
- [ ] Vídeo da demo gravado como plano B
- [ ] Pitch ensaiado e cronometrado dentro do limite
- [ ] Fontes citadas no slide de dados (incluindo a prefeitura como fonte do MDT)
- [ ] Cada membro sabe responder as perguntas da banca
- [ ] Repositório no GitHub com README
