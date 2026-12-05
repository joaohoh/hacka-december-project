# Protótipo · Painel do CCO do Encosta Viva

Página única (`index.html`) para a demonstração no pitch. Os **dados são 100% sintéticos**. Não precisa de instalação, build nem servidor.

## Como abrir

- **Mais simples:** duplo clique em `index.html`. Abre no navegador padrão.
- **Alternativa,** se o navegador bloquear algo em `file://`:

  ```powershell
  cd prototipo
  python -m http.server 8765
  ```

  e acesse http://localhost:8765

A biblioteca do mapa (Leaflet 1.9.4, licença BSD) vem junto na pasta `vendor/`, então a página abre sem internet e não trava em Wi-Fi lento. **Copie a pasta `prototipo/` inteira**, não só o `index.html`. Com internet, o mapa real de Salvador aparece (base escura da Esri, que funciona aberta direto do arquivo; o OpenStreetMap bloqueia esse uso). Sem internet, o painel troca sozinho para um **mapa esquemático offline** em até 5 segundos. Todo o resto funciona igual.

**Abra só uma aba do painel.** Duas abas abertas disputam o mesmo estado salvo no navegador.

## Controles da demonstração

| Tecla | Botão | Efeito |
|---|---|---|
| P | ▲ Simular piora | O ponto selecionado começa a piorar: normal → atenção (cerca de 5 s) → crítico (cerca de 15 s), abrindo o pré-alerta |
| Enter | Confirmar alerta | Operador confirma, e a tela mostra os órgãos acionados |
| M | ▼ Simular melhora | Lona trocada: crítico → atenção → normal (cerca de 15 s), com aviso de melhora |
| C | 🌧 Chuva +40 mm | Soma chuva em 72 h e muda o estágio oficial (80 mm atenção, 150 mm alerta) |
| R | ↺ Reiniciar | Volta tudo ao início |
| G | | Troca na mão entre o mapa real e o esquemático (use se o mapa real aparecer com erro) |
| H | | Esconde ou mostra o painel de controle |

A caixa de seleção do painel de controle escolhe qual ponto recebe piora ou melhora.

Proteções para o palco: Enter repetido não confirma o alerta duas vezes; depois de clicar num botão, Enter ou espaço não o acionam de novo; Ctrl+R, Ctrl+P e tecla segurada não disparam a demo.

## O que o painel mostra

- Mapa com 5 pontos (São Tomé de Paripe e Curralinho), coloridos pelo estado, e o CCO.
- Cartões dos pontos com a classe legal R1–R4.
- Ponto selecionado:
  - leitura compensada e leitura bruta;
  - temperatura usada na compensação térmica;
  - última vistoria;
  - gráfico com as faixas de atenção e crítico.
- Linha do tempo de avisos: piora ▲, melhora ▼, ações e informações.
- Pré-alerta crítico com confirmação humana (Lei 12.608/2012).
- Aba "Visão do morador": estágio do bairro, última vistoria, abrigo e botões para reportar. Não mostra nota da rua.

## Lógica (resumo)

1. **Coletar:** a cada 1,5 s cada ponto gera uma leitura sintética de velocidade de abertura da trinca (mm/h), com ruído e efeito da temperatura.
2. **Tratar:** desconta o efeito térmico e aplica média móvel curta.
3. **Classificar:** normal abaixo de 0,5 mm/h, atenção a partir de 0,5 e crítico a partir de 1,5. Os valores são ilustrativos ("definidos pela Codesal"). A melhora só é confirmada depois de 3 leituras seguidas abaixo do limite.
4. **Avisar:** toda mudança de estado gera aviso. O estado crítico vira pré-alerta e espera confirmação.

Os dados ficam no `localStorage` do navegador. Para limpar, use R.

## Origem

O visual (cores, cabeçalho, cartões e grade) parte do painel SoloGuard do Daniel (branch `front`). Ficaram de fora o Fator de Segurança, o Random Forest e as "ações autônomas", para seguir o escopo de mensageiro definido em [docs/ideia-maxima.md](../docs/ideia-maxima.md).
