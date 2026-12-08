---
id: validacao-codigo
title: Code Validation as a Process Risk Control
description: Why code validation is a central risk-control mechanism in modern development
translation:
  source_locale: pt
  source_path: 010-sbd-manual/06-desenvolvimento-seguro/addon/06-validacao-codigo.md
  source_sha256: cb0dde0b9c5cd872311587160133a39730b0190c34a14e7a4da2c0f318e51098
  source_commit: 8c59bc9f0a89e69d38f1f5c31d243138f585c453
  target_sha256: 59789f553922d77cd5ab1ab01fb4f62d7c377069cc545420334cc82c949137c5
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, discipline, lifecycle_phase, papel_suporte, practitioner_manual, sbdtoe_sbd, validation_evaluation]
  glossary_sha256: 7a16a6f71d8247fb64afa9453670c768f29c2324ac92544ce9b50b2d72f93fc8
  translated_at: 2026-12-08T12:46:06Z
  stamped_at: 2026-12-08T12:46:06Z
  reviewed_by: null
---

# Code Validation as a Process Risk Control

Besides the complexity of the code, the risk also lies in the way code is introduced into the system. With extensive reuse, automation, assisted generation and frequent refactoring, writing code is often a mediated and accelerated process, in which not every choice is deliberate. In this context, code validation plays a central role: controlling the risk of the development process.

---

## Code is input {#código-não-é-confiança---é-input}

A structural assumption of this chapter is that code is not trustworthy by default, whatever its origin. The origin (human authorship, internal reuse, external libraries or support tools) is not a criterion for trust; code becomes acceptable through technical validation proportionate to risk.

The principle is the same one the Manual applies to external dependencies (Ch. 5), to architectural decisions (Ch. 4) and to security requirements (Ch. 2), extended to the code produced internally.

---

## Validation as a process {#validação-como-processo-não-como-evento}

A common mistake is to treat validation as a one-off event, typically a final review before the merge. In SbD-ToE, validation is a progressive process, in which code passes through defined states, each one reducing the risk introduced:

1. **Proposed code**  
   Code not yet understood or validated, subject to plausible error.

2. **Reviewed code**  
   Code analysed by a human with technical knowledge, but not yet empirically validated.

3. **Validated code**  
   Code subjected to relevant technical validations (tests, static analysis, automated checks).

4. **Accepted code**  
   Code whose incorporation is an explicit decision, taken on by an identifiable role.

Skipping any one of these transitions leaves risk unmitigated.

---

## Plausible error {#erro-plausível-o-maior-inimigo-do-desenvolvimento-seguro}

Many vulnerabilities result from plausible error, in code that does not look incorrect:
- logic that “makes sense” but fails in edge cases;
- undocumented implicit assumptions;
- incorrect use of secure APIs;
- subtle omissions of validation or error control.

These errors easily go unnoticed when:
- the review is superficial;
- trust in the origin of the code is excessive;
- empirical validation is insufficient.

That is why validation in secure development looks, besides *bugs*, for confirmation that the code has been understood.

---

## Evidence as an acceptance criterion {#evidência-como-critério-de-aceitação}

In SbD-ToE, a validation without evidence does not count. Accepting code implies being able to answer, a posteriori:
- who reviewed it;
- what validations were run;
- with what results;
- and on the basis of what criteria the decision was taken.

Besides serving future audits, that evidence disciplines the present process and reduces systemic error.

---

## Link to the lifecycle {#ligação-ao-ciclo-de-vida}

This addon defines the technical rationale for code validation. Its practical application - gates, responsibilities and artefacts - is described in the chapter's [application in the lifecycle](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle).

Validation is a point of convergence between development, testing and governance, and it adds to the other practices of the Manual.

---
