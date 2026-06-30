# Output do Arquiteto

## Contexto analisado

Sistema web de gerenciamento de tarefas com autenticacao JWT, backend em Node.js + TypeScript + Fastify, banco SQLite via Sequelize, e frontend em HTML5, CSS3 e JavaScript puro. Este contrato segue os ADRs aceitos existentes e evita implementar backend ou frontend neste momento.

## Conflitos e premissas

- O prompt do Arquiteto cita `backend/prisma/`, mas o SPEC e o ADR-001 definem SQLite + Sequelize. A arquitetura proposta usa Sequelize, migrations e seeders conforme ADR-001 e ADR-010.
- O prompt do Arquiteto cita `docs/adr/`, mas o workspace e a instrucao atual usam `adr/`. A arquitetura preserva `adr/` como fonte vigente e inclui `docs/` apenas para documentacao adicional.
- O SPEC exige pagina `calendar`, mas nao define campo de data nas tarefas. O contrato abaixo assume `dueDate` opcional em tarefas para permitir visualizacao em calendario. Recomendo ADR adicional para consolidar modelo de dados de tarefas.
- O ADR-002 esta com status `Proposed`, enquanto ADR-001 ja afirma JWT em `localStorage`. O contrato usa JWT Bearer + `localStorage`, mas recomenda completar/aceitar ADR de autenticacao com expiracao e refresh policy.

## Arvore de pastas proposta

```text
agnt/
  backend/
    package.json
    tsconfig.json
    .env.example
    sequelize.config.js
    src/
      app.ts
      server.ts
      modules/
        auth/
          auth-controller.ts
          auth-service.ts
          auth-routes.ts
          auth-schemas.ts
        users/
          user-model.ts
          user-repository.ts
          user-service.ts
          user-schemas.ts
        tasks/
          task-controller.ts
          task-service.ts
          task-repository.ts
          task-routes.ts
          task-schemas.ts
          task-model.ts
      shared/
        database/
          sequelize.ts
        errors/
          app-error.ts
          error-handler.ts
        middlewares/
          auth-middleware.ts
        utils/
          password.ts
          jwt.ts
      database/
        migrations/
        seeders/
        models/
  frontend/
    pages/
      home/
        index.html
      login/
        index.html
      tasks/
        index.html
      calendar/
        index.html
    styles/
      variables.css
      global.css
      components.css
    scripts/
      app-state.js
      auth.js
      home.js
      tasks.js
      calendar.js
    services/
      api.js
    assets/
      fonts/
      icons/
  docs/
  adr/
    001-stack-escolhida.md
    002-estrategia-de-autenticacao-jwt.md
    003-estrutura-de-modulos-do-backend.md
    004-padrao-de-tratamento-de-erros.md
    005-estrategia-de-validacao-input.md
    006-convencao-e-nomenclatura.md
    007-estrutura-visual-front-end.md
    008-estrategia-de-estado-frontend.md
    009-comunicacao-frontend-api.md
    010-estrategia-de-migrations.md
    011-design-masterclass.md
  agents/
  outputs/
  SPEC.MD
  context.md
```

## Contratos gerais de API

Todas as respostas seguem ADR-004.

Sucesso:

```json
{ "success": true, "data": {} }
```

Erro:

```json
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "Mensagem amigavel" } }
```

Entidade `User` exposta ao frontend:

```json
{ "id": "string", "name": "string", "email": "string", "createdAt": "ISO-8601" }
```

Entidade `Task`:

```json
{
  "id": "string",
  "title": "string",
  "description": "string | null",
  "status": "pending | done",
  "dueDate": "YYYY-MM-DD | null",
  "userId": "string",
  "createdAt": "ISO-8601",
  "updatedAt": "ISO-8601"
}
```

## Rotas do backend

| Metodo | Path | Body | Response | Auth? |
| --- | --- | --- | --- | --- |
| `POST` | `/api/auth/register` | `{ "name": "string", "email": "string", "password": "string" }` | `{ "success": true, "data": { "user": User, "token": "jwt" } }` | Nao |
| `POST` | `/api/auth/login` | `{ "email": "string", "password": "string" }` | `{ "success": true, "data": { "user": User, "token": "jwt" } }` | Nao |
| `GET` | `/api/auth/me` | N/A | `{ "success": true, "data": { "user": User } }` | Sim |
| `GET` | `/api/tasks` | N/A. Query opcional: `status=pending\|done` | `{ "success": true, "data": { "tasks": Task[] } }` | Sim |
| `GET` | `/api/tasks/:id` | N/A | `{ "success": true, "data": { "task": Task } }` | Sim |
| `POST` | `/api/tasks` | `{ "title": "string", "description": "string?", "status": "pending?", "dueDate": "YYYY-MM-DD?" }` | `{ "success": true, "data": { "task": Task } }` | Sim |
| `PUT` | `/api/tasks/:id` | `{ "title": "string", "description": "string?", "status": "pending\|done", "dueDate": "YYYY-MM-DD?" }` | `{ "success": true, "data": { "task": Task } }` | Sim |
| `PATCH` | `/api/tasks/:id/status` | `{ "status": "pending\|done" }` | `{ "success": true, "data": { "task": Task } }` | Sim |
| `DELETE` | `/api/tasks/:id` | N/A | `{ "success": true, "data": { "deleted": true } }` | Sim |

### Regras de validacao

