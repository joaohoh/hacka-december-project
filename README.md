# Encosta Viva

O mensageiro das encostas de Salvador. O sistema coleta automaticamente medições do solo (sensores de trinca e inclinação, estações existentes, registros de campo), trata os dados e avisa a Codesal e o CCO da prefeitura **sempre que uma encosta muda de estado, para pior ou para melhor**.

Projeto da equipe 17 no Smart City Hack UNIFACS (04 a 05/12/2026). Desafio: "Como tornar Salvador mais inteligente e resiliente?".

## Comece por aqui

| Arquivo | Para quê |
|---|---|
| [docs/encosta-viva-5min.pdf](docs/encosta-viva-5min.pdf) | A ideia em 5 minutos de leitura |
| [docs/ideia-maxima.md](docs/ideia-maxima.md) | Versão consolidada e oficial: escopo, funcionamento, pitch, MVP e pendências |
| [docs/plano-implementacao.md](docs/plano-implementacao.md) | Plano até o pitch das 5h: fases, papéis, slides, protótipo, plano B e checklist |
| [CLAUDE.md](CLAUDE.md) | Instruções para as IAs que ajudam no desenvolvimento |

## Estrutura

```
.
├── README.md                     este índice
├── CLAUDE.md                     regras e escopo para as IAs
└── docs/
    ├── ideia-maxima.md           versão oficial da solução
    ├── encosta-viva-5min.pdf     resumo para leitura rápida
    ├── plano-implementacao.md    plano até o pitch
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
