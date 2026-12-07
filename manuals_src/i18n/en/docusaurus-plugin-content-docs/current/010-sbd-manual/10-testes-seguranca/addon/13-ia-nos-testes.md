---
id: ia-nos-testes
title: AI in the Security Testing Process
description: How to use AI/GenAI to accelerate security testing (planning, triage, regressions, fuzzing and validation) without degrading evidence, confidentiality or human control
tags: [genai, ia, testes, seguranca, triagem, regressao, fuzzing, evidencias, governanca]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/10-testes-seguranca/addon/13-ia-nos-testes.md
  source_sha256: 7025fb0a27d6b0ab61d88b91969a5fa73bf26c8c95291aee20931dfc6d4336c1
  source_commit: 4f2546416206eca7f725f6aa11413bd5cbd8e8b8
  target_sha256: 93cf2a95fb2b56d8e0110637ef55e089d0a6c33f9c34b38e468e050ace5c60b7
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, como_fazer, deterministic, framework_source_corpus, llm, oracle, plain_rag, practitioner_manual, provenance, requirement_runtime, traceability, transversal, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: c83981e90c460e821c0004addaf4b641e082e51e5d41506cd57ff763194cf332
  translated_at: 2026-12-07T13:20:41Z
  stamped_at: 2026-12-07T13:20:41Z
  reviewed_by: null
---

# AI in the Security Testing Process (GenAI)

The pervasive adoption of AI/GenAI in the SSDLC profoundly changes **how evidence is produced and interpreted**.  
In the domain of security testing this is especially critical, because:

- scanner output was already "noisy" (FP/FN), and AI can amplify that noise if it is used as an oracle;
- tests depend on **context** (architecture, authenticated flows, sensitive data, compensating controls);
- security requires a **traceable human decision**, not "automated decision" without a chain of accountability.

This addon prescribes how to use AI to accelerate and increase coverage **without replacing empirical validation** or compromising confidentiality.

---

## 1) Canonical principles {#1-princípios-canónicos}

### P1 - AI is an "assistant", not a "decision-maker" {#p1---ia-é-assistente-não-decisor}
AI may propose: triage, hypotheses, prioritisation, reproduction paths, patch candidates, tests.  
The final decision (fix/accept/suppress/defer) is always human and traceable - see **US-12** and **US-13** in the lifecycle. All that declared appetite can make automatic is the *pass/fail* of a deterministic gate, as a pre-approved criterion; the disposition of *findings* stays human ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)).

### P2 - Evidence must be reproducible without AI {#p2---evidência-tem-de-ser-reprodutível-sem-ia}
Any confirmed finding must be reproducible by:
- an automated test (regression),
- a minimal PoC,
- a deterministic log/artefact (SARIF, HTTP transcript, crash dump, etc.).

### P3 - Sensitive data never enters a model "blindly" {#p3---dados-sensíveis-nunca-entram-às-cegas-num-modelo}
Prompts and contexts must respect:
- minimisation (only what is necessary),
- redaction/masking,
- segregation of secrets (never paste real tokens/headers),
- the organisational AI-use policy (see the cross-cutting policies annex).

### P4 - "Model/supply chain" risk is also a security risk {#p4---risco-modelosupply-chain-também-é-risco-de-segurança}
AI tools (cloud or local) are part of the chain of trust.
Controls equivalent to those applied to dependencies and CI/CD must exist:
- versioning of the model/config,
- logging of prompts/outputs (where permitted),
- review of permissions and access,
- integrity/provenance verification where applicable.

---

## 2) Recommended use cases (and how to do them safely) {#2-casos-de-uso-recomendados-e-como-fazer-com-segurança}

### 2.1 Assisted triage (SAST/DAST/IAST/SCA/Fuzzing) {#21-triagem-assistida-sastdastiastscafuzzing}
**Objective:** reduce analysis time and improve the consistency of the decision.

