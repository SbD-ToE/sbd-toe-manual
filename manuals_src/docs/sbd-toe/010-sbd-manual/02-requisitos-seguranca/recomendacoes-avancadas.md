---
id: recomendacoes-avancadas
title: Práticas Avançadas em Requisitos de Segurança
description: Recomendações reforçadas para ambientes com maior exigência regulatória ou maturidade
tags: [avançado, requisitos, rastreabilidade, validação, políticas]
sidebar_position: 30
---

# Práticas Avançadas em Requisitos de Segurança

Este anexo apresenta **práticas avançadas não obrigatórias** que podem ser adotadas por organizações com maior maturidade, exigência normativa (ex: PCI-DSS, ISO 26262, IEC 62443), ou necessidade de rastreabilidade e auditoria formal.

> Estas recomendações **não substituem** os requisitos do catálogo SbD-ToE, nem são consideradas no cálculo de maturidade ou mitigação de ameaças.  
> Servem como **extensão facultativa** para contextos críticos, e contribuem para o alinhamento com modelos como o **DSOMM** (Design & Development).

---

## 🔀 1. Rastreabilidade Automatizada {#-1-rastreabilidade-automatizada}

> **Objetivo**: Permitir rastreabilidade contínua entre requisitos, código, testes e validações.

- Usar ALM com suporte a rastreabilidade (ex: Codebeamer, Jama, Polarion, Jira + plugins)
- Criar **ligações bidirecionais** entre requisitos e artefactos (a rastreabilidade bidirecional requisito → código já é obrigatória em L2 e L3 pela [Política 07 §4](/sbd-toe/assets/policies/policy-requisitos-seguranca#4-seleção-proporcional-de-requisitos); a prática avançada é automatizá-la e estendê-la a testes e validações)
- Automatizar extração de coverage por requisito (ex: CI valida que cada requisito está coberto)

---

## 🧪 2. Critérios de Aceitação em BDD / Linguagem Formal {#-2-critérios-de-aceitação-em-bdd--linguagem-formal}

> **Objetivo**: Tornar os requisitos testáveis e verificáveis por máquina.

- Usar Gherkin (Given–When–Then) ou formatos equivalentes
- Para ambientes críticos, considerar linguagens como OCL, TLA⁺ ou modelos EARS
- Exemplo em Gherkin:

```gherkin
Feature: Autenticação multifator

  Scenario: Acesso por utilizador administrativo
    Given o utilizador possui privilégios de administrador
    When efetua login com credenciais válidas
    Then é solicitado a fornecer segundo fator de autenticação
```

---

## 📦 3. Catálogos Internos e Perfis de Requisitos {#-3-catálogos-internos-e-perfis-de-requisitos}

> **Objetivo**: Reutilizar e padronizar requisitos comuns por tipo de aplicação.

- Criar perfis por domínio (ex: API interna, mobile app)
- Manter templates versionados com REQ-IDs e critérios por tipo
- Validar os perfis com equipas técnicas e de arquitetura

---

## 📄 4. Integração com Threat Modeling {#-4-integração-com-threat-modeling}

> **Objetivo**: Alinhar os requisitos com ameaças reais modeladas.

- Ligar REQ-IDs a threats (ex: `VAL-004`, sanitização contra injeções, mitiga ameaças STRIDE de *Tampering*)
- Justificar requisitos com outputs de modelos (ex: DFDs, IriusRisk)
- Usar marcações automatizadas com ferramentas como ThreatSpec ou Diagrams as Code

---

## 📊 5. Medição e Gestão de Coverage {#-5-medição-e-gestão-de-coverage}

> **Objetivo**: Monitorizar a definição, aplicação e validação de requisitos.

- Métricas úteis:
  - % com critérios definidos
  - % com testes automatizados
  - % validados em QA
  - % rastreáveis no backlog

- Gerar relatórios por release ou pipeline com estado de cobertura

---

## 🔐 6. Integração com Conformidade Regulatória {#-6-integração-com-conformidade-regulatória}

> **Objetivo**: Garantir que os requisitos cobrem controlos normativos obrigatórios.

- Manter mapeamento com:
  - PCI-DSS v4.0
  - ISO/IEC 27001 + 27002
  - NIST 800-53, 800-171
  - HIPAA, GDPR, ENS, etc.
- Criar camadas de requisitos regulatórios com tags (ex: `#PCI-REQ-8.3`)

---

## 🧠 7. Exemplos de Maturidade Elevada {#-7-exemplos-de-maturidade-elevada}

| Prática                                 | Valor acrescentado                                  | Ferramentas sugeridas              |
|-----------------------------------------|-----------------------------------------------------|-------------------------------------|
| Lig. autom. entre REQ-ID e código      | Audibilidade e conformidade                         | Semgrep, GitHub Adv. Security      |
| Critérios em Gherkin                    | Testabilidade e validação contínua                | Cucumber, Behave                   |
| Rastreabilidade bidirecional            | Suporte a auditorias reguladas                      | Jama, Jira Traceability Matrix     |
| Métricas de coverage de requisitos      | Visibilidade e melhoria contínua                   | TestRail, dashboards customizados  |
| Perfis de requisitos internos           | Escalabilidade e padronização                     | Catálogo interno versionado        |

---

## 🤖 8. Requisitos como Código (Policy as Code) {#-8-requisitos-como-código-policy-as-code}

> **Objetivo**: Representar requisitos em formato estruturado e aplicável automaticamente.

- Usar YAML, Rego (OPA), JSON Schema, `.policy`
- Integrar com pipelines para validação automática
- Exemplo em Rego:

```rego
# Identificadores ilustrativos (EX-…); não correspondem ao Catálogo de Requisitos do Cap. 02.
package security.requisitos

default permitir = false

permitir {
  input.req_id == "EX-AUT-001"
  input.mfa_ativo == true
}
```

> 📍 Esta prática responde diretamente ao **DSOMM - Policy as Code**.

---

## 🧰 9. Requisitos Derivados de Princípios de Design Seguro {#-9-requisitos-derivados-de-princípios-de-design-seguro}

> **Objetivo**: Traduzir princípios de arquitetura em requisitos verificáveis.

- Mapear REQ-IDs para princípios como *Least Privilege*, *Fail Safe Defaults*
- Criar "Design Guidelines to REQ" mappings
- Garantir que decisões de arquitetura resultam em requisitos rastreáveis

> 🧐 Esta prática reforça o alinhamento com o **DSOMM - Design & Development**.

---

## ✅ Considerações Finais {#-considerações-finais}

Fora dos pontos em que coincidem com uma obrigação do nível (como a rastreabilidade bidirecional em L2 e L3), estas práticas **não são obrigatórias**, mas recomendadas quando:

- A organização está sujeita a certificações formais
- A criticidade exige rastreabilidade total
- Existem equipas grandes e multidisciplinares
- É necessário suportar auditorias de terceiros

> 📌 Este anexo pode ser estendido com exemplos reais e scripts de rastreabilidade automática.
