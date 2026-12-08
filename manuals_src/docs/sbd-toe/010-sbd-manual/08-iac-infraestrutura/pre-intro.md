---
id: pre-intro
title: Fundamentação
description: Porque este capítulo é excecional, que fontes suportam o catálogo de requisitos de IaC e como criar/adaptar o catálogo organizacional
tags: [iac, rationale, requisitos, catálogo, segurança, pipelines, terraform, kubernetes, cloud]
sidebar_position: -1
---

# Rationale - Catálogo de Requisitos de IaC

## 🧠 Porque este capítulo é excecional {#-porque-este-capítulo-é-excecional}

Este capítulo é diferente dos restantes. O Cap. 02 - Requisitos de Segurança define uma base comum aplicável a qualquer software; aqui apresenta-se um catálogo técnico especializado (os requisitos de IaC), que cobre riscos e controlos específicos da Infraestrutura como Código (IaC): a integridade do estado, as validações automáticas em *plan/apply*, a composição de ambientes, a rastreabilidade ficheiro→recurso→ambiente e o enforcement no pipeline.

Cada requisito de IaC dá origem a uma user story própria, para que a cobertura seja completa e auditável.

---

## 🔑 Pontos fundamentais da excecionalidade {#-pontos-fundamentais-da-excecionalidade}

### a) Ciclo de vida e equipas diferentes {#a-ciclo-de-vida-e-equipas-diferentes}

Os projetos de IaC têm um ciclo de vida distinto dos projetos aplicacionais. Normalmente:

- **Arquitetura/Infra/Plataforma** mantêm o IaC, definindo clusters, rede, permissões, storage, etc.  
- **Equipas de Desenvolvimento Aplicacional** usam essa infraestrutura para colocar software em produção, mas não controlam a sua configuração de base.

Por isso, este capítulo dirige-se sobretudo a quem constrói e governa a infraestrutura, além de quem desenvolve aplicações.

### b) IaC também é software {#b-iac-também-é-software}

Um projeto de IaC é um projeto de software, e por isso deve cumprir os controlos transversais já definidos no SbD-ToE:

- Classificação de risco (Cap. 01)  
- Threat modeling (Cap. 03)  
- Pipelines seguros (Cap. 07)  
- Gestão de dependências e SBOM (Cap. 05)  
- Validações automáticas (linters, SAST para IaC)  
- Governação e auditoria (Cap. 14)

⚠️ A diferença é que um erro no IaC afeta todas as aplicações que dependem dessa infraestrutura, e não só uma. Por isso, o IaC deve ser tratado com a mesma disciplina aplicada ao código que serve.

---

## 📚 Fontes técnicas que fundamentam o catálogo {#-fontes-técnicas-que-fundamentam-o-catálogo}

O catálogo de requisitos de IaC resulta da síntese de fontes normativas e de práticas de mercado, entre as quais:

- **CIS Benchmarks** (AWS, Azure, GCP, Kubernetes, Docker, Terraform)  
- **Kubernetes** (Pod Security Standards, Network Policies, Admission Control, Audit Logging)  
- **NIST SP 800-53** e **NIST SP 800-190**  
- **Cloud Security Alliance - CCM**  
- **ISO/IEC 27001** (Annex A: change control, least privilege, segregation of duties)  
- **SSDF (NIST 800-218)** e **SLSA** (supply chain)  
- **Práticas de mercado** (Terraform, Pulumi, OPA, Sentinel, Kyverno)

---

## 🧩 Relação com o Cap. 02 - Requisitos de Segurança {#-relação-com-o-cap-02---requisitos-de-segurança}

- Os requisitos de IaC **complementam** os requisitos de segurança do Cap. 02.  
- Sempre que possível, estabelece-se rastreabilidade direta:  

| Requisito IaC | Objetivo | Mapeamento Cap. 02 | Nota |
|---------------|----------|--------------------|------|
| IAC-001 Backend remoto com locking | Integridade do estado | SEC-CFG-STATE | Uso de S3+DynamoDB+KMS |
| IAC-003 Validações automáticas | Evitar más práticas | SEC-VAL-SHIFTLEFT | `tflint`, `tfsec`, `OPA` em PR |
| IAC-007 Revisão de `plan` | Change control formal | SEC-CRL-PR | `plan` anexado a PR; gate de aprovação |
| IAC-010 Assinatura/Proveniência | Supply chain | SEC-SUPPLY-PROV | Assinatura + proveniência verificada |

---

## 🧱 Como adaptar o catálogo organizacional {#-como-adaptar-o-catálogo-organizacional}

O catálogo aqui publicado (`IAC-001` a `IAC-010`) é um baseline prescritivo, que cada organização deve adaptar à sua realidade seguindo esta metodologia:

