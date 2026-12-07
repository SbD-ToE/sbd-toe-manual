---
id: checklist-revisao
title: Checklist SbD-ToE - Governança e Contratação
sidebar_position: 20
description: Checklist binário de controlo da aplicação das práticas de governação por projeto
tags: [checklist, revisao, controlo, projeto, excecoes, aprovacao, contratacao]
sidebar_label: Checklist de Revisão
---


# Checklist de Revisão Periódica - Governança e Contratação

Este checklist aplica-se a **projetos, aplicações ou contratos** com impacto técnico e visa validar a aplicação prática das práticas prescritas no Capítulo 14 - Governança e Contratação (`GOV-001` a `GOV-017`).

> 📌 Deve ser usado em revisões formais, auditorias internas, milestones de projeto ou ciclos de revalidação técnica.

---

## 📋 Itens de Verificação {#-itens-de-verificação}

| Item                                                                                                                   | Verificado? |
|------------------------------------------------------------------------------------------------------------------------|-------------|
| Existe modelo formal de governação de segurança aprovado pela direção e revisto há ≤12 meses? (`GOV-001`)             | ☐           |
| A aplicação ou projeto tem owner de segurança formalmente designado e registado? (`GOV-002`)                          | ☐           |
| O nível de criticidade (L1–L3) está documentado e justificado?                                                         | ☐           |
| As alçadas de aprovação por nível de risco estão documentadas e conhecidas pelos decisores, com escalonamento rastreável? (`GOV-003`) | ☐           |
| Os requisitos mínimos proporcionais ao risco estão identificados e aplicados?                                         | ☐           |
| Existe processo formal de gestão de exceções, registando cada exceção com owner, medida compensatória, evidência referenciável, data de expiração (TTL da Política 05 §7) e alerta de revalidação 15 dias antes (ou a meio do TTL, se inferior a 30 dias), bastando em L1 a forma simples (uma linha com dono, prazo de no máximo 90 dias e aprovador da Política 05 §6)? (`GOV-004`/`GOV-005`) | ☐           |
| Os contratos com terceiros incluem cláusulas de segurança proporcionais ao risco? (`GOV-006`)                         | ☐           |
| Os fornecedores com acesso técnico foram validados (questionário/checklist; L3: SBOM, CBOM ou declaração criptográfica, SLA de incidentes, direito de auditoria) antes de onboarding? (`GOV-007`) | ☐           |
| Existe rastreabilidade organizacional por aplicação ligando risco → requisitos → exceções → fornecedores → owner? (`GOV-008`) | ☐           |
| A cadeia de autoridade de cada decisão de risco (quem pediu, avaliou, aprovou) é verificável, com evidência referenciável e retida? (`GOV-009`) | ☐           |
| Existe ciclo de revisão periódica de conformidade por tipo de ativo (L3 trimestral, L2 semestral; fornecedores anual, semestral em L3; em L1, revisão por evento da Política 34 §5.1, com ciclo anual recomendado), com ações corretivas (owner e prazo)? (`GOV-010`) | ☐           |
| Existem KPIs de governação definidos, recolhidos e reportados à gestão, com thresholds que despoletam ação corretiva? (`GOV-011`) | ☐           |
| Existe avaliação de maturidade ativa (SAMM/DSOMM ou equivalente) há ≤12 meses, com plano de evolução (L3)? (`GOV-012`) | ☐           |
| A aplicação consta da matriz de controlo das práticas SbD-ToE e as políticas organizacionais relevantes estão formalmente aprovadas e auditadas? | ☐           |
| Os contratos com provedores de modelos de IA incluem data retention, training opt-out, localização RGPD (Art. 44–49), audit rights, SLA de notificação de mudanças e conformidade com o AI Act art. 53.º (e art. 55.º, se o modelo tiver risco sistémico) quando GPAI, constando o provedor da lista aprovada (`DEP-014`)? | ☐           |
| Existe processo formal de offboarding seguro (revogação de acesso, recuperação de ativos, rotação de segredos) e os decisores têm formação SbD válida nos últimos 12 meses (Cap. 13)? | ☐           |
| Os terceiros completam onboarding técnico e formação obrigatória (por perfil, com quiz de 80% e sandbox de prática, que pode ser partilhado) com *sign-off* registado **antes** de acesso a sistemas, sendo o registo rastreável e retido conforme regulação (`GOV-013`, L2/L3; em L1 recomendado, com o termo de responsabilidade obrigatório)? | ☐           |
| O acesso de contractors ativos é revisto periodicamente (semestral L1 / trimestral L2–L3) com validação de necessidade, remoção de acesso excessivo no próprio dia, revisão assinada e mudanças em *audit trail* (`GOV-014`)? | ☐           |
| Existe política de divulgação coordenada de vulnerabilidades publicada, com canal de receção de relatos externos e prazos de acusação e avaliação definidos? (`GOV-015`) | ☐           |
| O acesso privilegiado e de administração aos sistemas de suporte usa contas dedicadas e individuais, com autenticação multifator e registo das ações, e com os reforços do nível (just-in-time e break-glass em L2; PAM em L3)? (`GOV-016`) | ☐           |
| Cada identidade com acesso é única e associada a uma pessoa ou responsável, com concessão, alteração e retirada registadas e a retirada nos prazos da Política 33 §7.2? (`GOV-017`) | ☐           |

---

## 🔄 Integração Operacional {#-integração-operacional}

- Pode ser usado como **template de revisão recorrente** em Jira, Confluence, SharePoint ou Forms;
- Deve ter validação conjunta por **AppSec, GRC e gestão de produto**;
- Cada item exige **evidência rastreável e versionada**, conforme práticas do Cap. 14.

---

## 🎯 Conformidade e Indicadores {#-conformidade-e-indicadores}

- A validação positiva deste checklist permite declarar **conformidade com o Capítulo 14 - Governança e Contratação**.
- Os resultados podem ser integrados em **dashboards, ciclos de auditoria e métricas de maturidade**.
- Permite derivar **KPIs objetivos** como:
  - % de aplicações com exceções formalmente aprovadas;
  - % de fornecedores validados;
  - % de contratos com cláusulas de segurança;
  - % de projetos com matriz de controlo SbD-ToE atualizada.

---

## 🔗 Ligações cruzadas {#-ligações-cruzadas}

- **Cap. 01** - Classificação de risco (base para aplicação proporcional)
- **Cap. 02** - Requisitos de segurança (alvo de exceções, rastreabilidade)
- **Cap. 05** - Dependências e SBOM (cláusulas e validações contratuais)
- **Cap. 10** - Testes de segurança (validação prática de controlos)
- **Cap. 13** - Formação (validação obrigatória de funções críticas)
- **Cap. 14** `addon/11-controlos-praticas-sbd` - Controlo consolidado das práticas SbD-ToE

> ✅ Este checklist é um mecanismo central de controlo contínuo, proporcional e rastreável da adoção do modelo SbD-ToE em contextos reais de governação e contratação.
