---
id: governanca-automatismos
title: Governance of the Use of Automation and Assistants in the SSDLC
description: Prescription for the controlled use of automated generation tools (including AI) in development, without changing the application requirements
tags: [governanca, automatizacao, ia, sdlc, requisitos, validacao, rastreabilidade, agentic, mandates]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/02-requisitos-seguranca/addon/09-governaca-automatismos.md
  source_sha256: 60f430305689f0c2f945d49ab8df33d2d8e89fe057cd906e9abe079892af08a0
  source_commit: 69b545bf05499687ff04cb21eb4e2760af095055
  target_sha256: 98faff46428512517517ea5ed152edda5cff63d0647d5590d08812080133a991
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, avaliacao, chapter_role, cycle_iteration, deterministic, dora_digital_operational_resilience, dora_financial_entity, dora_ict_risk, eu_ai_high_risk_system, eu_ai_human_oversight, eu_ai_system, eu_management_body, framework_source_corpus, instrument, layer, lifecycle_phase, mcp, mirror_osf, normative_empirical, oracle, piso_limiar, practitioner_manual, requirement_runtime, risk_level, sbdtoe_sbd, slug_threat_modeling, traceability, transversal, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: d491f88466504e4134a15b7f0150dcbbcea2bbc4eacc84de81978efeaef5f9dc
  translated_at: 2026-12-07T14:12:08Z
  stamped_at: 2026-12-07T14:12:08Z
  reviewed_by: null
---

# Governance of the Use of Automation in Development

This annex defines **minimum principles, rules and obligations** for the use of **automation and assisted-generation tools** (including AI-based assistants, low-code/no-code and automatic code generation) in the context of the *Secure Software Development Lifecycle* (SSDLC).

Its objective is to **ensure that the adoption of these tools does not compromise**:
- the validity of the **security requirements** defined in Chapter 2;
- the **traceability** between risk, requirement, control and evidence;
- practical **verifiability** and human accountability.

> ⚠️ This annex **does not define new application requirements** nor does it change the T01–T20 catalogue.  
> It only defines **governance and validation conditions** for the correct application of the existing requirements when automation is used.

---

## 🎯 Scope and framing {#-âmbito-e-enquadramento}

This annex applies whenever the development process uses:

- AI-based code assistants (e.g. *code assistants*, *copilots*);
- *Low-code / no-code* platforms;
- Tools for automatic generation of code, configurations or tests;
- Automation that produces *executable artefacts* or logically relevant ones;
- Any AI tool, inside or outside the IDE (for example, a chat assistant), in which the people in the lifecycle use the software's material: code, specifications, architecture documents, *logs* and application data.

It also applies to agents that execute actions, in the SDLC or in the product: the A0–A4 autonomy model and the `REQ-AGN` apply to both, and each agent's mandate follows [Policy 38](/sbd-toe/assets/policies/policy-mandates-agentes). Risk appetite ([below](#apetite)) deals with the application's change process. The product's AI components are also governed by their own requirements, `THR-008`, `ARC-014` (US-18 of Ch. 04), `ARC-015` (US-16 of Ch. 04), `DEP-011` to `DEP-014` and `OPS-011` to `OPS-014`, and, when the system is regulated by the AI Act, also by the regulatory overlay (context CTX-AIA-RE).

It does not apply:
- to the product's AI components that do not execute actions (models without tool use), which are governed only by the requirements above;
- to purely informational tools with no impact on code, configuration or logic, except for the lifecycle material used in them, which follows rules 1 and 2 below.

---

## 🧠 Fundamental principles (normative) {#-princípios-fundamentais-normativos}

The following rules are **invariants** in the SbD-ToE model:

