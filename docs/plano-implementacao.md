# Plano de implementação: do agora ao pitch

Criado em 05/12/2026 às 02h05 (horário de Salvador). As apresentações começam às **5h**. Temos menos de 3 horas, então o plano protege o que a banca avalia: **pitch claro + protótipo que funciona ao vivo**. Escopo de referência: [ideia-maxima.md](ideia-maxima.md), o Encosta Viva como mensageiro que avisa piora e melhora.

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
| **Dev painel** (front-end) | Daniel, que já montou painel com Leaflet no SoloGuard | Painel do CCO com mapa, estados, linha do tempo e avisos |
| **Dev dados/simulação** (back-end e, se der, ESP32) | João | Simulador de leituras, lógica de estados e, opcional, ESP32 enviando dados |
| **Slides e narrativa** | Kawan, autor do roteiro de apresentação | Deck de 9 slides e o texto falado |
| **Conteúdo, números e banca** | Adaime, autor do diagnóstico de Salvador | Fontes dos números, respostas para a banca, revisão dos slides |

Se a equipe tiver menos gente, junte "Slides" com "Conteúdo" e "Dev dados" com "Dev painel".

## Linha do tempo

| Horário | Fase | O que acontece | Pronto quando |
|---|---|---|---|
| **02h05 – 02h20** | 0. Alinhamento | Todos leem o PDF de 5 min. Decidem nome (Encosta Viva?), piloto (São Tomé de Paripe?) e o tempo de pitch permitido (perguntar à organização). Cada um assume seu papel. | Decisões anotadas no README |
| **02h20 – 03h20** | 1. Construção em paralelo | Dev: esqueleto do painel e simulador (ver seção Protótipo). Slides: estrutura dos 9 slides com texto. Conteúdo: confere números e fontes e escreve as respostas da banca. | Painel abre e mostra os pontos; deck com todos os títulos e textos |
| **03h20 – 03h30** | Checkpoint 1 | Rodar o fluxo da demo uma vez, mesmo feio. Se não funcionar, cortar o opcional (ESP32, tela do morador). | Fluxo normal → atenção → crítico → confirmar → normal roda |
| **03h30 – 04h15** | 2. Acabamento | Dev: visual, textos dos avisos, opcional ESP32 ou Telegram. Slides: visual, prints do painel, diagrama do fluxo. Conteúdo: roteiro falado cronometrado. | Demo bonita; deck com prints reais |
| **04h15 – 04h25** | Congelamento | Último commit e push. Gravar vídeo da demo (OBS ou Win+Alt+R no Windows). Exportar slides em PDF. Copiar tudo num pendrive. | Vídeo, PDF dos slides e código em 2 lugares |
| **04h25 – 04h50** | 3. Ensaio | No mínimo 2 ensaios cronometrados com a demo ao vivo, mais 1 rodada de perguntas da banca. | Pitch dentro do tempo, sem travar |
| **04h50 – 05h00** | Prontidão | Notebook carregado, painel aberto em tela cheia, vídeo de backup aberto noutra aba, slides no primeiro slide. | Checklist final ok |

## Slides

**Ferramenta:** Google Slides. Os quatro editam ao mesmo tempo, funciona no navegador de qualquer notebook e exporta PDF para o plano B. Canva também serve se alguém já domina, mas não misturem as duas. Use um tema escuro simples com verde (combina com o evento) e no máximo 2 fontes. Frases curtas no slide: a fala carrega o resto.

**Roteiro de 9 slides (cerca de 5 minutos)**, seguindo a estrutura exigida pelo evento:

