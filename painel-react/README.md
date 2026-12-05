# Painel do CCO em React · Encosta Viva

Versão em React do painel de demonstração. **Para usar no pitch, abra `dist/index.html` com duplo clique.** É um arquivo único, com tudo embutido (React, mapa, estilos): não precisa de servidor, de instalação nem de internet. Os dados são 100% sintéticos.

Com internet, o mapa real de Salvador aparece (base escura da Esri). Sem internet, o painel troca sozinho para o mapa esquemático em até 5 segundos.

## Como é a tela

- **Mapa em tela cheia**, no estilo de um mapa de navegação. Cada ponto aparece com a cor do seu estado: verde (normal), âmbar (atenção) e vermelho pulsante (crítico). O rótulo do ponto aparece quando ele sai do normal.
- **Clique num ponto** e abre a **barra lateral** com as informações técnicas: estado, abertura agora, gráfico com leitura bruta e compensada, temperatura, limites, bateria, sinal LoRa, gateway, última leitura, última vistoria e o histórico daquele ponto. **Esc** ou × fecha.
- **À esquerda**, sobre o mapa: contagem de pontos por estado, situação de cada área e o painel de **avisos à prefeitura**, com filtros e exportação em CSV.
- **No topo**: estágio oficial da chuva, tempo de resposta do operador e leituras recebidas. Uma faixa fina muda de cor com o pior estado.
- **Aba "Rede de sensores"**: tabela dos sensores, gateways e o registro de decisões do operador (quem confirmou cada pré-alerta e em quantos segundos).

**Não há tela do cidadão.** O software informa a prefeitura; avisar a população (sirene, SMS 40199) é atribuição da prefeitura e da Defesa Civil depois da confirmação no CCO.

## Teclas

| Tecla | Efeito |
|---|---|
| P | O ponto selecionado piora: atenção em cerca de 5 s, crítico cerca de 10 s depois, com pré-alerta |
| Enter | Confirma o pré-alerta |
| M | Melhora (lona trocada): volta a normal em cerca de 19 s, com aviso verde |
| C | Chuva +40 mm (estágios de 80 e 150 mm) |
| R | Reinicia a demonstração |
| G | Troca entre mapa real e esquemático |
| Esc | Fecha a barra lateral |
| H | Esconde ou mostra o painel de controle |

## Para desenvolver

```powershell
cd painel-react
npm install
npm run dev
```

`npm run build` gera de novo o `dist/index.html`. O código está em `src/`: `engine.js` (coletar, tratar, classificar e avisar) e `App.jsx` (telas).
