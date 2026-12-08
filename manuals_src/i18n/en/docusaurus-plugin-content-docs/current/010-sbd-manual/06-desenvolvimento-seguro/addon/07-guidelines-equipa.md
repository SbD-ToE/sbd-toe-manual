---
id: guidelines-equipa
title: Team Guidelines and Shared Practices
sidebar_position: 7
description: Documenting and aligning security practices across teams, promoting coherence and a common technical baseline
tags: [equipa, guidelines, alinhamento, práticas seguras, segurança]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/06-desenvolvimento-seguro/addon/07-guidelines-equipa.md
  source_sha256: e4fdd3785753e88231820187fbf96ded4dd42ad1c11cd95c3455674d8da43093
  source_commit: e85d42be15ef0d0cdba7a2f557e7e72ce3fa28d6
  target_sha256: 8ba8f0249a9bd749d05e9ca233b9b9555635ccec4cce56b57330fc075a0eb2bc
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [mapping, role_tech_lead, traceability, validation_evaluation]
  glossary_sha256: 207f6c6b20eda77d6266126f7b28734bd90c1f59f083d8b9678c9d179751d1fa
  translated_at: 2026-12-08T12:46:07Z
  stamped_at: 2026-12-08T12:46:07Z
  reviewed_by: null
---


# Team Guidelines and Shared Practices

> 💡 Practical note:  
> The dissemination of secure development practices depends on technical rules and also on culture, practical examples and active sharing among team members. A wiki, a knowledge base or Markdown files versioned in the repository serve to keep guidelines accessible and contextualised. Guidelines must evolve over time and reflect organisational policy and the errors and improvements observed in projects.

---

## 📌 Objectives {#-objetivos}

- Consolidate and disseminate secure development practices among team members.
- Reduce reliance on repetitive manual validations.
- Make recurring security decisions and technical validation criteria explicit.
- Support the technical onboarding of new developers.
- Promote continuous improvement and living documentation.

---

## 👥 Who should apply it {#-quem-deve-aplicar}

- **The whole development team**: contributes to the improvement and adoption of the guidelines.
- **Technical leads (Tech Lead, senior developers)**: curation, validation and regular updating.
- **Security / AppSec**: ensures alignment with organisational policies.

---

## ⏱️ When to apply it {#️-quando-aplicar}

- During the initial technical planning of a project or component.
- As part of the onboarding of new team members.
- After incidents, reviews or internal audits.
- Whenever recurring patterns of failures or exceptions emerge.

---

## 🧱 Recommended requirements {#-requisitos-recomendados}

1. **Document secure practices, examples and accepted patterns**
   - By technology stack or type of application (frontend, backend, API, etc.)

2. **Keep the guidelines versioned and accessible**
   - Ideally alongside the code or in an integrated knowledge base.

3. **Update the guidelines based on real errors**
   - Include real examples of findings and how to avoid or fix them.

4. **Integrate the guidelines into team rituals**
   - E.g. weekly review, pull request clinic, tech talks or retros.

5. **Promote sharing across teams**
   - Reuse patterns, secure snippets, avoidable anti-patterns.

---

## ✅ How to validate {#-como-validar}

- Explicit reference to the guidelines in PR templates.
- Inclusion of a link to the relevant guideline section in technical reviews.
- Records of periodic review and updating of the document.
- Visible adoption in code examples and in the most recent projects.

---

## 🧾 How to evidence it {#-como-evidenciar}

- `guidelines/` repository versioned per project or per stack.
- Wiki or shared document with revision history.
- Mapping between recurring findings and guideline sections.
- Inclusion in the onboarding plan or in the new-member checklist.

---

## 🔄 Link to other practices {#-ligação-a-outras-práticas}

| Theme                                | Associated file               |
|-------------------------------------|----------------------------------|
| Secure coding good practices | `addon/01-boas-praticas-codigo.md` |
| Validation by linters and reviewers   | `addon/02-linters-validacoes.md`, `addon/08-validacoes-codigo.md` |
| Justification of exceptions            | `addon/05-excecoes-e-justificacoes.md` |
| Traceability of validations       | `addon/09-anotacoes-evidencia.md` |

---

> 📌 Guidelines link organisational policy to the team's concrete practice, and they must be continuously improved based on the technical reality of projects.
