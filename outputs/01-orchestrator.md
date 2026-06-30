# Disparo Geral do Projeto - Orquestrador

## Status atual

O projeto esta pronto para execucao paralela controlada de Backend e Frontend.

Fontes obrigatorias de verdade:

- `SPEC.MD`
- `agents/*.md`
- `adr/*.md`
- `outputs/00-orchestrator.md`
- `outputs/00-architect.md`

Contrato principal de implementacao:

- `outputs/00-architect.md`

Estado observado do workspace:

- Existem `adr/`, `agents/` e `outputs/`.
- Nao foram observadas ainda pastas `backend/` ou `frontend/` no nivel raiz durante este disparo.
- Outputs existentes antes deste registro: `00-orchestrator.md` e `00-architect.md`.

## Tarefas disparadas

### Backend Developer

Status: disparado para implementacao.

Entrada obrigatoria:

- `SPEC.MD`
- `outputs/00-architect.md`
- ADRs em `adr/*.md`, com prioridade para ADRs aceitas

Escopo:

- Criar a estrutura `backend/` conforme o contrato do Architect.
- Implementar rotas definidas em `outputs/00-architect.md`.
- Implementar autenticacao JWT e hashing de senha com bcrypt.
- Implementar modelos, repositories, services, controllers, schemas e routes.
- Implementar middleware de autenticacao.
- Implementar tratamento padronizado de erro conforme ADR-004.
- Implementar persistencia SQLite + Sequelize.
- Implementar migrations e seeders conforme ADR-010.
- Gerar output proprio em `outputs/`, usando o proximo prefixo disponivel no momento da escrita.

