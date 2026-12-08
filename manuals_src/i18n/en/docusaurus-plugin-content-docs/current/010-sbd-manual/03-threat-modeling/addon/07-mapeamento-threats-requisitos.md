---
id: mapeamento-threats-requisitos
title: Mapping Threats to Security Requirements
description: How to link identified threats to the formal requirements defined in Chapter 2
tags: [mapeamento, requisitos, threats, stride, capitulo2, rastreabilidade]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/03-threat-modeling/addon/07-mapeamento-threats-requisitos.md
  source_sha256: 7a548fecb553e84ed092f45881d4898d5c7d1841740ec38c0c827e2595e24fe6
  source_commit: e69edcf81cd074f557eeaaf85eae2d925bdbc058
  target_sha256: 6202eaf8b3317bb832cd125208e98da43b494c9463e5feef1fc650336d95ba9c
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, eu_startups, lifecycle_phase, mapping, practitioner_manual, requirement_runtime, sbdtoe_sbd, slug_threat_modeling, threat, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: e16a154f10f9e4307e27d37c734e2dd8f5b17c56818bbf3f48e302689061325f
  translated_at: 2026-12-08T12:45:22Z
  stamped_at: 2026-12-08T12:45:22Z
  reviewed_by: null
---

# Mapping Threats to Security Requirements

## Objective {#-objetivo}

To establish a systematic approach for mapping the threats identified in *threat modelling* to the **security requirements** defined in Chapter 2 of the SbD-ToE Manual, ensuring that:

- Each threat gives rise to at least one technical or organisational requirement;
- The derivation of requirements is traceable, auditable and documented;
- The link threat → requirement → control is explicit.

---

## 🧭 How to map threats to requirements {#-como-mapear-ameaças-a-requisitos}

The mapping must be based on unique identifiers and consistent formats:

| Threat ID | Threat description                                | Generated requirement                             | Ch. 2 category       | State       |
| --------- | -------------------------------------------------- | -------------------------------------------- | ---------------------- | ------------ |
| THREAT-001 | JWT with `alg: none` allows session forgery | EX-AUT-003: Mandatory JWT signature      | Authentication and Sessions | Mitigated     |
| THREAT-002 | `/admin/config` endpoint accessible to everyone         | EX-AC-010: Mandatory RBAC per endpoint    | Access Control     | Under validation |
| THREAT-003 | Excessive claims in the JWT expose sensitive data    | EX-DAT-005: Minimise claims per context   | Privacy and Data    | Justified  |
| THREAT-004 | Missing logging of administrative actions          | EX-LOG-001: Mandatory structured logging | Logging and Auditing    | In progress     |

*Illustrative identifiers (`EX-…`); they do not correspond to the Ch. 02 Requirements Catalogue.*

> ⚠️ Each row of the mapping must be documented in the repository or in the `mitigations.md` file.

---

## ✅ Examples of derived requirements {#-exemplos-de-requisitos-derivados}

| Requirement category (Ch. 2) | Typical threat type                           | Example of derived requirement                                      |
| ------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------ |
| Authentication and Sessions          | Reuse of unexpired JWTs              | EX-AUT-004: Maximum token TTL of 15 min                        |
| Access Control              | Uncontrolled access to administrative functions | EX-AC-012: Explicit verification of `role` in the backend             |
| Privacy and Data             | Unnecessary claims in tokens                 | EX-DAT-006: Dynamic scoping of claims per operation               |
| Logging and Auditing             | Actions without structured logging                   | EX-LOG-002: Logging of all sensitive actions with user ID |
| Protection against DoS             | Abuse of public endpoints (e.g. `/login`)      | EX-DOS-001: Rate limiting + CAPTCHA                               |

*Illustrative identifiers (`EX-…`); they do not correspond to the Ch. 02 Requirements Catalogue.*

---

## 🔐 Cryptographic threats and the requirements that address them {#-ameaças-criptográficas}

Some threats to cryptography do not show up in a data flow diagram, because they depend on time or on decisions taken outside the application. It is advisable to walk through them whenever the model includes encrypted or signed data:

| Threat | What happens | Requirements |
|---|---|---|
| Harvest now, decrypt later | Traffic or data encrypted today with classical key exchange are stored by an adversary and decrypted once quantum computing makes it possible | [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc), `ENC-003` |
| Future signature forgery | Documents or artefacts signed today cease to be trustworthy once the signature can be forged, if they must remain verifiable for many years | `ENC-010`, `ENC-009` |
| Cryptographic *downgrade* | An attacker forces the negotiation of a weaker mechanism, or the application falls back on its own when the preferred one fails | `ENC-003`, `ENC-001` |
| Attacker-chosen algorithm | The algorithm comes in the received data (for example, the `alg` field of a *token*) | `ENC-003` |
| Failed migration | An interrupted algorithm swap leaves data unreadable, or old copies remain protected by a retired mechanism | `ENC-007`, `ENC-002` ([Ch. 12 US-22](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-22)) |
| Unowned cryptographic dependency | An external service (key management, certificate authority, identity provider) changes mechanism, or fails to, without the team knowing | `ENC-003`, `GOV-007` ([Ch. 14 US-24](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-24)) |

---

## 🔗 Integration with the validation process {#-integração-com-o-processo-de-validação}

During the security validation phase of each project, this mapping must be used to:

- Confirm that each identified threat has a response (requirement or justification);
- Verify whether the requirement is implemented, tested or under a formal exception;
- Trace the origin of the requirement (where the real need came from).

---

## 📁 Suggested organisation {#-organização-sugerida}

```
📁 threat-model/
├── threats.yaml        # Lista de ameaças com threat_id, descrição, requisito associado
├── requisitos.yaml     # Requisitos com id, descrição, categoria, estado
└── mitigations.md      # Estado e histórico das decisões de segurança
```

---

## ✅ Good practices {#-boas-práticas}

- Always use unique, traceable identifiers (e.g. `THREAT-001`, `EX-AC-010` — illustrative identifiers; they do not correspond to the Ch. 02 Requirements Catalogue);
- Ensure consistency between the `threats.yaml`, `requisitos.yaml` and `mitigations.md` files;
- Update the mapping whenever new threats are introduced or requirements change;
- Use the mapping as mandatory input for security validations and technical audits;
- Integrate this process with ALM, CI/CD or GRC tools whenever possible.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                        | Relation to this file                            |
|----------------------------------|------------------------------------------------------|
| [threat-modeling-ci](./threat-modeling-ci) | Automated validation of the model in CI/CD pipelines |
| [base method](./metodologias-e-ferramentas)  | General principles of threat modelling in SbD-ToE     |

