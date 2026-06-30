# ADR-003: Estrutura de Módulos do Backend

## Status

Accepted

## Data

2026-06-10

## Contexto

O backend será desenvolvido utilizando Node.js, TypeScript, Fastify, Sequelize e SQLite.

Precisamos definir uma organização de pastas e módulos que facilite manutenção, escalabilidade e separação de responsabilidades.

## Decisão

Adotar arquitetura por domínio (feature-based).

<pre class="overflow-visible! px-0!" data-start="489" data-end="670"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="h-full w-full border-radius-3xl bg-token-bg-elevated-secondary corner-superellipse/1.1 overflow-clip rounded-3xl lxnfua_clipPathFallback"><div class="pointer-events-none absolute end-1.5 top-1 z-2 md:end-2 md:top-1"></div><div class="relative"><div class="pe-11 pt-3"><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span>src/</span><br/><span>├── modules/</span><br/><span>│   ├── auth/</span><br/><span>│   └── tasks/</span><br/><span>│</span><br/><span>├── shared/</span><br/><span>│   ├── database/</span><br/><span>│   ├── middlewares/</span><br/><span>│   ├── errors/</span><br/><span>│   └── utils/</span><br/><span>│</span><br/><span>├── routes/</span><br/><span>├── app.ts</span><br/><span>└── server.ts</span></code></pre></div></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></pre>

Cada domínio conterá:

<pre class="overflow-visible! px-0!" data-start="695" data-end="806"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="h-full w-full border-radius-3xl bg-token-bg-elevated-secondary corner-superellipse/1.1 overflow-clip rounded-3xl lxnfua_clipPathFallback"><div class="pointer-events-none absolute end-1.5 top-1 z-2 md:end-2 md:top-1"></div><div class="relative"><div class="pe-11 pt-3"><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span>tasks/</span><br/><span>├── controller.ts</span><br/><span>├── service.ts</span><br/><span>├── repository.ts</span><br/><span>├── schemas.ts</span><br/><span>├── routes.ts</span><br/><span>└── model.ts</span></code></pre></div></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></pre>

## Alternativas Consideradas

| Alternativa                     | Motivo de descarte                       |
| ------------------------------- | ---------------------------------------- |
| Arquitetura por camadas globais | Cresce mal conforme surgem novos módulos |
| MVC tradicional                 | Forte acoplamento entre domínios         |

## Consequências

### Positivas

- Alta modularidade
- Fácil escalabilidade
- Melhor organização por negócio

### Negativas

- Mais arquivos inicialmente
