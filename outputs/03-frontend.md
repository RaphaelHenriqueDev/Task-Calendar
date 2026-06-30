# Output do Frontend Developer

## Resumo

Frontend HTML5/CSS3/JavaScript puro implementado conforme contrato do Architect, consumindo a API real do Backend via wrapper centralizado.

## Arquivos criados

```text
frontend/
  styles/
    variables.css      (design tokens)
    global.css         (reset, layout base)
    components.css     (navbar, cards, forms, modal, toast, calendar)
  services/
    api.js             (fetch wrapper, authApi, tasksApi)
  scripts/
    app-state.js       (estado global + localStorage)
    ui.js              (navbar, toast, modal, formatters)
    auth.js            (login/cadastro)
    home.js            (dashboard/resumo)
    tasks.js           (CRUD + filtros)
    calendar.js        (grade mensal + tarefas sem data)
  pages/
    login/index.html
    home/index.html
    tasks/index.html
    calendar/index.html
```

## Endpoints consumidos

| Pagina | Endpoints |
| --- | --- |
| Login | `POST /api/auth/login`, `POST /api/auth/register` |
| Home | `GET /api/auth/me`, `GET /api/tasks` |
| Tasks | `GET/POST/PUT/PATCH/DELETE /api/tasks`, `PATCH /api/tasks/:id/status` |
| Calendar | `GET /api/tasks` (agrupamento local por `dueDate`) |

## Decisoes visuais

- Paleta azul primaria (`#2563eb`) com superficies claras e gradiente sutil no body.
- Tipografia Inter/Arial com escala definida em tokens CSS.
- Componentes reutilizaveis: topbar, cards, badges, segmented filter, modal, toast, skeleton, empty state.
- Mobile-first com grids responsivos para metricas, tarefas e calendario (7 colunas em desktop).
- Feedback visual para loading (skeleton), erro (alert + toast), sucesso (toast), vazio (empty state) e 401 (redirect para login).

## Estado e persistencia (ADR-008)

- `localStorage`: apenas `token` e `user` (JSON).
- `appState.tasks`: em memoria, recarregado da API a cada pagina.
- Lista de tarefas nunca persistida em `localStorage`.

## Comunicacao API (ADR-009)

- Base URL: `http://localhost:3333/api`
- Timeout: 15s com codigo `TIMEOUT`
- Erro de rede: codigo `NETWORK_ERROR` + toast
- 401: limpa sessao e redireciona para `/pages/login/index.html`

## Como acessar

Com o backend rodando (`npm run dev` em `backend/`):

- Login: `http://localhost:3333/pages/login/index.html`
- Home: `http://localhost:3333/pages/home/index.html`
- Tarefas: `http://localhost:3333/pages/tasks/index.html`
- Calendario: `http://localhost:3333/pages/calendar/index.html`