1. Inventariar *stacks* e *providers* usados  
2. Classificar riscos (L1–L3)  
3. Selecionar requisitos aplicáveis  
4. Definir thresholds/gates (falhas High/Critical bloqueiam em L1 e L2; Medium ou superior em L3: Política 21 §4.2)  
5. Especificar evidências esperadas (logs, `plan`, SBOM, assinaturas)  
6. Automatizar validações (linters, policies, proveniência)  
7. Governar exceções (registo, prazo, compensações, dupla aprovação em L3)  
8. Auditar e melhorar continuamente (scorecards, métricas de drift, falhas bloqueadas)  

---

## 🧾 Porquê user stories por requisito {#-porquê-user-stories-por-requisito}

Ao contrário de outros capítulos, este trabalha requisito a requisito, além das práticas macro. Cada requisito de IaC transforma-se numa user story própria, porque isso:

- Garante que nenhum requisito fica esquecido  
- Permite integração direta em backlog (cartões reutilizáveis)  
- Assegura rastreabilidade requisito → evidência → prática  
- Facilita a proporcionalidade L1–L3 requisito a requisito

---

## ⚖️ Proporcionalidade L1–L3 (princípios aplicados a IaC) {#️-proporcionalidade-l1l3-princípios-aplicados-a-iac}

| Domínio | L1 (baixo) | L2 (médio) | L3 (crítico) |
|---------|------------|------------|--------------|
| Validações automáticas | Bloqueio High/Critical (Política 21 §4.2) | Bloqueio High/Critical | Bloqueio Medium+ |
| Aprovação de `plan` (apetite AP1; em AP2/AP3, [Política 22 §2](/sbd-toe/assets/policies/policy-aprovacao-plan-iac#2-âmbito-e-obrigatoriedade), com amostra de plans e, em L3, regras aprovadas por duas pessoas) | Obrigatório em produção; recomendado nos restantes ambientes | Obrigatório | Obrigatório + dupla aprovação |
| Backend remoto/estado | Recomendado | Remoto com locking | Remoto + monitorização e break-glass |
| Origem de módulos | Pinagem obrigatória (Política 21 §6.1) | Pinagem obrigatória | Allowlist + revisão formal + SBOM |
| Integridade/proveniência do `plan` | Recomendado | Obrigatório (hash verificado, `IAC-010`) | Obrigatório: assinatura + attestation e rejeição automática |

---

## 📦 Evidências esperadas {#-evidências-esperadas}

- Estrutura de repo por ambiente; `backend.tf`  
- Pipelines com lint/security/policies em PR e main  
- `terraform plan` anexado a PR, aprovado antes de `apply`  
- Registo de exceções com prazo e compensações  
- SBOM de módulos/providers  
- Assinaturas + proveniência (SLSA)  
- Logs correlacionados commit→pipeline→apply  
- Dashboards de compliance e drift  

---

## 🚫 Anti-padrões frequentes em IaC {#-anti-padrões-frequentes-em-iac}

Os anti-padrões mais perigosos e recorrentes são:

- **Terraform local state sem locking** → corrupção concorrente  
- **Apply direto a produção sem plan aprovado** → alterações não rastreáveis  
- **Módulos externos pinados a branch (`main`)** → risco de supply chain  
- **Ausência de network policies/admission control** → superfícies de ataque expandidas  
- **Segredos hardcoded em variáveis IaC** → exposição acidental  
- **Falta de SBOM/assinatura de artefactos** → builds e deploys não confiáveis  

---

## 🏛️ Governação e métricas {#️-governação-e-métricas}

O catálogo tem de ser governado e medido. Recomenda-se:

- **Ownership**: Arquitetura/Plataforma + AppSec  
- **Revisão periódica**: trimestral do catálogo de requisitos de IaC  
- **KPIs/KRIs**:  
  - % de PRs com `plan` aprovado antes de `apply`  
  - Cobertura de scanners em IaC  
  - % de módulos pinados/validados  
  - Nº e idade média de exceções ativas  
  - Drift detetado e tempo até correção  

---

## 📌 Como ler este capítulo {#-como-ler-este-capítulo}

1. Ler este Rationale para compreender a excecionalidade e a metodologia.  
2. Seguir para o `intro.md` para o enquadramento, os papéis e as políticas.  
3. Usar o `aplicacao-lifecycle.md` para a integração prática no SDLC.  
4. Consultar o `20-checklist-revisao.md` para o controlo operacional.  
5. Rever exemplos e templates no diretório `addon/`.

A cadeia é: requisitos → user stories → evidências → proporcionalidade → auditoria. É ela que dá ao IaC o mesmo rigor de qualquer outro artefacto crítico de software.

---
