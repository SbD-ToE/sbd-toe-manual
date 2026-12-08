---
id: policies-relevantes
title: Relevant policies
description: Policies that underpin the definition, exception and validation of requirements
tags: [políticas, requisitos, exceções, validação, rastreabilidade]
sidebar_position: 60
translation:
  source_locale: pt
  source_path: 010-sbd-manual/02-requisitos-seguranca/policies-relevantes.md
  source_sha256: 6423bbe15d1a473a628aad47926bb3a91b90e3f31dbab8a0de55f2b26604c597
  source_commit: 367eca29aa7bbc98e0ff4b7997ee53696da22eb9
  target_sha256: 20b370a3b45ca02fdb7dcb6b53cbf3aecb53399e06016385b370a6074a809e26
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, mapping, maturity, provenance, requirement_runtime, traceability, transversal, validation_evaluation]
  glossary_sha256: ec0678a69f6cb672406e0336ea1870a5373350989fd724184fe8a79acc65fde4
  translated_at: 2026-12-08T12:45:16Z
  stamped_at: 2026-12-08T12:45:16Z
  reviewed_by: null
---


# Organisational Policies - Security Requirements

The effective adoption of Chapter 02 - Security Requirements - requires the existence of formal organisational policies that frame, legitimise and sustain the application of the practices described in this chapter.

---

## 📌 Fundamental note {#-nota-fundamental}

> ⚠️ The operational practices prescribed in this chapter (catalogue, risk-based selection, traceability, acceptance criteria) **must be formally legitimised by approved organisational policies**.

These policies:

- Make the application of security requirements from the start of development binding;
- Allow the controls applied to be proportional to the identified risk;
- Serve as the normative basis for internal audits, technical reviews and contracting with third parties.

> 🧩 This chapter **implements, in practice, what the policies define**. The policy approves, the chapter operationalises.

---

## 🧾 Recommended policies {#-políticas-recomendadas}

| Policy Name                                        | Mandatory? | Application                                | Summary of required content |
|---------------------------------------------------------|--------------|-------------------------------------------|-------------------------------|
| [Application Security Requirements Policy](/sbd-toe/assets/policies/policy-requisitos-seguranca)       | ✅ Yes       | All projects and product teams    | Mandatory catalogue, risk-based selection, `SEC-Lx-*` tags in the backlog, acceptance criteria and tag validation in the pipeline (§6, §10) |
| [Traceability and Audit Policy](/sbd-toe/assets/policies/policy-rastreabilidade) | ✅ Yes | All applications (SBOM from L1; signing and provenance at L2/L3) | Requirement→control→validation mapping; traceable evidence for audit |
| [Security Exception Management Policy](/sbd-toe/assets/policies/policy-gestao-excecoes) | ✅ Yes | All applications | Formal process of justification, recording, deadline and acceptance of exceptions to requirements |

---

## 🧩 Suggested structure of each policy {#-estrutura-sugerida-de-cada-política}

Each organisational policy must contain, at a minimum:

- **Objective and scope** of the policy;
- **Scope of application**: who, where and when it applies;
- **Mandatory criteria and rules** (e.g. when to apply, how to select requirements, when to review);
- **Roles and responsibilities** (product team, architecture, security, management);
- **Traceability and evidence mechanisms**;
- **Review periodicity of the policy itself** (e.g. annual, with review after incidents).

---

## ✅ Final recommendations {#-recomendações-finais}

- Policies must be approved by the security leadership and communicated across the organisation;
- They must be documented, accessible and versioned;
- The existence of these policies is a precondition for:
  - Ensure coherence and organisational maturity;
  - Support security audits or certifications;
  - Serve as the basis for software procurement and supplier assessment processes.
