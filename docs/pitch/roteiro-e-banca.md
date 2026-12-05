# Pitch do Encosta Viva: roteiro, banca e instruções para a equipe

Material da apresentação de 5 minutos (05/12/2026, 05h00). Siga junto com [plano-final.md](../plano-final.md).

## Arquivos

| Arquivo | Para quê |
|---|---|
| [encosta-viva-pitch.pptx](encosta-viva-pitch.pptx) | Deck editável de 9 slides, com as falas nas **notas do apresentador** |
| [encosta-viva-pitch.pdf](encosta-viva-pitch.pdf) | Reserva para projetar se o PowerPoint ou o Google Slides falharem (sem notas) |
| [prints/](prints/) | Prints do painel em alta resolução (normal, atenção, pré-alerta, confirmado, melhora, rede de sensores) |
| [../../painel-react/dist/index.html](../../painel-react/dist/index.html) | O painel ao vivo (versão React, principal) |
| [../../prototipo/index.html](../../prototipo/index.html) | Painel em HTML puro, reserva se o React der problema |

**Para editar no Google Slides:** no Drive, Novo → Upload de arquivo → `encosta-viva-pitch.pptx` → abrir com Google Apresentações. As notas vêm junto. Fontes: Calibri.

**Para apresentar no PowerPoint:** F5 inicia; Alt+F5 abre o modo apresentador, com as notas na tela do notebook.

## O que falta preencher (etapa 13)

Slide 1: troque `[sobrenome]`, `[curso]` e `[instituição]` de cada integrante pelo nome completo, curso e instituição. **É obrigatório no regulamento.** Depois reexporte o PDF (Arquivo → Fazer download → PDF no Google Slides; Arquivo → Exportar → PDF no PowerPoint) e substitua o PDF no pendrive.

## Quem fala

| Parte | Slides | Tempo | Quem |
|---|---|---|---|
| Abertura, problema e solução | 1 a 5 | 0:00–2:15 | Pessoa 1 (sugestão: Kawan) |
| Demonstração ao vivo | 6 | 2:15–3:30 | João, operando o painel |
| Viabilidade, impacto e fechamento | 7 a 9 | 3:30–5:00 | Pessoa 3 (sugestão: Adaime) |
| Perguntas técnicas | — | depois | Daniel e João (painel e dados); Adaime (números e Codesal) |

A fala completa de cada slide está nas notas do apresentador do .pptx.

## Roteiro da demo (slide 6, 1 min 15 s)

Antes de subir: `painel-react/dist/index.html` aberto **numa só aba**, tela cheia (F11), já com **R** e depois **H** apertados. Troque entre slides e painel com Alt+Tab.

1. "Este é o mapa que o CCO veria. Cinco pontos em São Tomé de Paripe e no Curralinho, todos verdes. Os dados são simulados."
2. **P.** A barra lateral abre com os dados técnicos do ponto A, e em uns 5 s ele fica amarelo: "A prefeitura soube na hora, sem ninguém ir medir."
3. Em mais uns 10 s ele fica vermelho e abre o pré-alerta: "O sistema não dispara nada sozinho. Quem decide é a prefeitura." Clique **Confirmar alerta** (ou Enter) e mostre os órgãos informados.
4. "A equipe trocou a lona." **M.** Em uns 15 s o ponto volta a verde e chega o aviso de melhora: "E quando melhora, a prefeitura também fica sabendo e pode liberar a equipe."
5. Mostre o painel de avisos à esquerda: "Tudo fica registrado." Se sobrar tempo, abra a aba **Rede de sensores**: "Aqui a Codesal vê bateria, sinal e quem confirmou cada alerta."

Clicar em qualquer ponto do mapa abre a barra lateral com os dados técnicos; **Esc** fecha. Se o mapa real aparecer com erro, aperte **G** para trocar pelo esquemático. Se travar: **R** e recomece. Se não voltar, abra o vídeo de reserva e narre por cima.

Tempos medidos no teste automático: atenção em 3 a 5 s, crítico cerca de 10 s depois, volta a normal cerca de 19 s depois do M.

## Perguntas prováveis da banca