| # | Slide (bloco do evento) | Conteúdo | Tempo |
|---|---|---|---|
| 1 | Identificação da equipe | Nome "Encosta Viva", frase "o mensageiro das encostas", integrantes com nome completo, cursos, UNIFACS | 0:15 |
| 2 | Eixo e problema | Eixos: resiliência climática + dados e cidade inteligente. 1,2 milhão de pessoas em risco e 4.933 vistorias em 2026. Foto de encosta ocupada. | 0:30 |
| 3 | Problema: a informação não flui | Acompanhamento manual entre vistorias; sinais espalhados; melhora não comunicada. São Tomé de Paripe (MP-BA) e CCO abrindo em março. | 0:30 |
| 4 | Solução | Diagrama coletar → tratar → classificar → avisar (reaproveitem o do PDF). "Avisa quando piora e quando melhora." | 0:30 |
| 5 | Como funciona e o que é inovador | Sensor de trinca rotativo (ESP32 + LoRa, torres de sirene), estações existentes, app do fiscal; confirmação humana no CCO; aviso de melhora. | 0:30 |
| 6 | **Demonstração** | Trocar para o painel ao vivo (ver roteiro abaixo) | 1:15 |
| 7 | Viabilidade | Niterói/UFF já usa hardware aberto; quem implementa (Semit, Codesal, Hub do Subúrbio); custo do piloto de R$ 145 mil a 297 mil contra R$ 900 mil de uma contenção; modelo B2G | 0:40 |
| 8 | Impactos e escala | Piloto em São Tomé de Paripe com cronograma; métricas (de dias para minutos, 80% menos medição manual, 100% das mudanças notificadas); escala para 14 áreas com sirene e outras capitais | 0:30 |
| 9 | Próximos passos e fechamento | Evoluções futuras (diagnóstico de causa, sugestão de solução, previsão). Frase final: "A prefeitura fica sabendo na hora quando uma encosta piora e quando melhora." | 0:20 |

Material pronto para copiar: [encosta-viva-5min.pdf](encosta-viva-5min.pdf) (textos e diagrama), [ideia-maxima.md](ideia-maxima.md) seções 2 e 3, e as fotos em [img/](img/). Os números ficam com a fonte em letra pequena no rodapé.

**Quem fala:** uma pessoa faz os slides 1 a 5, quem desenvolveu o painel opera a demo (slide 6), e uma terceira faz os slides 7 a 9 e responde às perguntas técnicas.

## Protótipo visual

### Decisão: uma página web única, com dados simulados

Um único `prototipo/index.html` com JavaScript puro. Não tem build, não depende de servidor e abre com duplo clique. É o caminho mais curto até algo bonito e confiável. Se o código do SoloGuard (Python + Leaflet) estiver na máquina do Daniel, reaproveitem o mapa e o estilo dele.

**Telas e elementos (na ordem de prioridade):**
1. **Cabeçalho do CCO:** "Encosta Viva · Centro de Controle de Operações · Salvador" com relógio.
2. **Mapa** com 4 a 6 pontos (3 em São Tomé de Paripe e 2 no Curralinho), cada um como um círculo colorido: verde normal, amarelo atenção, vermelho crítico.
   - Leaflet com tiles do OpenStreetMap fica bonito, mas precisa de internet.
   - **Para rodar offline**, baixem antes `leaflet.js` e `leaflet.css` para a pasta e usem uma imagem estática do mapa da região como fundo. Outra opção é desenhar os pontos sobre um print do mapa.
3. **Painel lateral do ponto:** nome, área, estado atual, última leitura (abertura da trinca em mm) e um mini gráfico das últimas leituras (Chart.js local ou SVG simples).
4. **Linha do tempo de avisos:** "10h02 · Ponto A · São Tomé de Paripe · trinca +0,8 mm/h · normal → atenção". Pioras com seta vermelha e melhoras com seta verde.
5. **Pré-alerta crítico:** um modal vermelho com o botão **"Confirmar alerta"**. Depois do clique aparece "Alerta enviado: Codesal ✓ Guarda Civil ✓ Transalvador ✓ Samu ✓ SMS 40199 ✓".
6. **Aviso de melhora:** um banner verde "Ponto A estabilizado: crítico → atenção → normal", com o gráfico mostrando a curva achatando.
7. *(Desejável)* Aba "Morador" com o estágio do bairro, a última vistoria, "situação estabilizada" e o abrigo mais próximo, sem nota da rua.

**Lógica mínima:**
- Cada ponto tem uma referência e limites de exemplo: atenção a partir de +0,5 mm/h e crítico a partir de +1,5 mm/h. Na tela, deixem escrito "limites definidos pela Codesal".
- Um simulador gera leituras a cada 2 segundos. Os botões **"Simular piora"** e **"Simular melhora (lona trocada)"** controlam a tendência. Assim quem opera a demo controla o ritmo e nada depende da sorte.
- Todo aviso é guardado em `localStorage`, para continuar visível depois de atualizar a página (critério de sucesso do chatgpt-mvp.md).
- Um botão "Reiniciar demo", escondido num canto, limpa tudo.

