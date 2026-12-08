---
id: diagramas-referencia
title: Reusable Secure Architecture Models
description: Prescriptive models linked to requirements (ARC), risk and mitigated threats
sidebar_position: 4
translation:
  source_locale: pt
  source_path: 010-sbd-manual/04-arquitetura-segura/addon/04-diagramas-referencia.md
  source_sha256: 871e13a74cdee18d0168138236aee064813a037789a558d31a54dd39846cfd76
  source_commit: d5cbd17fd83969803e4043c36821057f6dbbca29
  target_sha256: 1cc5c8b2d59fe923d5214ef3e9e12cd3533617a65dc04853fbde46c8cbf169ac
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, risk_level, transversal, validation_evaluation]
  glossary_sha256: 1a2a4c735bdca382ba6c10acd1feae677473054b387951371d890ee2913402f5
  translated_at: 2026-12-08T12:45:35Z
  stamped_at: 2026-12-08T12:45:35Z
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
- `ARC-002` (External exposure minimised and justified)
- `ARC-006` (Technical isolation controls between sensitive domains)
- `ARC-008` (Data flows between trust zones protected)
- `ARC-010` (Versioned and accessible architecture diagrams)

The use of approved patterns (`ARC-007`) is recommended at L1 and required from L2 onwards.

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

> ✅ Requires a formal architecture review (ARC-003) and threat modelling of the critical flows (ARC-005).

---

## 🧐 Model 3 - Regulated Critical Platform (Risk L3) {#-modelo-3---plataforma-crítica-regulada-risco-l3}

### 📝 Description {#-descrição-2}

- Application subject to regulation (e.g. healthcare, financial)
- Strict control of boundaries
- Physical and logical segmentation (Kubernetes namespaces, DMZs)

### ✔️ Applicable requirements {#️-requisitos-aplicáveis-2}

- All requirements ARC-001 to ARC-013, plus ARC-014 and ARC-015 when there are AI components or agents

### 🔑 Mitigated threats {#-ameaças-mitigadas-2}

- STRIDE: All

### 🖼️ Suggested diagram {#️-diagrama-sugerido-2}

```plaintext
[Client] --> [Web Gateway] --> [Frontend Pod]
                            --> [Backend Pod] --> [Data Services]
```

> ✅ This model requires full application of the chapter, including segmentation between environments (ARC-011), formal approval (ARC-012), automatic topology validation (ARC-013) and protected flows at each trust boundary (ARC-008).

---

## 📁 Reuse suggestions {#-sugestões-de-reutilização}

- Make the models available in `.drawio` or `.puml` in the internal repository
- Assign a technical owner per model
- Validate annually and associate with real projects as a reference
- Include in the catalogue the cross-cutting patterns that do not depend on the topology, such as the [Cryptographic swap point](../recomendacoes-avancadas#ponto-de-troca-criptografico) for cryptographic agility

> These models are reference patterns, to be validated against the requirements that the application's risk level demands, and they do not remove the need for the specific design of each application.

---
