# ADR-004: Padrão de Tratamento de Erros da API

## Status

Accepted

## Data

2026-06-10

## Contexto

Frontend e backend precisam compartilhar um contrato consistente para erros.

## Decisão

Toda resposta de erro seguirá:

<pre class="overflow-visible! px-0!" data-start="1431" data-end="1552"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="relative h-full w-full border-radius-3xl bg-token-bg-elevated-secondary corner-superellipse/1.1 overflow-clip rounded-3xl lxnfua_clipPathFallback"><div class="pointer-events-none absolute inset-x-4 top-12 bottom-4"><div class="pointer-events-none sticky z-40 shrink-0 z-1!"><div class="sticky bg-token-border-light"></div></div></div><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class=""><div class="relative"><div class=""><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span>{</span><br/><span>  "success": </span><span class="ͼy">false</span><span>,</span><br/><span>  "error": {</span><br/><span>    "code": </span><span class="ͼz">"TASK_NOT_FOUND"</span><span>,</span><br/><span>    "message": </span><span class="ͼz">"Tarefa não encontrada"</span><br/><span>  }</span><br/><span>}</span></code></pre></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></div></div></pre>

Sucesso:

<pre class="overflow-visible! px-0!" data-start="1564" data-end="1611"><div class="relative w-full mt-4 mb-1"><div class=""><div class="contents"><div class="border border-token-border-light border-radius-3xl corner-superellipse/1.1 rounded-3xl"><div class="relative h-full w-full border-radius-3xl bg-token-bg-elevated-secondary corner-superellipse/1.1 overflow-clip rounded-3xl lxnfua_clipPathFallback"><div class="pointer-events-none absolute inset-x-4 top-12 bottom-4"><div class="pointer-events-none sticky z-40 shrink-0 z-1!"><div class="sticky bg-token-border-light"></div></div></div><div class="relative"><div class="h-full min-h-0 min-w-0"><div class="h-full min-h-0 min-w-0"><div class=""><div class="relative"><div class=""><div class="relative z-0 flex max-w-full"><div id="code-block-viewer" dir="ltr" class="q9tKkq_viewer cm-editor z-10 light:cm-light dark:cm-light flex h-full w-full flex-col items-stretch ͼs ͼ16"><div class="cm-scroller"><pre class="cm-content q9tKkq_readonly m-0"><code><span>{</span><br/><span>  "success": </span><span class="ͼy">true</span><span>,</span><br/><span>  "data": {}</span><br/><span>}</span></code></pre></div></div></div></div></div></div></div></div><div class=""><div class=""></div></div></div></div></div></div></div></div></pre>

Erros conhecidos:

| Código              | HTTP |
| ------------------- | ---- |
| VALIDATION_ERROR    | 400  |
| INVALID_CREDENTIALS | 401  |
| UNAUTHORIZED        | 401  |
| TASK_NOT_FOUND      | 404  |
| INTERNAL_ERROR      | 500  |

## Consequências

### Positivas

- Contrato único para frontend
- Fácil exibição de mensagens

### Negativas

- Camada extra de padronização
