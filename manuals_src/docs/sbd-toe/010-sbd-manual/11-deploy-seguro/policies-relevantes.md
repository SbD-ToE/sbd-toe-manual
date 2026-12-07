---
id: policies-relevantes
title: Policies
description: Políticas formais necessárias para garantir a segurança, reversibilidade e rastreabilidade de deploys em produção.
tags: [policy, organizacional, deploy, rollback, validação, rastreabilidade]
sidebar_position: 60
---


# Políticas Organizacionais - Deploy Seguro

A aplicação consistente e eficaz do Capítulo 11 - **Deploy Seguro** - exige a existência de **políticas organizacionais formais** que regulem as condições técnicas e operacionais para execução de código em produção, com foco em:

- Validação pré-deploy (readiness);
- Gating e aprovação formal;
- Logging, rastreabilidade e reversibilidade;
- Requisitos para rollback testado e documentado.

---

## 📌 Nota fundamental {#-nota-fundamental}

> ⚠️ A execução segura de software em produção **depende de critérios técnicos e operacionais bem definidos e formalizados**.

Estas políticas devem:

- Estabelecer regras para aprovação de releases e gates de deploy;
- Tornar obrigatória a existência de plano de rollback testado;
- Definir papéis e responsabilidades para autorização, validação e execução do deploy;
- Estipular como garantir rastreabilidade e reversibilidade.

> 📑 Estas políticas devem estar alinhadas com os processos definidos no capítulo e ser auditáveis.

---

## 📓 Políticas recomendadas {#-políticas-recomendadas}

| Nome da Política                                  | Obrigatória? | Aplicação                                     | Resumo do conteúdo necessário                                             |
|---------------------------------------------------|--------------|--------------------------------------------------|-------------------------------------------------------------------------|
| [Política de Deploy Seguro](/sbd-toe/assets/policies/policy-deploy-seguro)      | ✅ Sim | Todos os deploys para produção | Promoção apenas de artefactos com proveniência verificada; *gates* de segurança como condição de promoção em todos os níveis (`DPL-003`); validação em staging em L2/L3 (`DPL-007`); evidência por deploy. |
| [Política de Aprovação de Release](/sbd-toe/assets/policies/policy-aprovacao-release)              | ✅ Sim      | Todas as releases para produção                | Critérios de readiness, aprovadores por nível, exceções registadas e temporais, releases de emergência |
| [Política de Rollback](/sbd-toe/assets/policies/policy-rollback)           | ✅ Sim      | Todas as releases com impacto operacional        | Plano de rollback por tipo, teste periódico, execução documentada        |
| [Política de Monitorização Pós-Deploy](/sbd-toe/assets/policies/policy-monitorizacao-pos-deploy) | ✅ Sim em L2/L3; recomendado em L1 | Deploys para produção | Janela de observação, alertas, critérios de rollback e validação humana |
| [Política de Logging Estruturado](/sbd-toe/assets/policies/policy-logging-estruturado)            | ✅ Sim      | Todos os ambientes de produção e staging       | Eventos de segurança obrigatórios, formato estruturado, retenção e correlação com eventos de deploy           |
---

## 📄 Estrutura sugerida de cada política {#-estrutura-sugerida-de-cada-política}

Cada política organizacional deve conter:

- Objetivo e âmbito;
- Regras obrigatórias e condicionantes (ex: não há deploy sem rollback testado);
- Papéis e responsabilidades (Dev, QA, AppSec, Produto);
- Requisitos de rastreabilidade, logging e evidências;
- Modo de integração com pipelines (automático, manual, gated);
- Periodicidade de revisão e auditoria.

---

## ✅ Recomendações finais {#-recomendações-finais}

- Estas políticas devem ser aprovadas pelas áreas de **segurança, QA e produto**;
- Devem estar **acessíveis, versionadas e conhecidas** por todas as equipas envolvidas em deploy;
- Devem ser **implementadas via CI/CD sempre que possível**, com gates, validadores e logs integrados;
- A sua existência é um requisito essencial para deploy seguro, auditável e reversível.