- `email`: formato de email valido.
- `password`: minimo recomendado de 8 caracteres; deve ser armazenada com bcrypt.
- `title`: obrigatorio, string com minimo de 3 caracteres.
- `status`: enum restrito a `pending` ou `done`; default `pending`.
- `dueDate`: opcional, formato `YYYY-MM-DD`.
- Rotas autenticadas devem usar `Authorization: Bearer <token>`.
- Tarefas devem ser sempre escopadas ao usuario autenticado.

## Mapeamento das paginas frontend

| Pagina | Rota | Proposito | Endpoints consumidos | Elementos visuais principais |
| --- | --- | --- | --- | --- |
| Home | `/` ou `/home` | Entrada autenticada com resumo das tarefas e atalhos para gestao. Se nao houver token valido, direciona para login. | `GET /api/auth/me`, `GET /api/tasks` | Navbar, cards de resumo, lista curta de tarefas recentes, atalhos para Tasks e Calendar, estados de loading/erro/vazio |
| Login | `/login` | Autenticar usuario e armazenar token/dados basicos em `localStorage`. Pode tambem oferecer cadastro simples. | `POST /api/auth/login`, opcionalmente `POST /api/auth/register` | Formulario de email/senha, feedback de erro/sucesso, loading no submit, link/alternancia para cadastro |
| Tasks | `/tasks` | CRUD completo de tarefas e filtro por status. | `GET /api/tasks?status=...`, `POST /api/tasks`, `PUT /api/tasks/:id`, `PATCH /api/tasks/:id/status`, `DELETE /api/tasks/:id` | Toolbar com filtro `all/pending/done`, formulario/modal de tarefa, tabela ou lista responsiva, badges de status, acoes editar/concluir/excluir, toasts |
| Calendar | `/calendar` | Visualizar tarefas por data prevista (`dueDate`) e navegar para gestao na pagina Tasks. | `GET /api/tasks` | Grade mensal ou lista agrupada por data, indicadores de tarefas pendentes/concluidas, estado para tarefas sem data, link para editar na pagina Tasks |

## Fluxo de navegacao

```text
Usuario sem sessao -> Login -> Home -> Tasks -> Calendar -> Tasks
Usuario com sessao valida -> Home -> Tasks -> Criar/Editar tarefa -> Home
Token expirado ou 401 -> Login
Logout no frontend -> Login
```

## Decisoes arquiteturais e ADRs de suporte

| Decisao | ADRs de suporte | Aplicacao no contrato |
| --- | --- | --- |
| Node.js + TypeScript + Fastify no backend | ADR-001 | `backend/src/app.ts`, `server.ts`, rotas modulares e schemas JSON |
| SQLite + Sequelize | ADR-001, ADR-010 | `backend/src/database/migrations`, `seeders`, repositories por modulo |
| Arquitetura backend por dominio | ADR-003 | Modulos `auth`, `users`, `tasks`, cada um com controller/service/routes/schemas e repository quando ha persistencia |
| Padrao de resposta `{ success, data/error }` | ADR-004 | Todos os endpoints usam envelope unico de sucesso e erro |
| Validacao com JSON Schema do Fastify | ADR-005 | Arquivos `*-schemas.ts` definem body, params e querystrings |
| Nomenclatura consistente | ADR-006 | Arquivos em kebab-case por dominio: `task-service.ts`, `auth-controller.ts` |
| Frontend sem framework, com design tokens | ADR-001, ADR-007, ADR-011 | `variables.css`, `global.css`, `components.css`, componentes visuais reutilizaveis |
| Estado frontend simples em JavaScript | ADR-008 | `scripts/app-state.js`, persistindo apenas JWT e dados basicos do usuario |
| Wrapper centralizado de API | ADR-009 | `frontend/services/api.js` como unico ponto de `fetch`, token e tratamento de 401 |
| Migrations e seeders oficiais | ADR-010 | Nada de `sequelize.sync({ force: true })`; seeders para usuarios/tarefas de dev |

## Lacunas e ADRs adicionais recomendados

- Criar ADR para modelo de dados de tarefas, definindo oficialmente campos `title`, `description`, `status`, `dueDate`, `userId`, timestamps e indices.
- Completar e aceitar ADR-002 com expiracao do JWT, politica de refresh token ou decisao explicita de nao usar refresh neste MVP.
- Criar ADR para estrategia de cadastro: se usuarios podem se registrar pela UI ou se apenas seeders/admin criam usuarios.
- Criar ADR para roteamento/servidor do frontend estatico: definir se paginas serao abertas diretamente, servidas pelo Fastify, ou por servidor estatico separado em desenvolvimento.
- Corrigir nomes/encoding dos ADRs para evitar divergencia operacional, especialmente `005-estrtégia-de-validação-input.md` e caracteres acentuados com mojibake em varios arquivos.

## Arquivos lidos

- `SPEC.MD`
- `agents/00-orchestrator.md`
- `agents/01-architect.md`
- `agents/02-backend.md`
- `agents/03-frontend.md`
- `agents/04-reviewer.md`
- `adr/001-stack-escolhida.md`
- `adr/002-estrategia-de-autenticacao-jwt.md`
- `adr/003-estrutura-de-módulos-do-backend.md`
- `adr/004-padrão-de-tratamento-de-erros.md`
- `adr/005-estrtégia-de-validação-input.md`
- `adr/006-convenção-e-nomenclatura.md`
- `adr/007-estrutura-visual-front-end.md`
- `adr/008-estratégia-de-estado-frontend.md`
- `adr/009-comunicação-frontend-api.md`
- `adr/010-estratégia-de-migrations.md`
- `adr/011-design-masterclass.md`

## Arquivo criado

- `outputs/00-architect.md`
