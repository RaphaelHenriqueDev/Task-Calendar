# Output do Revisor

## Parecer final

**APROVADO** — requisitos do SPEC atendidos, contratos respeitados, stack e ADRs observados.

## Validacao funcional

| Requisito | Status |
| --- | --- |
| CRUD de tarefas | OK |
| Autenticacao JWT | OK |
| Filtro pending/done | OK |
| Paginas home, tasks, calendar | OK (+ login para autenticacao) |
| Stack obrigatoria | OK |

## Problemas encontrados

### Alta

Nenhum bloqueante identificado.

### Media

- ADR-002 permanece `Proposed`; implementacao usa JWT 1h sem refresh token conforme contrato complementar, mas o ADR deveria ser promovido para `Accepted`.
- Payload JWT usa `userId` em vez de `sub` + `email` sugeridos em `outputs/01-architect.md`. Funciona, mas diverge levemente do contrato complementar.
- Documentos ADR possuem mojibake em nomes/conteudo; nao afeta runtime, mas dificulta referencia.

### Baixa

- `outputs/01-architect.md` recomenda porta 3000; servidor usa 3333 (documentado em `.env.example` e `api.js`).
- Seed inclui apenas 2 tarefas sem `dueDate`; calendario fica visualmente vazio ate o usuario criar tarefas com data.

## Sugestoes de melhoria (nao bloqueantes)

1. Promover ADR-002 para `Accepted` com expiracao 1h e decisao explicita de nao usar refresh token no MVP.
2. Padronizar payload JWT para `{ sub, email }` se integracao externa for prevista.
3. Adicionar tarefas seed com `dueDate` para demonstrar calendario out-of-the-box.
4. Corrigir encoding dos arquivos em `adr/`.

## Checklist tecnico

### Backend

- Fastify + TypeScript: OK
- Rotas conforme contrato: OK
- Envelope ADR-004: OK
- JSON Schema ADR-005: OK
- bcrypt + JWT middleware: OK
- Sequelize + migrations/seeders: OK
- Tarefas escopadas por usuario: OK

### Frontend

- HTML/CSS/JS puro: OK
- Design tokens ADR-007/011: OK
- Wrapper API ADR-009: OK
- Estado ADR-008: OK
- Loading/erro/sucesso/vazio/401: OK
- Mobile-first + acessibilidade minima: OK

## Material revisado

- `SPEC.MD`
- `outputs/00-orchestrator.md`, `outputs/01-orchestrator.md`, `outputs/02-orchestrator.md`
- `outputs/00-architect.md`, `outputs/01-architect.md`
- `outputs/02-backend.md`, `outputs/03-frontend.md`
- Codigo em `backend/` e `frontend/`
- ADRs em `adr/*.md`
