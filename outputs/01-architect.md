# Output Complementar do Arquiteto

## Validacao do contrato atual

O arquivo `outputs/00-architect.md` esta suficiente como contrato principal para Backend e Frontend iniciarem em paralelo. Ele define stack, estrutura de pastas, endpoints, entidades, paginas, fluxo de navegacao e aderencia aos ADRs.

Este complemento nao substitui o contrato principal. Ele fecha lacunas de integracao que poderiam gerar implementacoes divergentes entre os agentes.

## Clarificacoes obrigatorias para implementacao paralela

### 1. Base URL e versionamento

- A API deve usar prefixo unico `/api`.
- Nao criar versao `/api/v1` neste MVP, pois nao esta prevista no SPEC nem nos ADRs.
- O frontend deve centralizar a URL base no wrapper `frontend/services/api.js`.
- Valor recomendado em desenvolvimento: `http://localhost:3000/api`.

### 2. Codigos HTTP esperados

| Cenario | HTTP | Envelope |
| --- | --- | --- |
| Login/cadastro com sucesso | `200` ou `201` para cadastro | `{ "success": true, "data": { "user": User, "token": "jwt" } }` |
| Criacao de tarefa | `201` | `{ "success": true, "data": { "task": Task } }` |
| Leitura/edicao/status | `200` | `{ "success": true, "data": ... }` |
| Exclusao de tarefa | `200` | `{ "success": true, "data": { "deleted": true } }` |
| Validacao invalida | `400` | `{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "..." } }` |
| Credenciais invalidas | `401` | `{ "success": false, "error": { "code": "INVALID_CREDENTIALS", "message": "..." } }` |
| Token ausente/invalido | `401` | `{ "success": false, "error": { "code": "UNAUTHORIZED", "message": "..." } }` |
| Tarefa inexistente ou fora do usuario autenticado | `404` | `{ "success": false, "error": { "code": "TASK_NOT_FOUND", "message": "..." } }` |
| Email ja cadastrado | `409` | `{ "success": false, "error": { "code": "EMAIL_ALREADY_EXISTS", "message": "..." } }` |
| Erro inesperado | `500` | `{ "success": false, "error": { "code": "INTERNAL_ERROR", "message": "..." } }` |

Observacao: `EMAIL_ALREADY_EXISTS` amplia a lista do ADR-004 sem conflitar com o padrao de envelope. Recomenda-se registrar ADR ou atualizar ADR-004 se o time quiser manter uma lista fechada de codigos.

### 3. Contrato de autenticacao

- Token deve ser enviado como `Authorization: Bearer <token>`.
- Payload minimo do JWT: `{ "sub": "<userId>", "email": "<email>" }`.
- Expiracao recomendada para MVP: `1h`, alinhada a nota do ADR-001.
- Sem refresh token neste MVP, porque ADR-002 ainda esta `Proposed` e nao define fluxo completo.
- Em `401`, o frontend deve remover `token` e `user` do `localStorage`, exibir feedback e redirecionar para `/login`.
- Senha nunca deve aparecer em responses, logs de negocio ou entidades retornadas.

### 4. Modelo relacional minimo

#### Tabela `users`

| Campo | Tipo logico | Obrigatorio | Observacoes |
| --- | --- | --- | --- |
| `id` | string/UUID | Sim | Chave primaria |
| `name` | string | Sim | Minimo 2 caracteres |
| `email` | string | Sim | Unico, normalizado em lowercase |
| `password_hash` | string | Sim | Gerado com bcrypt |
| `created_at` | datetime | Sim | Gerenciado pela aplicacao/Sequelize |
| `updated_at` | datetime | Sim | Gerenciado pela aplicacao/Sequelize |

#### Tabela `tasks`

| Campo | Tipo logico | Obrigatorio | Observacoes |
| --- | --- | --- | --- |
| `id` | string/UUID | Sim | Chave primaria |
| `user_id` | string/UUID | Sim | FK para `users.id` |
| `title` | string | Sim | Minimo 3 caracteres |
| `description` | text/null | Nao | Texto livre |
| `status` | enum/string | Sim | `pending` ou `done`; default `pending` |
| `due_date` | date/null | Nao | Formato API `YYYY-MM-DD` |
| `created_at` | datetime | Sim | Gerenciado pela aplicacao/Sequelize |
| `updated_at` | datetime | Sim | Gerenciado pela aplicacao/Sequelize |

Indices recomendados:

- `users.email` unico.
- `tasks.user_id`.
- `tasks.user_id + status`.
- `tasks.user_id + due_date`.

### 5. Escopo e boundaries dos modulos

