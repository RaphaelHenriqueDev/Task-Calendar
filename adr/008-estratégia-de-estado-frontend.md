# ADR-008: Estratégia de Estado do Frontend

## Status

Accepted

## Data

2026-06-10

## Contexto

Precisamos definir onde os dados da aplicação serão armazenados.

## Decisão

Utilizar JavaScript puro.

### Estado Global

<pre class="overflow-visible! px-0!" data-start="4124" data-end="4196"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="relative h-full w-full border-radius-3xl bg-token-bg-elevated-secondary corner-superellipse/1.1 overflow-clip rounded-3xl lxnfua_clipPathFallback"><div class="pointer-events-none absolute inset-x-4 top-12 bottom-4"><div class="pointer-events-none sticky z-40 shrink-0 z-1!"><div class="sticky bg-token-border-light"></div></div></div><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class=""><div class="relative"><div class=""><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span class="ͼv">const</span><span></span><span class="ͼ11">appState</span><span></span><span class="ͼv">=</span><span> {</span><br/><span>  user: </span><span class="ͼy">null</span><span>,</span><br/><span>  token: </span><span class="ͼy">null</span><span>,</span><br/><span>  tasks: []</span><br/><span>};</span></code></pre></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></div></div></pre>

### Persistência

<pre class="overflow-visible! px-0!" data-start="4216" data-end="4240"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="h-full w-full border-radius-3xl bg-token-bg-elevated-secondary corner-superellipse/1.1 overflow-clip rounded-3xl lxnfua_clipPathFallback"><div class="pointer-events-none absolute end-1.5 top-1 z-2 md:end-2 md:top-1"></div><div class="relative"><div class="pe-11 pt-3"><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span>localStorage</span></code></pre></div></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></pre>

Armazenar:

- JWT
- Dados básicos do usuário

Não armazenar:

- Lista de tarefas
- Dados temporários

## Alternativas Consideradas

| Alternativa | Motivo                 |
| ----------- | ---------------------- |
| Redux       | Complexidade excessiva |
| Zustand     | Dependência extra      |

## Consequências

### Positivas

- Simplicidade
- Fácil manutenção

### Negativas

- Menos recursos avançados
