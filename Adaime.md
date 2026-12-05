# Adaime.md — Contexto Unificado e Visão Consolidada do Projeto

> **Propósito deste documento**: Servir como fonte única de verdade para alinhar todos os integrantes da equipe e todas as Inteligências Artificiais utilizadas no **Hackathon Smart Cities (UNIFACS — Salvador/BA)**. Leia este arquivo antes de propor novas ideias, gerar telas, escrever código ou montar o roteiro da apresentação.

---

## 1. Diagnóstico Real de Salvador (Como funciona hoje e onde está a brecha)

### O que a Prefeitura de Salvador (`CODESAL` / `CEMADEC`) já faz
Salvador não parte do zero. O município já conta com infraestrutura consolidada:
- **Mapeamento base**: Mais de **433 áreas de risco** catalogadas no Plano Diretor de Encostas (PDE), além de bases públicas de solo e suscetibilidade do Serviço Geológico do Brasil (`SGB/CPRM`) e do sistema municipal (`GeoSalvador`).
- **Rede de monitoramento climático e de solo**: **114 estações ativas** integradas ao Centro de Monitoramento e Alerta da Defesa Civil (`CEMADEC`), sendo **81 pluviômetros automáticos** (medem chuva em tempo real) e **15 estações geotécnicas (`PCDs-Geo`)** em parceria com o `CEMADEN` (medem umidade do solo em pontos selecionados).
- **Protocolo de chuva e resposta**: Gatilhos operacionais de **80 mm acumulados em 72h** (Estado de Atenção) e **150 mm em 72h** (Estado de Alerta), plataforma preditiva de chuva (`GeoRisk`), sirenes comunitárias instaladas nos morros, atendimento telefônico **199** (`SGDC`) e voos pontuais de drone para projetos de obras (`PAE`).

### As 3 falhas reais que nosso projeto resolve
1. **Diagnósticos estáticos**: O mapeamento físico do terreno envelhece rápido, enquanto novas construções irregulares, cortes no barranco e sobrecargas surgem toda semana sem atualização contínua da gravidade real de cada área.
2. **Cegueira em tempo seco (deslizamentos sem chuva)**: Quando não está chovendo, os painéis de chuva ficam "verdes" e o sistema atual opera de forma reativa (espera o morador ligar para o 199). Porém, em Salvador ocorrem deslizamentos em pleno sol causados por ação humana:
   - Vazamentos ocultos de água ou esgoto (da Embasa ou ligações clandestinas) saturando o solo por dentro;
   - Cortes irregulares na base do talude (retirando a sustentação do morro);
   - Sobrecarga no topo (novas lajes irregulares, acúmulo de lixo e entulho);
   - Plantio inadequado (como bananeiras, de raízes rasas que retêm água) e **lonas/geomantas rasgadas** que acumulam bolsões de água em vez de proteger o solo.
3. **Falta de priorização dinâmica e padronização na vistoria manual**: A vistoria presencial dos técnicos da Defesa Civil **não pode ser extinta** e continua obrigatória quando chove. Hoje, porém, falta uma fila inteligente que diga qual encosta piorou mais desde a última chuva e um registro rápido que elimine a subjetividade do "olhômetro" entre fiscais diferentes.

---

## 2. Essência do Quadro Branco da Equipe e Modelo de Negócio (`B2G`)

- **Filosofia Central**: *"Não vamos modificar o meio ambiente com obras pesadas em todo lugar, mas agir de acordo com ele com inteligência preventiva."*
- **Escopo Geográfico**: Cobrir **todas as 433+ áreas de risco mapeadas de Salvador** de forma dinâmica, utilizando o **Curralinho** como **Área-Piloto demonstrativa** (por retratar com fidelidade a encosta íngreme com adensamento vertical de construções irregulares e pressão antrópica constante).
- **Modelo de Negócio (`B2G` — Venda para o Poder Público)**:
  - Cliente: Prefeitura de Salvador (`CODESAL`, `CCO` — Centro de Controle Operacional e secretarias de manutenção/infraestrutura).
  - **Balança de Custo**: O custo de prevenção digital somado a um lote enxuto de sensores táticos reutilizáveis é uma fração mínima comparado ao prejuízo humano, social, de auxílio-moradia e de obras emergenciais após um deslizamento.
  - **Validação Real no Brasil**: A viabilidade técnica e jurídica de sensores abertos de baixo custo no setor público já foi comprovada pelo projeto **PDPA (Prefeitura de Niterói + UFF)**, que substituiu estações importadas caríssimas por dispositivos acessíveis integrados à Defesa Civil local.

---

## 3. Arquitetura da Solução Proposta (Funil Dinâmico de 3 Camadas)

Em vez de espalhar milhares de câmeras fixas ou sensores caros em toda a cidade (o que inviabilizaria o orçamento e geraria volume massivo de dados), o sistema funciona como um **funil inteligente em 3 camadas**:

