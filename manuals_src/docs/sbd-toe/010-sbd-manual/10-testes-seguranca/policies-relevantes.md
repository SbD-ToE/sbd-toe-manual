---
id: policies-relevantes
title: Policies
description: Políticas formais necessárias para legitimar e operacionalizar a validação contínua da segurança das aplicações.
tags: [policy, organizacional, testes, segurança, validação, dsoom, ssdf, samm]
sidebar_position: 60
---


# Políticas Organizacionais - Testes de Segurança

A aplicação eficaz do **Capítulo 10 - Testes de Segurança** exige que existam **políticas organizacionais formais** que definam:

- O **que testar**, **quando testar** e **como validar** a segurança das aplicações;
- Os **níveis mínimos exigidos** de cobertura e proporcionalidade por criticidade (L1–L2–L3);
- A **gestão de findings**, **exceções**, **revalidações** e **mecanismos de rastreabilidade**;
- A **execução periódica de testes ofensivos (PenTesting)** como reforço e validação complementar a mecanismos automatizados.

---

## 📌 Nota fundamental {#-nota-fundamental}

> ⚠️ A validação de segurança eficaz não depende apenas de ferramentas - depende de **políticas claras que estabeleçam critérios, responsabilidades e controlo contínuo**.

Estas políticas:

- **Formalizam os requisitos mínimos de validação por tipo de aplicação** e risco;
- **Definem critérios de aprovação e rejeição de releases com base em segurança**;
- **Obrigam à rastreabilidade entre findings, exceções, decisões e releases**;
- **Estabelecem o uso de validação ofensiva manual (PenTesting) como reforço complementar onde aplicável**;
- **Facilitam auditorias externas, conformidade normativa e melhoria contínua**.

> 🧩 Este capítulo **executa e operacionaliza políticas organizacionais** relativas à validação contínua e testes de segurança.

---

## 🧾 Políticas recomendadas {#-políticas-recomendadas}

| Nome da Política                                       | Obrigatória? | Aplicação                                 | Resumo do conteúdo necessário |
|--------------------------------------------------------|--------------|--------------------------------------------|-------------------------------|
| [Política de Estratégia de Testes de Segurança](/sbd-toe/assets/policies/policy-estrategia-testes)       | ✅ Sim       | Todas as aplicações   | Técnicas de teste exigidas por nível (§2), *gates* por nível (§3), gestão centralizada de findings com triagem e SLA por severidade (§4), evidência por release (§5), falsos positivos (§6) e *eval suites* para agentes (§7). |
| [Política de Gestão de Exceções de Segurança](/sbd-toe/assets/policies/policy-gestao-excecoes)  | ✅ Sim       | Quando um finding não é corrigido no SLA ou um *gate* é ultrapassado          | Justificação técnica, aprovador por alçada, prazo de validade, revisão periódica, mitigação compensatória. |
| [Política de DAST e Fuzzing](/sbd-toe/assets/policies/policy-dast-fuzzing) | ✅ Sim (DAST a partir de L2; fuzzing obrigatório em L3, recomendado em L2) | Aplicações L2/L3, APIs públicas | DAST autenticado em staging, fuzzing em endpoints críticos, gestão de findings dinâmicos. |
| [Política de PenTesting Ofensivo](/sbd-toe/assets/policies/policy-pentesting)            | ✅ Sim (L2 e L3)  | Aplicações L2/L3, APIs externas, produtos críticos | Periodicidade definida (anual em L2/L3, com os gatilhos da §9), âmbito, metodologia, objetivos (black-box/grey-box), reporte e follow-up obrigatório. |
| [Política de Release Seguro](/sbd-toe/assets/policies/policy-release-seguro) | ✅ Sim | Todas as aplicações com entrega contínua | Checklist de release, go/no-go baseado em segurança, aceitação de risco documentada. |
---

## 📋 Estrutura sugerida de cada política {#-estrutura-sugerida-de-cada-política}

Cada política deve incluir, pelo menos:

- **Objetivo e âmbito** (ex: validação de segurança por tipo de aplicação ou contexto);
- **Critérios obrigatórios por nível de criticidade (L1–L3)**;
- **Requisitos técnicos por tipo de teste** (ex: ferramentas permitidas, formatos, thresholds, âmbitos);
- **Papéis e responsabilidades** (ex: QA, AppSec, produto, equipa Dev, equipa Red Team ou externa);
- **Formato de evidência exigida** (ex: relatórios, logs, dashboards, issues, SBOM);
- **Processos de exceção, follow-up e revalidação periódica**;
- **Ciclo de revisão e melhoria da política**.

---

## ✅ Recomendações finais {#-recomendações-finais}

- Estas políticas devem ser **aprovadas em conjunto pelas áreas de Segurança, Qualidade e Desenvolvimento**;
- Devem ser **documentadas, acessíveis e integradas no ciclo de vida de software**;
- A sua aplicação deve ser **auditável, baseada em evidência objetiva e alinhada com pipelines automatizados e testes ofensivos planeados**;
- A maturidade da organização em validação de segurança depende **não apenas da execução dos testes, mas da existência de critérios formais e consistentes**.

> 📌 Políticas bem definidas são a **garantia de que os testes - automáticos ou manuais - têm impacto real, visível e contínuo na segurança da organização**.
