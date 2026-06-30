# Output do Orquestrador

## Visao geral do projeto

O projeto e um sistema web de gerenciamento de tarefas com autenticacao JWT.

Escopo funcional definido em `SPEC.MD`:

- API para CRUD de tarefas.
- Autenticacao de usuario com JWT.
- Filtro de tarefas por status: `pending` e `done`.
- Frontend com paginas `home`, `tasks` e `calendar`.

Stack obrigatoria:

- Backend: Node.js, TypeScript, Fastify, SQLite e Sequelize.
- Frontend: HTML5, CSS3 e JavaScript puro, sem frameworks.

O trabalho deve seguir o pipeline:

1. Architect
2. Backend
3. Frontend
4. Reviewer

Cada agente deve gerar seu proprio output em Markdown dentro de `outputs/`, usando o proximo prefixo numerico disponivel.

## Responsabilidades por agente

### Architect

Responsavel por transformar `SPEC.MD` em contratos executaveis pelos demais devs.

Entregas esperadas:

- Estrutura completa de pastas do backend e frontend.
- Mapeamento das paginas do frontend.
- Contrato das rotas do backend em tabela com metodo, path, body, response e autenticacao.
- Fluxo de navegacao do usuario.
- Lista de ADRs existentes que devem ser seguidos.
- Criacao de novo ADR apenas se houver decisao arquitetural relevante ainda nao documentada.

Restricoes:

- Nao implementar codigo.
- Nao inventar requisitos fora do `SPEC.MD`.
- Resolver ambiguidades por contrato, nao por implementacao.

### Backend Developer

Responsavel por implementar somente os endpoints definidos pelo Architect.

Entregas esperadas:

- Codigo TypeScript/Fastify seguindo a estrutura arquitetural.
- Modelos Sequelize e migrations/seeders quando o contrato exigir persistencia.
- Tipos, schemas, controllers, services, repositories e routes.
- Middleware de autenticacao JWT.
- Tratamento padronizado de erros.

Restricoes:

- Nao criar rotas fora do contrato do Architect.
- Nao alterar a estrutura definida sem novo ADR.
- Nao usar Express.
- Nao usar `sequelize.sync({ force: true })`.

### Frontend Developer

Responsavel por implementar as paginas definidas pelo Architect consumindo os endpoints reais do Backend.

Entregas esperadas:

- `styles/variables.css` com tokens de design.
- `styles/global.css` com reset e estilos base.
- `styles/components.css` com componentes reutilizaveis.
- Paginas HTML e scripts JavaScript puros para `home`, `tasks` e `calendar`.
- Wrapper centralizado para comunicacao com a API.
- Feedback visual para loading, sucesso, erro, vazio e autenticacao expirada.

Restricoes:

- Nao usar React, Vue, Bootstrap, Tailwind ou frameworks equivalentes.
- Nao inventar endpoints.
- Nao persistir lista de tarefas no `localStorage`.
- Garantir responsividade mobile-first e acessibilidade minima.

### Reviewer

Responsavel por revisar o sistema antes de considerar o trabalho pronto.

Entregas esperadas:

- Lista de problemas com severidade alta, media ou baixa.
- Sugestoes de correcao objetivas.
- Validacao de aderencia ao `SPEC.MD`, aos outputs dos agentes anteriores e aos ADRs.
- Parecer final: `APROVADO` ou `REQUER AJUSTES`.

## Dependencias entre tarefas

- Backend depende do output do Architect para rotas, estrutura de pastas, contratos e regras de dominio.
- Frontend depende do output do Architect para paginas/fluxo e do output do Backend para endpoints implementados e formatos reais de response.
- Reviewer depende de `SPEC.MD`, outputs de Architect, Backend e Frontend, ADRs e codigo final.
- Qualquer alteracao relevante de arquitetura, seguranca, persistencia, padrao visual ou comunicacao API deve gerar ou atualizar ADR antes de ser implementada.

## Ordem de execucao recomendada

1. Architect le `SPEC.MD`, prompts em `agents/` e ADRs em `adr/`.
2. Architect gera o contrato completo em `outputs/01-architect.md`, ou no proximo prefixo disponivel.
3. Backend le `SPEC.MD`, ADRs e output do Architect.
4. Backend implementa API, persistencia, autenticacao, validacao e erros conforme contrato.
5. Backend gera seu output descrevendo arquivos criados, endpoints implementados e responses.
6. Frontend le `SPEC.MD`, ADRs, output do Architect e output do Backend.
7. Frontend implementa paginas, estilos, componentes e integracao via wrapper de API.
8. Frontend gera seu output descrevendo arquivos criados, decisoes visuais e endpoints consumidos.
9. Reviewer revisa requisitos, codigo, contratos, ADRs, seguranca, tipagem, UX e acessibilidade.
10. Se o Reviewer marcar `REQUER AJUSTES`, o ajuste volta ao agente responsavel pelo problema, preservando os contratos e ADRs.