### Camada 1 — Vigilância Contínua de Toda Salvador (`Custo R$ 0` de hardware fixo)
- Um motor de tratamento e cruzamento de dados com apoio de IA (**`ETL com IA`**) acompanha as 433+ áreas mapeadas o ano inteiro (com ou sem chuva), cruzando apenas **fontes públicas reais e dados do próprio sistema**:
  - Mapa de tipos de solo e suscetibilidade (`SGB/GeoSalvador`, dando peso maior a solos críticos como argilas expansivas tipo *massapê*);
  - Chuvas em tempo real (`CEMADEN` / `INMET`);
  - Imagens aéreas e de satélite periódicas (usadas para detectar **perda de vegetação e expansão de novas construções** na borda dos morros ao longo dos meses);
  - Histórico das vistorias de campo e avisos comunitários registrados na própria plataforma.

### Camada 2 — Fila Dinâmica de Vistoria (`R1–R4 Vivo`) + App de Bolso do Fiscal
- **Classificação Legal + Índice de Piora**: O sistema respeita as 4 faixas oficiais exigidas por lei federal (**R1 Baixo, R2 Médio, R3 Alto, R4 Muito Alto**), mas adiciona dentro delas um **Índice Interno de Piora / Prioridade** (ex.: queda de 80% para 60% de integridade). Esse índice cai **mesmo sem chuva** quando há registro de vazamento, corte novo ou lona rasgada.
- **Uso em Campo (Celular na Mão)**: O fiscal da CODESAL recebe a lista ordenada de qual encosta precisa de visita primeiro. Na rua — debaixo de chuva, à noite e muitas vezes sem sinal de internet — ele usa uma tela simples que **funciona sem internet (Offline-First)** com **3 botões grandes** (sem precisar digitar textos longos na tela molhada) e apoio visual da câmera para registrar as patologias encontradas e atualizar o sistema assim que recuperar sinal.
- **Disparo de Reparo Rápido**: Ao detectar causas humanas tratáveis, o painel já organiza ordens de serviço preventivas (troca de lona, limpeza de canaleta/bueiro, ofício formal para a Embasa estancar vazamento).

### Camada 3 — Sensor Portátil e Reutilizável de Rachadura + Pré-Alerta ao CCO
- **Lote Tático Rotativo (`100–200` unidades)**: A Prefeitura mantém um estoque enxuto e reutilizável de sensores abertos de baixo custo (no modelo validado pela UFF/Niterói, usando microcontrolador como `ESP32` e rádio de longo alcance `LoRa`).
- **Como funciona na prática**: Quando uma encosta entra em piora crítica e aguarda intervenção, o fiscal instala o aparelho **somente naquele ponto crítico** (de dia e acompanhado por um líder comunitário local — `NUPDEC`). Após a solução ou estabilização do risco, o sensor é recolhido e realocado para outra encosta da fila.
- **O que o sensor mede de verdade**: Em vez de espetar uma estaca rasa na terra fofa, o dispositivo funciona como um **Medidor Portátil de Abertura de Rachadura (Fissurômetro)** — uma espécie de "trena eletrônica" presa atravessando uma fenda já existente em muro, escadaria ou topo do barranco, medindo se a rachadura está abrindo em milímetros por hora.
- **Design Seguro e Conectividade**: Caixa laranja padrão Defesa Civil (**sem câmera, sem microfone e sem placa solar externa** para evitar sombra, furto e risco de ser confundida com equipamento policial em áreas conflagradas), alimentada por bateria interna de longa duração. Envia pacotes minúsculos de dados (poucos bytes) via rádio `LoRa` para as **torres de sirenes que a CODESAL já tem no alto dos morros**.
- **Pré-Alerta e Validação Humana**: Se a rachadura acelerar além do limite seguro, o sensor dispara um **Pré-Alerta Vermelho imediato no plantão 24h do CCO**. O operador humano confirma o cenário e aciona em **1 clique** o alerta oficial de evacuação (evitando pânico por alarme falso).

---

## 4. Separação Estratégica de Telas (Prefeitura vs. Morador)

Um mesmo dado precisa ser exibido de forma diferente para quem decide a obra e para quem mora na encosta:

1. **Visão Fechada da Prefeitura (`CCO / Defesa Civil / Secretarias`)**:
   - Mapa vivo de Salvador (com zoom no piloto do Curralinho);
   - Fila dinâmica de vistorias (`R1–R4` + Índice de Piora);
   - Telemetria em tempo real dos sensores de rachadura + botão de confirmação do alerta de emergência;
   - Painel de ações rápidas (ofícios para Embasa, manutenção de lonas e drenagem).
   - *Benefício jurídico*: Gera registro rastreável de que a Prefeitura monitora e age com critério técnico, protegendo o gestor público.

