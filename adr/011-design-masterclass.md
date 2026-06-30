# ADR-011: Design Masterclass (reflexão, conceitos avançados, treinamento de equipe)

## Status

Accepted

## Data

2026-06-10

## Contexto

O sistema possuirá um frontend desenvolvido com HTML5, CSS3 e JavaScript puro, sem frameworks de interface. Essa decisão reduz complexidade técnica, porém exige uma padronização clara de design para evitar inconsistências visuais, retrabalho e divergências entre desenvolvedores.

Além disso, o projeto será desenvolvido por múltiplos agentes e colaboradores, tornando necessária uma base comum de conhecimento sobre design visual, experiência do usuário (UX), acessibilidade e arquitetura de componentes.

A ausência de diretrizes formais pode resultar em:

- Interfaces inconsistentes entre páginas
- Dificuldade de manutenção do CSS
- Experiência de usuário fragmentada
- Problemas de acessibilidade
- Retrabalho durante revisões

## Decisão

Adotar um conjunto de princípios de Design System e UX como referência obrigatória para todas as decisões visuais do projeto.

A equipe deverá seguir os seguintes pilares:

### 1. Consistência Visual

Todos os componentes devem compartilhar:

- Mesma escala tipográfica
- Espaçamentos padronizados
- Paleta de cores única
- Estados visuais previsíveis
- Convenções de layout reutilizáveis

### 2. Hierarquia de Informação

Interfaces devem comunicar claramente:

- O que é mais importante
- O que é secundário
- O que exige ação do usuário

Para isso serão utilizados:

- Contraste visual
- Peso tipográfico
- Espaçamento
- Agrupamento de informações

### 3. Feedback Imediato

Toda ação do usuário deve gerar resposta visual adequada:

- Loading
- Sucesso
- Erro
- Confirmação
- Estado vazio

Exemplos:

- Login realizado com sucesso
- Erro de autenticação
- Tarefa criada
- Falha de comunicação com API

### 4. Acessibilidade

Interfaces devem seguir boas práticas baseadas na WCAG:

- Contraste mínimo adequado
- Navegação por teclado
- Labels em formulários
- Estrutura semântica HTML
- Feedback visual não dependente apenas de cor

### 5. Design Mobile First

Novas telas devem ser projetadas inicialmente para dispositivos móveis e posteriormente adaptadas para resoluções maiores.

### 6. Componentização

Mesmo sem framework frontend, elementos recorrentes devem ser tratados como componentes reutilizáveis:

- Navbar
- Botões
- Inputs
- Cards
- Modais
- Alertas
- Tabelas

## Treinamento da Equipe

Antes do desenvolvimento visual, todos os agentes e desenvolvedores devem considerar os seguintes conceitos:

### Fundamentos

- Contraste
- Repetição
- Alinhamento
- Proximidade (CRAP Design Principles)

### UX

- Heurísticas de Nielsen
- Fluxo de navegação
- Redução de atrito
- Clareza de ações

### Frontend

- CSS Architecture
- Design Tokens
- Responsividade
- Progressive Enhancement

## Alternativas Consideradas

| Alternativa                                                 | Motivo de descarte                           |
| ----------------------------------------------------------- | -------------------------------------------- |
| Cada desenvolvedor definir seu próprio estilo               | Gera inconsistências e retrabalho            |
| Utilizar framework visual completo (Bootstrap, Material UI) | Aumenta dependências e reduz controle visual |
| Definir design apenas durante implementação                 | Alto risco de divergência entre páginas      |

## Consequências

### Positivas

- Interface consistente em todo o sistema
- Menor retrabalho visual
- Melhor experiência para usuários
- Facilidade de manutenção do CSS
- Maior previsibilidade entre agentes e desenvolvedores
- Redução de bugs relacionados à interface

### Negativas

- Tempo inicial maior para definição de padrões
- Necessidade de documentação contínua
- Revisões de design podem bloquear implementações fora do padrão

## Diretrizes Práticas

Antes de criar qualquer tela, verificar:

- Existe componente reutilizável para isso?
- O usuário entende a ação principal em menos de 3 segundos?
- Há feedback visual para sucesso e erro?
- A interface funciona em dispositivos móveis?
- A página mantém consistência com as demais?

## Notas

Este ADR complementa:

- ADR-001 (Stack Tecnológica)
- ADR-007 (Estrutura Visual do Frontend)