**Roteiro da demo (1 min 15 s):**
1. "Este é o painel que o CCO veria. Todos os pontos estão normais."
2. Clicar em "Simular piora" no ponto A. O ponto fica amarelo e o aviso aparece: "a prefeitura soube na hora, sem ninguém ir medir".
3. A trinca continua abrindo e o ponto fica vermelho. Aparece o pré-alerta: "o sistema não dispara sirene sozinho; quem decide é a Defesa Civil". Clicar em **Confirmar** e mostrar os órgãos acionados.
4. "A equipe trocou a lona." Clicar em "Simular melhora". O ponto vai de vermelho a amarelo a verde e chega o **aviso de melhora**: "e quando melhora, a prefeitura também fica sabendo e pode liberar a equipe".
5. Atualizar a página: "os dados ficam registrados".

### Opcional: ESP32 de verdade (só se o painel estiver pronto às 03h20)

Se alguém tiver ESP32 com MPU-6050 (ou só o ESP32 com um potenciômetro simulando a trinca):
- O ESP32 faz `POST` do JSON `{sensor, horario, valor}` para um servidor Python mínimo (Flask, uns 20 linhas) no notebook, pela mesma rede ou pelo hotspot do celular.
- O painel consulta `GET /leituras` a cada 2 segundos em vez do simulador.
- Mantenham o simulador como fallback com um interruptor "Fonte: simulador / sensor". **Se o ESP32 falhar no ensaio das 04h25, a demo vai com o simulador, sem discussão.**
- A maquete (caixa com terra e o sensor preso numa "trinca" de papelão) só entra se já estiver montada às 03h30.

### Opcional: aviso no celular do jurado

Com um bot do Telegram (BotFather), o servidor manda a mensagem do aviso. Isso precisa de internet: se o Wi-Fi falhar, mostre a mensagem no painel e siga em frente.

## Plano B

| Se falhar | Fazemos |
|---|---|
| Painel não ficou pronto às 03h20 | Cortar para o essencial: lista de pontos + linha do tempo + botões de piora e melhora, sem mapa. O fluxo de mensagens é o que importa. |
| Wi-Fi caiu na hora | Tudo é local (HTML, Leaflet baixado, imagem do mapa). Telegram vira "mensagem mostrada no painel". |
| Notebook travou ou a demo deu erro ao vivo | Abrir o vídeo gravado às 04h15 e narrar por cima. |
| Projetor sem HDMI ou outro notebook | Slides em PDF e vídeo no pendrive; slides também no Google Slides online. |
| ESP32 não conecta | Interruptor para "simulador" e seguir. |
| Estourou o tempo no ensaio | Encurtar os slides 3 e 5 (juntar em um) e o 7. Não cortar a demo. |

## Perguntas prováveis da banca

| Pergunta | Resposta curta |
|---|---|
| Isso não já existe na Codesal? | A Codesal mede chuva e umidade em estações fixas. O acompanhamento das trincas entre vistorias é manual e a melhora não é comunicada. Nós automatizamos essa parte e juntamos tudo num aviso único para o CCO. |
| Quem define atenção e crítico? | A Codesal. O software aplica os limites dela, não inventa critério de risco. |
| E alarme falso? | O sensor filtra ruído na borda, e o crítico vira pré-alerta confirmado por uma pessoa no CCO. Nenhuma sirene toca sozinha. |
| Por que não sensores em todas as encostas? | Custo, furto e manutenção. O lote é rotativo: vai para onde a Codesal indicar e muda de lugar quando a encosta estabiliza. |
| Quanto custa? | Piloto de R$ 145 mil a 297 mil (estimativa da equipe), menos que uma contenção de R$ 900 mil. Sensor de R$ 300 a 900 por ponto. |
| Vocês preveem quando vai cair? | Não. Avisamos que mudou, para pior ou para melhor. Diagnóstico e previsão são próximos passos. |
| E a privacidade do morador? | Os dados são de pontos na encosta, não de pessoas. A tela pública não mostra nota da rua. |

## Checklist final (04h50)

- [ ] Nome e integrantes no slide 1
- [ ] Deck exportado em PDF, no pendrive e no Google Drive
- [ ] Painel abre offline e roda o fluxo completo, incluindo o aviso de melhora
- [ ] Botão "Reiniciar demo" testado
- [ ] Vídeo da demo gravado e aberto em outra aba
- [ ] Notebook na tomada, notificações desligadas, zoom do navegador ajustado ao projetor
- [ ] Pitch ensaiado duas vezes dentro do tempo
- [ ] Cada pessoa sabe sua parte e as respostas da banca
- [ ] Código com commit e push no GitHub (o README aponta para tudo)
