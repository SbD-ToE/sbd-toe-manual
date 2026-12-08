---
id: riscos-processo-cicd
title: Process Risks in Modern CI/CD
description: Risks introduced by pervasive automation in the CI/CD pipeline and the corresponding control, validation and evidence measures
tags: [cicd, processo, automacao, risco, evidencias]
genia: process-risk-normalization
translation:
  source_locale: pt
  source_path: 010-sbd-manual/07-cicd-seguro/addon/10-riscos-processo-cicd.md
  source_sha256: f6bd9c85197ce793ce69a777efc26eb4c1c9e50b15f367eb9a27239fb8e22cd6
  source_commit: 7e2b1ec9109dd2e63c0d02942af5d107d73504b1
  target_sha256: 2f1e9058fad2e66fcf607261c0fc500e1fbded763bb43197ea7d1582cb491ee5
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, cycle_iteration, deterministic, framework_source_corpus, instrument, lifecycle_phase, papel_suporte, validation_evaluation]
  glossary_sha256: 379763cfac5d9ff124988350338622c24d04dbd96d819069bf95f80fb3eab1ee
  translated_at: 2026-12-08T12:46:26Z
  stamped_at: 2026-12-08T12:46:26Z
  reviewed_by: null
---

# Process Risks in Modern CI/CD

The CI/CD pipeline is a critical asset for any organisation that develops software continuously, because everything that reaches production (code, configuration, infrastructure, artefacts) passes through it.

Besides being an automation tool to compile, test, package and distribute, CI/CD is an operational decision system, where it is determined, automatically or semi-automatically:

- what may move forward;
- what must be blocked;
- when a version is considered acceptable;
- who takes responsibility for a promotion.

Advanced automation, whatever the technology, accentuates the process risks associated with the pipeline. This document identifies those risks and establishes prescriptions for mitigation, validation and evidence, so that CI/CD remains deterministic, auditable, reproducible and governable, with explicit human accountability.

---

## 🎯 Fundamental principle {#-princípio-fundamental}

CI/CD may execute actions, produce signals and generate recommendations, and responsibility remains with people. The final decision on any irreversible action - promotion, deploy, rollback, exposure to users - is always human, assigned to an explicit role and supported by verifiable evidence. With appetite AP3 declared, the promotion and the deploy that the tested automatic *rollback* undoes are not irreversible for this purpose: the pre-approved criterion decides them, and whoever approved it is accountable ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)).

---

## 🧭 CI/CD as a critical decision system {#-cicd-como-sistema-crítico-de-decisão}

Treating CI/CD as mere automation leads to systemic errors. In practice, the pipeline plays the role of the former release committees, encodes organisational policies, materialises security requirements and creates (or destroys) evidence of compliance. A conceptual failure at this point propagates across the whole lifecycle, which is why the risks associated with automation in CI/CD are treated as process risks, and not as isolated technical problems.

---

## ⚠️ Risk R1 - Non-determinism of the pipeline {#️-risco-r1---não-determinismo-do-pipeline}

### Description {#descrição}

A pipeline is non-deterministic when identical executions do not produce equivalent results, without any explicit change to the code or to the versioned configuration. The result comes to depend, besides the source code and the pipeline definition, on implicit context, often neither versioned nor controlled.

### How it arises {#como-surge}

- Configurations resolved dynamically at run time;
- Steps generated or altered without an explicit record;
- Volatile external dependencies;
- Environmental context not pinned.

### Impact {#impacto}

- Impossibility of reproducing historical builds;
- Inconclusive audits;
- Incidents that cannot be analysed retroactively;
- False confidence in previous results.

### Prescribed mitigations {#mitigações-prescritas}

- The pipeline must be treated as a versioned artefact;
- The pipeline definition must be explicit and declarative;
- Clear separation between:
  - the pipeline definition;
  - the pipeline run;
  - the results produced.

### Minimum evidence required {#evidência-mínima-exigida}

- Versioned pipeline definition (e.g. YAML/DSL);
- Unambiguous identification of the version run;
- Complete run logs;
- Clear association with a commit/hash.

**Relates to.** Violates `CIC-001`; materialises `MT-130`.

---

## ⚠️ Risk R2 - Confusion between automatic suggestion and effective decision {#️-risco-r2---confusão-entre-sugestão-automática-e-decisão-efetiva}

### Description {#descrição-1}

Results presented as *scores*, *ratings*, *priorities* or *recommendations* are often interpreted, in practice, as final decisions. It is a subtle and dangerous confusion, in which a poorly defined *soft gate* works as a *hard bypass*.

### How it arises {#como-surge-1}

- Ambiguous language in the outputs;
- Operational pressure for speed;
- Progressive automation without redefining responsibilities.

