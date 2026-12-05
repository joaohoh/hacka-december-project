# Painel do CCO em React · Encosta Viva

Versão em React do painel de demonstração. **Para usar no pitch, abra `dist/index.html` com duplo clique.** É um arquivo único, com tudo embutido (React, mapa, estilos): não precisa de servidor, de instalação nem de internet. Os dados são 100% sintéticos.

Com internet, o mapa real de Salvador aparece (base escura da Esri). Sem internet, o painel troca sozinho para o mapa esquemático em até 5 segundos.

## O que tem a mais que o protótipo em HTML ([../prototipo/](../prototipo/))

- **Aba "Rede de sensores":** tabela dos sensores com bateria, sinal LoRa, temperatura, abertura e estado; gateways (escola municipal e torre de sirene); leituras recebidas e no prazo.
- **Registro de decisões do operador:** quem confirmou ou descartou cada pré-alerta, quando e em quantos segundos. O nome do operador é editável no painel de controle.
- **Indicador "Resposta do operador"** no topo: tempo do pré-alerta à confirmação.
- **Linha do tempo com filtros** (pioras, melhoras, ações, registros) e **exportação em CSV**.
- **Situação por área** (São Tomé de Paripe e Curralinho), com o pior estado de cada uma.
- **Gráfico com a leitura bruta** (tracejada) ao lado da compensada, para mostrar a compensação térmica.
- **Saúde do sensor** no ponto selecionado: bateria, sinal, última leitura e última mudança.

O comportamento da demo é o mesmo: os mesmos limites, a mesma lógica de piora e melhora e a confirmação humana.

## Teclas

| Tecla | Efeito |
|---|---|
| P | O ponto selecionado piora: atenção em cerca de 5 s, crítico cerca de 10 s depois, com pré-alerta |
| Enter | Confirma o pré-alerta |
| M | Melhora (lona trocada): volta a normal em cerca de 19 s, com aviso verde |
| C | Chuva +40 mm (estágios de 80 e 150 mm) |
| R | Reinicia a demonstração |
| G | Troca entre mapa real e esquemático |
| H | Esconde ou mostra o painel de controle |

## Para desenvolver

```powershell
cd painel-react
npm install
npm run dev
```

`npm run build` gera de novo o `dist/index.html`. O código está em `src/`: `engine.js` (coletar, tratar, classificar e avisar) e `App.jsx` (telas).
