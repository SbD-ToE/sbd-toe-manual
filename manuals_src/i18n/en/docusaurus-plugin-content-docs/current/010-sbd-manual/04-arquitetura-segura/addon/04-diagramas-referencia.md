---
id: diagramas-referencia
title: Reusable Secure Architecture Models
description: Prescriptive models linked to requirements (ARC), risk and mitigated threats
sidebar_position: 4
translation:
  source_locale: pt
  source_path: 010-sbd-manual/04-arquitetura-segura/addon/04-diagramas-referencia.md
  source_sha256: ccc0294f247e4c0bf4dcc4b11218cc60370f08010ad952080dc63efd1aba858f
  source_commit: e4315eb4636c995590f46546bba694f557fef83f
  target_sha256: 919713aaf61d116a16302456768ea46c7945b7cfccf12518abb77f0fde6c93f7
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, risk_level, traceability, transversal, validation_evaluation]
  glossary_sha256: 1f1042115b4f82effdd3d97b80f5e3740b819fc4948c7910c8585cafe467de8c
  translated_at: 2026-12-06T16:36:30Z
  stamped_at: 2026-12-06T16:36:30Z
  reviewed_by: null
---

# Reusable Secure Architecture Models

This document presents reference models that can be used as a secure basis for new projects.  
Each model is associated with:

- A **typical risk level** (L1, L2 or L3)
- The **applicable ARC requirements**
- The **mitigated threats**
- The suggested `.drawio` or PlantUML files

---

## 🧱 Model 1 - Web Monolith with Internal Backend (Risk L1) {#-modelo-1---monólito-web-com-backend-interno-risco-l1}

### 📝 Description {#-descrição}

- Traditional application with an internal backend and a local database
- No public APIs
- Access controlled via a private network

### ✔️ Applicable requirements {#️-requisitos-aplicáveis}

- `ARC-001` (Trust zones identified and documented)
- `ARC-007` (Reusable and approved architecture patterns)
- `ARC-010` (Versioned and accessible architecture diagrams)

### 🔑 Mitigated threats {#-ameaças-mitigadas}

- STRIDE: Tampering, Information Disclosure

### 🖼️ Suggested diagram {#️-diagrama-sugerido}

```plaintext
[UI] --> [Web Server] --> [Database]
```

> ⚠️ In this model, control is ensured above all by **simplicity** and **restricted exposure**.

---

## ☁️ Model 2 - Microservices with External APIs (Risk L2) {#️-modelo-2---microserviços-com-apis-externas-risco-l2}

### 📝 Description {#-descrição-1}

- APIs exposed via an authenticated Gateway
- Microservices with logical segmentation
- mTLS on internal communication

### ✔️ Applicable requirements {#️-requisitos-aplicáveis-1}

- `ARC-001`, `ARC-002`, `ARC-003`, `ARC-004`, `ARC-005`, `ARC-006`
- `ARC-007`, `ARC-008`, `ARC-009`, `ARC-010`

### 🔑 Mitigated threats {#-ameaças-mitigadas-1}

- STRIDE: Elevation of Privilege, Spoofing, Repudiation

### 🖼️ Suggested diagram {#️-diagrama-sugerido-1}

```plaintext
[API Gateway] <--> [Service A] <--> [Service B] <--> [DB]
                      |
                 [Auth Service]
```

> ✅ Requires formal technical validation (ARC-005) and threat modelling review (ARC-010).

---

## 🧐 Model 3 - Regulated Critical Platform (Risk L3) {#-modelo-3---plataforma-crítica-regulada-risco-l3}

### 📝 Description {#-descrição-2}

- Application subject to regulation (e.g. healthcare, financial)
- Strict control of boundaries
- Physical and logical segmentation (Kubernetes namespaces, DMZs)

### ✔️ Applicable requirements {#️-requisitos-aplicáveis-2}

- All requirements ARC-001 to ARC-013

### 🔑 Mitigated threats {#-ameaças-mitigadas-2}

- STRIDE: All

### 🖼️ Suggested diagram {#️-diagrama-sugerido-2}

```plaintext
[Client] --> [Web Gateway] --> [Frontend Pod]
                            --> [Backend Pod] --> [Data Services]
```

> ✅ This model requires full application of the chapter, including segmentation between environments (ARC-011), formal approval (ARC-012), automatic topology validation (ARC-013) and end-to-end traceability (ARC-008).

---

## 📁 Reuse suggestions {#-sugestões-de-reutilização}

- Make the models available in `.drawio` or `.puml` in the internal repository
- Assign a technical owner per model
- Validate annually and associate with real projects as a reference
- Include in the catalogue the cross-cutting patterns that do not depend on the topology, such as the [Cryptographic swap point](../recomendacoes-avancadas#ponto-de-troca-criptografico) for cryptographic agility

> These models do not replace the specific design of each application, but they constitute **mandatory minimum patterns to be validated** according to the risk level.

---
