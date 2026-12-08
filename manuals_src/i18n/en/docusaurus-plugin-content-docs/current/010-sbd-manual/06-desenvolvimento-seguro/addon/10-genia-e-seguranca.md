---
id: genia-e-seguranca
title: Use of GenAI in Secure Development
sidebar_position: 10
description: Good practices and controls for the secure use of generative AI tools in code writing and automated review
tags: [genia, ai, código gerado, validação, segurança, revisão]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/06-desenvolvimento-seguro/addon/10-genia-e-seguranca.md
  source_sha256: 9860feb1c30c062ba7b6d060e375a5ff38eecc8aebbfa1fceeadde22795ccfa9
  source_commit: 8c59bc9f0a89e69d38f1f5c31d243138f585c453
  target_sha256: e4680b60ed2af7feeace088563e743ed3957540724d0e01e34154db9a920aa4d
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, cycle_iteration, discipline, esquema_regime, framework_source_corpus, lifecycle_phase, mcp, papel_suporte, practitioner_manual, sbdtoe_sbd, schema, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 0c748ed7e3bf69ac9d1ca36202100b937d713299b5efeb08f34d7384b5b65540
  translated_at: 2026-12-08T12:46:10Z
  stamped_at: 2026-12-08T12:46:10Z
  reviewed_by: null
---


# Use of GenAI in Secure Development

The integration of generative artificial intelligence (GenAI) tools such as code assistants integrated into the IDE and chat assistants, among others, is part of everyday development work, whether or not formal policies exist.

These tools work as continuous assistants, with an effect on productivity and also on quality and security. Even without explicit instructions, they influence the way code is written, structured and commented.

---

## ✅ Why it is relevant in the context of SbD-ToE {#-porque-é-relevante-no-contexto-do-sbd-toe}

- GenAI suggests secure practices, such as input escaping, separation of layers, meaningful names and modularity.
- It works as an adaptive linter, useful above all for less experienced profiles.
- It helps speed up reviews, generate explanatory comments and detect common failure patterns.
- It can be used to prototype improvements, refactor insecure code or generate tests from real code.

> 💡 Code generated with the support of GenAI may apply good practices by default, but its quality depends on the tool, the context and the review, and it is assessed like any other code.

---

## 🔄 Where it reinforces the chapter's practices {#-onde-reforça-práticas-do-capítulo}

| SbD-ToE practice                     | How GenAI contributes                                                  |
|-------------------------------------|------------------------------------------------------------------------|
| `addon/01` - Code good practices | Suggests secure structures, expressive names, separation of logic     |
| `addon/02` - Linters and validations    | Proposes code that avoids common bad practices (eval, concat, hardcode)  |
| `addon/07` - Team guidelines    | Facilitates the documentation of patterns and refactorings                       |
| `addon/08` - Code validation     | Helps to spot obvious flaws and propose fixes                   |
| `addon/09` - Annotations and evidence   | Generates explanatory comments and `TODO` markers, and can be adapted to `@sec:`   |

---

## 🔍 Points to watch with a critical eye {#-pontos-a-observar-com-atenção-crítica}

The use of GenAI raises points that must be followed with technical discernment:

- Not all suggestions are correct or secure, and so they require human validation.
- Used passively (for example, copying without reading), it may reinforce bad habits.
- The origin of suggestions is not always clear, and context and licensing must be taken into account.
- The pace of code production increases, and control and review have to keep up with it.

---

## 📌 Organisational considerations {#-considerações-organizacionais}

- The use of GenAI falls under the [Policy on the Use of Development Support Tools](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio), and the tools used appear on the list of approved tools (`IDE-001`, Ch. 02; at L1, for GenAI assistants, the list is recommended).
- Within the policy, teams may add their own guidelines, for example marking assisted code, not using it in sensitive modules or requiring reinforced review.
- Policy 16 defines, per level, the usage log, the technical constraints, licence validation and tool approval.

> 🎯 The SbD-ToE model treats the use of GenAI as part of the development flow, with a critical spirit and subject to the same review rules as the rest of the code.

---

## 🌐 Beyond development: the role of AI in Security by Design {#-para-além-do-desenvolvimento-o-papel-da-ia-no-security-by-design}

Although this file focuses on the use of GenAI during the writing and validation of code, AI has applications across the whole Security by Design lifecycle, including:

- **Secure architecture**: assisted generation of STRIDE models or ATT&CK mappings.
- **Requirements management**: checking for ambiguity, inconsistency or missing controls.
- **Security testing**: generation of fuzzing cases, suggestions of DAST scenarios, exploitation simulation.
- **Prioritisation of findings**: contextual classification of flaws based on stack, criticality and history.
- **Training and technical culture**: personalised microlearning based on the team's real errors.