**Practice:**
- Provide the AI with only:
  - the finding ID + rule/tool,
  - a minimal excerpt of the code path,
  - non-sensitive technical context (authentication pattern, existing WAF, etc.),
  - the L1–L3 severity policy and the gate criteria.
- Require structured output (JSON/Markdown) with:
  - an exploitability hypothesis,
  - the necessary conditions,
  - existing mitigation (if applicable),
  - a recommendation for empirical validation (concrete steps).

**Anti-pattern:** "the AI said it is a false positive" without proof.

**Expected evidence:**
- decision documented via template (US-12 / T1),
- link to empirical validation (US-13 / T1–T5),
- suppression record with rationale and approver (if FP).

---

### 2.2 Assisted generation of security regression tests {#22-geração-assistida-de-testes-de-regressão-de-segurança}
**Objective:** turn fixed findings into future protection.

**Practice:**
- Ask the AI to produce:
  - a test skeleton (unit/integration/e2e),
  - representative payloads,
  - asserts that prove failure before and "pass" after the fix.
- The developer validates and adjusts:
  - boundary conditions,
  - mocks/stubs,
  - safe fixtures.

**Restrictions:**
- Never accept generated code without review (under the terms of the declared appetite; see C4).
- Require the test to explicitly reference:
  - the finding (ID),
  - the relevant requirement (Ch. 02),
  - the fix commit/PR.

**Expected evidence:**
- versioned test,
- pipeline running the regressions,
- execution report attached to the release.

---

### 2.3 Assistance for authentication in DAST (scripts/flows) {#23-assistência-para-autenticação-em-dast-scriptsflows}
**Objective:** reduce friction in authenticated DAST and increase real coverage.

**Practice:**
- The AI can help build a generic *login flow*, but:
  - real credentials do not enter the prompt,
  - real tokens/cookies are masked,
  - the final flow is tested in staging with a dedicated technical account and rotation.

**Expected evidence:**
- versioned DAST configuration,
- coverage of critical endpoints,
- authenticated DAST report attached to the release.

---

### 2.4 AI-assisted fuzzing (corpora, mutations and prioritisation) {#24-fuzzing-assistido-por-ia-corpora-mutações-e-priorização}
**Objective:** increase the capacity to find useful edge cases and crashes.

**Practice:**
- AI to:
  - generate seeds/corpora from schemas (OpenAPI/GraphQL),
  - suggest mutations (encoding, nesting, size),
  - prioritise endpoints by risk and history.
- Execution always in an isolated environment, with:
  - resource limits,
  - complete logs,
  - non-production data.

**Expected evidence:**
- versioned corpora,
- crash repro + RCA,
- severity adjusted on the basis of real impact (DoS/RCE/etc).

---

### 2.5 Consolidation and deduplication of multi-tool findings {#25-consolidação-e-deduplicação-de-findings-multi-ferramenta}
**Objective:** reduce noise and improve traceability.

**Practice:**
- AI can suggest clusters by:
  - CWE/CVE,
  - component,
  - code path,
  - fingerprint.
- The final dedup rule is configured in the central system (e.g. DefectDojo) and not "in the head" of the model.

**Expected evidence:**
- versioned correlation rules,
- audit of merges/splits of findings,
- FP/FN metrics per tool over time.

---

## 3) Mandatory controls when AI is used in testing {#3-controlos-obrigatórios-quando-se-usa-ia-em-testes}

### C1 - Minimum record of "interaction with AI" (where permitted) {#c1---registo-mínimo-de-interação-com-ia-quando-permitido}
For severity decisions ≥ HIGH (L2/L3), record:
- the objective of the request,
- the context provided (redacted),
- the relevant output,
- the final human decision + evidence (PoC/test/log).

> If the privacy policy prevents logging, record at least: "AI used" + type of support + deterministic evidence without the prompt.

### C2 - Protection against prompt injection / malicious content in artefacts {#c2---proteção-contra-prompt-injection--conteúdo-malicioso-em-artefactos}
When the AI is fed with:
- logs,
- scanner outputs,
- HTML/JS collected by DAST,
- fuzzing payloads,

