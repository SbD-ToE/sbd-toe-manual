---
id: exemplos-aplicacao-stride
title: Threat Modelling Examples with DFD and STRIDE
description: Complete example with DFD, STRIDE and mitigation in an authentication service with JWT
tags: [exemplos, threat-modeling, stride, dfd, mitigação]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/03-threat-modeling/exemplos-aplicacao-stride.md
  source_sha256: 39eaddd2733b2b6a371f34a5177ba8ae5e37a465ab3d83a6b58b6032794e058f
  source_commit: 493ea79cf8d2998ff84684af84a5cb225e9d4f6e
  target_sha256: 08634bb21aa0f4ca5d2b63f92a77f6c65bfcc1436dbef05dc721efcb235725c4
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [cycle_iteration, eu_startups, framework_source_corpus, lifecycle_phase, threat, validation_evaluation]
  glossary_sha256: 981a308c6692ef306c82a69dae5cd77c7f9920a7b358f94779970e5276ae1e03
  translated_at: 2026-12-08T16:50:49Z
  stamped_at: 2026-12-08T16:50:49Z
  reviewed_by: null
---

# Practical example - Threat Modelling of an authentication service with JWT

## 🎯 Technical context {#-contexto-técnico}

During the design phase of a new authentication service (`auth-service`), the team identified the following components and flows:

- Publicly accessible REST API at `https://auth.exemplo.com`
- Login flow:
  1. The user submits `email + password` via `POST /login`
  2. The service validates the credentials locally in a database
  3. If valid, the service **generates a JWT token**
  4. The JWT is returned to the client and used in future requests (`Authorization: Bearer`)
- Initial configuration:
  - JWT with `alg: none` (no signature)
  - Claims: `sub`, `email`, `role`, `exp` (24h)
  - No MFA
  - Endpoint `/admin/config` accessible with any JWT
  - No structured logging and no profile control

---

## 🔁 Modelling with a DFD (representation of the system) {#-modelação-com-dfd-representação-do-sistema}

### 🔷 Threat Model - auth-service (DFD in Mermaid) {#-threat-model---auth-service-dfd-em-mermaid}

```mermaid
flowchart TD
  subgraph CLIENTE ["Client"]
    A["Browser / Mobile App"]
  end

  subgraph AUTH ["AuthService"]
    B["auth.exemplo.com\nREST API"]
    C["JWT Generator"]
    D["User Database"]
    E["Admin Config Endpoint"]
    F["Logging - SIEM / Local"]
  end

  subgraph BACKEND ["Backend"]
    G["Backend APIs"]
  end

  %% Fluxos de dados
  A -->|"1. POST /login\n(email/pwd)"| B
  B -->|"2. Verifies user"| D
  B -->|"3. Generates JWT"| C
  C -->|"4. Returns JWT"| A

  A -->|"5. Authenticated call with JWT"| G
  A -->|"6. Access to /admin/config with JWT"| E
  B -->|"7. Logging (optional)"| F
```

---

### 🧱 Elements identified {#-elementos-identificados}

| Element                | Type             | Description                                                         |
|-------------------------|------------------|-------------------------------------------------------------------|
| `Browser / Mobile App`  | External Actor   | Client that initiates the login                                          |
| `auth.exemplo.com`      | Process          | Public API that exposes the `/login` endpoint                         |
| `JWT Generator`         | Process          | Logic that generates the JWT tokens                                     |
| `User Database`         | Data Store       | User database                                     |
| `SIEM / Logs`           | Data Store       | Structured event storage                              |
| `Admin Config Endpoint` | Process          | Sensitive endpoint: `/admin/config`                                |
| `Backend APIs`          | Process          | Protected APIs that consume and validate the JWT                      |

---

### 🔁 Data flows {#-fluxos-de-dados}

| Source                   | Destination              | Data Transmitted                                  |
|------------------------|----------------------|-----------------------------------------------------|
| Browser                | auth API             | `email/password` via `POST /login` (HTTPS)          |
| auth API               | DB                   | User lookup                              |
| auth API               | JWT Gen              | JWT token request                                 |
| JWT Gen                | Browser              | JWT (`Authorization: Bearer &lt;token&gt;`)         |
| Browser                | Backend APIs         | Authenticated request with JWT                          |
| Browser                | Admin Config         | Access with JWT to `/admin/config`                    |
| auth API               | SIEM                 | (Absent) - no structured logs                   |

---

### 🔍 STRIDE threats per element {#-ameaças-stride-por-elemento}

| Element               | STRIDE Category         | Threat Identified                                                                | Severity | Recommended Mitigation                                                               |
|------------------------|--------------------------|------------------------------------------------------------------------------------|-----------|--------------------------------------------------------------------------------------|
| `auth.exemplo.com`     | **Spoofing**             | Login with reused credentials or without MFA                                     | High      | MFA, rate limiting, context analysis (device/IP)                                |
| `JWT Generator`        | **Tampering**            | Tamperable JWTs (`alg: none`)                                                    | High      | RS256 signature, algorithm pinned on the server (the token's `alg` is ignored), reduced TTL |
| `Backend APIs`         | **Spoofing**             | Algorithm confusion: a token signed with HS256 using the RS256 public key as the secret is accepted if the validator follows the `alg` in the header | High      | The server pins the expected algorithm per key and rejects any other (`ENC-003`; [cryptographic threats](./addon/mapeamento-threats-requisitos#-ameaças-criptográficas)) |
| `Admin Config`         | **Elevation of Privilege** | Any user can access administrative endpoints                        | High      | Claims-based RBAC, validation of `role` in the backend                             |
| `auth.exemplo.com`     | **Repudiation**          | No record of logins or sensitive changes                                       | Medium     | Structured logging with `userId`, IP, action, result                             |
| `JWT Generator`        | **Information Disclosure** | Excessive claims (`email`, `role`, `createdAt`) exposed to the client               | Medium     | Minimise claims in the JWT, context-based scoping                               |
| `auth.exemplo.com`     | **Denial of Service**    | Brute force on `/login` or mass reuse of JWTs                                  | Medium     | Rate limiting, CAPTCHA, progressive delays                                        |

---

### 🛡️ Threat ↔ control map {#️-mapa-ameaça--controlo}

| Threat                      | Recommended Control                                                                 |
|----------------------------|----------------------------------------------------------------------------------------|
| Spoofing                   | Mandatory MFA; context-aware login; device binding                                 |
| Tampering                  | Signed JWT (RS256); algorithm pinned on the server; validation of `aud`, `iss`; TTL ≤ 15 min |
| Elevation of Privilege     | RBAC with explicit control of claims (e.g. `role: admin`)                            |
| Repudiation                | Centralised logging; action tracking; integration with SIEM                    |
| Information Disclosure     | Minimal JWT; segregation of claims per endpoint; scoping                          |
| Denial of Service          | Rate limiting on the `/login` endpoint; protection at the API Gateway; quotas                 |

---

### ✅ Conclusion {#-conclusão}

This example illustrates a typical case of modern architecture with:

- JWT-based authentication
- Public API accessible via the Internet
- Lack of basic validations and controls

> Even in apparently simple architectures, the **misuse of standards** (e.g. unsigned JWT) can introduce **critical flaws**.  
> The use of a structured approach (e.g. STRIDE) and an explicit representation of the flows (DFD) makes it possible to identify and mitigate threats before going into production.

This threat model must be documented, versioned and reused in other services with an identical architecture, as described in [US-07 of the lifecycle](./aplicacao-lifecycle#us-07---reutilização-controlada-e-revisão-de-modelos-anteriores) and in Policy 08 §10.
