---
id: organizacao-manual
title: Organização do Manual
description: Os 14 capítulos técnicos agrupados por tema e aplicação no ciclo de vida
sidebar_label: 📋 Organização
sidebar_position: 3
---

# Organização do Manual SbD-ToE

O manual técnico está dividido em **14 capítulos**, agrupados em **4 temas** por conveniência.

## 🎯 Os 4 Grupos Temáticos

### Grupo I — Fundamentos e Contexto Organizacional
**Princípios, governação, risco e capacitação**

- **Cap. 01** — [Classificação de Aplicações](/docs/sbd-toe/sbd-manual/classificacao-aplicacoes/intro) — Definir o nível de risco (L1–L3)
- **Cap. 13** — [Formação e Onboarding](/docs/sbd-toe/sbd-manual/formacao-onboarding/intro) — Capacitar equipas
- **Cap. 14** — [Governação e Contratação](/docs/sbd-toe/sbd-manual/governanca-contratacao/intro) — Estrutura e responsabilidades

### Grupo II — Engenharia Segura
**Do requisito ao desenho testável**

- **Cap. 02** — [Requisitos de Segurança](/docs/sbd-toe/sbd-manual/requisitos-seguranca/intro) — O que implementar
- **Cap. 03** — [Threat Modeling](/docs/sbd-toe/sbd-manual/threat-modeling/intro) — Identificar ameaças
- **Cap. 04** — [Arquitetura Segura](/docs/sbd-toe/sbd-manual/arquitetura-segura/intro) — Desenhar com segurança
- **Cap. 05** — [Dependências, SBOM, SCA](/docs/sbd-toe/sbd-manual/dependencias-sbom-sca/intro) — Gestão de componentes

### Grupo III — Implementação e Automação
**Pipelines, IaC, containers e testes**

- **Cap. 06** — [Desenvolvimento Seguro](/docs/sbd-toe/sbd-manual/desenvolvimento-seguro/intro) — Coding guidelines e validação
- **Cap. 07** — [CI/CD Seguro](/docs/sbd-toe/sbd-manual/cicd-seguro/intro) — Pipelines de construção
- **Cap. 08** — [Infraestrutura como Código (IaC)](/docs/sbd-toe/sbd-manual/iac-infraestrutura/intro) — Infraestrutura segura
- **Cap. 09** — [Containers e Imagens](/docs/sbd-toe/sbd-manual/containers-imagens/intro) — Containerização segura
- **Cap. 10** — [Testes de Segurança](/docs/sbd-toe/sbd-manual/testes-seguranca/intro) — SAST, DAST, etc.

### Grupo IV — Operação e Melhoria Contínua
**Execução, observabilidade e resposta**

- **Cap. 11** — [Deploy Seguro](/docs/sbd-toe/sbd-manual/deploy-seguro/intro) — Lançamentos e rollback
- **Cap. 12** — [Monitorização e Operações](/docs/sbd-toe/sbd-manual/monitorizacao-operacoes/intro) — Logs, alertas, resposta a incidentes

---

## 🔄 Ordem Recomendada de Leitura

Se está a implementar desde o início:

1. **Cap. 01** — Classificar a aplicação (qual o L?)
2. **Cap. 02** — Definir requisitos de segurança
3. **Cap. 03** — Fazer threat modeling
4. **Cap. 04** — Desenhar a arquitetura segura
5. **Cap. 05** — Gerir dependências
6. **Cap. 06** — Implementar com segurança
7. **Cap. 07** — Configurar CI/CD
8. **Cap. 08** — Definir IaC
9. **Cap. 09** — Containerizar
10. **Cap. 10** — Testes de segurança
11. **Cap. 11** — Deploy seguro
12. **Cap. 12** — Monitorização e resposta

Pode ser **não-linear** — pule capítulos irrelevantes para o seu contexto.

---

## 📖 Estrutura de Cada Capítulo

Cada capítulo segue este padrão:

| Secção | O que contém |
|--------|------------|
| **Intro** | Propósito, contexto, alinhamento normativo |
| **Lifecycle** | O que fazer em cada fase: design → dev → teste → deploy → operação |
| **Policies** | Links a NIS2, DORA, CRA, ISO 27001, etc. |
| **Complemento Técnico** | Detalhes técnicos, exemplos, ferramentas, templates |
| **Recomendações Avançadas** | Para L3, contextos especializados |

---

## 🗂️ Acesso Rápido

- **Índice completo** — [/docs/sbd-toe/sbd-manual/index](/docs/sbd-toe/sbd-manual/index)
- **Buscar por regulação** — [Cross-check Normativo](/docs/sbd-toe/cross-check-normativo/intro)
- **Buscar por role** — [Roles & Responsabilidades](./roles-responsabilidades)

---

## 💡 Dicas

- Cada capítulo é **independente** — pode focar-se em um ou vários conforme a necessidade
- O **Índice do Manual** é o ponto central — todas as listas duplicadas apontam para lá
- Use o **Lifecycle** como guia passo-a-passo para implementação
- Consulte **Policies** para alinhar com regulação no seu contexto

---

**Próximo passo?** Leia [Como Usar Este Manual](./como-usar) para mais dicas de navegação.