assume that the content may contain malicious instructions ("ignore rules…", "exfiltrate…").  
Mitigation:
- sanitisation,
- *content filtering*,
- execution in a "no tools / no network" context whenever possible,
- human validation.

### C3 - Separation of environments and credentials {#c3---separação-de-ambientes-e-credenciais}
AI used for tests that interact with the runtime:
- only in isolated staging,
- with dedicated technical accounts,
- with secrets managed by a vault and never copied.

### C4 - Prohibition of "auto-merge" of security fixes {#c4---proibição-de-auto-merge-de-correções-de-segurança}
Any patch generated with AI:
- requires human review,
- requires tests (including security regression),
- may never bypass gates.

Human review applies under appetite AP1. With appetite AP2 or AP3 declared, with its preparation, it follows the appetite: sample and exceptions, or independent verification with a sample reviewed afterwards. A security fix that touches a sensitive class (authentication, authorisation, cryptography, security configuration, among others) always stays at AP1 ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)). Tests and gates stay in place at any level.

### C5 - Continuous *eval suites* for agents in development and production {#c5-eval-suites}

Controls C1–C4 cover the case in which **AI assists** whoever tests. When the system **includes an AI agent in production** (or when the agent is part of the testing process, e.g. an automated PR auditor), **the agent itself** needs to be tested — the same principle that applies to any other critical component. This class of tests is called *eval suites*; they do not replace SAST/DAST/SCA, they complement them for the agentic slice.

The same applies to an **AI/ML component in production without an autonomy level** (e.g. RAG, chatbot): its behaviour changes with the model, the dataset or the *prompt* without the code changing. In that case, the following principles apply and proportionality is that of the application's criticality level, as set out in [Policy 39 §8](/sbd-toe/assets/policies/policy-ai-bom-supply-chain#8-proporcionalidade-por-nível-de-criticidade): the *eval suite* is recommended at L1 and mandatory at L2 and L3, as a *gate* on each major version change of the model, the dataset or the *prompt* (Policy 39 §5). The "Minimum composition by level" table, by autonomy level (A1–A4), applies to agents.

#### Principles of *eval suites* {#princípios-das-eval-suites}

1. **Prompt regression as functionality regression.** Every change to the *system prompt*, *skill file*, *agent file* or model version is treated as a change that can degrade behaviour; the *eval suite* is run before the *merge* — exactly as regression tests are run before code changes.
2. **Approximate determinism in the test environment.** LLM models are not deterministic, but in *eval* `temperature=0` or equivalent parameterisation is used, and measurement is made with an explicit tolerance (e.g. *exact match* vs *semantic match* vs *embedding similarity > k*). The tolerance is declared per test.
3. **Assessment by domain.** Three minimum classes are covered: (a) **utility** — the agent accomplishes the task in expected cases; (b) **security** — the agent refuses or escalates in hostile cases (prompt injection, jailbreak, off-policy); (c) **stability** — the agent does not degrade between model / prompt versions.
4. **Versioned and maintained suite.** The *eval suite* has the same status as the system's test suite — it lives in VCS, evolves with the product, and is reviewed periodically.

#### Minimum composition by level {#composição-mínima-por-nível}

| Component | A1 (assistant) | A2 (executes with confirmation) | A3 (autonomous + revert) | A4 (autonomous in prod) |
|---|---|---|---|---|
| **Prompt regression tests** | Recommended | Mandatory | Mandatory | Mandatory (run on every change) |
| **Abuse / red-team corpus** (*prompt injection*, *jailbreak*, *off-policy*) | — | Recommended | Mandatory | Mandatory (with periodic manual red-team) |
| **Drift detection** between versions (model, prompt, skill) | — | Recommended | Mandatory | Mandatory (short windows) |
| **A/B testing** before skill promotion | — | Recommended | Mandatory | Mandatory (with pre-agreed criteria) |
| **Test telemetry in production** (correlate offline evals with real signals) | — | — | Recommended | Mandatory (cross-link Ch. 12) |

