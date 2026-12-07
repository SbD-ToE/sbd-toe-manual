---
id: casos-praticos
title: Practical Cases of Applying Secure Architecture
sidebar_label: Practical Cases
translation:
  source_locale: pt
  source_path: 010-sbd-manual/04-arquitetura-segura/addon/02-casos-praticos.md
  source_sha256: d865a761907eb560df738b89b8cb565be3dd4f66bad1eaea5159b829eb599983
  source_commit: de4c87781ec54cf49f7bdaca681857af955e36f8
  target_sha256: 31b8b21384bd2f2656ff9615b2e17f9f267d36b851acd738eafb1befe091db02
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, requirement_runtime, risk_level, validation_evaluation]
  glossary_sha256: d22f8d4860a0b2eb7091b4092427833b0989d4a375930fd9bb79c019ebf585b9
  translated_at: 2026-12-07T10:02:03Z
  stamped_at: 2026-12-07T10:02:03Z
  reviewed_by: null
---

# Practical Cases of Applying Secure Architecture

These examples demonstrate how to apply the secure architecture requirements in real contexts, according to the application's risk level (see Chapter 1).

---

## 🏥 Case 1 - Healthcare Application with Public Exposure (High Risk - L3) {#-caso-1---aplicação-de-saúde-com-exposição-pública-risco-elevado---l3}

- Web app in a public cloud with APIs for clinics and patients
- Clinical and personal data processed
- Integration with external services

**Requirements applied:**

| Requirement | Practical application |
|-----------|--------------------|
| ARC-001   | Trust zones defined (public frontend, backend, database) |
| ARC-005   | STRIDE threat modelling applied to the flows between components (critical flows covered and mitigations recorded) |
| ARC-011   | Segmentation between dev/stage/prod environments with isolated permissions and identity |
| ARC-012   | Formal approval checklist completed by AppSec before *go-live* and before releases that change the architecture |
| ARC-013   | Automatic validation of the topology via `Cartography` in CI/CD |

---

## 🧾 Case 2 - B2B Invoicing System (Medium Risk - L2) {#-caso-2---sistema-de-faturação-b2b-risco-médio---l2}

- Internal web app with authenticated users
- Financial and customer data

**Requirements applied:**

| Requirement | Practical application |
|-----------|--------------------|
| ARC-002   | Inventory of externally exposed APIs with the associated controls documented |
| ARC-003   | Architecture review with a formal record and an AppSec checklist |
| ARC-006   | Critical services with active isolation in dedicated subnets |
| ARC-010   | Architecture diagram versioned in the repository (`.drawio`) |

---

## 📝 Case 3 - Internal Task Management Platform (Low Risk - L1) {#-caso-3---plataforma-de-gestão-de-tarefas-internas-risco-baixo---l1}

- Web application accessible only on the internal network
- No sensitive data or external APIs

**Requirements applied:**

| Requirement | Practical application |
|-----------|--------------------|
| ARC-001   | Simple diagram with a single trust zone |
| ARC-008   | Basic validation of the internal data flows |
| ARC-010   | Diagram included in the project wiki |

---

> 🔗 These examples show how to apply the requirements according to the risk, promoting proportionality and effectiveness without overload.
