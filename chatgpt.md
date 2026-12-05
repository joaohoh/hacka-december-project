# Monitoramento de encostas em Salvador — análise de escopo do MVP

**Recomendação para o hackathon:** representar um sensor de inclinação em um único ponto fictício e demonstrar como a Prefeitura de Salvador receberia, guardaria e visualizaria suas leituras. Com menos de cinco horas, o objetivo é responder a três perguntas em uma tela: **onde houve uma mudança, quando aconteceu e de quanto foi a variação?**

## Problema e oportunidade

Em encostas com moradias expostas, interessa à Defesa Civil de Salvador (Codesal) receber informações sobre mudanças locais, independentemente de sua possível origem natural ou antrópica. A proposta da equipe termina quando o aviso chega ao painel e fica registrado. A investigação da causa e a decisão sobre medidas posteriores cabem à Prefeitura.

Salvador já recebeu instrumentos de monitoramento. Em 2021, o Cemaden e a Codesal instalaram 15 plataformas para acompanhar chuva e umidade do solo. A cidade também participou de um projeto anterior com estações robotizadas para estudar movimentações em encostas. Esses registros documentam as iniciativas nas datas indicadas. O acesso a dados atuais precisaria ser confirmado em um eventual piloto. [Plataformas instaladas em Salvador — Cemaden, 2021](https://www.gov.br/cemaden/pt-br/assuntos/noticias-cemaden/cemaden-instala-plataformas-geotecnicas-em-salvador-para-ampliar-o-monitoramento-e-a-prevencao-de-deslizamentos-em-areas-urbanas) · [Nota técnica sobre as estações — Cemaden, 2022](https://www.gov.br/cemaden/pt-br/assuntos/notas-informativas/nota-informativa-cemaden-mcti-etrs-e-egs/)

A UFF também pesquisou sensores de baixo custo para acompanhar a movimentação do solo. Para este hackathon, a contribuição que a equipe pode demonstrar é como transformar uma leitura de campo em um registro que a Prefeitura consegue consultar. [Instrumentação de baixo custo — UFF](https://lammoc.uff.br/instrumentacao-de-baixo-custo/)

## Escolha da tecnologia

A recomendação é adotar **um sensor de inclinação MEMS** como referência conceitual. A leitura em graus permite explicar a medição, simular uma mudança e mostrar seu histórico em poucos segundos. O instrumento mede a inclinação do suporte naquele ponto. A interpretação geotécnica de uma mudança dependeria da instalação e da avaliação em campo. Por isso, o aviso deve dizer **“Mudança de inclinação detectada no ponto A”**. [Diretrizes de monitoramento de encostas — projeto SafeLand](https://www.ngi.no/globalassets/bilder/prosjekter/safeland/rapporter/d4.8.pdf)

Entre as alternativas levantadas, um fissurômetro ou extensômetro faria sentido se a pergunta fosse quanto variou a abertura de uma fissura específica. Emissão acústica, InSAR por satélite e fibra óptica distribuída exigiriam dedicar mais da apresentação à aquisição e interpretação dos sinais. Para o fluxo escolhido, basta uma grandeza compreensível. A escolha de uma rede como LoRaWAN para transmitir os dados pode ser avaliada durante um piloto. [Revisão de técnicas de monitoramento de encostas](https://doi.org/10.1007/S10346-022-02007-1)

## Até onde o MVP precisa funcionar?

Se o regulamento aceitar dados simulados, a medição física pode ser representada por uma sequência de três amostras. **O recebimento, a gravação e a exibição devem funcionar**, porque são justamente o que a proposta pretende demonstrar. Uma vez iniciada a sequência, as leituras devem chegar ao painel sem que alguém precise digitá-las ou encaminhá-las individualmente.

| Etapa | Dados e comportamento mínimo |
| --- | --- |
| Coleta simulada | Cada amostra leva o identificador do sensor, o horário da coleta e a inclinação em graus. |
| Recebimento e gravação | O aplicativo associa o sensor a um ponto previamente cadastrado, acrescenta o horário de recebimento e salva a leitura. |
| Exibição | Uma tela da Prefeitura mostra o nome do ponto, a última medição e as leituras anteriores. Quando ocorre a mudança prevista no cenário, surge um aviso com o horário e a variação observada. |

## Demonstração para a banca

O ponto fictício **Encosta A** envia a seguinte sequência. A primeira leitura serve como referência da demonstração.

| Horário da coleta | Inclinação simulada | Variação em relação à primeira leitura |
| --- | ---: | ---: |
| 10h00 | 2,0° | 0,0° |
| 10h01 | 2,0° | 0,0° |
| 10h02 | 2,8° | +0,8° |

Ao chegar a terceira leitura, o painel exibe **“Encosta A · 10h02 · Mudança de inclinação de +0,8° em relação à primeira leitura”**. Os números são ilustrativos. A definição de um limiar de risco exigiria validação geotécnica.

**Critério de sucesso:** o aviso aparece automaticamente, alguém da banca consegue identificar o ponto, o horário e a mudança, e as três leituras continuam visíveis depois de atualizar a página.

## Viabilidade, escala e modelo de negócio

- **Viabilidade.** A demonstração cabe em um computador e dispensa a compra de equipamentos. Em campo, importa estimar quanto custa manter um ponto produzindo leituras confiáveis por mês, incluindo sensor, instalação, comunicação, calibração e manutenção. A experiência do Cemaden com estações robotizadas mostra a importância desse custo recorrente. [Nota do Cemaden sobre manutenção e calibração](https://www.gov.br/cemaden/pt-br/assuntos/notas-informativas/nota-informativa-cemaden-mcti-etrs-e-egs/)
- **Escala.** Como cada leitura carrega o identificador do sensor, o mesmo formato permite receber informações de outros pontos. O hackathon pode demonstrar esse princípio com uma única encosta.
- **Modelo de negócio.** A Prefeitura seria a potencial contratante. A hipótese é oferecer implantação por ponto e manutenção periódica. O preço dependeria do custo real medido em um piloto.

## Distribuição do tempo

| Tempo sugerido | Resultado esperado |
| --- | --- |
| 30 minutos | Definir os três campos enviados pelo sensor, o ponto fictício e o exemplo que a banca vai ver. |
| Até 2 horas | Demonstrar a sequência automática, salvar o histórico e mostrar o aviso em uma tela. |
| 30 minutos | Testar o fluxo com alguém da equipe e confirmar que os dados permanecem depois de atualizar a página. |
| Tempo restante | Ensaiar a demonstração e explicar como um piloto avaliaria custo e utilidade para a Prefeitura. |
