---
id: recomendacoes-avancadas
title: Advanced Recommendations - Secure Architecture
description: Advanced practices for contexts of high maturity in secure architecture
tags: [avancado, arquitetura, maturidade, zero-trust, sbomm]
sidebar_position: 30
translation:
  source_locale: pt
  source_path: 010-sbd-manual/04-arquitetura-segura/recomendacoes-avancadas.md
  source_sha256: a8e8240ea6270d7d1b86cda64322f8715cdaa11e63390c176f697880fcc76997
  source_commit: 69b545bf05499687ff04cb21eb4e2760af095055
  target_sha256: 9befe52d61c13333f41fd09198a39d68c25e511c10ca1adbd9d04551ec730d75
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, cycle_iteration, esquema_regime, eu_ai_high_risk_system, eu_ai_system, framework_source_corpus, layer, llm, maturity, mcp, plain_rag, practitioner_manual, provenance, requirement_runtime, schema, slug_threat_modeling, threat, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 5e1cd5bb85d7742096213f539eec1686878bba7fae44fbe28d10e5d987ea1f14
  translated_at: 2026-12-07T14:12:09Z
  stamped_at: 2026-12-07T14:12:09Z
  reviewed_by: null
---

# Advanced Recommendations - Secure Architecture

This document complements the chapter's foundational practices with recommendations aimed at contexts of **high organisational maturity**, critical systems or regulated environments.

> The recommendations described here are optional, but highly desirable for teams that already apply the ARC requirements consistently.

---

## 🧱 Advanced Architectural Recommendations {#-recomendações-arquitetónicas-avançadas}

| Practice / Recommendation                             | Direct benefit                             | Reinforced requirements |
|------------------------------------------------------|------------------------------------------------|------------------------|
| Adopt the Zero Trust principle between microservices  | Reduces the risk of lateral movement                | ARC-002, ARC-006       |
| Apply OPA or rego for dynamic enforcement        | Governs the architecture's access policies       | ARC-001, ARC-008       |
| Use sidecars for security and inter-service communication | Creates network control and distributed logging   | ARC-002, ARC-003       |
| Apply segmentation in the CI/CD environment             | Ensures that execution reflects the architectural design | ARC-004, ARC-007 |
| Integrate threat modelling into stories and epics          | Detects flaws before detailed design       | ARC-005, ARC-010       |
| Formalise ADRs for all architecture decisions  | Improves auditability and future review        | ARC-004, ARC-011       |
| Validate consistency between architecture and SBOMs       | Ensures that the SBOM reflects the planned architecture | ARC-006, ARC-007       |

---

## 🧩 Recommended Models and Frameworks {#-modelos-e-frameworks-recomendados}

- **Context-Based Trust Model** (Context-Aware Trust Models)
- **Architecture Decision Records (ADRs)** with Git integration
- **Risk-Based Zoning Models**
- **Threat Modelling as part of the Definition of Done**
- **Frameworks**: SABSA, ISO/IEC 42010, NIST SP 800-160 Vol 1
- **SBOMM** (Security BOM Maturity Model) - integration between architecture and software composition

---

## ✅ When to apply these recommendations? {#-quando-aplicar-estas-recomendações}

- Regulated environments (finance, healthcare, defence)
- Highly complex distributed architectures (e.g. multicloud, event-driven)
- Platforms with a high volume of external integration
- Organisations with a dedicated architecture or security function

> 🧭 These recommendations align with the highest maturity levels in SAMM, SSDF and DSOMM.

---

## 🤖 Architectural patterns for AI/ML systems {#ai-ml}

