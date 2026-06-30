# Disparo Final do Projeto - Orquestrador

## Status atual

Pipeline concluido: Architect (contratos existentes) → Backend → Frontend → Reviewer.

O sistema esta funcional end-to-end em desenvolvimento local.

## Entregas por agente

| Agente | Output | Status |
| --- | --- | --- |
| Orchestrator | `outputs/00-orchestrator.md`, `outputs/01-orchestrator.md`, `outputs/02-orchestrator.md` | Concluido |
| Architect | `outputs/00-architect.md`, `outputs/01-architect.md` | Concluido (contratos preexistentes) |
| Backend | `outputs/02-backend.md` + codigo em `backend/` | Concluido |
| Frontend | `outputs/03-frontend.md` + codigo em `frontend/` | Concluido |
| Reviewer | `outputs/02-reviewer.md` | Concluido |

## Como executar

```bash
cd backend
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

Servidor: `http://localhost:3333`

- API: `http://localhost:3333/api/*`
- Frontend estatico: `http://localhost:3333/pages/home/index.html`
- Redirect raiz: `/` → home

Usuarios de seed:

- `user@example.com` / `User123!`
- `admin@example.com` / `Admin123!`

## Decisoes de coordenacao aplicadas

- Porta da API definida como `3333` (`.env.example`); frontend usa `http://localhost:3333/api`.
- Frontend servido pelo Fastify via `@fastify/static` apontando para `frontend/`.
- Codigo de erro de email duplicado alinhado ao contrato: `EMAIL_ALREADY_EXISTS` (409).

## Proximos passos opcionais

- Promover ADR-002 de `Proposed` para `Accepted`.
- Criar ADR formal para modelo de dados de tarefas com `dueDate`.
- Corrigir encoding/mojibake nos nomes de arquivos ADR.