| Pergunta | Resposta curta (até 30 s) | Quem |
|---|---|---|
| Isso já não existe na Codesal? | Existe parte: pluviômetros e 15 PCDs-Geo medem chuva e umidade em pontos fixos. O acompanhamento das trincas entre vistorias é manual e a melhora não é comunicada. Nós automatizamos essa parte e juntamos tudo num aviso único para o CCO. | Adaime |
| Quem define atenção e crítico? | A Codesal. O software aplica os limites dela; não inventa critério de risco. Os valores da demo são ilustrativos. | Adaime |
| E o alarme falso? | O sensor filtra ruído e desconta a dilatação do calor. A melhora só é confirmada com leituras seguidas abaixo do limite. E o crítico é um pré-alerta que uma pessoa confirma. Nenhuma sirene toca sozinha. | João |
| Por que não sensor em todas as encostas? | Custo, furto e manutenção. O lote é rotativo: vai para onde a Codesal indicar e muda quando a encosta estabiliza. | Daniel |
| Quanto custa? | Piloto de R$ 145 mil a 297 mil (estimativa da equipe). Uma única contenção em Castelo Branco custou quase R$ 900 mil. Sensor de R$ 300 a 900 por ponto. | Adaime |
| Vocês preveem quando vai cair? | Não. Avisamos que mudou, para pior ou para melhor. Diagnóstico e previsão são próximos passos, usando o histórico que o sistema acumula. | João |
| Como o sensor se comunica? | ESP32 com rádio LoRa homologado pela Anatel, para gateways em prédios municipais e torres de sirene da Codesal. Não depende de 4G na encosta. | Daniel |
| Os dados da demo são reais? | Não, são sintéticos, para mostrar o fluxo. No piloto, a leitura real entra no mesmo formato e o painel não muda. | João |
| E a privacidade do morador? | Os dados são de pontos na encosta, não de pessoas. O painel é só da prefeitura; não há tela pública com nota de rua ou imóvel. | Adaime |
| E o aviso aos moradores? | O software informa a prefeitura. Avisar a população (sirene, SMS 40199) continua sendo decisão e canal da prefeitura e da Defesa Civil, depois da confirmação no CCO. | João |
| Quem paga e quem opera? | A prefeitura, no modelo B2G: implantação mais assinatura por ponto. Semit opera a plataforma no CCO; a Codesal define limites e usa o app do fiscal. | Adaime |
| Por que São Tomé de Paripe? | O MP-BA recomendou em outubro retirar 50 famílias e pediu monitoramento diário nas chuvas, que é o trabalho manual que automatizamos. E fica perto do CCO. | Kawan |

## Instruções para as etapas da equipe

**Etapa 3 · teste no notebook do palco (Daniel).** Copie as pastas `painel-react/dist/` e `prototipo/` (inteira, com a subpasta `vendor/`). Dê duplo clique em `painel-react/dist/index.html`. Rode o roteiro da demo com Wi-Fi e de novo com o Wi-Fi desligado: o mapa deve virar esquemático em até 5 s. Ajuste o zoom do navegador (Ctrl + / Ctrl −) para o painel caber na tela do projetor. Pronto quando o roteiro roda inteiro nos dois casos.

**Etapa 9 · vídeo de reserva (João).** No notebook do palco: abra o painel, aperte R e H, espere 5 s. Comece a gravar com Win+Alt+R (Xbox Game Bar; se não abrir, use o OBS ou a Ferramenta de Captura em modo vídeo, Win+Shift+R). Siga o roteiro da demo até a linha do tempo e pare com Win+Alt+R. O vídeo fica em Vídeos\Capturas. Assista uma vez e copie para o pendrive e para o Drive. Pronto quando o vídeo de cerca de 1 min 15 s abre nos dois lugares.

**Etapa 10 · exportação (Kawan).** Exporte o deck final em PDF. No pendrive e numa pasta do Drive: o PDF, o .pptx, o vídeo e a pasta `prototipo/`.

**Etapa 11 · ensaios (todos).** Cronômetro no celular. Ensaio completo com a demo ao vivo e as trocas de quem fala. Meta: entre 4 min 40 s e 5 min. Se passar, encurte as falas dos slides 3, 5 e 7; nunca corte a demo.

**Etapa 12 · banca (Adaime).** Leia 5 perguntas da tabela acima, sorteadas. Cada resposta em até 30 s, pelo dono indicado.

**Etapa 14 · checklist de saída.** Está no fim de [plano-final.md](../plano-final.md#checklist-de-saída-04h50).
