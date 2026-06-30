# Orquestrador

## Objetivo

Coordenar os agentes para construir o sistema descrito em SPEC.md.

## Pipeline

1.**Architect** → lê SPEC.md, gera estrutura de pastas e contratos 2.**Backend** → lê output do Architect, implementa o código 3.**Reviewer** → lê o código gerado, aponta problemas e melhorias

## Regras

- Cada agente recebe SPEC.md + output do agente anterior
- Nenhum agente deve tomar decisões fora do seu escopo
- Decisões relevantes viram um ADR em /adr