### Impact {#impacto-1}

- Improper promotions;
- Silent bypass of security controls;
- Difficulty in assigning responsibility after an incident.

### Prescribed mitigations {#mitigações-prescritas-1}

- Gates must be explicit, binary and unambiguous;
- The final decision must require named human approval; under AP3, the named approval is that of the criteria;
- There must be a formal distinction between:
  - automatic signal;
  - promotion decision.

### Minimum evidence required {#evidência-mínima-exigida-1}

- Record of the decision;
- Identity of the owner;
- Timestamp and context of the approval;
- Reference to the evidence considered.

**Relates to.** Violates `CIC-004`; materialises `MT-126`.

---

## ⚠️ Risk R3 - Plausible evidence without empirical execution {#️-risco-r3---evidência-plausível-sem-execução-empírica}

### Description {#descrição-2}

Well-structured, convincing or complete outputs only constitute evidence when they are associated with real, observable execution, and the appearance of rigour can mask the absence of effective validation.

### How it arises {#como-surge-2}

- Aggregated reports with no link to concrete execution;
- Synthesised or derived outputs;
- Excessive abstraction over tests or scans.

### Impact {#impacto-2}

- Failed audits;
- False perception of coverage;
- Decisions based on how the results look.

### Prescribed mitigations {#mitigações-prescritas-2}

- Evidence must always derive from observable execution;
- Each relevant result must be traceable to:
  - a test;
  - a scan;
  - a validation actually executed;
- Non-verifiable outputs must not be accepted as evidence.

### Minimum evidence required {#evidência-mínima-exigida-2}

- Execution logs;
- Artefacts produced;
- Return codes;
- Explicit reference to the action executed.

**Relates to.** Violates `CIC-005`; materialises `MT-129`.

---

## ⚠️ Risk R4 - Exfiltration of secrets and sensitive context {#️-risco-r4---exfiltração-de-segredos-e-contexto-sensível}

### Description {#descrição-3}

The pipeline handles sensitive information: proprietary code, secrets, configuration, intermediate artefacts and context-rich logs. Any external dependency or implicit export mechanism is a potential leakage vector.

### How it arises {#como-surge-3}

- Excessive logging;
- Debug active in production;
- Implicit upload of context;
- Lack of data segregation.

### Impact {#impacto-3}

- Exposure of secrets;
- Leakage of intellectual property;
- Legal or contractual non-compliance.

### Prescribed mitigations {#mitigações-prescritas-3}

- Principle of minimum necessary context;
- Systematic reduction of sensitive logging;
- Explicit policies for the use of external systems;
- Regular review of configuration and outputs.

### Minimum evidence required {#evidência-mínima-exigida-3}

- Applicable policies;
- Validated configuration;
- Documented reviews;
- Evidence of log control.

**Relates to.** Violates `CIC-003`; materialises `MT-120`, `MT-131`.

---

## ⚠️ Risk R5 - Dilution of operational accountability {#️-risco-r5---diluição-de-responsabilidade-operacional}

### Description {#descrição-4}

When the decision rests implicitly with the pipeline, nobody has taken it. Without an explicit human owner, non-repudiation is lost and the governance of the process is compromised.

### How it arises {#como-surge-4}

- Automation without redefinition of roles;
- Lack of clear ownership per environment;
- Organisational ambiguity.

### Impact {#impacto-4}

- Incidents without an owner;
- Ineffective escalations;
- Governance and audit failures.

### Prescribed mitigations {#mitigações-prescritas-4}

- Each promotion must have an explicit human owner; under AP3, whoever approved the criteria under which it promotes;
- Responsibilities must be associated with clear roles;
- Irreversible actions require a named decision.

### Minimum evidence required {#evidência-mínima-exigida-4}

- Role → action mapping;
- Promotion records;
- Complete history of decisions.

**Relates to.** Violates `CIC-011`; materialises `MT-128`.

---

## 📊 Operational summary of the risks {#-síntese-operacional-dos-riscos}

| Risk | Where it occurs | Key mitigation | Evidence required |
|-----|------------|----------------|------------------|
| R1 | Pipeline definition | Explicit versioning | YAML + logs |
| R2 | Decision gates | Human approval (under appetite AP3, of the criteria) | Named record |
| R3 | Outputs | Observable execution | Artefacts |
| R4 | Execution | Context containment | Policies |
| R5 | Promotion | Clear accountability | Audit trail |

---

## 🧩 Conclusion {#-conclusão}

The risk lies in automation that implicitly replaces decision, responsibility or evidence. The invariants in this document keep CI/CD a trustworthy control instrument as automation and complexity grow.

