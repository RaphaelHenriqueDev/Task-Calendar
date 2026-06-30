# Output do Backend Developer

## Resumo

API Fastify + TypeScript + SQLite/Sequelize implementada conforme `outputs/00-architect.md` e `outputs/01-architect.md`, aderente aos ADRs aceitos.

## Arquivos principais

```text
backend/
  src/
    app.ts
    server.ts
    modules/auth/     (controller, service, routes, schemas)
    modules/users/    (model, repository, service, schemas)
    modules/tasks/    (model, repository, service, controller, routes, schemas)
    shared/database/sequelize.ts
    shared/errors/    (app-error, error-handler)
    shared/middlewares/auth-middleware.ts
    shared/utils/     (jwt, password)
    database/migrations/
    database/seeders/
  sequelize.config.js
  .env.example
```

## Endpoints implementados

| Metodo | Path | Auth | Status HTTP (sucesso) |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Nao | 201 |
| POST | `/api/auth/login` | Nao | 200 |
| GET | `/api/auth/me` | Sim | 200 |
| GET | `/api/tasks` | Sim | 200 |
| GET | `/api/tasks/:id` | Sim | 200 |
| POST | `/api/tasks` | Sim | 201 |
| PUT | `/api/tasks/:id` | Sim | 200 |
| PATCH | `/api/tasks/:id/status` | Sim | 200 |
| DELETE | `/api/tasks/:id` | Sim | 200 |

## Formato de response

Sucesso: `{ "success": true, "data": ... }`

Erro: `{ "success": false, "error": { "code": "...", "message": "..." } }`

Codigos de erro: `VALIDATION_ERROR`, `INVALID_CREDENTIALS`, `UNAUTHORIZED`, `EMAIL_ALREADY_EXISTS`, `TASK_NOT_FOUND`, `INTERNAL_ERROR`.

## Entidades expostas

**User:** `{ id, name, email, createdAt }`

**Task:** `{ id, title, description, status, dueDate, userId, createdAt, updatedAt }`

## Ajustes realizados nesta iteracao

- Alinhado erro de cadastro duplicado para `EMAIL_ALREADY_EXISTS` (409).
- Adicionado `@fastify/static` para servir o frontend em desenvolvimento.
- Redirect `/` → `/pages/home/index.html`.

## Migrations e seeders

- `20260610120000-create-users-table.js`
- `20260610120100-create-tasks-table.js`
- `20260610121000-seed-development-data.js`

Usuarios seed: `user@example.com` / `User123!`, `admin@example.com` / `Admin123!`

## Como rodar

```bash
cd backend
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

Porta padrao: `3333`