1. **Accountability is always human**  
   No technical or security decision may be attributed to a tool. Accountability for each decision always lies with an identified person and never passes to the tool that performs the acts. The point in the process at which that person intervenes is set by the declared risk appetite ([below](#apetite)).

2. **Automated output is not evidence**  
   Automatically generated code, tests or configurations **do not constitute evidence of compliance** with requirements.

3. **Generated code is treated as third-party code**  
   It is subject to the same validations, reviews and controls.

4. **Validation is mandatory and explicit**  
   All relevant output must be validated by human and/or automated mechanisms.

5. **Traceability is not optional**  
   The use of automation **neither breaks nor simplifies** the traceability requirements.

---

## 🔗 Impact on the existing requirement themes {#-impacto-nos-temas-de-requisitos-existentes}

The use of automation **reinforces** (does not replace) the obligations in the following catalogue themes:

| Theme | Specific impact |
|---|---|
| **T11 – Code and Build Security** | Mandatory human review of generated code |
| **T12 – Dependencies and SBOM** | Identification of implicit dependencies introduced |
| **T13 – Secure CI/CD** | Automated gates become critical |
| **T17 – Security Testing** | Tests cannot assume implicit trust |
| **T20 – Governance and Compliance** | Use must be known, authorised and auditable |

> These impacts are operationalised in the file `aplicacao-lifecycle.md` through specific user stories and gates.

---

## ⚙️ Minimum governance rules {#️-regras-mínimas-de-governação}

### 1. Authorised and known use {#1-uso-autorizado-e-conhecido}
- The organisation **must know** which tools are used;
- Use must be covered by internal policy (see Ch. 14);
- The list of authorised tools (`IDE-001`) includes the AI tools used with lifecycle material outside the IDE, under the terms of [Policy 16 §4](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#4-regras-de-uso-por-nível), and the MCP servers and *skills* installed on the developer workstation follow the rules for extensions (`IDE-004`, `IDE-005`; [Policy 16 §5.1](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#51-servidores-mcp-e-skills-no-posto-do-programador)).

### 2. Information protection {#2-proteção-de-informação}
- It is **forbidden** to enter secrets, keys, sensitive data or confidential information into prompts;
- A violation constitutes a security incident.

### 3. Mandatory human review {#3-revisão-humana-obrigatória}
- All generated code/configuration must be:
  - reviewed by a qualified developer;
  - subject to the same *code review* criteria.
- This is the rule of appetite AP1, the default level, at every level. With AP2 or AP3 appetite declared and its preparation in place, review is carried out under the terms of the [«Appetite» section](#apetite-regras): by sampling and by exception (AP2), or by independent verification with approved criteria and a sample reviewed afterwards (AP3). Sensitive classes always stay in AP1.

### 4. Independent technical validation {#4-validação-técnica-independente}
- SAST, SCA, tests and validations **cannot be disabled** on grounds of “trust in the tool”.

### 5. Exception management {#5-gestão-de-exceções}
- Any shortcut or non-application of a control follows the **formal exception process** of Chapter 14, with a TTL.

---

---

## 🤖 Autonomy level model for AI agents {#niveis-autonomia}

Up to this point the subject has been **assisted automation** — tools that suggest, but where decision and execution are human. A different class of tool has emerged: **agents** that receive an objective, decide which steps to take, invoke real *tools* (create a PR, run tests, read secrets, deploy), and can do so with varying degrees of human oversight. *Copilot Workspace*, *Claude Code*, *Cursor agent mode*, *Devin*, agents built on proprietary SDKs — all fit here.

When moving from a "tool that suggests" to an "agent that executes", the question is no longer *"was it reviewed?"* but *"was it authorised to do this, in this context, with this reach?"*. A **five-level autonomy model (A0–A4)** is therefore adopted, which makes that authorisation explicit, classifiable and auditable.

> 📌 The A0–A4 levels **do not replace** the fundamental principles (human accountability, output is not evidence, generated code is third-party code). They specialise them for the case in which the agent *executes* rather than merely *suggests*.

### Levels A0–A4 {#níveis-a0a4}

| Level | Designation | What the agent may do | Human approval required | Where it typically applies |
|---|---|---|---|---|
| **A0** | *Read-only / consultation* | Reads code, docs, logs; answers questions; suggests in a chat window | Not required; output is not acted upon | Exploratory sessions, assisted debugging, questions about the manual |
| **A1** | *Proposes changes* | Generates *patches*, opens PRs in *draft* state, writes tests, proposes configurations | Yes, **at merge / apply time**; classic human review of the output | Everyday use of *Copilot* / *Claude Code* in "propose-only" mode |
| **A2** | *Executes with confirmation per destructive action* | Executes idempotent/lightweight actions without confirmation (running tests, listing resources, reading config); requests explicit confirmation before each destructive or *side-effectful* action (deleting, writing to external systems, rotating secrets, *commit/push*, opening a PR outside *draft*) | Yes, **per** destructive or impactful action | Automated workflows with a human on call (PR auditing, *grounded codegen*, assisted *threat modelling*) |
| **A3** | *Executes autonomously with automatic revert* | Executes complete chains without intermediate confirmation, within a previously agreed *scope*, with an automatic *revert* mechanism on detected failure (tests, *health checks*, *anomaly detection*) | **Post-facto**: mandatory notification to the responsible human; mandatory periodic review of the session log | Maintenance automation (AI-driven *dependabot*, *autofix* of low-criticality SAST *findings*, generation and merge of regression tests) |
| **A4** | *Fully autonomous in production* | Operates continuously in production, within a registered mandate, without per-action approval; operational *kill-switch* available 24/7 | Mandatory periodic audit (cadence ≤ quarterly); *kill-switch* exercised monthly (`REQ-AGN-003`) | Assisted *SRE*, alert remediation agents, automated *moderation* — only with a formal *mandate* and multi-layer *guardrails* |

> 🧭 **How to read the table.** Classification is done **per agent and per context** (not per organisation). The same agent may be A1 in an internal L1 project and A2 in a public L2 one; never A4 in any project without a formal *mandate* (see [`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)).

### Criteria for choosing the right level {#critérios-para-escolher-o-nível-certo}

Moving up a level **adds** obligations, never removes them. The practical rule is the most conservative level compatible with the actual work:

1. The starting point is **A1** whenever the agent is still new to the project or the team.
2. **A2** is reached when there is reliable operational auditing of *tool invocations* and per-tool *guardrails*.
3. **A3** requires *automatic revert* demonstrated in a test environment and test coverage that detects the kind of failure the agent may introduce.
4. **A4** requires a *mandate* signed by the `CISO` (or equivalent), an exercised *kill-switch*, and a scheduled periodic audit.

Moving down a level (e.g. A2 → A1) is always legitimate and requires no formal justification. Moving up requires a *mandate* (see [`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) and operational evidence of the prerequisites.

---

## 📋 REQ-AGN requirements — AI agents in the SDLC {#req-agn}

These requirements are **cross-cutting** across chapters 03 (Threat Modelling), 04 (Architecture), 06 (Development), 07 (CI/CD), 10 (Testing), 12 (Monitoring) and 14 (Governance). They do not replace existing requirements — they add the specific agentic layer.

Conventions: ✔ requirement mandatory for this level; rec. recommended for this level, not mandatory; - not applicable or not mandatory at this level.

| ID | Requirement | L1 | L2 | L3 | Description |
|---|---|:--:|:--:|:--:|---|
| **REQ-AGN-001** | *Registered and versioned mandate* | ✔ | ✔ | ✔ | Each agent in operational use (A1+) has a *mandate* documented and versioned in VCS containing: identity, autonomy level, scope of permitted *tools*, environments in which it operates, human *owner*, review periodicity. Without a valid *mandate* the agent does not operate beyond A0. Operationalised by [Policy 38 — AI agent mandates](/sbd-toe/assets/policies/policy-mandates-agentes). |
| **REQ-AGN-002** | *Autonomy level classified by context* | ✔ | ✔ | ✔ | Each use of an agent declares the A0–A4 level applicable to the specific context (project × environment × task). A change of context re-assesses the level. A4 only with a *mandate* signed by the `CISO` and a scheduled audit. |
| **REQ-AGN-003** | *Documented and tested operational kill-switch* | rec. | ✔ | ✔ | For A2+ agents, a documented mechanism exists to halt operation immediately (revoke credentials, terminate the session, isolate the runtime). The *kill-switch* is exercised in sandbox/staging at least once per quarter (A3) or per month (A4); the result is recorded. |
| **REQ-AGN-004** | *Intent declaration before a destructive tool-call* | rec. | ✔ | ✔ | In A2+ agents, before each *tool call* with a destructive or *side-effectful* effect (deleting, writing externally, rotating secrets, *commit/push*, *deploy*), the agent declares to the infrastructure (structured log, *audit event*) **what it is going to do and why**, before doing it. The gate audits *intent* against *actual action* after the fact. |

> 💡 **Where these requirements land.** [`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) is instrumented by Policy 38 and referenced in Ch. 14. [`REQ-AGN-002`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) is declared in the *mandate* (Policy 38) and validated by *guardrails* in Ch. 04 ([`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015)). [`REQ-AGN-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) lands in Ch. 04 (*kill-switch* architecture) and Ch. 12 (the telemetry that triggers it). [`REQ-AGN-004`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) lands in Ch. 04 (mechanism) and Ch. 12 (audit signal).

### Proportionality by criticality {#proporcionalidade-por-criticidade}

| Risk level | Minimum requirements | Operational notes |
|---|---|---|
| **L1** | [`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn), [`REQ-AGN-002`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn); recommended: `REQ-AGN-003` and `REQ-AGN-004` | A2+ permitted only in non-production environments, where `REQ-AGN-003/004` are recommended; in production, limit to A0/A1, unless AP2 or AP3 appetite is declared with its preparation, which makes the *kill-switch* and the intent declaration mandatory ([invariant 3](#apetite-invariantes)) |
| **L2** | [`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn), [`REQ-AGN-002`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn), [`REQ-AGN-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn), [`REQ-AGN-004`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) | A3 in production only for tasks with demonstrated *revert*; A4 outside the typical scope |
| **L3** | All + quarterly audit of the *mandate* register | A4 only with a *mandate* signed by the `CISO` and GRC review; preference for A2 even in mature automation |

### How to classify a concrete use — decision flow {#como-classificar-um-uso-concreto--fluxo-decisório}

1. **Identify the use**: which agent, in which project/environment, for which task.
2. **Map the *tools* invoked** and mark the destructive/*side-effectful* ones.
3. **Map the effect of the worst action** the agent can take within that scope.
4. **Choose the lowest level** compatible with the actual work.
5. **Record the *mandate*** (Policy 38) with level, *tools*, *owner*, review.
6. **Operationalise `REQ-AGN-003/004`** if A2+, before the agent operates: mandatory in L2 and L3 and whenever the agent acts in production with no human in the step; recommended in L1 when the agent runs outside production.

> 🛑 When in doubt between two levels, the lower one is always chosen. Moving up is always easier than repairing the consequences of having moved up too early.

---

## ⚖️ Risk appetite: where the human is {#apetite}

AI is now used across the whole software lifecycle. It writes code that reaches production, reviews *pull requests*, triages vulnerabilities and executes actions on real systems. The Manual treats it like any other engineering instrument: it requires the choice to suit the task and the result to be verified. A deterministic tool, a language model and an agent with access to tools serve different tasks, and each must be assessed on the task it is used for.

An agent may behave differently when given the same request, may do more than it was asked and decides with the information it has at the time. A significant part of what it produces is correct and another part is not. *Skills* and instructions guide the agent, and *guardrails* limit what it can do, but none of these mechanisms guarantees that the result is right. That is why verification must not depend on a single agent or a single tool, just as an organisation does not depend on a single person to write, review and approve the same work.

The organisation decides, for each application and each change class, at which points a person intervenes. That decision is the risk appetite, described in this section. The level of appetite that counts is the one the team practises. If human review exists in the process but is not effective, for example because changes are approved without time to read them, the application is in fact operating with autonomy without the preparation that autonomy requires, and must be treated as such ([effective human review](#apetite-registo)).

### Three different scales {#apetite-tres-escalas}

| Scale | What it measures | Who sets it |
|---|---|---|
| **L1–L3** | The application's risk ([Ch. 01](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)) | The classification |
| **A0–A4** | The autonomy of one agent within its mandate ([above](#niveis-autonomia)) | The agent's mandate ([Policy 38](/sbd-toe/assets/policies/policy-mandates-agentes)) |
| **AP1–AP3** | Where the human is in an application's change process | The application's appetite register |

Appetite does not change the application's level, nor the controls that level requires. An agent's mandate cannot exceed the appetite: an agent that does a *merge* without human review needs AP2 or AP3 declared for that change class.

### The three levels {#apetite-graus}

| Level | Where the human is | What is no longer required |
|---|---|---|
| **AP1 — human in every change** | Reviews every change and approves every promotion to production. This is the default level and the one the Manual's rules describe when they say nothing else | Nothing |
| **AP2 — human by sampling and by exception** | Reviews a sample of changes, every change that falls in a sensitive class and every change that fails a gate or goes outside the mandate. Approves the release | Human review of each change outside the sensitive classes |
| **AP3 — human in the criteria and the mandate** | Approves and periodically reviews the verification and promotion criteria, the agents' mandates and the sensitive classes. Handles exceptions and incidents. Reviews a sample afterwards | Review of each change and approval of each release. Promotion is done by pre-approved deterministic criteria, as in the note on `CIC-011` |

Appetite is declared per application and per change class. An application may have AP3 for business logic and AP1 for everything in a sensitive class.

The diagram shows the same as the table: under AP1 the person reviews every change and approves every promotion; under AP2 they review the sample, the sensitive classes and the exceptions, and approve the release; under AP3 they approve the criteria and the mandate beforehand, and review the sample afterwards. Sensitive classes go to a person at any level.

```mermaid
flowchart TB
  classDef pessoa fill:#fde68a,stroke:#b45309,color:#1f2937
  subgraph G1["AP1: humano em cada alteração"]
    direction LR
    g1a["Agente escreve"] --> g1b["Gates e verificador"] --> g1c["Pessoa revê cada alteração"]:::pessoa --> g1d["Pessoa aprova a promoção"]:::pessoa --> g1e["Produção"]
  end
  subgraph G2["AP2: humano por amostragem e por excepção"]
    direction LR
    g2a["Agente escreve"] --> g2b["Gates e verificador"] --> g2c{"Amostra, classe sensível<br/>ou excepção?"}
    g2c -->|sim| g2d["Pessoa revê"]:::pessoa --> g2e["Integração"]
    g2c -->|não| g2e
    g2e --> g2f["Pessoa aprova a release"]:::pessoa --> g2g["Produção"]
  end
  subgraph G3["AP3: humano nos critérios e no mandato"]
    direction LR
    g3p["Pessoa aprova critérios e mandato"]:::pessoa -.-> g3b
    g3a["Agente escreve"] --> g3b["Gates, verificador e critérios aprovados"] --> g3c["Promoção pelos critérios"] --> g3d["Produção"] --> g3e["Pessoa revê a amostra depois"]:::pessoa
  end
```

### Sensitive classes {#apetite-classes-sensiveis}

Changes in these classes always stay in AP1, whatever the declared appetite:
1. authentication and authorisation;
2. cryptography;
3. security configuration, including credentials and secrets;
4. personal data, when the change changes the processing: a new purpose, a new category or field of personal data, a new recipient or sharing, retention period, transfer. A change that only reads or uses data already processed, under the terms already defined, does not fall into this class;
5. infrastructure as code with security impact: identities and permissions (IAM), network, and the destruction of resources (`destroy`);
6. a new external integration or a new trust boundary, and each new version of the architecture;
7. a new dependency, never approved before, and a *major* update of a dependency. *Patch* and *minor* updates to dependencies already approved do not fall here; they follow the appetite and [Policy 13](/sbd-toe/assets/policies/policy-atualizacao-automatica). New dependencies are in this class because agents suggest packages that do not exist, and some people register them with malicious code;
8. publication of a version of a shared infrastructure as code module;
9. the criteria, gates and pipeline themselves, including the existing tests, the *eval suite* and the acceptance criteria of an already approved specification, and the agents' mandates and *guardrails*;
10. actions that are irreversible in fact: purging or destroying data, public release, destroying resources without a copy. An action that the tested automatic *rollback* undoes is not irreversible for this purpose.

In [Policy 15 §2](/sbd-toe/assets/policies/policy-revisao-codigo#2-âmbito-e-obrigatoriedade), the sensitive classes include the rows for authentication, authorisation and sessions, for data (under the terms of point 4), for security configuration, for infrastructure as code with security impact, for new external integration, and those for the pipeline, for agent prompts and files, for `tools_allowlist` and for mandates (point 9). Cryptography has no row of its own in that table; it is a sensitive class under point 2. The business logic row is not included. `DEV-004` (review with a formal checklist of changes to security, authentication, authorisation or sensitive-data components) applies to the sensitive classes as defined here.

Each change is classified into the sensitive classes deterministically, by the pipeline, never by the declaration of the agent that wrote it, so that an agent that makes a mistake, or that is manipulated, cannot take an authentication change out of AP1 just by saying it is business logic. The classification rule uses verifiable signals, for example:
- the code's paths and owners (an owners file, such as *code owners*, or equivalent);
- detectors on the diff: authentication and authorisation, cryptography, security configuration, IAM and network files and symbols; dependency manifests; shared IaC modules;
- the link between the change and the requirements it affects.

A change that the rule cannot classify with confidence goes to a person, as in AP1. When it is found, in the sample, an audit or an incident, that a sensitive change went through outside AP1, preparation has failed: the application returns to AP1 until the rule is corrected and reviewed, and deliberate manipulation is handled as an incident. The classification rule itself is a criterion and belongs to class 9, so no agent changes or approves it ([invariant 7](#apetite-invariantes)).

Existing tests are part of the criteria. Adding new tests is free and follows the appetite of the change. Changing or removing an existing test, marking it to be skipped, weakening an assertion or replacing with a *mock* the behaviour the test was meant to exercise is a criteria change, in class 9, and stays in AP1; the same holds for the cases in the agents' *eval suite*. An agent that knows the test that evaluates it can make it pass without the code being right, and there are published records of models that change the tests or return the expected values directly instead of solving the problem ([references](#apetite-referencias)). The pipeline detects these changes from the diff of the test files and the reference files (including *snapshots* and *golden files*) and from the variation in the number of tests and assertions, and classifies them in class 9. An agent that changes, removes or weakens existing tests so that its change passes is outside its mandate, at any level. If the pipeline detects it before integration, the control worked: the change stops and goes to a person, the case is recorded as leaving the mandate, which is an agent incident ([Policy 16 §11.4](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#114-reporte-de-incidentes-específicos-a-agentes)), and the application keeps its level. If it is only discovered later, in the sample, in an audit or in production, it is an incident and also a preparation failure, and the application returns to AP1 until detection is fixed and reviewed. Under AP3, this takes away from the factory the refactorings and updates that require changing existing tests, which go to a person; that is the price of keeping the criteria out of reach of whoever is evaluated by them. For the same reason, a change to an already approved specification that changes the acceptance criteria, the change class or the appetite is also a criteria change.

### Preparation required {#apetite-preparacao}

Declared appetite without the corresponding preparation does not count. The conditions are cumulative: AP3 requires everything AP2 requires, and more.

| Condition | AP2 | AP3 | References |
|---|---|---|---|
| **Independent verification.** Whoever writes does not verify: verification is done by deterministic gates (SAST, SCA, tests, policy as code) and by a verifier distinct from the author: a model different from the one that wrote, a tool of a different nature, or a person in the sample. Two agents on the same model do not count as independent verifiers of each other, because a model's errors tend to repeat themselves | ✔ | ✔ | `CIC-004`; the «whoever writes does not approve» incompatibility in the [roles](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro); [Policy 17](/sbd-toe/assets/policies/policy-cicd-seguro) (the pipeline does not approve PRs) |
| **Deterministic, versioned and pre-approved criteria**, and never a probabilistic output | For verification | For promotion as well | `CIC-011` |
| **Attributable accountability.** A named person answers for the criteria, the mandate and the appetite register | ✔ | ✔ | `CIC-011`; `REQ-AGN-001`; Policy 38 |
| **Defined sampling.** Rate, random and risk-based selection, and deadline for reviewing the sample | ✔ (before the *merge* or the release) | ✔ (afterwards) | — |
| **Written escalation.** A failed gate, an out-of-mandate action, a divergence between intent and action or a sensitive class goes to a human, with a deadline | ✔ | ✔ | [Policy 16 §11](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio); `REQ-AGN-004` |
| **Limited blast radius.** Reversibility and tested automatic *rollback*; no production data outside production | Tested *rollback* | Also progressive *deploy* and automatic lowering of autonomy | `DPL-009`, `DPL-011`; Policy 27 |
| **Continuous observation.** Per-action logging, intent declaration, deviation detection | ✔ | ✔ | `OPS-012`, `OPS-013`, `REQ-AGN-004` |
| **Deterministic classification of changes** into the sensitive classes, done by the pipeline ([above](#apetite-classes-sensiveis)), versioned and tested with known cases of each class | ✔ | ✔ | — |
| **Versioned specification.** Each change made by an agent starts from a versioned specification linked to the change, with the applicable requirements, the abuse cases, the change class and the acceptance criteria ([02-US-23](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-23)) | ✔ | ✔, and reviewed by a person before implementation | `REQ-001`, `REQ-002`, `REQ-004` |
| **Protected existing tests.** The pipeline detects the change, removal or weakening of existing tests, also in the *eval suite*, and treats them as a criteria change ([above](#apetite-classes-sensiveis)) | ✔ | ✔ | [10-US-24](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24); [Policy 19 §7](/sbd-toe/assets/policies/policy-estrategia-testes#eval-suites-agentes) |
| **Measured test strength.** The strength of the tests used as a promotion criterion is measured by mutation testing or an equivalent technique, with no fixed threshold, and the trend is tracked across releases | Recommended | ✔ | [10-US-24](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24); [cross-cutting verification matrix](/sbd-toe/sbd-manual/testes-seguranca/addon/matriz-verificacao-transversal#a-taxonomia-de-oráculos) |
| ***Kill-switch*** documented and exercised | ✔, if any agent acts with no human in the step | ✔ | `REQ-AGN-003` |
| **Agent evaluation** (*eval suite*) and periodic review of the criteria | Recommended | ✔ | [10-US-21](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-21---governação-do-uso-de-ia-em-testes-e-eval-suites-para-agentes) |

When a condition fails, the application automatically returns to AP1 until the condition is restored. This happens, for example, when the *kill-switch* was not exercised within the deadline, sampling did not run, a criterion expired, a sensitive change went through outside AP1 because it was misclassified, an existing test was changed or weakened without the pipeline detecting it before integration, or AP1 human review exists in the process but is not effective. The return is recorded and handled as an exception ([Policy 05](/sbd-toe/assets/policies/policy-gestao-excecoes)).

Test strength answers a question that coverage leaves open. Coverage says which lines ran during the tests; a mutation test changes the code on purpose and checks whether any test fails, and so measures whether the tests detect an error. The threshold is left to the team, because the useful value depends on the language, the code and the cost of measuring, but a drop in strength between releases is treated as a deviation found in the sample and leads to a review of the criteria. Knowing the correct result of each criterion, the so-called oracle problem, is solved as in the rest of verification: the oracle comes from the requirements and from the [taxonomy of oracles](/sbd-toe/sbd-manual/testes-seguranca/addon/matriz-verificacao-transversal#a-taxonomia-de-oráculos), and a model cannot serve as the oracle for another model's work or for its own.

Under AP2 and AP3 it is recommended to record, per change, the *skills*, rules and requirements the agent loaded, and to test that activation with known cases, for example confirming that an authentication change loads the authentication *skill* and requirements. These cases are added to the *skill* regression tests of [Policy 19 §7](/sbd-toe/assets/policies/policy-estrategia-testes#eval-suites-agentes). There is not yet a common format for this record, so it remains guidance. The classification of the change is still done by the pipeline, and not by what the agent says it loaded.

### Who declares, and the appetite register {#apetite-registo}

The application owner declares the appetite with the AppSec Engineer. In L3, approval lies with the CISO, as for A4. The declaration is kept in an **appetite register**, alongside the application's classification, with:
- the level per change class;
- the evidence for each preparation condition;
- the version of the criteria in force;
- who approved it and when;
- the date of the next review (annual; half-yearly in L3);
- the conditions for returning to AP1.

The register is reviewed at each reclassification, at each incident caused by automation and whenever a preparation condition fails.

When the Manual asks for **effective human review** of an automated action, one of two things counts: review of the act (AP1), or human review of the criteria and the sample, with the preparation for the declared appetite verified (AP2, AP3). A review of the act that exists in the process but is not actually done, for example because changes are approved without time to read them, does not count: the application is operating with the autonomy of AP2 or AP3 without the corresponding preparation, and this is handled as a missing preparation condition, with review of the act restored. Anything that has neither has no effective human review.

### Invariants {#apetite-invariantes}

No level of appetite changes the following:
1. There is always a responsible, identifiable person. Acts may be delegated to a tool, but accountability stays with that person.
2. A regulatory floor limits appetite: where a regime requires a human, appetite does not remove them. AI Act human oversight (Article 14) applies to high-risk AI systems in use, that is, to the product; the product's agents remain subject to it, at any level of appetite.
3. There is a *kill-switch* whenever an agent acts with no human in the step. It is mandatory in AP2 and AP3, at any level, whenever an agent acts in production or promotes with no human; in L1 it is recommended when the agent runs outside production.
4. Accepting risk, approving exceptions and deciding on incidents are human decisions, and automation never accepts risk on its own.
5. In entities subject to DORA, the maximum appetite without a documented compliance assessment is AP2 (next section).
6. A probabilistic output is never a promotion or acceptance criterion. A model may verify, but in AP3 promotion is decided by a deterministic criterion.
7. An agent never approves changes to its own criteria, gates, pipeline, mandate or *guardrails*, which are a sensitive class.

### Entities subject to DORA {#apetite-dora}

Under DORA, the management body shall “bear the overall responsibility for setting and approving the digital operational resilience strategy as referred to in Article 6(8), including the determination of the appropriate risk tolerance level of ICT risk of the financial entity, as referred to in Article 6(8), point (b)” (Article 5(2), point (d)). Each application's appetite must fit within that tolerance. For change management, Delegated Regulation (EU) 2024/1774 requires “mechanisms to ensure the independence of the functions that approve changes and the functions responsible for requesting and implementing those changes” (Article 17(1), point (b)).

Therefore, in every application of entities subject to DORA, the default level is AP1, as for everyone, and the maximum appetite without a documented compliance assessment is AP2, in which a person still approves the release. AP3 requires a documented compliance assessment, approved within the ICT risk tolerance set by the management body. The assessment shows that whoever approves the criteria is independent of whoever requests and whoever implements the change, that is, of the agent and its *owner* (Article 17(1), point (b)). It also shows that the pre-approved criteria meet the requirement to test and approve systems “prior to their use and after maintenance” (Article 16(2) of the same Regulation) and, under the simplified framework, “prior to their first use and before introducing changes to the production environment” (Article 37, point (b)).

For entities under the simplified framework (Article 16(1) of DORA), Article 5 of DORA and Article 17 of Delegated Regulation (EU) 2024/1774 do not apply. The Manual applies the same requirement to them by its own choice, on the basis of Article 38(2) of the same Regulation, and the assessment then shows that the criteria meet Article 37, point (b). In all these entities AP3 remains possible with the assessment, and accountability stays where DORA puts it.

### How the Manual's rules read with appetite {#apetite-regras}

A rule that puts a human in each act describes AP1; in AP2 and AP3 it reads as the following table indicates, except for the sensitive classes, which always stay under the AP1 rule. In L3, where the AP1 rule requires dual approval of the act, the approval of the criteria that replace it in AP2 or AP3 requires the same two people.

| Rule | In AP2 | In AP3 |
|---|---|---|
| Human review of generated code (§3 above), review of each PR ([Policy 15](/sbd-toe/assets/policies/policy-revisao-codigo)), evidence of human review per PR (`DEV-006`, `DEV-007`) | Human review of the sample and the exceptions; the rest, by independent verification | Independent verification with approved criteria; sample reviewed afterwards |
| *Merge* of dependency updates ([Policy 13](/sbd-toe/assets/policies/policy-atualizacao-automatica), `DEP-008`) | Automatic patch, *security patch* and minor, with tests, independent verification and a sample reviewed by a person; *major* is a sensitive class (AP1) | Patch, *security patch* and minor under the approved criteria, with a sample reviewed afterwards; *major* stays at AP1 |
| Go/no-go decision and promotion to production ([Policy 26](/sbd-toe/assets/policies/policy-aprovacao-release), `DPL-001`, `CIC-004`, [Policy 25](/sbd-toe/assets/policies/policy-deploy-seguro)) | Human approves the release (release gate) | Human approves the criteria under which the pipeline promotes |
| Human validation after *deploy* ([Policy 28](/sbd-toe/assets/policies/policy-monitorizacao-pos-deploy)) | Health criteria observed; a human decides when one fails | Same, with automatic *rollback* |
| Approval of each infrastructure as code `apply` (`IAC-007`, [Policy 22](/sbd-toe/assets/policies/policy-aprovacao-plan-iac)) | A plan outside the sensitive classes and approved by policy as code (`IAC-009`) is applied without per-plan approval; a person reviews a sample of the plans, with a defined rate and deadline, as for code | Same, with the sample reviewed afterwards |
| Security test *pass/fail* decision ([10-US-14](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-14---validação-humana-da-interpretação-final-dos-resultados)) | The result of a deterministic gate is a pre-approved criterion; a failing gate goes to a human, who triages the *findings* above the threshold | Same |
| *Out-of-band* approval of destructive agent actions (`ARC-015`) | By the agent's autonomy level ([Policy 16 §11](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio)) | Same |
| Irreversible actions and actions that touch sensitive classes, such as identities and permissions, network or security configuration (11-US-16, 12-US-18) | Irreversible in fact and sensitive classes: AP1. The rest: as for promotion | Same |

Outside appetite, because they are decisions about criteria and design and not acts of change: risk acceptance and exceptions, design approval and go-live approval, and in L3 the approval of releases that change the architecture (`THR-007`, `ARC-012`, [Policy 08](/sbd-toe/assets/policies/policy-threat-modeling)).

### References {#apetite-referencias}

- Note on [`CIC-011`](/sbd-toe/sbd-manual/cicd-seguro/addon/catalogo-requisitos-cicd#catálogo-cic---cicd-seguro): promotion attributable to whoever approved the criteria; the declared autonomy level.
- [Baseline](/sbd-toe/sbd-manual/fundamentos/baseline): automatic validation accepted by the owner of the approval as sufficient and deterministic.
- Note on [`DPL-001`](/sbd-toe/sbd-manual/deploy-seguro/addon/catalogo-requisitos-deploy#catálogo-dpl---deploy-seguro): approval by release gate.
- Mutation testing: Y. Jia and M. Harman, “An Analysis and Survey of the Development of Mutation Testing”, *IEEE Transactions on Software Engineering* 37(5), 2011, doi:10.1109/TSE.2010.62.
- Property-based testing: K. Claessen and J. Hughes, “QuickCheck: A Lightweight Tool for Random Testing of Haskell Programs”, ICFP 2000, doi:10.1145/351240.351266.
- The oracle problem: E. T. Barr et al., “The Oracle Problem in Software Testing: A Survey”, *IEEE Transactions on Software Engineering* 41(5), 2015, doi:10.1109/TSE.2014.2372785.
- Agents that change the tests or the evaluation code in order to pass: METR, “Recent Frontier Models Are Reward Hacking”, 5 June 2025.

---

## 🧪 Evidence and audit {#-evidência-e-auditoria}

The evidence **is not the use of the tool**, but rather:

- Test results;
- CI/CD pipeline logs;
- Documented human approvals;
- Traceability between:
  - risk → requirement → control → validation;
- Under AP2 and AP3, the versioned specification of each change made by an agent and, under AP3, the record of its review; the changes to existing tests sent to a person; under AP3, the test strength measured at each release.

Where relevant, there must be an explicit reference that **automation was used**, without any need to detail prompts or models.

---

## 📚 Normative alignment and references {#-alinhamento-normativo-e-referências}

This annex is aligned with the following references:

- **NIST SP 800-218A** - Secure Software Development Framework Profile for GenAI  
- **NIST AI Risk Management Framework 1.0**  
- **ISO/IEC 42001:2023** - AI Management System  
- **OpenSSF – Secure Use of AI Code Assistants**

These references **do not create new application requirements**, but reinforce governance, accountability and validation principles already present in the SbD-ToE.

---

## 🧭 Relationship with other chapters {#-relação-com-outros-capítulos}

- Chapter 1 - Risk classification: the use of automation **does not change L1–L3**;
- Chapter 2 - Security Requirements: requirements remain unchanged;
- Chapter 7 - Secure CI/CD: automated gates become critical;
- Chapter 14 - Governance and Exceptions: policies, training and formal control.

---

## ✅ Conclusion {#-conclusão}

The SbD-ToE **understands and accepts AI as a powerful tool**, but rejects any model in which:
- trust replaces validation;
- automation replaces accountability;
- convenience compromises evidence.

This annex ensures that the adoption of automation **reinforces** - and never weakens - the rigorous application of the security requirements defined in this manual.