Rotas obrigatorias:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/tasks`
- `GET /api/tasks/:id`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `PATCH /api/tasks/:id/status`
- `DELETE /api/tasks/:id`

Restricoes:

- Nao criar rotas fora do contrato.
- Nao trocar Fastify por Express.
- Nao trocar Sequelize/SQLite por outra persistencia.
- Nao usar `sequelize.sync({ force: true })`.
- Nao mudar a estrutura pactuada sem registrar ADR.
- Escopar tarefas ao usuario autenticado.

### Frontend Developer

Status: disparado para implementacao paralela com ponto de reconciliacao.

Entrada obrigatoria:

- `SPEC.MD`
- `outputs/00-architect.md`
- ADRs em `adr/*.md`, com prioridade para ADRs aceitas

Entrada adicional quando disponivel:

- Output do Backend com endpoints implementados e response shapes reais

Escopo paralelo permitido agora:

- Criar a estrutura `frontend/` conforme `outputs/00-architect.md`.
- Implementar tokens e base visual: `variables.css`, `global.css`, `components.css`.
- Implementar paginas `home`, `login`, `tasks` e `calendar` usando o contrato do Architect.
- Implementar `services/api.js` como wrapper centralizado de `fetch`.
- Implementar estado em JavaScript puro e persistir apenas JWT e dados basicos do usuario.
- Implementar feedback visual para loading, sucesso, erro, vazio e 401.
- Gerar output proprio em `outputs/`, usando o proximo prefixo disponivel no momento da escrita.

Ponto de reconciliacao obrigatorio:

- Antes de considerar o frontend pronto, comparar chamadas e parsing de responses com o output final do Backend.
- Se Backend divergir de `outputs/00-architect.md`, bloquear a integracao e solicitar ajuste ou ADR, em vez de adaptar silenciosamente o frontend.

Restricoes:

- Nao usar frameworks CSS ou JavaScript.
- Nao inventar endpoints.
- Nao persistir lista de tarefas no `localStorage`.
- Nao deixar acoes sem feedback visual.
- Nao comprometer acessibilidade minima: labels, foco visivel, contraste e semantica.

## Dependencias entre tarefas

- Backend e Frontend usam `outputs/00-architect.md` como contrato principal.
- Backend pode avancar de ponta a ponta sem depender do Frontend.
- Frontend pode avancar em estrutura, estilos, paginas, estado e wrapper de API com base no contrato.
- Frontend depende do output do Backend para validacao final dos response shapes reais.
- Reviewer so deve iniciar quando houver output do Backend, output do Frontend e codigo correspondente.

## Ordem operacional recomendada

1. Backend cria fundacao do projeto, modelos, migrations e servidor Fastify.
2. Frontend cria fundacao visual, paginas e wrapper de API em paralelo.
3. Backend conclui endpoints e publica output de implementacao.
4. Frontend reconcilia integracao com o output do Backend.
5. Frontend publica output de implementacao.
6. Orquestrador confere se os outputs existem e dispara Reviewer.
7. Reviewer valida requisitos, ADRs, contrato e codigo.

## Regras de aderencia as ADRs

- ADR-001 e obrigatoria para stack: Node.js, TypeScript, Fastify, SQLite, Sequelize, HTML5, CSS3 e JavaScript puro.
- ADR-002 esta `Proposed`; usar JWT e bcrypt conforme contrato, mas qualquer decisao de expiracao/refresh precisa ser explicitada antes de virar comportamento definitivo.
- ADR-003 exige backend organizado por dominio.
- ADR-004 exige envelope uniforme para sucesso e erro.
- ADR-005 exige JSON Schema nativo do Fastify para validacao.
- ADR-006 exige convencoes de nomenclatura.
- ADR-007 exige design tokens e componentes base.
- ADR-008 limita persistencia no frontend a JWT e dados basicos do usuario.
- ADR-009 exige wrapper centralizado para API e tratamento global de 401, timeout, rede e 500.
- ADR-010 exige migrations/seeders do Sequelize CLI e migrations reversiveis.
- ADR-011 exige consistencia visual, hierarquia, feedback imediato, acessibilidade, mobile-first e componentizacao.

## Riscos identificados

| Risco | Impacto | Mitigacao |
| --- | --- | --- |
| Frontend finalizar antes do output do Backend | Integracao quebrada por response shape divergente | Frontend deve fazer reconciliacao obrigatoria antes de concluir |
| ADR-002 ainda `Proposed` | Ambiguidade sobre expiracao e refresh token | Implementar JWT simples do contrato e registrar decisao adicional se houver refresh/expiracao especifica |
| Campo `dueDate` foi assumido pelo Architect para Calendar | Modelo de dados pode ser contestado | Backend deve implementar conforme contrato ou solicitar ADR de modelo de tarefas antes de divergir |
| Nomes de ADRs possuem acentos/mojibake | Referencias podem ficar inconsistentes | Referenciar pelo numero do ADR e nao apenas pelo nome do arquivo |
| Execucao simultanea pode gerar conflito de prefixo em `outputs/` | Um agente pode tentar usar mesmo numero | Cada agente deve listar `outputs/` imediatamente antes de escrever seu output |
| Ausencia inicial de `backend/` e `frontend/` | Ambos precisarao criar estrutura raiz | Criar somente dentro do proprio escopo e nao alterar areas do outro agente sem coordenacao |

## Criterios de aceite para Backend

- Todas as rotas do contrato existem e respondem no envelope ADR-004.
- Rotas autenticadas exigem `Authorization: Bearer <token>`.
- Senhas sao armazenadas com bcrypt.
- Tarefas sao sempre filtradas pelo usuario autenticado.
- `GET /api/tasks` aceita filtro `status=pending|done`.
- Validacoes rejeitam payloads invalidos com `VALIDATION_ERROR`.
- Migrations possuem `up` e `down`.
- Seeders seguem ADR-010 quando criados.
- Nao ha Express, Prisma, outra base de dados ou endpoints extra sem ADR.
- Output do Backend lista arquivos criados, endpoints implementados e formatos de response.

## Criterios de aceite para Frontend

- Paginas `home`, `login`, `tasks` e `calendar` existem conforme contrato.
- CSS esta separado em `variables.css`, `global.css` e `components.css`.
- `services/api.js` centraliza `fetch`, token e tratamento de erro.
- Estados de loading, erro, sucesso, vazio e 401 estao visiveis ao usuario.
- Tasks permite listar, filtrar, criar, editar, concluir/reabrir e excluir tarefas.
- Calendar representa tarefas por `dueDate` e trata tarefas sem data.
- JWT e dados basicos do usuario sao persistidos; lista de tarefas nao.
- Interface e mobile-first, responsiva, com foco visivel, labels e contraste adequado.
- Output do Frontend lista arquivos criados, decisoes visuais e endpoints consumidos.

## Criterios para disparo do Reviewer

O Reviewer deve ser acionado somente quando:

- Houver output do Backend em `outputs/`.
- Houver output do Frontend em `outputs/`.
- As pastas `backend/` e `frontend/` existirem.
- O Frontend tiver reconciliado suas chamadas com o output do Backend.

Checklist do Reviewer:

- Validar requisitos do `SPEC.MD`.
- Validar aderencia a `outputs/00-architect.md`.
- Validar aderencia a ADRs aceitas.
- Validar seguranca basica da autenticacao.
- Validar tratamento de erros e validacao.
- Validar UX, responsividade e acessibilidade.
- Emitir parecer `APROVADO` ou `REQUER AJUSTES`.

## Decisoes de coordenacao

- `outputs/00-architect.md` prevalece como contrato operacional para Backend e Frontend.
- Frontend pode trabalhar em paralelo, mas nao pode encerrar integracao sem o output do Backend.
- Divergencias entre implementacao e contrato devem ser tratadas como bloqueio ou ADR, nao como ajuste silencioso.
- Nenhum agente deve reverter alteracoes de outro agente ou do usuario.