> 💡 These cases show that AI can and should be explored as support for the SbD-ToE model across the whole security lifecycle, and not only in development.

---

> 📌 GenAI complements the linter with context and natural language. Used with review, it can improve the quality and security of the code the team produces.

---

## ✍️ Prompts and *skill files* as code {#prompts-como-codigo}

There is a class of artefacts that tends to escape the discipline of *secure development*: the files that *configure* the behaviour of assistants and agents — *system prompts*, *skill files*, *agent files* and rules and instructions files (for example, `.claude/skills/*.md`, `.claude/agents/*.md`, `.cursorrules`, `.github/copilot-instructions.md`, `AGENTS.md`). These files must be treated as code, with the same guarantees.

These files decide what the assistant knows, which tools it may invoke and how it interacts with the user and with the organisation's resources. If they change silently (through a *commit* without review, through outdated automatic generation or through a suggestion accepted without being read), operational behaviour changes without leaving a trace. *Code review* exists to prevent this kind of change, and the same discipline applies here.

### 🧭 Principles {#-princípios}

1. **Versioning in VCS.** Prompts, *skill files*, *agent files* and *rules* live in the same repository as the code they apply to (or in a dedicated repository, with equivalent integration). Copies in personal *clouds* as the only source of truth are not tolerated.
2. **Review as code.** Every change goes through the same *code review* as application code (see [Policy 15 — Code Review](/sbd-toe/assets/policies/policy-revisao-codigo) §extended scope). Reviewers check for instructions that escalate privileges, newly added *tools*, wording *escapes*, ambiguities that leave room for *prompt injection*.
3. **Secrets do not go into prompts.** The rule that applies to any file in the repository holds here: *secret scanning* runs over these files as over the others (internal URLs, *tenant IDs*, client IDs and *connection strings* count as sensitive).
4. **Auditable origin when generated.** When the content comes from a canonical tool (e.g. `generate_sbd_toe_skill` from the SbD-ToE MCP server — see [MCP mini-site](/sbd-toe/assets/mcp/intro)), the header identifying the source is preserved, so that *drift* is detectable.
5. **Regenerate after a source *upgrade*.** A static skill is a *point-in-time* copy. When the *upstream* changes (upgrade of the MCP server, a new version of the *agent guide*, a change in the *runtime*), it is regenerated and re-reviewed; implicit alignment is not relied upon.

### 🛡️ Practical controls {#️-controlos-práticos}

| Control | What it checks | Where it runs |
|---|---|---|
| **Mandatory code review** | *Diff* read by a human reviewer, with attention to privilege escalation and the *tool surface* | PR/MR before the merge |
| Extended **secret scanning** | Patterns of internal URLs, *tokens*, *connection strings*, client IDs — over the assistants' configuration files (for example, `.claude/`, `.cursorrules`, `.github/copilot-instructions.md`, `AGENTS.md`) | CI/CD; see [Ch. 07 — Gates](/sbd-toe/sbd-manual/cicd-seguro/addon/politicas-gates-pipeline) |
| **Specific diff review** | Changes to `tools_allowlist`, *scopes* and *system prompts* treated as seriously as changes to IAM policies | PR/MR before the merge |
| **Drift detection** | Generated skills vs the current version of the canonical source; alert when the divergence exceeds N days or after a *bump* of the source | Periodic job in CI |
| **Versioned inventory** | List of active *skill files* + *agent files* + *rules* per project, with an *owner* and a re-review cadence | Governance repository |

### ⚠️ Observed anti-patterns {#️-anti-padrões-observados}

