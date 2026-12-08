---
id: casos-praticos
title: Examples of Applying Risk Classification
sidebar_position: 9
tags: [tipo:exemplo, tema:classificacao, risco, aplicacao]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/01-classificacao-aplicacoes/addon/09-casos-praticos.md
  source_sha256: b2e38d1ec148d44dbc667bd9e0fab679df5a1d7d8cbf6b4135d3ce00ae0f5eb4
  source_commit: 256f441240c3cf9fd9940af614a2f6c31f68c120
  target_sha256: f61b22535de2419d2857693bc1db746cd604a0bffdfeaeab32562ea89ae2d7bd
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [sbdtoe_sbd, validation_evaluation]
  glossary_sha256: aa9660cd34b7e5284bf74e41acd3af6ce8f366c12c19adb198082b2a2d2a24a7
  translated_at: 2026-12-08T12:44:49Z
  stamped_at: 2026-12-08T12:44:49Z
  reviewed_by: null
---

# Practical Cases of Risk Classification

The following examples illustrate different legitimate ways of classifying applications in SbD-ToE, demonstrating:

- direct application of the E/D/I model;
- impact of data and regulatory context;
- use of conservative classification by operational criticality;
- influence of advanced automation (incl. AI) where relevant.

The objective is not to find the “perfect classification”,  
but to ensure the appropriate level of care and control.

---

## 📝 Case 1 - Public E-commerce Platform {#-caso-1---plataforma-de-e-commerce-pública}

**Context**  
Online sales platform, with direct payments and integration with third parties.

- **Exposure (E)**: Public (web + mobile app) → **3**  
- **Data Type (D)**: Personal data + payment data → **3**  
- **Impact (I)**: Financial, reputational and legal → **3**

**Classification:**  
**E + D + I = 9 → L3 (High Risk)**

**Rationale**  
Even without considering past incidents, the combination of public exposure, sensitive data and direct business impact justifies maximum rigour.

**Practical implications**:
- Complete and traceable security requirements  
- Formal threat modelling  
- Continuous SBOM and SCA  
- Continuous DAST, fuzzing and regression validation  

---

## 📝 Case 2 - Internal Hospital HR Portal {#-caso-2---portal-interno-de-rh-hospitalar}

**Context**  
Internal application, accessible only on the hospital network, used for HR management.

- **Exposure (E)**: Internal → **1**  
- **Data Type (D)**: Clinical and financial data of staff → **3**  
- **Impact (I)**: Legal (GDPR), sensitive confidentiality → **3**

**Classification:**  
**E + D + I = 7 → L3 (High Risk)**

**Rationale**  
Low exposure does not offset the nature of the data or the legal impact.  
This is a classic example of a common error avoided by the SbD-ToE model.

**Important note**  
This case demonstrates that:
> *“internal” does not mean “low risk”*.

---

## 📝 Case 3 - B2B Invoicing System {#-caso-3---sistema-de-faturação-b2b}

**Context**  
System used by authenticated business customers, with ERP integration.

- **Exposure (E)**: Authenticated external access → **2**  
- **Data Type (D)**: Billing and contact data of business customers (personal and confidential, with no payment data or other regulated data) → **2**  
- **Impact (I)**: Operational and financial → **2**

**Classification:**  
**E + D + I = 6 → L2 (Medium Risk)**

**Rationale**  
Relevant system, but with manageable impact and no critical regulated data.

**Practical implications**:
- Formal but proportional security requirements  
- Formal threat model with DFD (`THR-001`, `THR-002`), proportional to the size of the system  
- SCA with a severity policy  
- Regular, not continuous, security testing  

---

## 📝 Case 4 - Internal Task Management Tool {#-caso-4---ferramenta-interna-de-gestão-de-tarefas}

**Context**  
Simple application, used internally for task management.

- **Exposure (E)**: Internal → **1**  
- **Data Type (D)**: Non-sensitive → **1**  
- **Impact (I)**: Low → **1**

**Classification:**  
**E + D + I = 3 → L1 (Low Risk)**

**Rationale**  
Low exposure, low impact and the absence of sensitive data justify minimal controls.

**Practical implications**:
- Linters and basic code review  
- General security good practices  
- No requirement for advanced testing  

---

## 📝 Case 5 - Core Service with Critical DRP (Conservative Classification) {#-caso-5---serviço-core-com-drp-crítico-classificação-conservadora}

**Context**  
Central business service, classified as Critical in the DRP:

- RTO < 1h  
- RPO ≈ 0  
- An outage halts the organisation's operations  

**Strict technical analysis**:
- Controlled exposure  
- Moderately sensitive data  

**Decision adopted**:
- **Direct classification as L3**, by operational criticality

**Rationale**  
Even if the technical risk could be L2, the cost of failure justifies  
**treatment as a high-risk application**.

> This is an explicit example of *deliberate over-classification*,  
> accepted and recommended in SbD-ToE.

---

## 📝 Case 6 - Application with Advanced Automation (incl. AI) {#-caso-6---aplicação-com-automação-avançada-incl-ia}

**Context**  
Internal application that uses assistive automation to:
- generate code,
- approve configuration changes,
- execute actions with real impact.

- **Exposure (E)**: Internal, but with external integrations → **2**  
- **Data Type (D)**: Code, configurations, occasional secrets → **2**  
- **Impact (I)**: Automatic changes with real effect → **3**

**Classification:**  
**E + D + I = 7 → L3 (High Risk)**

**Rationale**  
The classification is not high because of “using AI”,  
but because there is:
- delegation,
- speed,
- and impact without mandatory human validation.

---

## 📌 Conclusion {#-conclusão}

These examples demonstrate that:

- risk classification is not mechanical;
- SbD-ToE accepts conservative and pragmatic decisions;
- the ultimate objective is always:
  > **to apply the right level of care, control and validation**.

The coherence of the model lies in proportionality,  
not in an obsession with the perfect score.
