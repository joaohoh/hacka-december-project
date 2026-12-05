# Plano de implementação: do agora ao pitch

> **Substituído por [plano-final.md](plano-final.md)** às 02h35. Use aquele para o passo a passo. Este arquivo continua valendo para o plano B e as perguntas da banca.

Criado em 05/12/2026 às 02h05 (horário de Salvador). As apresentações começam às **5h**. Temos menos de 3 horas, então o plano protege o que a banca avalia: **pitch claro + protótipo que funciona ao vivo**. Escopo de referência: [ideia-maxima.md](ideia-maxima.md), o Encosta Viva como mensageiro que avisa piora e melhora.

## Decisões já tomadas (João, 02h20)

- Nome **Encosta Viva** e piloto **São Tomé de Paripe** (Curralinho como segunda área).
- Pitch de **5 minutos**. A banca deve ser flexível nas perguntas.
- **Sem maquete e sem sensores reais**: dados 100% sintéticos, só para a apresentação visual. Hardware real é evolução.
- Nomes completos, cursos e instituições entram no slide 1 no final.
- **O protótipo já está pronto** em [prototipo/index.html](../prototipo/index.html), feito a partir do visual do painel do Daniel (branch `front`). O trabalho de dev agora é ajustar e ensaiar, não construir do zero.

## Regras do jogo

1. **Congelar o escopo agora.** Nada de diagnóstico de causa, IA preditiva ou mapa de ocupação. Isso aparece só no slide "próximos passos".
2. **Demo antes de beleza.** Primeiro o fluxo funcionando de ponta a ponta, depois o visual.
3. **Tudo roda offline.** O Wi-Fi do evento não é confiável às 5h.
4. **Às 04h15 o código congela.** Depois disso, só ensaio.
5. **Plano B gravado.** Às 04h15 a demo é gravada em vídeo.

## Papéis

Os nomes vêm dos arquivos do repositório. Ajustem conforme quem está na sala.

| Papel | Quem (sugestão) | Entrega |
|---|---|---|
| **Dev painel** (front-end) | Daniel, autor do painel SoloGuard que serviu de base | Revisa e ajusta o visual do protótipo pronto, testa no notebook da apresentação |
| **Dev demo** | João | Opera a demo no pitch, ajusta textos e cenário do simulador, grava o vídeo de backup |
| **Slides e narrativa** | Kawan, autor do roteiro de apresentação | Deck de 9 slides e o texto falado |
| **Conteúdo, números e banca** | Adaime, autor do diagnóstico de Salvador | Fontes dos números, respostas para a banca, revisão dos slides |

Se a equipe tiver menos gente, junte "Slides" com "Conteúdo" e "Dev dados" com "Dev painel".

## Linha do tempo

| Horário | Fase | O que acontece | Pronto quando |
|---|---|---|---|
| **02h05 – 02h20** | 0. Alinhamento | Todos leem o PDF de 5 min. Decidem nome (Encosta Viva?), piloto (São Tomé de Paripe?) e o tempo de pitch permitido (perguntar à organização). Cada um assume seu papel. | Decisões anotadas no README |
| **02h20 – 03h20** | 1. Construção em paralelo | Dev: abrir o protótipo pronto, rodar o roteiro da demo, ajustar textos e visual. Slides: estrutura dos 9 slides com texto. Conteúdo: confere números e fontes e escreve as respostas da banca. | Painel abre e mostra os pontos; deck com todos os títulos e textos |
| **03h20 – 03h30** | Checkpoint 1 | Rodar o fluxo da demo uma vez, mesmo feio. Se algo travar, cortar a tela do morador e o mapa (o esquemático offline já funciona). | Fluxo normal → atenção → crítico → confirmar → normal roda |
| **03h30 – 04h15** | 2. Acabamento | Dev: acabamento do visual e prints do painel para os slides. Slides: visual, prints do painel, diagrama do fluxo. Conteúdo: roteiro falado cronometrado. | Demo bonita; deck com prints reais |
| **04h15 – 04h25** | Congelamento | Último commit e push. Gravar vídeo da demo (OBS ou Win+Alt+R no Windows). Exportar slides em PDF. Copiar tudo num pendrive. | Vídeo, PDF dos slides e código em 2 lugares |
| **04h25 – 04h50** | 3. Ensaio | No mínimo 2 ensaios cronometrados com a demo ao vivo, mais 1 rodada de perguntas da banca. | Pitch dentro do tempo, sem travar |
| **04h50 – 05h00** | Prontidão | Notebook carregado, painel aberto em tela cheia, vídeo de backup aberto noutra aba, slides no primeiro slide. | Checklist final ok |