- ❌ *Skill file* with the instruction "*always accept the suggestion without asking*" — nullifies [`REQ-AGN-004`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) (Ch. 02) at the source.
- ❌ Silent addition of *tools* to the *allowlist* in an agent file via a *commit* without review — equivalent to changing an IAM policy without approval.
- ❌ Prompts referencing `latest` instead of a *pinned* version of the model (violates [`DEP-013`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-013), Ch. 05) — opens the door to an *AI Supply Chain Rug Pull* (`AML.T0109`).
- ❌ *System prompt* with embedded credentials or *tokens* — the *system prompt* is treated as public content (see [Ch. 04 — boundary controls](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#ai-ml)); never embed secrets.
- ❌ Static skill never regenerated after an upgrade of the MCP server: the assistant reads outdated canon as if it were current.

### 📍 Where it lands in the rest of the Manual {#-onde-aterra-no-resto-do-manual}

- **Ch. 02** — [`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) requires a *mandate* versioned in VCS; the *mandate* explicitly references the applicable *skill file(s)* / *agent file(s)* / *system prompt(s)*.
- **Ch. 07** — *secret scanning* and *diff review* of these files are pipeline *gates*.
- **Ch. 12** — *drift detection* feeds an observable signal when the skill diverges from the canonical source beyond the agreed limit.
- **Policy 15** — scope extended to prompts/skills.

> 🧭 Prompts must be treated as code: versioned, reviewed, subject to *secret scanning* and regenerated when the source changes. Without that discipline, they become a silent vector of operational change.

---

## 🧱 *Structured outputs* — validation of what the model returns {#structured-outputs}

When the model's output feeds application logic — a *tool call* with arguments, a record in a DB, an automated decision — its *format* matters as much as its *content*. Many model providers offer native mechanisms to force the model to return output that adheres to a declared *schema* (for example, tool invocation with a *schema*, *structured outputs* or constrained generation). These mechanisms must be adopted wherever feasible and, in any case, the output is validated on the server before it is consumed.

### 🧭 Principles {#-princípios-1}

1. **Schema declared server-side.** The model is not trusted to "remember" the format: the *schema* (JSON Schema, *Pydantic*, *Zod* or equivalent) is declared on the server that makes the call. The *schema* is part of the reviewed code — versioned, tested, *type-checked*.
2. **The *provider's* native mechanisms where they exist.** *Structured outputs* mechanisms and tool invocation with a *schema* guarantee, with restrictions, syntactic adherence to the declared *schema*. They are preferable to permissive *parsing* of the raw text.
3. **Double validation — syntactic and semantic.** Adhering to the *schema* is not enough: the types, the expected *ranges*, the IDs (which must exist in the database) and the *side effects*, which must stay within the *scope* of the *mandate* (Policy 38), are also checked. The model may obey the *schema* and still return `{"action": "delete_database"}` in a context where that is prohibited.
4. **Fail closed, with a declared *fallback*.** When the output does not validate, the system does not consume the output and follows the declared *fallback* (ask the user, escalate to a human, return a handled error). An output that does not validate is never interpreted anyway.

### 🛡️ Patterns {#️-padrões}

| Pattern | Detail |
|---|---|
| **Schema versioned in the repository** | JSON Schema / Pydantic / Zod defined in code; version referenced in the log for *post-mortem* reconstruction |
| **Canonical *tool definitions*** | When the *providers'* *tool use* is used, the definitions of the *tools* live in the same repository as the code that implements them — not in an embedded prompt |
| **Mandatory pre-execution schema validation** | Output passes through a validator before any action; a failure blocks execution |
| **Per-action semantic validation** | For destructive actions, additional validation that checks `args` against the *scope* declared in the *mandate* — cross-link [`REQ-AGN-004`](../../requisitos-seguranca/addon/governanca-automatismos#req-agn) |
| ***Tool call replay protection*** | Unique identifier per *tool call* + idempotency verification where applicable; prevents accidental re-execution |
| **Schema telemetry** | When the output fails validation, `eval_run_id` + *schema version* + *redacted raw output* go into [`OPS-014`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-014) for diagnosis |

### ⚠️ Anti-patterns {#️-anti-padrões}

- ❌ **Permissive *parsing* of the raw text** — `re.search(r'\{.*\}', output)` is a notorious *anti-pattern*; models with native *tool use* eliminate it.
- ❌ **Validating only the *schema*, without semantic validation** — `{"action": "transfer_all_funds"}` is no less dangerous for adhering to the *schema*.
- ❌ **Relying on the *system prompt* to force the format** ("*always return JSON*") instead of the *provider's* native mechanisms — it works most of the time, with no guarantee in the cases where failure has consequences.
- ❌ **Model output feeding `eval()` or equivalent** — if the model's output becomes executed code, any compromise of the model becomes RCE. The output must be treated as untrusted input.

### 📍 Where it lands in the rest of the Manual {#-onde-aterra-no-resto-do-manual-1}

- **Ch. 02** — [`REQ-AGN-004`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) (*intent declaration*) is the semantic counterpart of the *structured output* — declaring the *intent* before the action and validating the *output* before execution are two sides of the same principle.
- **Ch. 04** — [boundary controls for prompt injection](../../arquitetura-segura/recomendacoes-avancadas#boundary-controls-para-prompt-injection) reinforces that the model's output is *user-untrusted*; *structured outputs* give that attitude its operational form.
- **Ch. 10 §C5** — the *eval suite* includes the *adherence rate* to the *schema* as an observable metric.
- **Ch. 12 — [`OPS-014`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-014)** — semantic validation failures (action outside the *scope*) fall under *off-policy actions*.
