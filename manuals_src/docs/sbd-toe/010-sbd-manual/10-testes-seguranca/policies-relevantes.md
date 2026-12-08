---
id: policies-relevantes
title: Policies
description: Políticas formais necessárias para legitimar e operacionalizar a validação contínua da segurança das aplicações.
tags: [policy, organizacional, testes, segurança, validação, dsoom, ssdf, samm]
sidebar_position: 60
---


# Políticas Organizacionais - Testes de Segurança

A aplicação eficaz do Capítulo 10 - Testes de Segurança exige políticas organizacionais formais que definam:

- o que testar, quando testar e como validar a segurança das aplicações;
- os níveis mínimos de cobertura e a proporcionalidade por criticidade (L1–L3);
- a gestão de findings, exceções, revalidações e mecanismos de rastreabilidade;
- a execução periódica de testes ofensivos (PenTesting), que complementam os mecanismos automatizados.

---

## 📌 Nota fundamental {#-nota-fundamental}

Além das ferramentas, a validação de segurança precisa de políticas claras que estabeleçam critérios, responsabilidades e controlo contínuo.

Estas políticas:

- formalizam os requisitos mínimos de validação por tipo de aplicação e risco;
- definem critérios de aprovação e rejeição de releases com base em segurança;
- obrigam à rastreabilidade entre findings, exceções, decisões e releases;
- estabelecem o uso de validação ofensiva manual (PenTesting) onde aplicável;
- facilitam auditorias externas, conformidade normativa e melhoria contínua.

Este capítulo operacionaliza as políticas organizacionais de validação contínua e testes de segurança.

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

- objetivo e âmbito (ex: validação de segurança por tipo de aplicação ou contexto);
- critérios obrigatórios por nível de criticidade (L1–L3);
- requisitos técnicos por tipo de teste (ex: ferramentas permitidas, formatos, thresholds, âmbitos);
- papéis e responsabilidades (ex: QA, AppSec, produto, equipa Dev, equipa Red Team ou externa);
- formato da evidência exigida (ex: relatórios, logs, dashboards, issues, SBOM);
- processos de exceção, follow-up e revalidação periódica;
- ciclo de revisão e melhoria da política.

---

## ✅ Recomendações finais {#-recomendações-finais}

- Estas políticas devem ser aprovadas em conjunto pelas áreas de Segurança, Qualidade e Desenvolvimento;
- Devem ser documentadas, acessíveis e integradas no ciclo de vida de software;
- A sua aplicação deve ser auditável, baseada em evidência objetiva e alinhada com os pipelines automatizados e os testes ofensivos planeados.