## Slides

**Ferramenta:** Google Slides. Os quatro editam ao mesmo tempo, funciona no navegador de qualquer notebook e exporta PDF para o plano B. Canva também serve se alguém já domina, mas não misturem as duas. Use um tema escuro simples com verde (combina com o evento) e no máximo 2 fontes. Frases curtas no slide: a fala carrega o resto.

**Roteiro de 9 slides (cerca de 5 minutos)**, cobrindo os 6 blocos obrigatórios do evento: identificação (slide 1), eixo e problema (2 e 3), solução (4 e 5), demonstração (6), viabilidade (7), impactos e escalabilidade (8).

| # | Slide (bloco do evento) | Conteúdo | Tempo |
|---|---|---|---|
| 1 | Identificação da equipe | Nome do projeto, frase "o mensageiro das encostas" e uma linha por integrante: **[nome completo] · [curso] · [instituição]**. Preencher antes das 03h20. | 0:15 |
| 2 | Eixo e problema | Eixos: resiliência climática + dados e cidade inteligente. 1,2 milhão de pessoas em risco e 4.933 vistorias em 2026. Reconhecer o que já existe: 15 PCDs-Geo, estágios de 80 e 150 mm em 72 h, classes R1–R4. Foto de encosta ocupada. | 0:30 |
| 3 | Problema: a informação não flui | Acompanhamento manual entre vistorias; sinais espalhados; melhora não comunicada. São Tomé de Paripe (MP-BA) e CCO abrindo em março. | 0:30 |
| 4 | Solução | Diagrama coletar → tratar → classificar → avisar (reaproveitem o do PDF). "Avisa quando piora e quando melhora." | 0:30 |
| 5 | Como funciona e o que é inovador | Sensor de trinca rotativo com compensação térmica (ESP32 + LoRa, gateways em prédios municipais e torres de sirene), estações existentes, app do fiscal; confirmação humana no CCO; aviso de melhora. | 0:30 |
| 6 | **Demonstração** | Trocar para o painel ao vivo (ver roteiro abaixo) | 1:15 |
| 7 | Viabilidade | Niterói/UFF já usa hardware aberto; quem implementa (Semit, Codesal, Hub do Subúrbio); custo do piloto de R$ 145 mil a 297 mil contra R$ 900 mil de uma contenção; modelo B2G | 0:40 |
| 8 | Impactos e escala | Piloto em São Tomé de Paripe com cronograma; métricas marcadas como estimativa da equipe (de dias para minutos, 80% menos medição manual, 100% das mudanças notificadas); escala para 14 áreas com sirene e outras capitais | 0:30 |
| 9 | Próximos passos e fechamento | Evoluções futuras (diagnóstico de causa, sugestão de solução, previsão). Frase final: "A prefeitura fica sabendo na hora quando uma encosta piora e quando melhora." | 0:20 |

Material pronto para copiar: [encosta-viva-5min.pdf](encosta-viva-5min.pdf) (textos e diagrama), [ideia-maxima.md](ideia-maxima.md) seções 2 e 3, e as fotos em [img/](img/). Os números ficam com a fonte em letra pequena no rodapé.

**Quem fala:** uma pessoa faz os slides 1 a 5, quem desenvolveu o painel opera a demo (slide 6), e uma terceira faz os slides 7 a 9 e responde às perguntas técnicas.

## Protótipo visual (pronto)

**Onde está:** [prototipo/index.html](../prototipo/index.html), uma página única em HTML e JavaScript puro, com dados 100% sintéticos. Detalhes e instruções em [prototipo/README.md](../prototipo/README.md).

**Como abrir:** dê duplo clique em `prototipo/index.html` (abre no navegador). Com internet, mostra o mapa real de Salvador. Sem internet, troca sozinho para um mapa esquemático em até 5 segundos. Todo o resto funciona offline.

**O que tem:**
- 5 pontos sintéticos (3 em São Tomé de Paripe e 2 no Curralinho) com classe legal R1–R4, além do CCO no mapa;
- estados normal, atenção e crítico por ponto, com limites ilustrativos de 0,5 e 1,5 mm/h, e estágio oficial da chuva com os limiares de 80 e 150 mm em 72 h;
- leitura bruta e compensada (compensação térmica) e gráfico com as faixas de limite;
- linha do tempo com **piora ▲** e **melhora ▼**;
- melhora só é confirmada depois de 3 leituras seguidas abaixo do limite, para evitar alarme falso;
- pré-alerta crítico com **Confirmar** ou **Descartar** e lista dos órgãos acionados (Codesal, Guarda Civil, Transalvador, Samu, SMS 40199);
- banner verde de "estabilizado";
- aba "Visão do morador" sem nota da rua;
- dados guardados no navegador, que continuam lá depois de atualizar a página.

