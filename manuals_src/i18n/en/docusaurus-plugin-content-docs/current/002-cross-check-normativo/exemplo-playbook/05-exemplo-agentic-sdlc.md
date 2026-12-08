---
id: exemplo-agentic-sdlc
title: "Example: End-to-end Agentic SDLC"
description: Cross-cutting map of the secure development process for systems with AI agents — from mandate to kill-switch, with stops in each SbD-ToE chapter and a cross-reference to the AI Act, NIS2, DORA and the CRA
tags: [exemplos, agentic, SDLC, AI, A0-A4, mandate, kill-switch, AI-Act, NIS2, DORA, CRA, transversal]
sidebar_position: 5
translation:
  source_locale: pt
  source_path: 002-cross-check-normativo/exemplo-playbook/05-exemplo-agentic-sdlc.md
  source_sha256: 7450a8107e1b5bef600a2cc3f0ffcd44905a69af9367eef763061d80002f8f58
  source_commit: 493ea79cf8d2998ff84684af84a5cb225e9d4f6e
  target_sha256: 361157034dcc776208fb1b6bc34ad982272ab51eff7dec435e3aaac6e13c4b6f
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, cycle_iteration, eu_ai_deployer, eu_ai_high_risk_system, eu_ai_human_oversight, eu_ai_post_market_monitoring, eu_ai_system, eu_management_body, eu_startups, framework_source_corpus, layer, lifecycle_phase, llm, mapping, mcp, mcp_reading_programa, plain_rag, practitioner_manual, programme_line, requirement_runtime, sbdtoe_sbd, slug_threat_modeling, transversal, trilho_formativo, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 3fc8c968827f01fa7d1bdcb0d9c4a3460ed01d910268154f9ac48ea27d2a2e2c
  translated_at: 2026-12-08T16:50:38Z
  stamped_at: 2026-12-08T16:50:38Z
  reviewed_by: null
---

# Example: End-to-end Agentic SDLC

## Context {#enquadramento}

When the system includes **AI agents** with *tool-use* — models that perform real actions (creating PRs, applying Kubernetes manifests, calling external APIs) — the secure development process gains **its own stops** in each phase of the SDLC. SbD-ToE distributed those stops across the existing chapters (it did not create a new chapter), but the **end-to-end process view** lives here, in this example.

The content is cross-cutting by design: it serves **AI Act Art. 9/14/15/26/53/55**, **NIS2 Art. 21** (supply chain + operational risk oversight), **DORA Art. 28–30** (ICT third-party risk + the agent as a non-human *principal*) and **CRA Annex I** (cybersec by design + vulnerability handling for AI components).

SbD-ToE **prescribes the stops and their substance**; this example shows **how to chain them** in a realistic operational case — the assumed *baseline* case is a team adopting a PR audit agent (level A2) connected to the pipeline.

---

## Overview of the flow {#visão-geral-do-fluxo}

```mermaid
flowchart LR
    subgraph FLUXO [" "]
        A["Decision to adopt an agent"]
        B["Threat Model"]
        C["Architecture"]
        D["Registered mandate"]
        E["Identity in the pipeline"]
        F["Prompts/skills as code"]
        G["Eval suite"]
        H["Release gate"]
        I["Operations + Telemetry"]
        J["Review / Renewal"]
    end

    A --> B --> C --> D --> E
    E --> F --> G --> H --> I --> J
    J -.->|"review / raise level"| B
    I -.->|"kill-switch / off-policy"| J
```

Each stop in the flow has **normative substance** in a SbD-ToE chapter and — where applicable — operationalisation in a policy. The following table is the direct translation of the flow into locations in the manual.

---

## Stops in the agentic process {#paragens-do-processo-agentic}

### Stop 1 — Adoption decision and classification of the autonomy level {#paragem-1--decisão-de-adopção-e-classificação-do-nível-de-autonomia}

