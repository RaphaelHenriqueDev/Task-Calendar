# ADR-001: Stack Tecnológica do Sistema de Gerenciamento de Tarefas

## Status

Accepted

## Data

2026-06-10

## Contexto

Precisamos construir um sistema web de gerenciamento de tarefas com
autenticação JWT, CRUD completo e filtros por status. O sistema precisa
de uma API REST no backend e páginas web no frontend (home, tasks,
calendar). A stack deve ser simples o suficiente para desenvolvimento
ágil, sem abrir mão de tipagem forte e organização.

## Decisão

### Backend

- **Runtime:** Node.js
  - Ecossistema maduro, ampla disponibilidade de pacotes, familiar ao time
- **Linguagem:** TypeScript
  - Tipagem estática reduz bugs em runtime e melhora DX com autocomplete
- **Framework:** Fastify
  - ~2x mais rápido que Express em benchmarks
  - Schema validation nativo com JSON Schema
  - Suporte nativo a TypeScript
- **Banco de dados:** SQLite
  - Zero configuração de servidor
  - Ideal para desenvolvimento e sistemas de pequeno/médio porte
  - Arquivo único, fácil de versionar e resetar em dev
- **ORM:** Sequelize
  - Abstração de queries com suporte a migrations
  - Compatível com SQLite
  - Modelos tipados via `sequelize-typescript`

### Frontend

- **HTML5 + CSS3 + JavaScript puro**
  - Sem dependência de frameworks — total controle sobre o output
  - Sem etapa de build, abre direto no browser
  - Páginas: home, tasks, calendar
  - Comunicação com a API via `fetch`

### Autenticação

- **JWT (JSON Web Token)**
  - Stateless — sem necessidade de session store
  - Token armazenado no `localStorage` do frontend
  - Middleware de validação no Fastify para rotas protegidas

## Alternativas consideradas

| Alternativa           | Motivo de descarte                                  |
| --------------------- | --------------------------------------------------- |
| Express               | Mais lento, sem schema validation nativo            |
| React/Vue no frontend | Complexidade desnecessária para 3 páginas           |
| PostgreSQL            | Requer servidor separado, overhead para este escopo |
| Prisma                | Mais moderno, mas Sequelize já é familiar ao time   |
| Sessions/Cookies      | Stateful, exige armazenamento server-side           |

## Consequências

### Positivas

- Setup rápido, sem dependências de infraestrutura externa
- TypeScript garante contratos claros entre módulos
- Fastify facilita validação de input sem bibliotecas extras
- Frontend leve, zero build step

### Negativas

- SQLite não escala bem para múltiplos writers simultâneos
- JWT sem refresh token exige relogin após expiração
- CSS/JS puro exige mais disciplina para manter consistência visual
- Sequelize tem verbosidade maior que Prisma em queries complexas

## Notas

Se o sistema crescer para múltiplos usuários simultâneos em produção,
revisar migração de SQLite → PostgreSQL (ver ADR-002 quando aplicável).
JWT deve ter expiração curta (ex: 1h) com refresh token como melhoria futura.
