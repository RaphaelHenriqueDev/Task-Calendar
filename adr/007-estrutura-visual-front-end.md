# ADR-007: Estrutura Visual do Frontend

## Status

Accepted

## Data

2026-06-10

## Contexto

Precisamos manter consistência visual sem utilizar frameworks.

## Decisão

Criar Design Tokens.

### Cores

<pre class="overflow-visible! px-0!" data-start="3470" data-end="3579"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="relative h-full w-full border-radius-3xl bg-token-bg-elevated-secondary corner-superellipse/1.1 overflow-clip rounded-3xl lxnfua_clipPathFallback"><div class="pointer-events-none absolute inset-x-4 top-12 bottom-4"><div class="pointer-events-none sticky z-40 shrink-0 z-1!"><div class="sticky bg-token-border-light"></div></div></div><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class=""><div class="relative"><div class=""><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span class="ͼ13">--primary</span><span>: </span><span class="ͼv">#</span><span>2563</span><span class="ͼ13">eb</span><span>;</span><br/><span class="ͼ13">--success</span><span>: </span><span class="ͼv">#</span><span>16</span><span class="ͼ13">a34a</span><span>;</span><br/><span class="ͼ13">--danger</span><span>: </span><span class="ͼv">#</span><span class="ͼ13">dc2626</span><span>;</span><br/><span class="ͼ13">--background</span><span>: </span><span class="ͼv">#</span><span class="ͼ13">ffffff</span><span>;</span><br/><span class="ͼ13">--text</span><span>: </span><span class="ͼv">#</span><span>111827;</span></code></pre></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></div></div></pre>

### Tipografia

<pre class="overflow-visible! px-0!" data-start="3597" data-end="3646"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="relative h-full w-full border-radius-3xl bg-token-bg-elevated-secondary corner-superellipse/1.1 overflow-clip rounded-3xl lxnfua_clipPathFallback"><div class="pointer-events-none absolute inset-x-4 top-12 bottom-4"><div class="pointer-events-none sticky z-40 shrink-0 z-1!"><div class="sticky bg-token-border-light"></div></div></div><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class=""><div class="relative"><div class=""><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span class="ͼ13">font-family</span><span>:</span><br/><span class="ͼ10">Inter</span><span>,</span><br/><span class="ͼ13">Arial</span><span>,</span><br/><span class="ͼ13">sans-serif</span><span>;</span></code></pre></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></div></div></pre>

### Espaçamentos

<pre class="overflow-visible! px-0!" data-start="3666" data-end="3704"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="relative h-full w-full border-radius-3xl bg-token-bg-elevated-secondary corner-superellipse/1.1 overflow-clip rounded-3xl lxnfua_clipPathFallback"><div class="pointer-events-none absolute inset-x-4 top-12 bottom-4"><div class="pointer-events-none sticky z-40 shrink-0 z-1!"><div class="sticky bg-token-border-light"></div></div></div><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class=""><div class="relative"><div class=""><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span>4</span><span class="ͼ13">px</span><br/><span>8</span><span class="ͼ13">px</span><br/><span>16</span><span class="ͼ13">px</span><br/><span>24</span><span class="ͼ12">px</span><br/><span>32</span><span class="ͼy">px</span><br/><span class="ͼy">48</span><span class="ͼv">px</span></code></pre></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></div></div></pre>

### Componentes Base

- Button
- Input
- Card
- Modal
- Alert
- Table

## Consequências

### Positivas

- Consistência visual
- CSS mais previsível

### Negativas

- Manutenção dos tokens
