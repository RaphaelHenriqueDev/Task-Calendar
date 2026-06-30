# ADR-002: Estratégia de autenticação JWT (expiração, refresh token, armazenamento)

## Status

Proposed

## Data

2026-06-10

## Contexto

Precisamos definir a estratégia de autenticação JWT, incluindo a expiração dos tokens, a necessidade e o funcionamento de refresh tokens, e como os tokens serão armazenados no frontend. Esta decisão impacta diretamente a segurança e a experiência do usuário, afetando tanto o desenvolvimento do backend quanto do frontend.

## Decisão

Implementar JWT e Bcrypt no backend para maior segurança, e confidencialidade seguindo as normas da LGPD(Lei Geral de Proteção de Dados), no front-end implementar feedbacks visuais dinâmicos e interativos que permitam a compreensão de que seu login foi um sucesso ou uma falha.
