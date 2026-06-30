# Output do Frontend — Revisão Visual (Task Calendar)

## Resumo das correções solicitadas

Implementação alinhada ao feedback do usuário sobre branding, cores, tipografia, login e calendário responsivo.

## 1. Marca

- **Agnt Tasks** → **Task Calendar** em navbar, login, títulos e badge da marca (`TC`).

## 2. Paleta — modo diurno e noturno

| Modo | Inspiração | Primary | Superfície |
| --- | --- | --- | --- |
| Diurno | Disney / azul ousado | `#113ccf` | `#f0f5ff` com gradiente hero |
| Noturno | Cursor IDE | `#4da3ff` / `#007acc` | `#1e1e1e`, `#252526` |

- Toggle de tema na navbar e na tela de login.
- Preferência salva em `localStorage` (`task-calendar-theme`).

## 3. Tipografia — apenas 3 fontes (aprovado)

| Fonte | Uso |
| --- | --- |
| **Nunito** | Títulos, marca, hero |
| **DM Sans** | Corpo, labels, botões, UI |
| **JetBrains Mono** | Datas, métricas, badges, calendário |

Pesos equilibrados: títulos 600–700, corpo 400–500, sem excesso de bold 800+.

## 4. Login — correções

- Alerta de erro **dentro do `<form>`**, oculto com `[hidden]` até haver mensagem (elimina faixa vazia abaixo de "Entrar").
- **"Não tem conta?"** com acento e tipografia profissional.
- **"Criar conta"** como `.text-link` discreto (sem botão ghost bold).
- Hero com gradiente e slogan com mais presença visual.
- Focus em inputs: **anel azul** (`--color-focus-ring`), nunca laranja/vermelho em foco normal.
- Vermelho mantido **somente** em `aria-invalid="true"` (validação — nota 8/10 preservada).

## 5. Home

- Pesos tipográficos equilibrados nos cards de resumo e títulos de seção.
- Acentuação corrigida (Visão geral, Concluídas, descrição).

## 6. Calendário

- Cabeçalho de mês destacado em `.calendar-toolbar`.
- Colunas **Dom · Seg · Ter · Qua · Qui · Sex · Sáb** no desktop.
- Pills com `text-overflow: ellipsis` e `min-width: 0` (overflow corrigido).
- **Mobile:** agenda compacta por dia com tarefas (substitui grade de células gigantes).
- Contador de tarefas como badge pequeno, não número solto confuso.

## Arquivos alterados

- `frontend/styles/variables.css`
- `frontend/styles/global.css`
- `frontend/styles/components.css`
- `frontend/scripts/theme.js` (novo)
- `frontend/scripts/ui.js`
- `frontend/scripts/auth.js`
- `frontend/scripts/calendar.js`
- `frontend/scripts/home.js`
- `frontend/pages/login/index.html`
- `frontend/pages/home/index.html`
- `frontend/pages/tasks/index.html`
- `frontend/pages/calendar/index.html`

## Decisões pendentes de ADR

Recomendado registrar ADR-012 para: marca Task Calendar, sistema de temas e stack tipográfica de 3 fontes.