**Controle da demo** (painel no canto inferior direito ou teclado):
- **P**: o ponto selecionado piora;
- **M**: melhora (lona trocada);
- **C**: chuva +40 mm;
- **Enter**: confirma o pré-alerta;
- **R**: reinicia;
- **H**: esconde o painel de controle, para a plateia não ver.

**Roteiro da demo (1 min 15 s):**
1. Antes de começar, pressione **R** e depois **H**. "Este é o painel que o CCO veria. Todos os pontos estão normais, e os dados são simulados."
2. Pressione **P**. Em cerca de 5 segundos o ponto A fica amarelo e o aviso aparece: "a prefeitura soube na hora, sem ninguém ir medir".
3. Em mais uns 10 segundos o ponto fica vermelho e abre o pré-alerta: "o sistema não dispara sirene sozinho; quem decide é a Defesa Civil". Clique em **Confirmar alerta** e mostre os órgãos acionados.
4. "A equipe trocou a lona." Pressione **M**. Em cerca de 15 segundos o ponto vai de crítico para atenção e depois normal, e chega o **aviso de melhora**: "e quando melhora, a prefeitura também fica sabendo e pode liberar a equipe".
5. Role até a linha do tempo, ou atualize a página: "tudo fica registrado".

**Evolução (fora da demo):** sensores reais (ESP32 + LoRa) enviando o mesmo formato de leitura `{sensor, horário, valor}` para um back-end. A troca do simulador pela leitura real não muda o painel.

## Plano B

| Se falhar | Fazemos |
|---|---|
| Protótipo travou | Pressione R para reiniciar ou recarregue a página. Se persistir, use o vídeo. |
| Wi-Fi caiu na hora | O protótipo troca sozinho para o mapa esquemático offline. Todo o resto funciona igual. |
| Notebook travou ou a demo deu erro ao vivo | Abrir o vídeo gravado às 04h15 e narrar por cima. |
| Projetor sem HDMI ou outro notebook | Slides em PDF e vídeo no pendrive; slides também no Google Slides online. |
| Estourou o tempo no ensaio | Encurtar os slides 3 e 5 (juntar em um) e o 7. Não cortar a demo. |

## Perguntas prováveis da banca

| Pergunta | Resposta curta |
|---|---|
| Isso não já existe na Codesal? | Existe parte: a Codesal e o Cemaden têm pluviômetros e 15 PCDs-Geo que medem chuva e umidade em pontos fixos. O acompanhamento das trincas entre vistorias é manual e a melhora não é comunicada. Nós automatizamos essa parte e juntamos tudo num aviso único para o CCO. |
| Quem define atenção e crítico? | A Codesal. O software aplica os limites dela, não inventa critério de risco. |
| E alarme falso? | O sensor filtra ruído na borda e compensa a dilatação térmica, e o crítico vira pré-alerta confirmado por uma pessoa no CCO. Nenhuma sirene toca sozinha. |
| Por que não sensores em todas as encostas? | Custo, furto e manutenção. O lote é rotativo: vai para onde a Codesal indicar e muda de lugar quando a encosta estabiliza. |
| Quanto custa? | Piloto de R$ 145 mil a 297 mil (estimativa da equipe), menos que uma contenção de R$ 900 mil. Sensor de R$ 300 a 900 por ponto. |
| Vocês preveem quando vai cair? | Não. Avisamos que mudou, para pior ou para melhor. Diagnóstico e previsão são próximos passos. |
| E a privacidade do morador? | Os dados são de pontos na encosta, não de pessoas. A tela pública não mostra nota da rua. |

## Checklist final (04h50)

- [ ] Nome e integrantes no slide 1
- [ ] Deck exportado em PDF, no pendrive e no Google Drive
- [ ] Protótipo testado no notebook da apresentação, com e sem Wi-Fi, incluindo o aviso de melhora
- [ ] Pressionar R e depois H antes de subir ao palco
- [ ] Botão "Reiniciar demo" testado
- [ ] Vídeo da demo gravado e aberto em outra aba
- [ ] Notebook na tomada, notificações desligadas, zoom do navegador ajustado ao projetor
- [ ] Pitch ensaiado duas vezes dentro do tempo
- [ ] Cada pessoa sabe sua parte e as respostas da banca
- [ ] Código com commit e push no GitHub (o README aponta para tudo)