| Modulo | Responsabilidade | Nao deve fazer |
| --- | --- | --- |
| `auth` | Login, cadastro, emissao de JWT, resposta `me` | CRUD generico de usuarios, manipulacao direta de tarefas |
| `users` | Modelo, repository e regras reutilizaveis de usuario | Expor endpoints extras nao contratados |
| `tasks` | CRUD, filtro por status, ownership por usuario | Buscar ou alterar tarefas de outro usuario |
| `shared/database` | Conexao Sequelize | Regras de negocio |
| `shared/errors` | Erros padronizados e handler global | Mensagens especificas espalhadas por controllers |
| `shared/middlewares` | Autenticacao e injecao do usuario autenticado | Validacao de body de dominio |
| `frontend/services/api.js` | Fetch, base URL, headers, 401, timeout | Manipular DOM de paginas especificas |
| `frontend/scripts/app-state.js` | Estado em memoria e persistencia de token/user | Persistir lista de tarefas em `localStorage` |

### 6. Regras de tarefas

- `GET /api/tasks` deve retornar apenas tarefas do usuario autenticado.
- `GET /api/tasks?status=pending` e `GET /api/tasks?status=done` aplicam filtro de status.
- `GET /api/tasks?status=all` nao deve ser necessario; ausencia de `status` significa todas.
- `POST /api/tasks` aceita `status` opcional; se ausente, backend define `pending`.
- `PUT /api/tasks/:id` representa atualizacao completa dos campos editaveis.
- `PATCH /api/tasks/:id/status` altera somente `status`.
- `DELETE /api/tasks/:id` faz exclusao fisica no MVP, salvo ADR futuro de soft delete.
- Tarefa de outro usuario deve se comportar como inexistente (`TASK_NOT_FOUND`) para nao vazar informacao.

### 7. Regras da pagina Calendar

- A pagina Calendar deve consumir `GET /api/tasks` e agrupar por `dueDate`.
- Tarefas sem `dueDate` devem aparecer em uma area "sem data", nao no calendario mensal.
- O Calendar nao precisa criar endpoint proprio neste MVP.
- Criacao e edicao de data podem ocorrer pela pagina Tasks; Calendar pode oferecer link/acao para abrir a tarefa em Tasks.

### 8. Contrato frontend/backend para erros

O frontend deve tratar pelo menos:

| Codigo | Comportamento visual |
| --- | --- |
| `VALIDATION_ERROR` | Mostrar mensagem proxima ao formulario/campo quando possivel |
| `INVALID_CREDENTIALS` | Mostrar erro no formulario de login |
| `UNAUTHORIZED` | Limpar sessao e redirecionar para login |
| `TASK_NOT_FOUND` | Mostrar toast/alert e recarregar lista |
| `EMAIL_ALREADY_EXISTS` | Mostrar erro no formulario de cadastro |
| `INTERNAL_ERROR` | Mostrar mensagem generica amigavel |

### 9. Ordem de leitura para os proximos agentes

Backend deve ler, nesta ordem:

1. `SPEC.MD`
2. `outputs/00-orchestrator.md`
3. `outputs/00-architect.md`
4. `outputs/01-architect.md`
5. `adr/*.md`

Frontend deve ler, nesta ordem:

1. `SPEC.MD`
2. `outputs/00-orchestrator.md`
3. `outputs/00-architect.md`
4. `outputs/01-architect.md`
5. Output do Backend quando existir
6. `adr/*.md`

## Aderencia aos ADRs

- ADR-001: mantem Node.js, TypeScript, Fastify, SQLite, Sequelize e frontend puro.
- ADR-002: usa JWT e bcrypt, mas limita refresh token por falta de decisao aceita.
- ADR-003: reforca dominios `auth`, `users`, `tasks` e shared.
- ADR-004: preserva envelope de sucesso/erro e explicita HTTP codes.
- ADR-005: mantem validacao por JSON Schema em `*-schemas.ts`.
- ADR-006: reforca rotas `/api/tasks` e nomes em kebab-case para arquivos.
- ADR-007, ADR-011: nao altera decisoes visuais; apenas define responsabilidades de integracao.
- ADR-008: preserva `localStorage` apenas para JWT e dados basicos de usuario.
- ADR-009: reforca wrapper unico de `fetch`.
- ADR-010: explicita tabelas, indices e campos para migrations Sequelize.

## Lacunas nao bloqueantes, mas recomendadas

- Criar ADR aceito para modelo de dados de tarefas e usuarios.
- Atualizar ADR-004 incluindo `EMAIL_ALREADY_EXISTS` ou trocar esse erro por `VALIDATION_ERROR` se o time quiser lista fechada.
- Completar ADR-002 com decisao formal sobre expiracao, refresh token e armazenamento.
- Corrigir encoding/mojibake dos documentos para reduzir risco de copia incorreta.

## Arquivos lidos

- `SPEC.MD`
- `outputs/00-orchestrator.md`
- `outputs/00-architect.md`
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

- `outputs/01-architect.md`
