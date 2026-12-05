# Encosta Viva

O mensageiro das encostas de Salvador. O sistema coleta automaticamente medições do solo (sensores de trinca e inclinação, estações existentes, registros de campo), trata os dados e avisa a Codesal e o CCO da prefeitura **sempre que uma encosta muda de estado, para pior ou para melhor**.

Projeto da equipe 17 no Smart City Hack UNIFACS (04 a 05/12/2026). Desafio: "Como tornar Salvador mais inteligente e resiliente?".

## Comece por aqui

| Arquivo | Para quê |
|---|---|
| [painel-react/dist/index.html](painel-react/dist/index.html) | **Painel do CCO em React, versão principal da demo** (duplo clique; instruções em [painel-react/README.md](painel-react/README.md)) |
| [prototipo/index.html](prototipo/index.html) | Protótipo do painel em HTML puro, reserva (duplo clique para abrir; instruções em [prototipo/README.md](prototipo/README.md)) |
| [docs/plano-final.md](docs/plano-final.md) | **Plano final passo a passo até o pitch das 5h** (uma etapa por vez) |
| [docs/pitch/encosta-viva-pitch.pptx](docs/pitch/encosta-viva-pitch.pptx) | **Deck do pitch** (9 slides, falas nas notas); reserva em PDF e roteiro, banca e instruções em [docs/pitch/](docs/pitch/roteiro-e-banca.md) |
| [docs/encosta-viva-5min.pdf](docs/encosta-viva-5min.pdf) | A ideia em 5 minutos de leitura |
| [docs/ideia-maxima.md](docs/ideia-maxima.md) | Versão consolidada e oficial: escopo, funcionamento, pitch, MVP e pendências |
| [docs/plano-implementacao.md](docs/plano-implementacao.md) | Plano anterior: perguntas da banca, plano B e detalhes do protótipo |
| [CLAUDE.md](CLAUDE.md) | Instruções para as IAs que ajudam no desenvolvimento |

## Estrutura

```
.
├── README.md                     este índice
├── CLAUDE.md                     regras e escopo para as IAs
├── painel-react/                 painel do CCO em React (abrir dist/index.html)
├── prototipo/                    painel em HTML puro, reserva (index.html + README)
└── docs/
    ├── ideia-maxima.md           versão oficial da solução
    ├── encosta-viva-5min.pdf     resumo para leitura rápida
    ├── plano-final.md            passo a passo até o pitch
    ├── pitch/                    deck (.pptx e .pdf), prints e roteiro com perguntas da banca
    ├── plano-implementacao.md    plano anterior (banca e plano B)
    ├── referencias.md            desafio, estrutura do pitch e referências internacionais
    ├── referencias-salvador-codesal.md   Codesal, Cemaden, SGB, marco legal
    ├── referencias-niteroi-uff-sensores.md   caso Niterói/UFF e custos de sensores
    ├── contexto-imagens.md       slides do evento e quadros da equipe, transcritos
    ├── img/                      fotos dos slides e quadros
    ├── propostas/                propostas originais de cada integrante (histórico)
    │   ├── adaime.md
    │   ├── daniel-sologuard.md
    │   ├── chatgpt-mvp.md
    │   └── kawan-roadmap-apresentacao.md
    └── fonte/
        └── encosta-viva-5min.html   fonte do PDF (edite e reimprima)
```

Para regenerar o PDF depois de editar o HTML (Windows, com Edge):

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --no-pdf-header-footer --print-to-pdf="docs\encosta-viva-5min.pdf" "file:///$((Resolve-Path docs\fonte\encosta-viva-5min.html) -replace '\\','/')"
```
