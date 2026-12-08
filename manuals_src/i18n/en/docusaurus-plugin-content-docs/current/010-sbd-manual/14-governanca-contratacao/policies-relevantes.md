---
id: policies-relevantes
title: Policies
sidebar_position: 60
description: Formal policies that sustain the governance, exception and supplier management practices described in this chapter
tags: [policy, organizacional, governance, excecoes, fornecedores, contratacao]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/14-governanca-contratacao/policies-relevantes.md
  source_sha256: 2460522ca6b83c9fe8bee261790fc660b8e175d3eaefcdcbbb9afacb0a3d8785
  source_commit: 6897d2f454a299174ff80e5de277486f63fbd0da
  target_sha256: 83e9c38302898fff79c01e99b7e875086bacfaa316555a579caf79ba862c9e1e
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, capacitacao, chapter_role, cycle_iteration, lifecycle_phase, mcp_reading_programa, papel_suporte, programme_line, requirement_runtime, traceability, validation_evaluation]
  glossary_sha256: ff19f2be79a3d52208c1a573f7fb0d321beb1f33b679fbe6d8f36cf656e950ed
  translated_at: 2026-12-08T12:48:35Z
  stamped_at: 2026-12-08T12:48:35Z
  reviewed_by: null
---


# Organisational Policies - Governance and Contracting

The adoption of Chapter 14 requires formal organisational policies that legitimise risk decisions, exceptions, third-party onboarding and contractual security requirements.

---

## 📌 Fundamental note {#-nota-fundamental}

> Governance is the control that ensures the application of all the others.

These policies:

* establish clear responsibilities for the approval of exceptions and validations;
* ensure that risk decisions are traceable and justified;
* impose contractual criteria on third parties, aligned with the SbD model;
* formally link governance to the training, risk, lifecycle and audit flows.

Without these policies, the consistent application of SbD practices cannot be ensured or audited.

---

## 📎 Recommended policies {#-políticas-recomendadas}

| Policy Name                                     | Mandatory? | Application                                           | Summary of required content                                                                    |
| ---------------------------------------------------- | ------------ | --------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| [Security Exception Management Policy](/sbd-toe/assets/policies/policy-gestao-excecoes) (Policy 05) | ✅ Yes | Projects with security requirements | Criteria for the submission, approval authorities (§6), validity (§7) and reassessment (§8) of exceptions. |
| [Organisational Traceability Policy](/sbd-toe/assets/policies/policy-rastreabilidade-organizacional) (Policy 34) | ✅ Yes | All applications classified by risk | Definition of owners per domain, authority, recording and traceability. |
| [Secure Contracting Policy](/sbd-toe/assets/policies/policy-contratacao-segura) (Policy 33) | ✅ Yes | Suppliers, outsourcing, contractors; procurement of software, services and critical operations | Due diligence, minimum contractual clauses by level, onboarding and validation of third-party training, periodic reassessment and offboarding. |
| [Security Training and Upskilling Policy](/sbd-toe/assets/policies/policy-formacao-seguranca) (Policy 37) | ✅ Yes at L2/L3 for owners and approvers ([US-09](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-09---designação-formal-de-owners-de-segurança-por-aplicação); `TRN-K02`); recommended at L1 | Owners of exceptions, risk, compliance | Up-to-date training on SbD before authorising decisions with security impact. |

---

## 📄 Suggested structure of each policy {#-estrutura-sugerida-de-cada-política}

Each organisational policy must contain:

* A clear **objective and scope** (to whom it applies, when and in what context);
* **Mandatory criteria and rules**, based on risk and on the decision-maker's role;
* **Approval and recording flow** for decisions (who approves, where it is recorded);
* **Integration with training and competence validation**;
* **Periodicity of the formal review of the policy**;
* **Operational traceability mechanisms** (e.g. exception → owner → deadline → affected release);

---

## ✅ Final recommendations {#-recomendações-finais}

* Policies must be **formulated jointly by the security, development and legal teams**;
* They must be **communicated, versioned and accessible** to all parties involved;
* Their application must be integrated into **validation, approval and audit tools**;
* These policies are a prerequisite of any security programme.