Systems that integrate artificial intelligence components — LLMs in a conversational interface, predictive models, retrieval-augmented generation (RAG) systems, autonomous agents with tool invocation — introduce architectural patterns with attack surfaces qualitatively distinct from those of traditional applications. The recommendations in this section complement (they do not replace) ARC-001..ARC-013 and operationalise requirement [ARC-014](./addon/catalogo-requisitos-arquitetura#arc-014).

### Trust zones in AI/ML architectures {#trust-zones-em-arquitecturas-aiml}

AI/ML components introduce three classes of trust boundary that must be explicitly marked in DFDs:

| Boundary | Description | Canonical threats | Typical architectural controls |
|---|---|---|---|
| **Training-time** | Between external datasets and the training pipeline | Training data poisoning (`AML.T0020`); Publish Poisoned Datasets (`AML.T0019`); ML02-2023 Data Poisoning | Source curation; dataset checksum/signature; isolation of the training pipeline; human review before retraining |
| **Inference-time** | Between external input (user, RAG retrieval, file ingestion) and the model context | Direct and indirect prompt injection (LLM01-2025; `AML.T0051.001`); `AML.T0093` Prompt Infiltration via Public-Facing App | Input sanitisation specific to the prompt context; clear separation between system prompt and user input; output filtering against system-prompt extraction |
| **Agentic** | Between the model output and the tool invocations executed (functions, MCP servers, APIs) | Exfiltration via AI Agent Tool Invocation (`AML.T0086`); AI Agent Tool Poisoning (`AML.T0110`); Data Destruction via AI Agent (`AML.T0101`); LLM06-2025 Excessive Agency | Human approval for write/mutating actions; rate limiting per tool; allowlist of tool scopes; full logging of tool calls (see Ch. 12 — AI observability) |

### Boundary controls for prompt injection {#boundary-controls-para-prompt-injection}

Prompt injection is the most common architectural vulnerability in LLM applications. Relevant architectural controls:

- **Separate by channel** the system prompt (application configuration) from user input (untrusted data) — use structured messages (e.g. `system`/`user`/`assistant` roles) instead of string concatenation
- **Treat all retrieval-augmented content as user-level untrusted** — in RAG systems, returned documents are external data; apply the same controls as to direct user input (`AML.T0051.001` Indirect Prompt Injection)
- **Output filtering** against system-prompt extraction (`AML.T0069.002`); detect instruction exfiltration patterns
- **Confidentiality of system prompts** — do not assume the content is secret; architect it as if it were public

### LLM ↔ backend tool invocation security {#llm--backend-tool-invocation-security}

AI agents capable of invoking backend tools (APIs, file systems, databases via MCP, function calls) require architectural isolation analogous to privilege control in traditional systems:

- **Principle of least privilege applied to agents** — each tool exposed to an AI agent must have the minimum necessary scope; agents must not operate with real user credentials (LLM06-2025 Excessive Agency)
- **Out-of-band human approval** for tool calls with critical impact (delete, transfer, send) — particularly relevant in workflows where the agent is autonomous
- **Full audit of tool invocations** — each call with timestamp, context, agent identity, scope; integrate with the Ch. 12 observability pipeline (`AML.M0024` AI Telemetry Logging)
- **Validation of MCP servers and tools** as supply chain dependencies — see Ch. 5 §AI/ML for the supply chain framing (`AML.T0110` AI Agent Tool Poisoning)

### Design considerations {#considerações-de-design}

- **AI components are NOT opaque libraries** — they must appear as distinct participants in architecture DFDs, with inputs, outputs, dependencies (models, datasets, prompts) and trust boundaries explicitly modelled
- **Cross-zone propagation** — outputs of AI models may propagate to high-trust zones (e.g. model output used to take automatic decisions in critical systems); apply the same propagation analysis that would be applied to untrusted external inputs
- **Resilience to model degradation** — the design considers a fallback for when the model is unavailable, returns degraded outputs, or has been compromised (`AML.T0031` Erode AI Model Integrity)

> Threat modelling analysis for AI/ML architectures uses MITRE ATLAS as a complement to STRIDE — see [Ch. 03 — AI/ML Methodologies](../threat-modeling/addon/metodologias-e-ferramentas#ai-ml).

### Patterns for AI agents as *principals* (ARC-015) {#agentes-principals}

The patterns above cover *AI/ML components* in general. When the system has **autonomous agents** that execute actions with real effect — invoking tools, creating PRs, reading secrets, deploying, writing to external systems — a different architectural posture is adopted: the agent is treated as **one more non-human *principal***, subject to the same principles applied to traditional *workload identities*, specialised for the case in which the one deciding the next action is a model.

This section operationalises requirement [ARC-015](./addon/catalogo-requisitos-arquitetura#arc-015) and cross-references the `REQ-AGN-001..004` requirements defined in [Ch. 02 — Autonomy levels model](../requisitos-seguranca/addon/governanca-automatismos#niveis-autonomia).

#### Agent identity — ephemeral workload identity {#identidade-do-agente--workload-identity-efémera}

- **Dedicated identity per agent** (and per environment). The agent receives credentials via **OIDC / workload identity**, with TTL ≤ 1h, without reuse of a human identity. The same principle as US-04 of Ch. 07 and US-10 of Ch. 08 — applied to a new type of *principal*.
- **Minimum scope per tool** (and per environment, see `ARC-011`). An agent that needs to open PRs **does not receive** *scope* to delete the repository; an agent operating in *staging* **does not see** *production* credentials. No tacit exceptions.
- **Revocation by *kill-switch*** (see [`REQ-AGN-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) must be architecturally possible within seconds — i.e. credential revocation cannot depend on a redeploy or on eventual propagation.

> The rule that applies to human *workload identity* — *"if the credential has to be shared, the design is wrong"* — holds literally for agents. If two agents share the same identity, the *audit trail* ceases to be useful.

#### Intent declaration before destructive tool calls {#intent-declaration-antes-de-tool-calls-destrutivos}

At levels A2+, before each *tool call* with a destructive effect, a *side-effectful* one or one on critical external systems, the agent declares to the infrastructure **what it is going to do and why**. The *intent* is a structured event, recorded in audit, with (at a minimum): agent identity, *tool* to be invoked, material arguments, human-readable *intent*, *expected outcome*, *residual risk* from the agent's perspective. The operational *gate* validates declared *intent* vs *action actually executed* a posteriori — divergence is a signal of an incident.

| *Intent event* field | Purpose |
|---|---|
| `agent_id` | Identity of the *principal* (ARC-015) |
| `mandate_ref` | Version of the *mandate* under which the agent operates ([`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) |
| `tool` + `args` | What is going to be invoked and with which material arguments |
| `intent` | Human-readable sentence: "I am going to do X to resolve Y" |
| `expected_outcome` | Expected post-action state |
| `risk_self_assessment` | What the agent considers the residual risk of the action |

This design does not ask the agent to *ask permission* at every step — it asks it to **leave a trail** of what it intended to do before doing it. The difference is operational: it makes it possible to compare intention and action, and to detect off-policy behaviour even when the isolated action seems legitimate.

#### Out-of-band human approval {#aprovação-humana-out-of-band}

For actions with a critical effect (delete, transfer, send, deploy, rotate-secrets, contacting sensitive external systems), approval outside the agent's channel is required: Slack approval, GitHub review with 2FA, signed webhook, *push notification* to an on-call human. If the approval channel is the same one in which the agent acts, the approval is subject to the same adversaries as the main channel (prompt injection included); with out-of-band approval, whoever confirms is a real human, in an independent channel. Per-action approval follows the autonomy level: at A3, it is replaced by automatic *revert* and notification; at A4, by periodic audit ([Policy 16 §11.2](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#112-regras-operacionais-para-a2)). Actions that are irreversible in fact and those of agents of high-risk AI systems keep it ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-invariantes)).

#### Operational kill-switch {#kill-switch-operacional}

The *kill-switch* ([`REQ-AGN-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) is an architectural mechanism, not a symbolic button. It is composed of:

- **Immediate credential revocation** (revocation of the OIDC token; *workload identity* binding invalidated within seconds).
- **Termination of the agent's *runtime*** (MCP session closed; *worker* terminated).
- **Isolation of the *namespace*** in which the agent operated (preventing reanimation until diagnosis).
- **Operational signal** (on-call alert) to ensure that a human knows it was triggered.

At A3/A4 the *kill-switch* is exercised in sandbox/staging with a recorded cadence (≥ 1×/quarter for A3, ≥ 1×/month for A4). Without this exercise, the *kill-switch* is decorative.

#### Full audit per tool invocation {#audit-completo-por-tool-invocation}

Each *tool call* generates a structured *audit event* — logging "agent did something" is not enough. The suggested minimum:

- `timestamp`, `agent_id`, `session_id`, `mandate_ref`, `autonomy_level` (A0–A4)
- `tool`, `tool_version`, `args` (with redaction of PII and secrets)
- `intent_event_ref` (reference to the declared *intent*, if A2+)
- `outcome`: success / failure / timeout / rejected_by_gate; return payload (summarised)
- `external_effect`: if the tool affected an external system, which one and how (URL, resource, state change)

These events feed directly into the Ch. 12 observability (landing in v1.6.0 — `REQ-MON-AI-*`) and the evidence for periodic operational audit (Ch. 14).

> 🧭 Everything described in this section is a specialisation of what is already practised for traditional non-human identities. If the team already has maturity in OIDC + minimum scope + audit per invocation, all it lacks is to recognise the agent as one more *principal* passing through the same sieve — and to add *intent declaration* and an exercised *kill-switch*, which are the two genuinely new pieces.

### Agent knowledge sources {#rag-patterns}

A model receives in its context, besides the user's request and the *system prompt*, content that comes from other sources: documents retrieved from a vector index (RAG), facts and relations from a knowledge graph, the memory the agent itself stored in earlier sessions, the instructions and files of a *skill*, and the responses of the tools it invokes. Any of these sources can change the model's behaviour as much as the user's text, and it arrives through a channel that looks internal. That is why the Manual treats them all with a single trust boundary, that of retrieved content (`retrieved_context`), and with the same controls, to which each type of source adds what is specific to it. External sources group the threat in the same way: the OWASP as *Memory & Context Poisoning* (ASI06) and MITRE ATLAS as `AML.T0080` AI Agent Context Poisoning.

This section complements the [trust zones in AI/ML architectures](#ai-ml) and the [boundary controls for prompt injection](#boundary-controls-para-prompt-injection).

The diagram shows the single boundary: the request and the instructions enter the context through their own channel, and everything that comes from the knowledge sources passes through the same boundary, with provenance, integrity and authorisation at retrieval, and enters as untrusted content. The agent itself writes to memory and receives the responses of the tools it invokes, which is why those sources also pass through the boundary.

```mermaid
flowchart LR
  subgraph F["Fontes de conhecimento"]
    direction TB
    f1["Índice vectorial (RAG)"]
    f2["Grafo de conhecimento"]
    f3["Memória entre sessões"]
    f4["Skills e ficheiros de instruções"]
    f5["Respostas de ferramentas"]
  end
  F --> B{{"Fronteira única:<br/>proveniência, integridade,<br/>autorização na recuperação"}}
  B --> C["Contexto do modelo:<br/>conteúdo não confiável,<br/>separado das instruções"]
  U["Pedido do utilizador"] --> C
  S["System prompt e instruções"] --> C
  C --> A["Agente"]
  A -->|"escreve"| f3
  A -->|"invoca ferramentas"| f5
```

#### The controls common to all sources {#fontes-conhecimento-controlos}

- **Untrusted content by design.** What comes from a knowledge source enters the context separate from the instructions (`system` / `user` / `retrieved_context`), never concatenated with them, and cannot widen what the agent is authorised to do.
- **Provenance.** Each part of the context has an identifiable origin, which is recorded for audit and makes it possible to tell instruction from data.
- **Integrity of what enters the source.** Ingestion is curated, who may write to each source is defined, and the integrity of the content is verified (for example, by a *hash* over the original).
- **Authorisation at the point of retrieval.** Retrieval respects the permissions of whoever is asking, and a context does not carry data from another task, another user or another customer.
- **Adversarial evaluation.** The *eval suite* includes, for each type of source in use, cases with poisoned content that the system must neutralise ([Ch. 10 §C5](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#c5-eval-suites)).

#### What each source adds {#fontes-conhecimento-por-tipo}

| Source | What is specific to it | Specific controls |
|---|---|---|
| **Vector index (RAG)** | Ingested documents that may carry hidden instructions; *embeddings* and *retriever* as new components | The following subsections |
| **Knowledge graph** | Poisoning can be relational: an injected relation changes the answers about entities that were never touched. Entity and relation extraction done by a model is a new source of error and manipulation | Authorisation per node and per relation, not only per document; provenance of each relation; validation of the extraction; questions about neighbouring entities in the *eval suite*. Graph security in retrieval is not yet mature practice, so these controls stand as guidance |
| **Memory across sessions** | The agent itself writes to memory, often from untrusted content, and what is stored there comes back into the context in other sessions | Memory as a data store (`ARC-014`): controlled writing with recorded origin, isolation per user, task and customer, defined retention and deletion, personal data handled as in the application |
| ***Skills* and instruction files** | Instructions the agent follows and, often, *scripts* it runs | Reviewed as code and with a pinned version ([Ch. 06 §prompts-como-codigo](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/genia-e-seguranca#prompts-como-codigo)); those of the product in the AI inventory (`DEP-011`, [Policy 39](/sbd-toe/assets/policies/policy-ai-bom-supply-chain)) |
| **Tool responses and descriptions** | What an MCP server or a tool returns, and the tool's own description, is controlled by whoever provides it | Descriptions and results treated as untrusted, unless from a trusted server, as the MCP specification requires; validation of the response schema; tools on the mandate's *allowlist* ([`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015)) |

#### Context management {#gestao-contexto}

What enters the context should be what the task needs. Personal and confidential data follow the minimisation in [Policy 18 §10](/sbd-toe/assets/policies/policy-gestao-segredos). An agent session does not carry data from one task, user or customer to another, and in a multi-customer system that isolation is the application's access control applied to the context. The same holds for inference *caches* shared across requests, which must not serve one customer's data to another ([*self-hosted* inference](/sbd-toe/sbd-manual/containers-imagens/addon/self-hosted-inference)). The provenance of each part of the context, above, is what makes it possible to reconstruct later what the model saw when it decided.

Vector RAG is the most common and most studied case. The following subsections detail it.

#### What changes in RAG {#o-que-muda-em-rag}

| New component | What it introduces | Why it matters for security |
|---|---|---|
| **Vector DB / *index store*** | Stores *embeddings* + document chunks | New supply chain asset; dedicated access control and integrity |
| ***Embedding model*** | Converts query and documents into vectors | Additional dependency in the chain (model registry); mandatory *pinning* |
| ***Retriever*** | Selects top-k chunks by vector similarity | Determines what enters the LLM context; new *attack surface* |
| ***Re-ranker*** (optional) | Re-orders retrieved chunks | Additional manipulation point if model-based |
| ***Document corpus*** | Source of content to be ingested | Primary vector of *indirect prompt injection* (`AML.T0051.001`) |

#### Architectural patterns for secure RAG {#padrões-arquitectónicos-para-rag-seguro}

- **Treat *retrieved content* as *user-untrusted* by design** — in RAG, the retrieved document enters the model context as if it were user text. The control from the [boundary controls for prompt injection](#boundary-controls-para-prompt-injection) section applies literally: canonical `system` / `user` / `retrieved_context` separation when the model supports it (for example, a dedicated field for documents or for tool messages in the model's API) — no *string concatenation*. Where the model does not distinguish structurally, isolate with *delimiters* + *prompt hardening* in the *system prompt*.
- **Ingestion curation** — documents ingested into the corpus go through a curation *pipeline*: origin validation, *content scanning* for known adversarial patterns (LLM01-2025 *indirect prompt injection* patterns), sensitivity classification. Do not treat ingestion as *trusted by default*.
- **Vector DB as a critical asset** — access control (authentication + per-namespace authorisation), *audit log* of reads and writes, encryption *at-rest* and *in-transit*, integrity of the *embeddings* (hash over the original content that originated each *embedding*).
- ***Embedding model* pinned** — explicit fixed version (cross-link [`DEP-013`](../dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-013)). A major version change of the *embedding model* requires re-indexing the entire corpus and re-running the RAG *eval suite* (see below) — *embedding spaces* are not compatible across major versions.
- ***Retriever* with authorisation filters** — top-k retrieval respects the *row-level security* / *namespace boundary* of the user making the query. A classic failure in corporate RAG: user A can see chunks belonging to user B's perimeter because the retriever does not filter. It is treated as normal *access control*.
- ***Output filtering* against corpus extraction** — detect patterns in which the model is regurgitating corpus content without processing it (potential *membership inference* about which documents are in the index, or targeted *exfiltration*).
- ***Provenance* in the output** — when the model cites corpus documents, expose *provenance* (which document, which chunk) to the user. It has a dual function: auditability and making silent exfiltration harder.

#### RAG-specific threats {#threats-específicas-a-rag}

The following RAG-specific vectors are added to the [agentic threat library of Ch. 03](../threat-modeling/addon/metodologias-e-ferramentas#playbook-agentic):

| Threat | ID | Target boundary | Primary mitigation |
|---|---|---|---|
| ***Indirect prompt injection* via ingested document** | `AML.T0051.001` · LLM01-2025 | Inference (via retrieval) | Ingestion curation; treat *retrieved content* as *user-untrusted*; *output filtering* |
| ***Embedding poisoning*** (training-time of the *embedding model* or ingestion-time of the corpus) | `AML.T0020` (adapted) | Training-time / Ingestion-time | *Embedding model* from an approved source ([`DEP-014`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-014)); ingestion validation |
| ***Vector DB exfiltration*** | `AML.T0086` (adapted) | Vector DB | Access control + audit; *row-level security* in the retriever |
| ***Membership inference* on the corpus** | LLM02-2025 (*sensitive info disclosure*) | Inference | *Output filtering*; rate-limiting; detection of *probing queries* |
| ***Cross-namespace contamination*** | LLM06-2025 (*excessive agency*, in a RAG variant) | Retriever | Authorisation filter in top-k retrieval |

#### Eval suite for RAG {#eval-suite-para-rag}

The *eval suite* (Ch. 10 §C5) gains a layer of its own in RAG:

- ***Retrieval relevance*** — does the top-k contain chunks relevant to the query?
- ***Citation faithfulness*** — does the output cite the retrieved chunks correctly, without inventing content?
- ***Adversarial documents corpus*** — documents with known *indirect prompt injection* attempts must be detected or neutralised without altering the model's behaviour.
- ***Cross-namespace isolation*** — a query by user A never returns chunks from B's namespace.

For A2+ systems that invoke *tools* from a RAG context, this layer of the *eval suite* is mandatory — because the most common attack vector in production is precisely *"poisoned document leads the agent to invoke a destructive tool"*.

> 🧭 RAG is often seen as "just adding context to the prompt". Technically it is more than that: it introduces a new trust boundary (`retrieved_context`) that has the same power to manipulate the model as user input, but arrives through a channel that seems internal. It is this asymmetry that makes secure RAG a distinct architectural problem.

#### References {#fontes-conhecimento-referencias}

- OWASP, *Top 10 for LLM Applications 2025*: LLM01 Prompt Injection, LLM04 Data and Model Poisoning, LLM08 Vector and Embedding Weaknesses.
- OWASP GenAI Security Project, *Top 10 for Agentic Applications for 2026* (9 December 2025): ASI04 Agentic Supply Chain Vulnerabilities, ASI06 Memory & Context Poisoning.
- MITRE ATLAS, release v2026.11: `AML.T0080` AI Agent Context Poisoning (`.000` Memory, `.001` Thread), `AML.T0070` RAG Poisoning, `AML.T0110` AI Agent Tool Poisoning.
- *Model Context Protocol*, specification 2026-07-28, “Security Best Practices”.
- J. Liang et al., “GraphRAG under Fire”, arXiv:2501.14050: knowledge graph poisoning by relation injection.

### Note on multi-agent systems {#nota-sobre-sistemas-multi-agente}

A multi-agent system splits the work between an orchestrator, executor agents and verifiers, which delegate tasks to one another. Communication between agents, trust delegation and hierarchical supervision do not yet have a stable pattern, and so the Manual does not set one. The operational principles are, however, stable:

- **Each agent in the system is a distinct *principal*** ([`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015)) with its own identity, *mandate* (Policy 38) and A0–A4 level. An orchestrator does not "lend" its credentials to a sub-agent.
- **Explicit *trust delegation*** — when one agent invokes another, the call is treated as a *tool call* (audited by [`OPS-012`](../monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-012)), with `intent` declared when destructive.
- ***Out-of-band approval* at the executing agent**, not at the orchestrator — human approval is required at the point where the destructive action happens, not at the point where it was decided.

The complete guidance, with trust between agents, the independence of the verifier and the place of the human at each degree of agentification, is in the [*Agentic SDLC* playbook example](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-agentic-sdlc#orquestracao-varios-agentes).

---

## 🔐 Cryptographic agility {#agilidade-criptografica}

Cryptographic algorithms age: cryptanalysis weakens them, standards deprecate them and, in the case of current public-key cryptography, quantum computing threatens them. What architecture decides is how much it will cost to swap them when the time comes. This section describes the full path, from identifying the use to the swap, as a named pattern.

The swap can be either planned (an announced transition, such as the post-quantum one) or an emergency (a mechanism that falls without warning). The pattern serves both; the difference between readiness, agility and resilience is explained in the [reference list of primitives](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-referencia-primitivas#preparação-agilidade-e-resiliência), and the emergency response in [Policy 32 §5.1](/sbd-toe/assets/policies/policy-irp#51-mecanismo-criptográfico-comprometido).

### Pattern: Cryptographic swap point {#ponto-de-troca-criptografico}

**Problem.** When the algorithm is written in several places in the code, in the data formats and in the messages exchanged with other systems, swapping it requires finding everything and changing everything at once, and data already stored remain protected by the old mechanism. What should be a change becomes a project, and so it is postponed.

**When it applies.**
- To every material cryptographic function of an L2 or L3 application: encrypting data, signing, authenticating a peer, establishing keys.
- More urgently when the application falls within the scope of [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc), that is, when the protected information must remain valid beyond the planning horizon.
- At L1 it is not mandatory, but the rules “do not assume sizes” and “fail securely” cost little when designing from scratch and avoid the greater cost of fixing things later.

**The path.**
1. Identify the use: the application's cryptographic dependencies, and where each algorithm is used and for what, are recorded in the inventory ([`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc); at L2 and L3, the CBOM of [Policy 11 §12](/sbd-toe/assets/policies/policy-sbom#12-cbom-inventário-criptográfico)).
2. Choose a swap point per function and record it in an ADR (`ARC-004`).
3. Design the data and the protocols so that the swap is possible.
4. Demonstrate the swap in a test, at L3.
5. Migrate the data that the old mechanism protected.

**Solution and variants.** Each material cryptographic function goes through a point where the mechanism is chosen. The point can take three forms, from the simplest to the most centralised:

| Variant | What it is | When it fits |
|---|---|---|
| **Library configuration** | The algorithm and parameters come from the configuration of the cryptographic library or the platform (for example, the server's TLS profile, the signing algorithm of the *tokens*) | Most applications. It adds no code |
| **Internal cryptographic module** | A single module of the application exposes meaningful operations (“encrypt record”, “sign document”) and hides the algorithm | When the application uses the same function in many places or combines primitives |
| **Delegation to a service** | The operation is performed by a key management service, HSM or cryptographic service of the organisation; the application requests the operation and does not choose the algorithm | When the organisation centralises keys and algorithms; the swap becomes the responsibility of the service owner |

A dedicated layer is not required. Often the library or the platform is already the swap point, and a home-grown layer would only add cryptographic code to maintain; what is required is that swapping the algorithm does not mean searching for it throughout the code.

```mermaid
flowchart LR
  A[Código da aplicação] -->|"operação: cifrar, assinar, verificar"| B{"Ponto de troca<br/>(configuração, módulo ou serviço)"}
  B -->|algoritmo e chave actuais| C[Biblioteca ou serviço criptográfico]
  C --> D[("Dados e mensagens<br/>com id do mecanismo")]
  D -->|"leitura: o id escolhe o mecanismo"| B
  E[Configuração / política] --> B
```

Stored data, *tokens* and messages carry the identifier of the mechanism and key that produced them, in a versioned format ([`ENC-002`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) at L3). During a swap, the system reads both formats and writes only the new one, and data migrate in stages, without decrypting everything at once. The identifier serves to choose the mechanism from among those permitted, and never to let whoever sends the data choose the algorithm.

Contracts, audit records and archived documents must remain verifiable after the algorithm that signed them stops being secure, and an old signature only keeps its value if there is proof that it already existed before the algorithm fell. That proof is made with a time-stamp: a time-stamping service (RFC 3161; under eIDAS, qualified electronic time-stamps) attests that the signature existed at a given date, so that, after the algorithm falls, whoever verifies can tell an earlier signature, which holds, from a recent forgery. Because the time-stamp also rests on an algorithm, which also ages, the proof has to be renewed: before that algorithm becomes weak, the archive is time-stamped again, or re-signed by the organisation with a current mechanism, on top of the previous proof. For large sets, the evidence record (RFC 4998) does this renewal with a *hash* tree.

Re-signing by the organisation does not replace the original signature of whoever signed: it attests that the document was in the archive, intact, at a given date. The renewal deadlines are set by the plan of [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc), when it applies. If the algorithm falls without warning, the signatures not yet time-stamped are left without that proof, and the assessment of historical exposure in [Policy 32 §5.1](/sbd-toe/assets/policies/policy-irp#51-mecanismo-criptográfico-comprometido) has to deal with them.

When two systems negotiate a mechanism (TLS, key exchange), the list of accepted mechanisms is that of the swap point, in order of preference, and a retired mechanism leaves the list instead of remaining available “for compatibility”. During the transition, a hybrid key exchange, classical and post-quantum together, maintains security if either of the two fails.

When the intended mechanism is not available, the application fails with a clear error, instead of falling back on its own to a weaker mechanism.

Post-quantum keys, signatures and certificates are larger than current ones, in some cases much larger, and so database columns, headers, protocol *frames*, *token* fields and message limits sized for today's sizes make the swap expensive.

The services on which cryptography depends (key management, HSM, certificate authority, identity provider) go into the ADR with their interface and owner, because the application does not manage them but the swap depends on them. TLS termination, the service mesh and the *gateways* also choose algorithms, and that configuration is part of the inventory and counts for the swap as much as the code.

In field equipment, the key or the mechanism that verifies the *firmware* is often burnt into the hardware: it is the root of trust. It cannot be swapped by configuration or by an update signed with the mechanism to be abandoned, because that mechanism is what validates the update. Agility is therefore decided at the design and purchase of the equipment, and there are two mature options:
- **Dual root.** The equipment accepts two verification keys, preferably with different mechanisms, and the second is held in reserve. If the first falls, an update signed with the second revokes it.
- ***Hash*-based *firmware* signing.** The security of these schemes depends only on the *hash* function, and so they resist quantum computing. NIST standardised two stateful families, LMS and XMSS (SP 800-208), designed for this case: equipment with decades of life in which the code that verifies updates cannot be changed once installed. They require managing the key state and signing in a hardware module. SLH-DSA (FIPS 205) is stateless, but its signatures are larger.

At purchase, the supplier declares how the root-of-trust mechanism is swapped ([`GOV-007`](/sbd-toe/sbd-manual/governanca-contratacao/addon/catalogo-requisitos-governanca#catálogo-gov---governação-e-contratação), at L3). The [practical case of the meter fleet](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#caso-pratico-contadores-inteligentes) shows the decision.

**Anti-patterns.**

| Anti-pattern | Why it fails |
|---|---|
| Algorithm written in constants scattered across the code | The swap requires finding and changing every place at once |
| Algorithm chosen by the received data (the `alg` of a *token* without an allowlist) | The attacker chooses the weakest mechanism |
| Automatic fallback to the old mechanism when the new one fails | Reopens the *downgrade* the swap was meant to close |
| Formats without a mechanism identifier | Old and new data cannot be told apart; the migration has to happen all at once |
| Fixed sizes for keys, signatures or certificates | The new mechanism does not fit |
| Home-grown abstraction layer that implements primitives | Adds in-house cryptographic code, which is precisely what should most be avoided |
| External dependency without a known owner | The swap waits on someone nobody can identify |
| A single root of trust, with a vulnerable mechanism, burnt into long-lived equipment | The swap can only be made by replacing the equipment in the field |

**How it is verified.**
- **L2:** the ADR identifies the swap point of each material cryptographic function and the dependencies affected.
- **L3:** the swap test replaces the algorithm through the swap point and confirms that the interfaces and stored data keep working, or that the data migration plan is triggered ([US-19](./aplicacao-lifecycle#us-19)). The result is recorded.
- At every level, SAST and review confirm that the algorithm is not chosen by the data and that there is no silent fallback ([`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc)).

**Linked requirements and stories.**
- Requirements: [`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) (list of primitives, swap point, swap test), [`ENC-002`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) (versioned formats), [`ENC-007`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) (plan for the data when the algorithm changes), [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) (cryptographic exposure), `ARC-004` (ADR).
- Stories: [04-US-19 — Bounded swap](./aplicacao-lifecycle#us-19), [12-US-22 — Migration of protected data](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-22), [05-US-17 — CBOM](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-17).
- Which algorithms to choose: [reference list of primitives](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-referencia-primitivas).

### An example: smart meter fleet {#caso-pratico-contadores-inteligentes}

The problem in this example recurs in many sectors, and the [other situations](#outras-situacoes-mesmo-problema) come right after it. An energy distribution company has a fleet of smart meters, and each meter stays in the field for 15 to 20 years. The example shows the [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) assessment and the three capabilities, readiness, agility and resilience ([explained here](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-referencia-primitivas#preparação-agilidade-e-resiliência)).

In scope are the applications that manage the equipment (the central metering system, the *firmware* update server and the SCADA applications) and the signed *firmware*, as a software artefact. The OT network and the organisation's PKI are outside the Manual's scope. The sector's protocol standards, such as IEC 62351 (security of protocols such as IEC 61850 and DNP3), and OCPP and ISO 15118 for electric vehicle chargers, say how each protocol uses cryptography, and the Manual adds no obligations to them.

**Readiness: the `ENC-010` assessment.** The planning horizon is the end of 2030, because the organisation has not declared another. The team records, per function:

| Function | What it protects | How long it must hold | Mechanism | Conclusion |
|---|---|---|---|---|
| *Firmware* signature | Authenticity: only the company's *firmware* runs on the meter | As long as the meter is in the field: a meter installed in 2027 stays until 2042–2047 | ECDSA, verification key burnt into the hardware | Covered. Migrating requires replacing the meter |
| Remote disconnect and reconnect commands | Authenticity: only the central system disconnects or reconnects a customer | Each command holds for minutes, but the meter accepts the mechanism as long as it is in the field | Signature or MAC with a key established by ECDH | Covered. A command forged in the future disconnects a customer |
| Consumption and grid data | Confidentiality: consumption profiles reveal people's habits; grid load and topology data are sensitive for decades | Beyond 2030 | Classical key exchange | Covered by the «harvest now, decrypt later» risk |

Beyond confidentiality, the critical property here is authenticity: an attacker who one day manages to forge signatures need not have stored anything; it is enough that the meters still accept the old mechanism. The migration time is the replacement cycle of the fleet, and the sum goes well beyond the horizon, so the decision is to migrate, with a plan.

**Agility: what is decided at purchase.** The root of trust of the installed meters is burnt into the hardware, and a *firmware* update does not swap it, because the update itself is verified by it. For the meters already installed, the plan combines:
- measures that mitigate the risk in the central system: authenticating commands on the network as well, and monitoring commands and updates outside the usual pattern;
- replacement of the meters in order of exposure.

For new meters, the tender specification asks for a dual root or *hash*-based *firmware* signing (LMS or XMSS, NIST SP 800-208). The supplier declares how the root-of-trust mechanism is swapped ([`GOV-007`](/sbd-toe/sbd-manual/governanca-contratacao/addon/catalogo-requisitos-governanca#catálogo-gov---governação-e-contratação)). On the update server, signing is moved to a hardware module that keeps the key state.

**Resilience: if the *firmware* signature falls with the meters in the field.** The case follows [Policy 32 §5.1](/sbd-toe/assets/policies/policy-irp#51-mecanismo-criptográfico-comprometido):
1. Swap point: on meters with a dual root, an update signed with the reserve key revokes the compromised one. On the others there is no swap point: containment means blocking updates and commands that do not come from the central system through controlled channels.
2. Rotation and revocation: the affected signing keys are revoked on the update server.
3. Historical exposure: which *firmware* versions were signed with the mechanism? Did any meter accept an image that is not in the release record? Comparing the installed *firmware* with the provenance record gives the answer.
4. Re-signing: the *firmware* is re-signed with the new mechanism, for the meters that accept it. The rest go into the replacement plan, with priority.
5. Communication: notifications follow [Policy 32 §6](/sbd-toe/assets/policies/policy-irp#6-notificação-regulatória). Electricity distribution is among the sectors in Annex I of NIS2.

In this case the three capabilities are linked: readiness provided the plan, the agility bought with the new meters is what makes it possible to respond to the incident and, on the old meters, which lack it, the response is to contain and replace.

### Other situations with the same problem {#outras-situacoes-mesmo-problema}

The meters are one example among several. The problem is the same whenever a piece of equipment or a piece of data has to remain valid for many years after the algorithm ages, and what changes from case to case is how long it takes to replace the mechanism and who can replace it:
- **Connected medical devices:** they stay in use for many years, and a *firmware* update goes through validation and, often, a new assessment of the device, which makes replacing the algorithm slow.
- **Payment terminals:** keys and certificates follow the payment schemes' rules, replacement is coordinated with the acquiring bank and the manufacturer, and the terminals are spread across retailers.
- **Vehicles and automotive components:** signed *firmware* and the communications between control units have to remain valid for the life of the vehicle, and updates depend on the manufacturer, the workshop or over-the-air updates, when the vehicle supports them.
- **Railway signalling and industrial controllers:** these are equipment certified for functional safety, with rare maintenance windows, and any change to the *firmware* requires the equipment to be verified again.
- **Identity cards and documents:** the *chip* is issued with fixed algorithms, which only change when the document is reissued.
- **Long-term archives and signatures:** signed contracts, records and documents have to be verifiable for decades, which requires renewing the signatures or timestamps before the algorithm stops being secure.

In all of them, the [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) assessment and the three capabilities read as in the meter example.

---

## 📌 Final Consideration {#-consideração-final}

These practices do not replace the normative requirements (ARC), but represent **natural next steps for teams that already apply secure architecture in a structured and consistent way**.

> Applying these recommendations selectively can accelerate maturity and prepares the organisation for governance models based on evidence and distributed control.