| Item | Location in SbD-ToE | What is done |
|---|---|---|
| **A0–A4 model** | [Ch. 02 §A0–A4](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#niveis-autonomia) | Classify the autonomy level per agent × context (project / environment / task). Rule of thumb: start at the lowest level compatible with the real work |
| **`REQ-AGN-*` requirements** | [Ch. 02 §REQ-AGN](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) | `REQ-AGN-001` mandate · `REQ-AGN-002` classified level · `REQ-AGN-003` kill-switch exercised · `REQ-AGN-004` intent declaration |
| **Operationalisation user story** | [Ch. 02 US-15](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-15) | Classify and register the agent's *mandate* |

> 📌 Without a declared A0–A4 classification and a registered *mandate*, the agent does not operate beyond A0 (consultation with no real effect).

---

### Stop 2 — Threat modelling for the agent {#paragem-2--threat-modeling-para-o-agente}

| Item | Location in SbD-ToE | What is done |
|---|---|---|
| **Agentic playbook** | [Ch. 03 §playbook-agentic](/sbd-toe/sbd-manual/threat-modeling/addon/metodologias-e-ferramentas#playbook-agentic) | Canonical DFD (human → client → model → *tool runtime* → external system); threat library with real MITRE ATLAS + OWASP LLM Top 10 IDs |
| **User story** | [Ch. 03 US-11](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-11) | Run the playbook before activation and at each level increase |
| **RAG-specific** (if applicable) | [Ch. 04 §rag-patterns](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#rag-patterns) | RAG threats: indirect prompt injection via a document, embedding poisoning, cross-namespace contamination |

> 📌 In RAG systems, the `inference-time` boundary is no longer a single one — retrieved content is *user-untrusted* by design.

---

### Stop 3 — Architecture: the agent as an isolated *principal* {#paragem-3--arquitectura-agente-como-principal-isolado}

| Item | Location in SbD-ToE | What is done |
|---|---|---|
| **`ARC-015`** | [Ch. 04 §ARC-015](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015) | Agent as an isolated non-human *principal*; ephemeral *workload identity*; minimum *scope* per *tool* |
| **`agentes-principals` patterns** | [Ch. 04 §agentes-principals](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#agentes-principals) | Intent declaration; *out-of-band* human approval; architectural kill-switch; audit per *tool invocation* |
| **User story** | [Ch. 04 US-16](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-16) | Architecture review for A2+ before activation |
| **Self-hosted runtime** (if applicable) | [Ch. 09 — Self-Hosted Inference](/sbd-toe/sbd-manual/containers-imagens/addon/self-hosted-inference) | Weights as a critical asset; GPU isolation; container hardening |

---

### Stop 4 — Mandate registered and versioned {#paragem-4--mandate-registado-e-versionado}

| Item | Location in SbD-ToE | What is done |
|---|---|---|
| **Policy 38 — Mandates** | [Policy 38](/sbd-toe/assets/policies/policy-mandates-agentes) | Minimum content of the mandate (16 fields); lifecycle proposal → approval → activation → review → revocation |
| **Policy 16 §11** (A2+ operational rules) | [Policy 16 §11](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio) | Rules per level, prohibitions, incident classes |

---

### Stop 5 — Identity and secrets for the agent in the pipeline {#paragem-5--identidade-e-segredos-para-o-agente-na-pipeline}

| Item | Location in SbD-ToE | What is done |
|---|---|---|
| **User story** | [Ch. 07 US-19](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-19) | AI agent as a *principal* in the pipeline — OIDC, per-*tool* *scope*, TTL ≤ 1h, complete audit |
| **Policy 18 §9** | [Policy 18 §9](/sbd-toe/assets/policies/policy-gestao-segredos) | Dedicated identity, per-*tool* *scoping*, operational kill-switch |
| **Policy 18 §10** (PII in prompts) | [Policy 18 §10](/sbd-toe/assets/policies/policy-gestao-segredos) | Bridge to the GDPR when the agent sees personal data |

---

### Stop 6 — Prompts and *skill files* as code {#paragem-6--prompts-e-skill-files-como-código}

| Item | Location in SbD-ToE | What is done |
|---|---|---|
| **Prompts-as-code** | [Ch. 06 §prompts-como-codigo](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/genia-e-seguranca#prompts-como-codigo) | Versioning in VCS, code review, secret scanning, drift detection vs the canonical source |
| **Structured outputs** | [Ch. 06 §structured-outputs](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/genia-e-seguranca#structured-outputs) | Declared schema, dual syntactic + semantic validation, *fail-closed* with *fallback* |
| **Policy 15** | [Policy 15 §2](/sbd-toe/assets/policies/policy-revisao-codigo) | Scope extended to prompts/skill files; a change to `tools_allowlist` is treated as an IAM change |

---

### Stop 7 — AI BOM + model supply chain {#paragem-7--ai-bom--supply-chain-de-modelos}

| Item | Location in SbD-ToE | What is done |
|---|---|---|
| **`DEP-011..014`** | [Ch. 05 §DEP-011](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-011) | AI inventory + AI BOM (CycloneDX 1.6 *ml-bom*) + *pinning* + approved *providers* |
| **User story** | [Ch. 05 US-14](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-14) | Generate an AI BOM per *build*; an approved *provider* is mandatory |
| **Policy 39** | [Policy 39](/sbd-toe/assets/policies/policy-ai-bom-supply-chain) | AI BOM lifecycle; response to *upstream* incidents per class (`AML.T0019/T0109/T0110`) |
| **Policy 33 §10** (contracting) | [Policy 33 §10](/sbd-toe/assets/policies/policy-contratacao-segura) | Clauses of Article 53 (and of Article 55, if the model has systemic risk) declared + GDPR Art. 28 |

---

### Stop 8 — Continuous *eval suite* {#paragem-8--eval-suite-contínua}

| Item | Location in SbD-ToE | What is done |
|---|---|---|
| **Ch. 10 §C5** | [Ch. 10 §C5](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#c5-eval-suites) | Prompt/skill regression, *abuse corpus*, *drift detection*, *A/B testing*, *test telemetry* |
| **Policy 19 §7** | [Policy 19 §7](/sbd-toe/assets/policies/policy-estrategia-testes) | Minimum composition per level A0–A4 |

> 📌 Raising the autonomy level without a tailored *eval suite* is prohibited — Policy 19 §7.2 blocks it.

---

### Stop 9 — Release gates {#paragem-9--release-gates}

| Item | Location in SbD-ToE | What is done |
|---|---|---|
| **User story** | [Ch. 11 US-18](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-18) | *Eval suite* as a gate; independent *model rollback*; *canary release* for major version changes; automatic *autonomy demotion* when the *eval* fails |

---

### Stop 10 — Operation: agentic telemetry {#paragem-10--operação-telemetria-agentic}

| Item | Location in SbD-ToE | What is done |
|---|---|---|
| **`OPS-011..014`** | [Ch. 12 §OPS-011](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes) | OPS-011 (AI/ML observability), [OPS-012](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-012) (audit per *tool invocation*), [OPS-013](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-013) (*token budget*), [OPS-014](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-014) (*jailbreak* / *off-policy*) |
| **User story** | [Ch. 12 US-13](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-13) | Agentic telemetry in production; signals feed IR |
| **Policy 30 §9** | [Policy 30 §9](/sbd-toe/assets/policies/policy-monitorizacao-seguranca) | Agentic signal classes; cross-reference with IR |

---

### Stop 11 — Review and renewal {#paragem-11--revisão-e-renovação}

| Item | Location in SbD-ToE | What is done |
|---|---|---|
| **Mandate cycle** | [Policy 38 §5.6](/sbd-toe/assets/policies/policy-mandates-agentes) | Review at the declared `review_cadence` (A2 annual · A3 half-yearly · A4 quarterly); cross-check *intent events*, *off-policy actions*, *kill-switch* exercised |
| **Organisational review** | [Policy 38 §6](/sbd-toe/assets/policies/policy-mandates-agentes) | Review of the **set** of active *mandates* with a cadence per criticality level (L1 annual · L2 half-yearly · L3 quarterly) |
| **Continuous training** | [Policy 37 §11](/sbd-toe/assets/policies/policy-formacao-seguranca) | Active training track according to function and cadence |
| **Composite function** | [Ch. 00 — AI Reliability Engineer](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro) | Who operates the risk day to day: `appsec` + `devops` + `grc` under the mandate of the `CISO` |

---

## Degrees of agentification of the SDLC {#graus-de-agentificacao}

The stops above follow a specific agent. This section starts from the question the team asks: «we are at this degree of agentification, what applies?».

### Three scales that are not to be confused {#tres-escalas}

| Scale | What it measures | Where it is defined |
|---|---|---|
| **L1–L3** | The risk of the application | [Ch. 01](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro) |
| **A0–A4** | The autonomy of an agent within its mandate | [Autonomy levels](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#niveis-autonomia) |
| **AP1–AP3** | Where the human is in the application's change process: in every change (AP1), by sampling and by exception (AP2), or in the criteria and the mandate (AP3) | [Risk appetite](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite) |

An L2 application may have an A2 agent opening PRs and declare AP1, or declare AP2 for the business logic and keep AP1 for the sensitive classes. The appetite does not change the level, and each agent's mandate cannot exceed the appetite.

The agents that build the software (open PRs, operate the pipeline) and the agents that are part of the product (act on systems at a user's instruction) follow the same model: A0–A4, mandate, `REQ-AGN`, *kill-switch*. The appetite concerns the application's change process, and product agents also have the specific requirements of AI components (`THR-008`, `ARC-014`, `OPS-011`) and, in a high-risk AI system, the human oversight of the AI Act, which no appetite removes.

### The six degrees {#seis-graus}

| Degree | What it looks like | Agent autonomy | Minimum appetite | What applies, beyond stops 1–11 |
|---|---|---|---|---|
| **(i) Assistant in the IDE** | Inline suggestions; the developer accepts them or not | A0/A1 (the accepted suggestion goes in through the PR, with the A1 review) | AP1 | Policy 16 §1–10; review before submitting |
| **(ii) Chat or CLI that writes files** | The agent edits local files; the commit is human | A1 | AP1 | Agent and *skills* files reviewed as code (Policy 15 §2); agent authorship marked in the commit |
| **(iii) Agent opens PRs, human reviews** | The agent proposes; a person reviews and does the *merge* | A1/A2 | AP1 | Mandate; [independent review of a PR written by an agent (06-US-18)](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-18) |
| **(iv) Agent in the CI/CD** | The agent acts on the pipeline or the infrastructure | A2/A3 | AP1; irreversible actions per the autonomy level | [Agent that changes the pipeline or the *guardrails* (07-US-24)](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-24); [agent that applies IaC (08-US-20)](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-20); `CIC-004`; *kill-switch* |
| **(v) Several agents, human at the release** | Agents write, verify and integrate; a person approves the release | A2/A3 | AP2 | Preparation for AP2: independent verification, sampling, escalation, tested *rollback*, *kill-switch* |
| **(vi) Factory with no human intervention per change** | Agents write, verify, integrate and promote under approved criteria | A3/A4 | AP3 | Preparation for AP3 (next section) |

Up to degree (iv), appetite AP1 is enough, with a person in every change. Degrees (v) and (vi) require the declared appetite and its preparation; without it, the application returns to AP1 and those degrees are no longer admitted.

### The factory with no human intervention per change {#fabrica-sem-intervencao}

The Manual admits it under the conditions of this section: the responsible person approves and reviews the criteria and the mandate, instead of each change, and answers for them.

To admit it, everything that [AP3 asks for](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-preparacao) must be in place. Whoever writes never verifies: there are deterministic gates (SAST, SCA, tests, policy as code) and a verifier distinct from the author, which may be a different model from the one that wrote or a tool of another kind; two agents on the same model do not count as independent verifiers. The verification and promotion criteria are deterministic, versioned and pre-approved, and a named person answers for them, for the mandates and for the appetite register. The blast radius is limited by tested automatic *rollback*, progressive *deploy*, no production data outside production and automatic lowering of autonomy when something fails. There is continuous observation (a record per action, intent declaration, drift detection), an exercised *kill-switch*, agent evaluation by *eval suite* with periodic review of the criteria, and a sample reviewed afterwards by a person, with a defined rate and deadline. The classification of changes into the sensitive classes is deterministic and done by the pipeline, never by the agent's own declaration, and when in doubt the change goes to a person ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)). The factory itself has a threat model, which links each of these mitigations to the threats it addresses ([Ch. 03](/sbd-toe/sbd-manual/threat-modeling/addon/metodologias-e-ferramentas#fabrica)).

The criteria are approved by the application owner, with the AppSec Engineer, and at L3 by the CISO. They are reviewed with the appetite register (annually, or half-yearly at L3), at each incident caused by the factory and whenever the sample shows deviations. No agent approves its own criteria, gates, pipeline, mandate or *guardrails*, because they are a sensitive class and changes to them always stay at AP1.

When a gate fails or an agent leaves its mandate, the change stops and goes to a person, with a deadline. Leaving the mandate, a divergence between the declared intent and the action, or a *kill-switch* that fails are incidents ([Policy 16 §11.4](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#114-reporte-de-incidentes-específicos-a-agentes)). An agent that changes, removes or weakens existing tests so that its change passes also leaves its mandate: if the pipeline detects it before integration, the change stops and goes to a person and the incident is recorded, without the application dropping a level, because the control worked; if it is only discovered later, it is also a preparation failure. An incident caused by the factory is handled under [Policy 32](/sbd-toe/assets/policies/policy-irp), like any other: the post-mortem reviews the criteria that let the change through, and the appetite register is reviewed. If a preparation condition failed, the application returns to AP1 until it is restored.

For audit there remain the appetite register with its evidence, the versions of the criteria and who approved them, and, for each promotion, the criterion applied, the evidence assessed and the person to whom the promotion is imputed (`CIC-011`). There also remain the record of the agents' actions and of the intent declarations, the sample reviewed and the decisions on it, and the *kill-switch* exercises.

Even at AP3, this always stays with a person:
- everything that is a [sensitive class](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis): authentication and authorisation, cryptography, security configuration, personal data when it changes the processing, IAM and network, new integrations and new trust boundaries, new dependencies and *major* updates, shared modules, the criteria and *guardrails* themselves, and what is irreversible in fact;
- accepting risk, approving exceptions and deciding on incidents;
- in entities subject to DORA, release approval, because there the maximum appetite without a documented compliance assessment, approved within the ICT risk tolerance set by the management body, is AP2;
- for the agents of a high-risk AI system, the human oversight that the AI Act requires.

The playbook [“A sprint with agents”](exemplo-sprint-com-agentes) follows a product story from refinement to operation, run under AP1, AP2 and AP3, and shows the factory working and failing in a controlled way: when a change touches SIM swap and when the agent weakens a test.

### Several agents: orchestration {#orquestracao-varios-agentes}

Orchestrating several agents is not yet mature practice, and the Manual does not set a pattern for it. Any design should respect the following principles. Each agent is a distinct *principal*, with its own identity, mandate and autonomy level ([`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015)), and an orchestrator does not lend its credentials to an executor agent. When one agent invokes another, the call is treated as a tool invocation, recorded (`OPS-012`) and with a declared intent when it is destructive. One agent's output is untrusted input for the next, like any external input. An agent that writes does not verify its own work, and the verifier does not depend on the orchestrator that chose it. Finally, human approval of a destructive action is requested at the agent that executes it, and not at the orchestrator that decided it.

---

## Cross-reference with regulation {#cruzamento-com-regulamento}

The process described serves several regulatory obligations at the same time. Summary mapping:

| Regulation | Article | Process stop |
|---|---|---|
| **AI Act** | Art. 4 (literacy) | Stop 11 (training) |
| **AI Act** | Art. 9 (risk management) | Stops 1, 2 |
| **AI Act** | Art. 10 (data / data governance) | Stop 7 (AI BOM) |
| **AI Act** | Art. 11 + Annex IV (technical documentation) | Stops 4, 7 |
| **AI Act** | Art. 12 + Art. 19 (logging) | Stop 10 |
| **AI Act** | Art. 13 (transparency and provision of information to deployers) | Stop 4 (mandate as a source) |
| **AI Act** | **Art. 14 (human oversight)** ⚡ | Stops 1, 3, 4 (the agentic layer closes a historical gap) |
| **AI Act** | Art. 15 (accuracy, robustness and cybersecurity) | Stops 2, 3, 8, 10 |
| **AI Act** | Art. 17 (QMS) | The whole process (Policy 38 + Policy 39 provide *formal cycles*) |
| **AI Act** | Art. 25 (responsibilities along the AI value chain) | Stop 7 |
| **AI Act** | Art. 26 (deployers) | Stop 4 (deployer mandate) + Stop 10 |
| **AI Act** | Art. 53 / 55 (GPAI) | Stops 7, 8, 10 |
| **AI Act** | Art. 72 (post-market monitoring) | Stop 10 |
| **AI Act** | Art. 73 (serious incidents) | Stops 10, 11 |
| **NIS2** | Art. 21 (cybersecurity risk-management measures) | Stops 1, 2, 3, 10 |
| **NIS2** | Art. 23 (incident notification) | Stop 10 + Policy 30 §9.3 |
| **DORA** | Art. 6 (ICT risk management framework) | Stops 1, 2 |
| **DORA** | Art. 9 (protection and prevention) | Stops 3, 5, 6 |
| **DORA** | Art. 28–30 (ICT third-party risk) | Stop 7 + Ch. 14 US-21 |
| **DORA** | Art. 17 (ICT-related incident management) | Stops 10, 11 |
| **CRA** | Annex I Part I (cybersec by design) | Stops 3, 5, 6, 8 |
| **CRA** | Annex I Part II (vulnerability handling) | Stop 7 (Policy 39 §7) + Stops 10, 11 |
| **CRA** | Annex I, Part II, point (1) (SBOM) | Stop 7 (the AI BOM covers + complements) |
| **GDPR** | Art. 5(1)(c) (data minimisation) | Policy 18 §10.1 |
| **GDPR** | Art. 6 / 9 (legal basis) | Policy 18 §10.2 |
| **GDPR** | Art. 28 (processors) | Stop 7 + Policy 33 §10 |
| **GDPR** | Art. 44–49 (transfers) | Policy 33 §10.2 |

---

## Concrete example: PR audit agent (level A2) {#exemplo-concreto-agente-de-auditoria-de-pr-nível-a2}

Illustrative scenario, based on a realistic operational case — implementable with the MCP SbD-ToE server.

| Step | Action | Where it lands |
|---|---|---|
| 1 | The team decides to adopt a code assistant in A2 mode for automatic auditing of PRs in the `payments-service` repository (L2). | Ch. 02 §A0–A4 |
| 2 | `appsec` runs the threat modelling *agentic playbook* and identifies *prompt injection via repo content* as the primary *threat*. | Ch. 03 US-11 |
| 3 | Architecture confirms `ARC-015`: the auditor agent's own identity via OIDC, with *scopes* for reading PRs and writing comments, without *merge* permission. | Ch. 04 US-16 |
| 4 | *Mandate* approved by `tech lead` + `appsec`: `autonomy_level: A2`, *tools_allowlist*, documented *kill-switch* (OIDC revocation ≤ 15 s). | Policy 38 + Ch. 02 US-15 |
| 5 | The pipeline configures the agent as an OIDC *principal*; `intent_audit_sink` configured to the SIEM. | Ch. 07 US-19 |
| 6 | The auditor's *skill* file versioned in `audit-tooling/`, code-reviewed, secret scanning active. | Ch. 06 + Policy 15 |
| 7 | The *AI BOM* declares the model pinned by version (identifier with version and *digest*) as a *pinned* dependency; `DEP-014` confirms the vendor is on the approved list. | Ch. 05 US-14 + Policy 39 |
| 8 | The *eval suite* runs 200 PR cases (good-faith + adversarial) before the *cutover*. | Ch. 10 §C5 |
| 9 | Release through the normal pipeline, with `eval_run_id` archived and `mandate_ref` in the audit *trail*. | Ch. 11 US-18 |
| 10 | Production: `OPS-012` records each *tool invocation* (commenting on the PR); `OPS-013` applies a monthly token *budget*; `OPS-014` detects a *prompt injection* attempt via the PR description. | Ch. 12 US-13 |
| 11 | Annual *mandate* review: *kill-switch* exercised, 3 *off-policy actions* detected (all mitigated); keep A2. | Policy 38 §5.6 |

---

## Cross-cutting anti-patterns {#anti-padrões-transversais}

- ❌ **Raising the level from A1 → A2 without a new approved *mandate*** — violates `REQ-AGN-001`/`REQ-AGN-002` and ignores all of stops 1–4.
- ❌ **`tools_allowlist` widened via a *commit* without review** — equivalent to changing an IAM policy without approval; violates Policy 15 §2 + Policy 38 §5.5.
- ❌ ***Kill-switch* documented but never exercised** — decorative. `REQ-AGN-003` requires a cadence (annual A2 · quarterly A3 · monthly A4).
- ❌ **Human approval **inside** the agent's channel** (e.g. *prompt* "*confirm?*" → the user answers *"yes"* in the same chat) — *prompt injection* makes self-approval trivial. It has to be *out-of-band*.
- ❌ **`latest` model or semver *range*** — violates `DEP-013`; exposes to the *AI Supply Chain Rug Pull* (`AML.T0109`).
- ❌ ***Eval suite* that never fails** — a sign of insufficient coverage, not of excellence. A representative *abuse corpus* is missing.
- ❌ ***Audit per tool invocation*** **without `mandate_ref`** — the ability to audit the *mandate* is lost, and therefore compliance with Art. 26.
- ❌ ***Off-policy action* living only on a dashboard, without landing in IR** — an incident is not a dashboard. `OPS-014` ↔ Ch. 12 US-04.
- ❌ **PII in *prompts* sent to a *provider* outside the approved list** — *shadow AI* with immediate GDPR risk (Policy 18 §10).

---

## How to use this example {#como-usar-este-exemplo}

1. **For a team adopting agents for the first time**: go through stops 1 → 11 before the first operational activation. It is not necessary to implement everything at A1; level A1 covers stops 1–6 + 10 (with no mandatory *eval* or *release gate*).
2. **For internal / external audit**: use the regulation cross-reference table to reconstruct the evidence tree per article.
3. **For post-incident review**: identify at which stop the failure occurred and reinforce it (stops 2, 3, 8, 10 are the most sensitive in operational incidents; stops 4, 7 are the most sensitive in regulatory audits).
4. **For the evolution of the programme**: each significant release of the manual revisits this flow — if a stop gains a new control or a new requirement, this example is the first to be updated.

---

## Cross-references {#referências-cruzadas}

- **MCP mini-site** ([`/sbd-toe/assets/mcp/intro`](/sbd-toe/assets/mcp/intro)) — practical examples of skills/agents that materialise several of these stops
- **AI Act cross-check** ([`/sbd-toe/cross-check-normativo/ai-act/intro`](/sbd-toe/cross-check-normativo/ai-act/intro)) — article-by-article analysis
- — one technical architecture; a single presumption of conformity (CRA, Article 12(1), mirrored in the AI Act, Article 42(3), as worded by Regulation (EU) 2026/1744), limited to the cybersecurity requirements of Article 15 of the AI Act
- **Other playbook examples**: [Toolchain](./exemplo-toolchain-options), [KPIs](./exemplo-kpis-targets), [RACI](./exemplo-raci-governance), [Incident report](./exemplo-relatorio-incidentes)