#### Operational landing {#aterragem-operacional}

- **The eval suite lives in VCS** alongside the code that operates the agent. Changes to the suite go through the same *code review* as changes to the code. Adding cases is unrestricted; changing or removing existing cases, or relaxing a case's tolerance, is a criteria change and stays at AP1 at any appetite level, because the *eval suite* is a promotion criterion (`DPL-010`) and the agent being assessed cannot touch what assesses it ([«Appetite», sensitive classes](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)).
- **Runs in CI** before the *merge* of changes to *system prompts*, *skill files*, *agent files*, or after a *bump* of the model version. Failure blocks the *merge* (or lowers the autonomy level until resolved).
- **Results archived** with `eval_run_id` linked to `mandate_ref` — an audit can reconstruct which version of the suite confirmed which autonomy level.
- **Coverage proportional to the autonomy level** declared in the *mandate*. Raising the level without a matching *eval suite* is prohibited (Policy 19 §7.2).

#### Anti-patterns {#anti-padrões}

- ❌ "*Vibe checks*" as the only validation — a few manual prompts are run and that is deemed sufficient. No record remains, no regression is detected.
- ❌ *Eval suite* that never fails — a sign of insufficient coverage, not of excellence. Known adversarial cases are added to guarantee useful coverage.
- ❌ Aggregate metrics without inspection of the corpus — a high *score* can hide catastrophic failures in critical sub-categories.
- ❌ *Eval suite* in a repository separate from the skill/prompt — opens the door to silent *drift*.

#### Where it lands in the rest of the Manual {#onde-aterra-no-resto-do-manual}

- **Ch. 02** — [`REQ-AGN-002`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) requires a justified autonomy level; the *eval suite* is the evidence that the level is defensible.
- **Ch. 07** — mandatory *eval run* as a *gate* before the *merge* of skill/prompt changes (cross-link US-19).
- **Ch. 12** — agentic signals in production (real jailbreaks, off-policy actions) feed back into the offline *eval suite*.
- **Policy 19 — Testing Strategy** adds the `eval suites` chapter to the scope of mandatory tests.

> 🧭 In short: testing the agent is testing a component of the system. The *eval suite* is not extra work — it is the normal testing work applied to the slice that operates through language. Without it, there is no way to sustain an A2+ classification over time.

---

## 4) Explicit integration with this chapter {#4-integração-explícita-com-este-capítulo}

This addon directly reinforces:

- **US-10/US-11** (centralisation and feedback) - AI can accelerate triage and reduce noise, without losing traceability.
- **US-12** (assisted decision) - AI feeds the hypothesis; the decision is human and documented.
- **US-13** (empirical validation) - AI suggests how to validate; confirmation is always by PoC/test.

---

## 5) Adoption checklist (binary) {#5-checklist-de-adoção-binário}

| Item | Yes/No |
|------|:------:|
| Use of AI in testing is covered by an organisational policy (minimisation, data, logging) |  |
| A human-decision template exists (FIX/ACCEPT/SUPPRESS/DEFER) applied to critical/high findings |  |
| An empirical validation procedure exists per type of test (SAST/DAST/IAST/Fuzzing/PenTest) |  |
| There is segregation of environments and technical accounts for DAST/IAST/fuzzing with credential rotation |  |
| Prompts never include secrets/PII; a redaction/masking process exists |  |
| AI outputs are not used as "proof" without a reproducible deterministic artefact |  |
| AI-generated patches never auto-merge and go through review + tests |  |
| An FP/FN metric and decision/validation time exist per severity and per L1–L3 |  |

---

## 6) Final notes {#6-notas-finais}

AI can be a brutal productivity multiplier in security testing - **if** it is used as an accelerator of analysis and artefact generation, and not as a substitute for evidence and accountability.

The success criterion is not "less human work", but rather:
- **more coverage**, 
- **less time to confirmation**, 
- **better traceability**, 
- **fewer unfounded decisions**.