2. **Visão Pública Comunitária (`Transparência Inteligente`)**:
   - **O que mostra**: O estágio oficial de atenção/alerta do bairro, a **data da última vistoria realizada**, quais **serviços de manutenção já foram solicitados** (ex.: *"reparo de vazamento / troca de lona em andamento"*), o **endereço do ponto de abrigo seguro mais próximo** e um botão simples para o morador reportar vazamento, entulho ou lona rasgada.
   - **O que NÃO mostra**: Não publica notas percentuais de risco da rua (como *"55% de segurança"*), evitando desvalorizar os imóveis das famílias, causar medo de remoção e evitar rejeição política da compra pela Prefeitura.

---

## 5. Regras de Ouro para Unificação das IAs ("O Que NÃO Fazer" e Por Quê)

Para que nenhuma IA da equipe gere contradições no código, no texto ou no pitch perante jurados técnicos, estas **8 regras são obrigatórias**:

1. **Proibido prometer *"quanto tempo a encosta aguenta antes de cair"***: Nenhum software prevê horas exatas até o desabamento sem furar o solo e testá-lo em laboratório. Use sempre o conceito de **prioridade de vistoria e índice de piora** dentro das classes `R1–R4`.
2. **Proibido afirmar que satélite gratuito enxerga cano furado no meio de becos**: Satélites gratuitos (`Sentinel`) enxergam quadrados de 10 a 20 metros, são bloqueados por nuvens (frequentes na época de chuva em Salvador) e não atravessam telhados. Satélite/aéreo serve apenas para ver perda de vegetação e novas casas na borda ao longo dos meses; vazamentos chegam pelo fiscal e pelos moradores.
3. **Proibido usar "estaca rasa de 30 cm" fincada na lama solta**: Os deslizamentos graves em Salvador rompem entre 2 e 5 metros de profundidade. Uma estaca rasa entorta com qualquer chuvinha (alarme falso) ou não percebe o movimento profundo a tempo. O sensor portátil deve medir **abertura de rachadura existente**.
4. **Proibido depender de integração automática com dados fechados da Embasa ou do `199` interno**: Essas bases não possuem API pública aberta e têm dados protegidos por sigilo e LGPD. O sistema deve rodar 100% com APIs abertas de chuva/mapas (`CEMADEN`, `SGB`, `GeoSalvador`) somadas aos **registros gerados dentro do próprio app** (enviando pedidos à Embasa em vez de depender da API dela).
5. **Proibido disparar evacuação ("Modo Pânico") 100% automático pelo sensor**: Por lei (Lei Federal 12.608/2012), evacuação é responsabilidade da Defesa Civil. Um sensor barato disparando sirene sozinho de madrugada por causa de um animal ou vento gera correria perigosa em escadarias escuras e destrói a confiança da comunidade. O sensor envia **Pré-Alerta ao CCO** e o plantonista libera em **1 clique**.
6. **Proibido usar câmeras fixas, equipamento com aparência policial ou placas solares visíveis nos becos**: Aumentam muito o custo, geram volume gigante de vídeo, sofrem sombra/furto e colocam o fiscal em risco físico em áreas conflagradas. O dispositivo deve ser discreto, laranja Defesa Civil, com bateria interna e instalado de dia junto a líderes comunitários (`NUPDEC`).
7. **Proibido expor nota que desvaloriza a rua no portal aberto ao público**: Publicar *"Rua X está com 55%"* faz o morador esconder rachaduras e boicotar o fiscal, além de fazer o Prefeito recusar o software por risco de processos judiciais. Separe sempre a tela técnica interna (CCO) da tela cidadã (Transparência Inteligente).
8. **Proibido inflar o protótipo com escopo impossível**: Não tente construir processamento bruto de satélite, modelo 3D complexo e hardware físico completo tudo ao mesmo tempo do zero. Para o Hackathon, o foco de execução são **3 telas integradas funcionando ao vivo**: (1) Painel do CCO (Salvador + Curralinho), (2) Tela de Bolso do Fiscal (3 toques, offline) e (3) Simulador do Sensor de Rachadura + Visão Pública do Morador.

---

## 6. Pontos em Aberto para Decisão Conjunta do Time

Antes de iniciar a codificação do protótipo na pasta `Hackathon`, a equipe deve bater o martelo sobre:
1. **Nome oficial do projeto/plataforma** (alinhado com a identidade visual que será apresentada).
2. **Stack única de desenvolvimento** do protótipo (ex.: `Next.js / React + Tailwind + mapa interativo` para rodar as 3 visões num único projeto web responsivo).
3. **Divisão de papéis e roteiro da demo ao vivo**: Quem apresenta o problema/negócio (`B2G`), quem opera o protótipo simulando o fluxo completo no Curralinho (tempo seco $\rightarrow$ registro de vazamento/trinca $\rightarrow$ queda da prioridade $\rightarrow$ sensor de rachadura acusando abertura $\rightarrow$ confirmação no CCO $\rightarrow$ aviso ao morador) e qual o prazo exato até a entrega final.
