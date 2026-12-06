---
id: matriz-controlos-por-risco
title: Application of Requirements by Classification
description: Minimum mandatory requirements by application criticality classification
tags: [proporcionalidade, risco, requisitos, matriz, controlo]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/02-requisitos-seguranca/addon/06-matriz-controlos-por-risco.md
  source_sha256: df7f510e93c7ab0a50b7d9d3bfe49f62f19e1b49a2161c787758bf208946eefc
  source_commit: 69dcc3578b0650f2d999604b2be62f387ef1c78d
  target_sha256: 2ebf186bf663cf2e3e89defc4863c037682c9439c9ed856cc5cf03886ae7825b
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [cycle_iteration, lifecycle_phase, requirement_runtime, risk_level, traceability, validation_evaluation]
  glossary_sha256: 3bf0892f46087a79e5331028862d6f62ee72b282be677fb56c34b19775f4bb8e
  translated_at: 2026-12-06T16:36:25Z
  stamped_at: 2026-12-06T16:36:25Z
  reviewed_by: null
---

# Requirements Application Matrix by Risk Level

This matrix summarises, by **technical security theme**, the domains where **mandatory requirements** exist for each risk level (L1, L2, L3).

> ⚠️ **Important:** The ✔ mark indicates that **mandatory requirements exist within that theme for the risk level in question** - **it does not imply that every requirement of the theme applies** to every level.  
> The [full application requirements catalogue](./catalogo-requisitos) gives the details per requirement and level.

---

| Requirements Theme                                | L1 | L2 | L3 |
|---------------------------------------------------|:--:|:--:|:--:|
| 🔐 1. Authentication and Identity Management         | ✔ | ✔ | ✔ |
| 🧾 2. Access Control                          | ✔ | ✔ | ✔ |
| 📈 3. Logging, Auditing and Monitoring          |    | ✔ | ✔ |
| 📮 4. Session Management                            | ✔ | ✔ | ✔ |
| 🧱 5. Input Validation                        | ✔ | ✔ | ✔ |
| 🪪 6. Sensitive Data Protection                 |    | ✔ | ✔ |
| 🧮 7. Cryptography and Key Management             | ✔ | ✔ | ✔ |
| 🚧 8. Error Handling and Unusual Behaviour | ✔ | ✔ | ✔ |
| 🧯 9. API and Interface Security                | ✔ | ✔ | ✔ |
| 🧼 10. Sanitisation and Safe Output                | ✔ | ✔ | ✔ |
| 🛡️ 11. Code Security and Build Cycle       | ✔ | ✔ | ✔ |
| 🪪 12. Third-Party and Library Security       | ✔ | ✔ | ✔ |
| 📦 13. Dependency Management (SBOM, SCA)         | ✔ | ✔ | ✔ |
| 🐳 14. *Containers* and Isolated Environments           |    | ✔ | ✔ |
| ⚙️ 15. Secure Configuration                        | ✔ | ✔ | ✔ |
| 🏁 16. Deploy, Release and Runtime Controls         |    | ✔ | ✔ |
| 🔍 17. Security Testing and Validations           |    | ✔ | ✔ |
| 📊 18. Continuous Monitoring and Alerting           |    | ✔ | ✔ |
| 👥 19. Onboarding, Profiles and Access Segregation | ✔ | ✔ | ✔ |
| 📜 20. Governance, Compliance and Lifecycle   | ✔ | ✔ | ✔ |

---

> The matrix above must be used together with the annexes:
> - [requirements catalogue](./catalogo-requisitos)
> - [acceptance criteria](./criterios-aceitacao)
> - [traceability](./rastreabilidade-controlo)