## Regras de aderencia as ADRs

- ADR-001: manter Node.js, TypeScript, Fastify, SQLite, Sequelize e frontend puro.
- ADR-002: usar JWT e bcrypt para autenticacao; tratar sucesso/falha de login com feedback visual. Como esta ADR esta `Proposed`, qualquer conflito com ADR aceita deve ser explicitado antes de implementar.
- ADR-003: organizar backend por dominio, com modulos como `auth` e `tasks`, alem de shared para middlewares, database, errors e utils.
- ADR-004: respostas da API devem seguir envelope padrao: sucesso com `{ success: true, data }`; erro com `{ success: false, error: { code, message } }`.
- ADR-005: validar input com JSON Schema nativo do Fastify.
- ADR-006: respeitar convencoes de nomenclatura para arquivos, variaveis, classes, constantes, tabelas, campos e rotas.
- ADR-007: frontend deve usar design tokens para cores, tipografia, espacamentos e componentes base.
- ADR-008: estado global em JavaScript puro; persistir no `localStorage` apenas JWT e dados basicos do usuario.
- ADR-009: comunicacao frontend/API deve passar por wrapper centralizado de `fetch`, com tratamento global para 401, timeout, erro de rede e erro 500.
- ADR-010: evolucao do banco deve usar migrations e seeders do Sequelize CLI; migrations reversiveis com `up` e `down`.
- ADR-011: frontend deve seguir consistencia visual, hierarquia de informacao, feedback imediato, acessibilidade, mobile-first e componentizacao.

## Criterios que o Reviewer deve validar

### Requisitos funcionais

- Existe CRUD completo de tarefas.
- Existe autenticacao de usuario via JWT.
- Rotas protegidas exigem token valido.
- E possivel filtrar tarefas por `pending` e `done`.
- Existem paginas `home`, `tasks` e `calendar`.

### Backend

- Fastify foi usado corretamente.
- TypeScript esta tipado sem uso desnecessario de `any`.
- Rotas implementadas batem com o contrato do Architect.
- Validacoes usam JSON Schema do Fastify.
- Erros seguem o envelope do ADR-004.
- Senhas sao armazenadas com bcrypt, nunca em texto puro.
- JWT tem validacao centralizada em middleware.
- Persistencia usa SQLite + Sequelize.
- Migrations e seeders seguem ADR-010.
- Nao ha rotas ou comportamento fora do escopo aprovado.

### Frontend

- HTML, CSS e JavaScript sao puros.
- Paginas consomem apenas endpoints implementados pelo Backend.
- Existe wrapper centralizado de API.
- Token e dados basicos do usuario sao persistidos corretamente.
- Lista de tarefas nao e persistida em `localStorage`.
- Loading, erro, sucesso, estado vazio e 401 possuem feedback visual.
- Layout e mobile-first, responsivo e consistente.
- Componentes base compartilham tokens visuais.
- Interativos possuem hover/focus.
- Formularios possuem labels e validacao visual antes do submit.
- Contraste e semantica HTML atendem acessibilidade minima.

### Integracao e documentacao

- Outputs dos agentes foram gerados na ordem numerica correta.
- Implementacao corresponde ao `SPEC.MD`.
- Implementacao corresponde aos contratos do Architect.
- ADRs aceitas refletem as decisoes reais do codigo.
- Qualquer desvio de ADR tem justificativa e novo ADR.
- O parecer final diferencia problemas bloqueantes de melhorias opcionais.

## Observacoes de coordenacao

- O workspace pode conter edicoes simultaneas de outros agentes ou do usuario; nenhum agente deve reverter alteracoes que nao fez.
- Antes de sobrescrever qualquer arquivo existente, o agente responsavel deve conferir o estado atual e adaptar sua entrega.
- Decisoes relevantes devem ser registradas em `adr/`, mantendo o historico do projeto.
- Os outputs em `outputs/` sao a trilha de comunicacao entre agentes e devem ser tratados como fonte de verdade operacional.
