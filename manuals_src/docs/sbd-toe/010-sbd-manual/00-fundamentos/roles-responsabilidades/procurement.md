---
id: procurement
title: Procurement
sidebar_label: 🛒 Procurement
description: O que o SbD-ToE requer que exista do lado de Procurement
tags: [procurement, fornecedores, contratacao, responsabilidades]
sidebar_position: 11.5
---

# Procurement

## Visão Geral {#visão-geral}

Procurement é **outro domínio da organização**. O Manual não diz como Procurement negoceia; diz o que tem de existir antes de um fornecedor entrar: validação de segurança, cláusulas no contrato, reavaliação periódica.

### Responsabilidades Principais {#responsabilidades-principais}
- Executam o fluxo formal de validação de fornecedores (questionário → análise AppSec → aprovação)
- Garantem, com o Jurídico, que os contratos incluem as cláusulas de segurança
- Coordenam a reavaliação periódica de fornecedores e a escalação de incidentes críticos
- Participam na contratação de provedores de modelos AI, com GRC / Compliance

**Especialização:** *Procurement Officer*, quem executa o fluxo de validação.

### Contexto Organizacional {#contexto-organizacional}
A gestão do risco de terceiros é obrigação expressa em **DORA** (risco de terceiros TIC) e **NIS2** (segurança da cadeia de abastecimento). A decisão e o registo ficam com GRC / Compliance; a execução do fluxo de compra é de Procurement.

## Enquadramento Regulatório {#enquadramento-regulatório}

Suporta:
- **DORA**: Gestão do risco de terceiros TIC
- **NIS2**: Segurança da cadeia de abastecimento
- **CRA**: Diligência sobre componentes de terceiros

---

## Atividades por Capítulo {#atividades-por-capítulo}

### Cap. 14 - Governança e Contratação {#cap-14---governança-e-contratação}
Executar a **validação de fornecedores** antes do onboarding, incluir cláusulas SbD-ToE nos contratos e **reavaliar fornecedores** com a cadência do nível de risco.

**User Stories:**
- [US-02: Cláusulas contratuais de segurança](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-02---cláusulas-contratuais-de-segurança) - Conformidade de fornecedores (com Jurídico)
- [US-06: Execução de fluxo formal de validação de fornecedores](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-06---execução-de-fluxo-formal-de-validação-de-fornecedores) - Requisitos mínimos antes do onboarding
- [US-14: Reavaliação contínua e rotação de fornecedores pós-onboarding](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-14---reavaliação-contínua-e-rotação-de-fornecedores-pós-onboarding) - Reaprovação periódica (com AppSec Engineer)
- [US-21: Contratação de provedores de modelos AI](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-21) - Cláusulas mínimas para provedores AI (com GRC / Compliance e Jurídico)
- [US-24: Dependências criptográficas de fornecedores e serviços externos](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-24) - Dono e interface de cada dependência externa; CBOM ou declaração criptográfica do fornecedor em L3

---

## Referências aos Capítulos {#referências-aos-capítulos}

Para contexto e enquadramento completo:

- [Cap. 14 - Governança e Contratação](/sbd-toe/sbd-manual/governanca-contratacao/intro)
