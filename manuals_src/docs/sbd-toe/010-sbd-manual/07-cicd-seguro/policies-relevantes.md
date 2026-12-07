---
id: policies-relevantes
title: Policies
description: Conjunto de políticas recomendadas para sustentar e legitimar as práticas de segurança CI/CD descritas no capítulo
tags: [políticas, cicd, pipelines, governança, segurança organizacional]
sidebar_position: 60
---


# Políticas Organizacionais - Segurança em Pipelines CI/CD

A adoção eficaz do Capítulo 07 - CI/CD Seguro - exige a existência de **políticas organizacionais formais** que **regulem, legitimem e sustentem as práticas de segurança aplicáveis à cadeia de integração e entrega contínua**.

---

## 📌 Nota fundamental {#-nota-fundamental}

> ⚠️ As práticas técnicas prescritas neste capítulo (ex: controlo de execução, injeção de segredos, validação de artefactos, segregação de pipelines) **devem ser legitimadas formalmente por políticas organizacionais aprovadas e auditáveis**.

Estas políticas:

- Tornam **obrigatória a aplicação proporcional de controlos de segurança por nível de risco**;
- Estabelecem **regras claras para a execução segura dos pipelines**, evitando decisões ad hoc;
- Permitem auditoria da **proveniência de artefactos e validação das etapas críticas de build e deploy**.

> 🧩 Este capítulo implementa as práticas; as políticas fornecem **a base normativa e vinculativa** para garantir que são corretamente aplicadas.

> 📎 A existência de políticas sobre segurança CI/CD é uma **exigência explícita** ou **recomendação forte** em frameworks como **SLSA**, **SSDF**, **OWASP DSOMM** e guias da **ENISA**.

---

## 🧾 Políticas recomendadas {#-políticas-recomendadas}

| Nome da Política                              | Obrigatória? | Aplicação                                | Resumo do conteúdo necessário |
|-----------------------------------------------|--------------|-------------------------------------------|-------------------------------|
| [Política de CI/CD Seguro](/sbd-toe/assets/policies/policy-cicd-seguro)      | ✅ Sim       | Todas as pipelines de CI/CD               | Execução autorizada (runners permitidos, controlo por branch/contexto, eventos que disparam builds); segregação de ambientes e runners; validação de artefactos e proveniência (hash e assinatura, regras de promoção); revisão das alterações ao pipeline por PR (`CIC-001`) e aprovação técnica de templates. |
| [Política de Gestão de Segredos](/sbd-toe/assets/policies/policy-gestao-segredos)    | ✅ Sim       | Toda a organização                        | Origem e gestão de segredos; proibição de hardcoded; mascaramento em logs; integração com cofres. |
| [Política de Classificação de Risco Aplicacional](/sbd-toe/assets/policies/policy-classificacao-risco)  | ✅ Sim       | Todas as aplicações classificadas (`CLA-001`) | Mapeamento entre nível de risco e controlos mínimos exigidos no pipeline. |

---

## 📋 Estrutura sugerida de cada política {#-estrutura-sugerida-de-cada-política}

Cada política organizacional deve conter, no mínimo:

- **Objetivo e âmbito** (aplicação a pipelines, ambientes, equipas, tipos de artefactos);
- **Critérios obrigatórios e permissões explícitas** (ex: runners autorizados, fontes de segredos, regras de deploy);
- **Papéis e responsabilidades** (DevOps, Segurança, AppSec, donos de produto);
- **Mecanismos de registo, validação e rastreabilidade** (ex: proveniência, logs de execução, aprovação de exceções);
- **Regras de revisão periódica da política** (ex: revisão anual, ou após incidentes).

---

## ✅ Recomendações finais {#-recomendações-finais}

- As políticas devem ser **oficialmente aprovadas pela gestão técnica e de segurança**;
- Devem estar **acessíveis a todas as equipas envolvidas nos pipelines e entregas**;
- A sua existência é **condição necessária para garantir maturidade e auditabilidade do ciclo CI/CD**;
- A sua aplicação deve ser visível nas práticas definidas neste capítulo, com **ligação direta a controlos e validações no pipeline**.

> 📌 As políticas referidas estão publicadas na secção «Políticas Organizacionais» do Manual e servem de base à versão adaptada por cada organização.
