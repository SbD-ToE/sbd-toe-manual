---
id: policies-relevantes
title: Policies
description: Políticas organizacionais necessárias para garantir segurança, rastreabilidade e governação de containers e imagens ao longo do ciclo de vida.
tags: [políticas, containers, imagens, supply chain, kubernetes, devsecops, cloud]
sidebar_position: 60
---

# Políticas Organizacionais - Containers e Imagens

A aplicação eficaz do **Capítulo 09 - Containers e Imagens** requer a existência de **políticas organizacionais formais** que enquadrem e reforcem as práticas de construção, validação, assinatura, governação e execução de containers e imagens.

Estas políticas asseguram que:

- As imagens são construídas de forma **segura, rastreável e reprodutível**, com proveniência verificável;  
- A execução de containers ocorre em ambientes **protegidos, auditáveis e controlados**;  
- Existe **governação clara sobre os registos e pipelines** que manipulam artefactos de containerização.

---

## 📄 Políticas Organizacionais Relevantes {#-políticas-organizacionais-relevantes}

| Nome da Política | Obrigatória? | Aplicação | Resumo do Conteúdo Necessário |
|------------------|--------------|------------|--------------------------------|
| [**Política de Containers Seguros**](/sbd-toe/assets/policies/policy-containers-seguros) | ✅ Sim | Todos os pipelines de build e ambientes de execução de containers | Imagem base de origem verificada (digest a partir de L2), Dockerfile seguro, registos autenticados, _scanning_ com bloqueio por severidade e nível, assinatura e verificação de proveniência a partir de L2, _securityContext_, _admission control_, isolamento de rede, segredos fora da imagem e monitorização de runtime. |
| [**Política de Golden Base Images**](/sbd-toe/assets/policies/policy-golden-base-images) | ✅ Sim | Pipelines de build e catálogo de imagens base | Renovação periódica de imagens base em todos os níveis; catálogo formal de _golden base images_ a partir de L2, com aprovação, versionamento, SLA de _patching_, depreciação e revogação. |
| [**Política de Gestão de Segredos**](/sbd-toe/assets/policies/policy-gestao-segredos) | ✅ Sim | Pipelines, imagens e runtime | Proibição de segredos na imagem, injeção em runtime, OIDC e TTL curto, rotação e revogação. |
| [**Política de Rastreabilidade e Auditoria**](/sbd-toe/assets/policies/policy-rastreabilidade) | ✅ Sim | Artefactos de build e registos | SBOM por build, assinatura e proveniência a partir de L2, correlação commit → pipeline → digest → deploy, retenção de evidências. |
| [**Política de CI/CD Seguro**](/sbd-toe/assets/policies/policy-cicd-seguro) | ✅ Sim (builders efémeros a partir de L2) | Builders e runners de imagens | Builders efémeros, mínimos e isolados, cache controlada, assinatura dos artefactos produzidos. |
---

## 📃 Estrutura mínima de cada política {#-estrutura-mínima-de-cada-política}

Cada política deve conter:

- **Objetivo e âmbito** (artefactos, pipelines, ambientes abrangidos);  
- **Papéis e responsabilidades** (DevOps, Cloud Ops, AppSec, Auditoria);  
- **Controlos técnicos obrigatórios** (validações automáticas, gates, segregação de funções);  
- **Integração CI/CD** (pontos de controlo e bloqueios automáticos);  
- **Evidências e métricas** (relatórios de _scan_, logs, _attestations_, auditorias);  
- **Frequência de revisão** e procedimento de atualização da política.

---

## ✅ Recomendações finais {#-recomendações-finais}

- Todas as políticas devem ser **publicadas e aprovadas pela direção de segurança e engenharia**, e integradas nos processos de *DevSecOps*.  
- A conformidade deve ser **validada periodicamente** através de _checklists_, auditorias técnicas e métricas de maturidade.  
- As políticas devem alinhar-se com as práticas de **Gestão de Dependências** (Cap. 05) e **IaC** (Cap. 08) para garantir coerência da cadeia de fornecimento.  
- Recomenda-se automatizar a verificação de conformidade via **_policy-as-code_**, integrando as regras nos _pipelines_ de build e deploy.  
- A aplicação destas políticas produz evidência que pode ser usada na demonstração de alinhamento com referenciais de _software supply chain security_ como o SSDF, o SLSA e os CIS Benchmarks.

