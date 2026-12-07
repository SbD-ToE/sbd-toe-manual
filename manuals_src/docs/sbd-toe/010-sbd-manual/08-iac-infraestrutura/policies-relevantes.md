---
id: policies-relevantes
title: Policies
description: Políticas organizacionais necessárias para enquadrar e reforçar a governação e segurança na utilização de Infrastructure as Code (IaC)
tags: [políticas, infraestrutura como código, cloud, devsecops, pipelines, configuração segura]
sidebar_position: 60
---

# Políticas Organizacionais - IaC e Infraestrutura como Código

A aplicação eficaz do **Capítulo 08 - IaC e Infraestrutura como Código** exige a existência de **políticas organizacionais formais** que enquadrem, reforcem e legitimem as práticas de governação técnica, segurança e validação associadas à automatização da infraestrutura.

Estas políticas asseguram que:

- A infraestrutura é tratada como **artefacto de software**, sujeita às mesmas regras de controlo, qualidade e rastreabilidade do código-fonte;
- A gestão de ambientes e recursos é **determinística, auditável e reversível**;
- A segurança e a conformidade são **validadas antes da aplicação** de qualquer alteração de infraestrutura.

---

## 📄 Políticas Organizacionais Relevantes {#-políticas-organizacionais-relevantes}

| Nome da Política | Obrigatória? | Aplicação | Resumo do Conteúdo Necessário |
|------------------|--------------|------------|--------------------------------|
| [**Política de IaC Seguro**](/sbd-toe/assets/policies/policy-iac-seguro) | ✅ Sim | Todos os repositórios e pipelines que definem ou aplicam infraestrutura | Princípios, papéis e responsabilidades; *code review*, segregação de ambientes, controlo de acesso e aprovação antes de *apply*; *IaC scanning* e validações antes do *merge* e do *deploy*, com *policy-as-code* por nível; controlos mínimos de configuração (IAM, rede, storage, logging), com linhas de base (CIS, ENISA Cloud), e deteção de *drift*; gestão de módulos com origem confiável e versão fixa (`IAC-004`); registo das alterações com *commit ID*, *pipeline run* e evidência de aprovação. |
| [**Política de Gestão de Segredos**](/sbd-toe/assets/policies/policy-gestao-segredos) | ✅ Sim | Repositórios IaC, pipelines e ferramentas de orquestração | Proíbe inclusão de segredos em código; obriga uso de cofres de segredos; estabelece rotação, âmbitos mínimos e monitorização de acessos. |
| [**Política de Rollback**](/sbd-toe/assets/policies/policy-rollback) | ✅ Sim | Ambientes de produção | Mecanismos de reversão e testes periódicos de restauração de configuração e estado, proporcionais ao nível (US-12). |
| [**Política de Aprovação de Plan IaC**](/sbd-toe/assets/policies/policy-aprovacao-plan-iac) | ✅ Sim | DevOps, AppSec | Revisão humana obrigatória antes de *apply*; critérios de impacto; separação de funções e SoD |

---

## 📃 Estrutura mínima de cada política {#-estrutura-mínima-de-cada-política}

Cada política deve conter, no mínimo:

- **Objetivo e âmbito** (tecnologias, ambientes, equipas abrangidas);  
- **Papéis e responsabilidades** (DevOps, Cloud Engineer, AppSec, Auditoria);  
- **Critérios obrigatórios e controlos técnicos** (validações automáticas, *gates*, segregação);  
- **Integração CI/CD** (momentos de verificação, *policy-as-code*, aprovação);  
- **Evidências rastreáveis** (logs, relatórios, *pull requests*);  
- **Frequência de revisão e auditoria de conformidade.**

---

## ✅ Recomendações finais {#-recomendações-finais}

- As políticas devem ser **publicadas e geridas centralmente** no repositório de políticas técnicas da organização.  
- Devem estar **integradas nos pipelines CI/CD** como mecanismos automáticos de conformidade (*policy enforcement*).  
- A sua aplicação deve ser **avaliada nos checklists de revisão por projeto** do capítulo e em auditorias de segurança.  
- Recomenda-se alinhamento contínuo com **benchmarks CIS/ENISA** e com práticas dos *cloud providers*.  
- A conformidade com estas políticas é **critério formal de maturidade** em segurança de infraestrutura e DevSecOps.

> 📁 As políticas referidas estão publicadas na secção «Políticas Organizacionais» do Manual e servem de base à versão adaptada por cada organização.
