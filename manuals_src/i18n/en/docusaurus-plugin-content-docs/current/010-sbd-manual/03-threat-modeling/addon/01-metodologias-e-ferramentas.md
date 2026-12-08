---
id: metodologias-e-ferramentas
title: Threat Modelling Methodologies and Tools
description: Practical comparison of recommended approaches and tools
tags: [stride, pasta, linddun, ferramentas, tooling, metodologias]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/03-threat-modeling/addon/01-metodologias-e-ferramentas.md
  source_sha256: a992a2f7df314192c1205aa040473a54bf09d2c5b3d5667d94dfe45ff2ac4363
  source_commit: 493ea79cf8d2998ff84684af84a5cb225e9d4f6e
  target_sha256: f858b0a89015d0c0b2b238438838b8c9796cb3feca6affdc870805fce88f5a69
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [atlas_defense_evasion, avaliacao, chapter_role, cycle_iteration, eu_ai_training_data, framework_source_corpus, lifecycle_phase, llm, maturity, mcp, microsoft_threat_modeling_tool, owasp_threat_modeling_cheat_sheet, plain_rag, practitioner_manual, slug_threat_modeling, threat, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 1836446f55f7e23a18aa7a9b1930d741eebdcd359e0abc12885cb41cd3e75b01
  translated_at: 2026-12-08T16:50:45Z
  stamped_at: 2026-12-08T16:50:45Z
  reviewed_by: null
---

# Threat Modelling Methodologies and Tools

## Objective {#-objetivo}

To provide a comparative, decision-oriented view of the main threat modelling **methodologies and tools**, helping teams to:

- Select the appropriate model based on the type and criticality of the system;
- Assess the available tools by maturity and context;
- Structure and version threat modelling artefacts in a reusable way.

---

## 🧠 Existing models and when to apply them {#-modelos-existentes-e-quando-aplicar}

### ✅ Comparison of methodologies {#-comparação-de-metodologias}

| Model          | Main focus              | When to use                                      | Complexity | Typical output                          |
| --------------- | --------------------------- | ------------------------------------------------ | ------------ | -------------------------------------- |
| **STRIDE**      | Technical threats            | Any exposed application or one with critical logic | Medium        | List of threats per component        |
| **LINDDUN**     | Privacy threats       | Systems with personal data, GDPR, consent | Medium        | Privacy assessment per flow     |
| **PASTA**       | Risk-based modelling  | Regulated, critical systems with formal requirements   | High         | Threats mapped to risk and control |
| **MITRE ATLAS** | Adversarial threats to AI/ML | Systems with ML/LLM/agentic components         | Medium        | Mapping of AI-specific tactics/techniques |

> 💡 STRIDE is versatile and in common use. LINDDUN complements it with a focus on privacy. PASTA suits mature teams or regulatory contexts. In systems with AI/ML components, MITRE ATLAS is mandatory as a complement to STRIDE from L2 (`THR-008`) and recommended at L1 — see [§AI/ML](#ai-ml).

---

### ♻️ Recommended application {#️-aplicação-recomendada}

- **STRIDE**: ideal as the base for any application with an exposed interface or sensitive logic.
- **LINDDUN**: apply when there are personal data, privacy concerns or legal requirements (e.g. GDPR).
- **PASTA**: use in systems with regulatory requirements (e.g. PCI-DSS, NIS2), or where formal tracing between risk, threat and control is required.
- **MITRE ATLAS**: apply as a complement (not a substitute) when the system integrates AI/ML components — predictive models, LLMs behind a conversational interface, retrieval-augmented generation (RAG) systems, autonomous agents with tool invocation. It introduces AI-system-specific attack tactics/techniques that STRIDE does not natively cover.

---

### 🧮 Recommendation by system type {#-recomendação-por-tipo-de-sistema}

| System type                | Recommended model | Technical rationale                                                               |
| ------------------------------ | ------------------ | ---------------------------------------------------------------------------------- |
| Critical exposed API            | STRIDE             | Technical focus on spoofing, tampering, DoS; simple coverage per component         |
| Service with personal data     | STRIDE + LINDDUN   | Technical coverage (STRIDE) and privacy assessment (LINDDUN)                    |
| Regulated application (PCI, NIS2) | PASTA (+ STRIDE)   | Requires formal tracing threat → risk → control, but STRIDE helps with identification |
| Internal (private) platform   | STRIDE or LINDDUN  | Depending on criticality and the type of data processed                                 |
| Legacy system under assessment    | STRIDE             | Lightweight approach, compatible with missing documentation or incomplete diagrams        |

---

## 🛠️ Available tools {#️-ferramentas-disponíveis}

### ✅ Practical comparison {#-comparação-prática}

| Tool          | Supported models | Collaboration | Key features                          | Recommended for…                    |
| ------------------- | ------------------ | ----------- | ---------------------------------------------- | ------------------------------------ |
| Microsoft TMT       | STRIDE             | ❌           | Fixed model, integration with Visio diagrams    | Architects, Microsoft teams       |
| OWASP Threat Dragon | STRIDE             | ✅           | Open source, online/offline, exports diagrams | DevSecOps teams, agile teams     |
| IriusRisk           | STRIDE / Custom    | ✅ (premium) | Risk management, API, integration with Jira/Git  | Organisations with budget and formal GRC |
| Draw.io / Miro      | All (visual)    | ✅           | Free-form diagramming, plugins, export            | Collaborative visualisation            |
| Markdown + Mermaid  | All              | ✅           | Versionable, lightweight, integrates with GitHub       | Technical teams and CI/CD pipelines   |

---

### 🧩 Recommendations by maturity level {#-recomendações-por-nível-de-maturidade}

| Team maturity | Recommended approach                           |
| -------------------- | ----------------------------------------------- |
| Low / starting out       | STRIDE with Threat Dragon or simple diagrams   |
| Medium / DevSecOps    | STRIDE with templates, Mermaid or Draw.io       |
| High / regulatory   | PASTA or STRIDE + IriusRisk, with GRC integration |

---

## 📁 Organisation of artefacts and templates {#-organização-de-artefactos-e-templates}

Suggested structure for keeping models reusable and versioned:

```
📁 threat-model/
├── README.md            # Resumo do modelo, âmbito e metodologia usada
├── dfd-diagram.drawio   # Diagrama de fluxo de dados
├── threats.csv          # Matriz de ameaças por componente (STRIDE)
├── mitigations.md       # Mitigações propostas e estado (em progresso, validado, etc.)
└── decisions.md         # Decisões tomadas e justificações (aceitação de risco, exceções)
```

Whenever possible, the requirements derived from threats should be traceable to the catalogue defined in Chapter 2 - Security Requirements.

---

## 🤖 Threat modelling for AI/ML systems {#ai-ml}

Systems that incorporate artificial intelligence components — predictive models, LLMs behind a conversational interface, retrieval-augmented generation (RAG) systems, autonomous agents with tool invocation — introduce **attack surfaces that are qualitatively distinct** from those of traditional applications. Adversarial threats to these components do not reduce to classic STRIDE: targets such as training data, model weights and prompt context, and mechanisms such as adversarial examples, prompt injection (direct and indirect) or data poisoning, require a framing of their own.

### Reference catalogues {#catálogos-de-referência}

| Catalogue | Focus | When to consult |
|---|---|---|
| **MITRE ATLAS** (Adversarial Threat Landscape for AI Systems) | AI-system-specific attack tactics/techniques, in a format analogous to MITRE ATT&CK | Initial identification and systematic coverage of adversarial threats |
| **NIST AI 100-2 e2025** — Adversarial Machine Learning Taxonomy | Formal taxonomy: model poisoning, evasion, availability, integrity and privacy attacks by attacker capability | Rigorous classification of attack vectors; mapping to the risk register |
| **NIST AI RMF 1.0** | Risk Management Framework for AI: GOVERN / MAP / MEASURE / MANAGE | Structuring AI risk at the organisational level |
| **OWASP LLM Top 10 (2025)** | Top 10 vulnerabilities in LLM applications (prompt injection, sensitive information disclosure, supply chain, etc.) | Quick triage in applications with LLMs |
| **OWASP ML Top 10 (2023)** | Top 10 vulnerabilities in ML applications (input manipulation, model theft, model poisoning, etc.) | Quick triage in applications with predictive models |
| **OWASP MCP Top 10 (2025)** | Top 10 vulnerabilities specific to *MCP servers* (Model Context Protocol) — prompt injection in an MCP context, tool poisoning, excessive permissions, inadequate authentication/authorisation, insecure transport, input validation, output handling, insufficient monitoring, insecure defaults | Quick triage when **exposing** or **operating** an MCP server (as distinct from consuming one — see the [MCP mini-site §troubleshooting](/sbd-toe/assets/mcp/troubleshooting-faq) for the distinction) |

### Adversarial threats catalogue primer (MITRE ATLAS) {#adversarial-threats-catalog-primer-mitre-atlas}

MITRE ATLAS organises adversarial threats to AI systems into **tactics** (attacker objectives: Reconnaissance, Resource Development, Initial Access, AI Model Access, Execution, Persistence, Privilege Escalation, Defense Evasion, Credential Access, Discovery, Collection, AI Attack Staging, Command & Control, Exfiltration, Impact) and **techniques** (concrete procedures for achieving each tactic). Examples relevant to application threat modelling:

- **Prompt Injection** (`AML.T0051.001` Indirect / `AML.T0093` via Public-Facing App) — the adversary injects prompts through data channels ingested by the LLM (websites, databases, files) to manipulate the model's behaviour
- **AI Model Manipulation** (`AML.T0018` Manipulate AI Model / `AML.T0018.000` Poison AI Model) — direct modification of the model's weights or architecture
- **Training Data Poisoning** (`AML.T0019` Publish Poisoned Datasets / `AML.T0020` Poison Training Data) — corrupting training data to induce malicious behaviour or degrade accuracy
- **Supply Chain Compromise** (`AML.T0010`, with `AML.T0109` AI Supply Chain Rug Pull and `AML.T0110` AI Agent Tool Poisoning) — distributing malicious AI artefacts through legitimate channels (model registries, MCP tools, agent *skills*)
- **Exfiltration via AI Agent Tool Invocation** (`AML.T0086`) — using the AI agent's write capabilities to exfiltrate data

The ATLAS IDs (`AML.*`) referenced above are canonical, navigable identifiers for technical analysis.

### Good practices for AI/ML threat modelling {#boas-práticas-para-threat-modeling-aiml}

- **Apply STRIDE or LINDDUN as the baseline**; ATLAS-driven analysis is added for the AI/ML components and complements that base, without replacing it.
- **Identify additional trust boundaries**: training data → model (training-time boundary), prompt input → model (inference-time boundary), model → tool invocations (agentic boundary), model → output rendering (output boundary).
- **Map adversary capabilities** via NIST AI 100-2 (model access: black-box / grey-box / white-box; query access; training data control) before selecting mitigations.
- **Document AI-specific dependencies** in the SBOM (base model, datasets, MCP tools, embedded prompts) — see [Ch. 5 — Dependencies and SBOM](../../05-dependencias-sbom-sca/intro.md) for the framing of the AI supply chain.

> The MITRE ATLAS extension does not replace STRIDE analysis, because some adversaries combine AI-specific techniques with classic attacks (for example, a traditional exfiltration triggered by behaviour induced through prompt injection). The threat model must cover both surfaces coherently.

### Concrete playbook for agents with tool use {#playbook-agentic}

The previous subsection covers threat modelling of **AI/ML components in general**. When the system under analysis includes **autonomous agents** — that is, models that invoke real *tools* (creating PRs, reading secrets, deploying, writing to external systems, calling APIs) — a step of its own is added, because the attack surface includes, besides the model, **the closed set of *tools* the agent can invoke and the boundaries between the agent and the external resources**.

#### Canonical DFD for an agentic flow {#dfd-canónico-para-um-flow-agentic}

In any architecture with agent + tool use, at least five distinct participants and four trust boundaries can be identified. The model below is deliberately minimal — detail is added as the case requires, without ever removing any of these pieces.

```mermaid
flowchart TB
    H["Human<br/>(operator)"] -->|"objective / prompt"| C["AI client<br/>(code assistant, IDE)"]
    C -->|"context + history"| M["LLM model<br/>(external provider)"]
    M -->|"tool call request"| MS["MCP Server / Tool Runtime"]
    MS -->|"executes"| T["Tool<br/>(gh, kubectl, fs, db, …)"]
    T -->|"side effect"| EXT["External system<br/>(repo, cluster, FS, API)"]

    H -.->|"input boundary"| C
    C -.->|"inference boundary"| M
    M -.->|"agentic boundary"| MS
    MS -.->|"tool boundary"| EXT
```

| Boundary | Typical adversaries | What to control at this boundary |
|---|---|---|
| **Input** (human → client) | Legitimate operator deceived by a third party; prompt injection via chat channels or files opened in the IDE | Intent validation; operational awareness ("the agent is about to execute X: confirm?") |
| **Inference** (client → model) | Compromised provider; channel hijacking; prompt *side-channels* | TLS, attestation, canonical `system`/`user`/`assistant` separation, PII redaction |
| **Agentic** (model → tool runtime) | Tool poisoning; manipulated *function call*; *meta prompt extraction* | Schema validation of *tool calls*, *tool* allowlist, scoping; rate limits |
| **Tool** (runtime → external system) | Abused credentials; *agent excessive agency*; exfiltration via a destructive tool | Ephemeral workload identity (OIDC), least privilege per *tool*, full audit per invocation |

> The "agentic boundary" is the boundary dealt with in Ch. 04 (`ARC-014`). Here it is specialised with the **model → tool runtime → external system** separation, which is where the concrete effect materialises.

#### Agentic threat library — real IDs {#threat-library-agentic--ids-reais}

The library uses MITRE ATLAS IDs (`AML.*`) and OWASP LLM Top 10 2025 IDs (`LLM*-2025`), without parallel codes. The threats below are the usual ones in flows with agents and tool use, and each one comes with its target boundary and mitigations, with cross-references to the chapters of the Manual.

| Threat | Canonical ID | Target boundary | Primary mitigations (cross-chapter) |
|---|---|---|---|
| Indirect prompt injection via repo content / RAG | `AML.T0051.001` · LLM01-2025 | Input · Inference | Ch. 04 — *boundary controls for prompt injection*; treat retrieved content as user-untrusted |
| Tool poisoning (malicious or compromised MCP server) | `AML.T0110` | Agentic | Ch. 04 — validation of MCP servers as a dependency; Ch. 05 — *tool* supply chain |
| AI agent excessive agency | LLM06-2025 | Agentic · Tool | Ch. 02 — [`REQ-AGN-002`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) (classified level); Ch. 04 — [`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015) (least privilege per tool) |
| Exfiltration via AI agent tool invocation | `AML.T0086` | Tool | Ch. 04 — [`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015) (full audit per tool call); Ch. 12 — agentic telemetry |
| Data destruction via AI agent | `AML.T0101` | Tool | Ch. 02 — [`REQ-AGN-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) (kill-switch) and [`REQ-AGN-004`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) (intent declaration); Ch. 04 — out-of-band approval at A2+ |
| LLM meta-prompt extraction | `AML.T0061` · LLM07-2025 | Inference | Ch. 04 — output filtering against system prompt exfiltration; assume the system prompt is public |
| LLM jailbreak (multi-turn social) | `AML.T0054` | Inference | Ch. 10 — regression eval suites; continuous red-teaming |
| AI supply chain *rug pull* (malicious version distributed after the model or tool has gained adoption) | `AML.T0109` | Agentic · (Tool) | Ch. 05 — provider pinning + AI BOM; Ch. 12 — drift detection |
| Poisoning of the agent's memory or context (malicious content stored in memory across sessions or in a conversation, which comes back into the context later) | `AML.T0080` (`.000` Memory, `.001` Thread) · OWASP ASI06 | Inference · memory | Ch. 04 — [agent knowledge sources](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#rag-patterns); [`ARC-014`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-014) (memory across sessions) |
| Third-party *skill* or MCP server that is malicious or altered after approval | `AML.T0110` · `AML.T0115.002` · OWASP ASI04 | Agentic | Ch. 02 — `IDE-004`/`IDE-005` and [Policy 16 §5.1](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#51-servidores-mcp-e-skills-no-posto-do-programador) (developer workstation); Ch. 05 — `DEP-011` and Policy 39 (product agents) |
| Poisoning of an index or a knowledge graph used in retrieval, including injected relations that change answers about untouched entities | `AML.T0070` · LLM04-2025 · LLM08-2025 | Inference (via retrieval) | Ch. 04 — [agent knowledge sources](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#rag-patterns) |

> 💡 When the agent is part of the product delivered to the customer (and not only of internal operations), the AI Act requirements also apply — see the [AI Act cross-check](/sbd-toe/cross-check-normativo/ai-act/intro) and the [convergence with the CRA](/sbd-toe/cross-check-normativo/ai-act/convergencia-cra).

#### Steps of the agentic threat modelling exercise {#passos-do-exercício-de-threat-modeling-agentic}

1. **Agent inventory**: which AI client, which model, which A0–A4 level is declared in the *mandate* (`REQ-AGN-001/002`), which *tools* are on the allowlist.
2. **Draw the agentic DFD**: mark the five participants and the four boundaries; identify where each *tool* sits and its associated external system.
3. **Mark destructive actions**: which *tool calls* can delete, write externally, rotate secrets, *deploy*. These are the ones that require [`REQ-AGN-004`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) (intent declaration) and out-of-band approval.
4. **Apply the threat library**: for each boundary, go through the table above; eliminate those that do not apply, with a short justification.
5. **Map to controls**: each *threat* not eliminated generates a control entry to land in Ch. 04 (architecture), Ch. 07 (CI/CD), Ch. 10 (testing) or Ch. 12 (monitoring).
6. **Couple to the organisational register**: cross-check with the agent's *mandate* (Policy 38); while a mitigation is not implemented, the agent does not operate at that level.

> 🧭 The exercise is repeated whenever the A level changes, whenever a *tool* is added to the allowlist and whenever the model provider changes major version (see [`DEP-013`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-013)).

### The development lifecycle with agents as a system to model {#fabrica}

The previous playbook models an agent and the tools it uses. When agents write, verify and promote the software, the development lifecycle itself is a system with trust boundaries, and threats to that system reach the product without passing through any application flow. This is the «using AI in the lifecycle» use among the [three uses of AI](/sbd-toe/sbd-manual/fundamentos/intro#tres-usos-ia). The model is done once per factory, that is, per shared platform and pipeline, and serves the applications that use it; it is a preparation condition for the AP2 and AP3 appetites ([automation annex](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-preparacao)) and recommended at AP1 when there are A2+ agents in the lifecycle ([US-16](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-16)).

The diagram shows the participants and the four boundaries: from the specification to the agent, from the knowledge sources to the agent, from the agent to the repository, and from the pipeline to production.

```mermaid
flowchart TB
  P["Person who specifies and person who reviews"] --> S["Versioned specification"]
  S -->|"boundary: specification → agent"| A["Implementing agent"]
  K["Knowledge sources: skills, rules, memory, MCP servers"] -->|"boundary: sources → agent"| A
  A -->|"boundary: agent → repository"| R["Repository and PR"]
  R --> G["Pipeline: gates, classification, verifier"]
  G -->|"boundary: pipeline → production"| D["Promotion and production"]
  D --> M["Sample reviewed by a person"]
```

| Threat | Boundary | Mitigation in the Manual | Preparation condition (AP2/AP3) |
|---|---|---|---|
| Poisoning of the agent's sources: a tampered or outdated *skill*, rule, memory or MCP server, including the server that serves the Manual's requirements | Sources → agent | [Policy 16 §5.1](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#51-servidores-mcp-e-skills-no-posto-do-programador) (origin, pinned version, review); [the agent's knowledge sources](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#rag-patterns); `ARC-014` (memory); review of the specification against the catalogue ([Ch. 02, US-23](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-23)) | Reviewed specification (AP3); independent verification |
| Manipulated specification, for example with instructions hidden in the text of a ticket opened by third parties, or approved without being read | Specification → agent | Ch. 02, US-23: the agent implements the approved version; human review must be effective ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-registo)); changing the criteria of an approved specification is class 9 | Versioned specification; reviewed at AP3 |
| The agent changes or weakens tests so that its change passes | Agent → repository | Class 9; [Ch. 10, US-24](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24) | Existing tests protected; test strength (AP3) |
| The verifier fails in the same way as the implementer, because it uses the same model or the same sources | Pipeline | Independent verification: a different model or a tool of another kind ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-preparacao)) | Independent verification |
| The classification is bypassed, for example with authentication code moved outside the detected paths | Pipeline | Classification rule tested with known cases; when in doubt, the change goes to a person; the rule itself is class 9 ([sensitive classes](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)) | Deterministic classification |
| A *gate* is bypassed, or the criteria change without review | Pipeline | Class 9; invariant 7; [Ch. 07, US-24](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-24) | Versioned and pre-approved criteria |
| Excessive credentials or scope of the agent in the pipeline | Agent → repository; pipeline → production | [Ch. 07, US-19](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-19); [`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015); the agent's identity neither approves nor *merges* ([Ch. 06, US-18](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-18)) | Attributable accountability; limited blast radius |
| Human sampling stops happening | Pipeline → production | Preparation condition with automatic return to AP1 | Defined sampling |
| The model or the provider changes and the factory's behaviour changes with it | Sources → agent | [`DEP-013`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-013); *eval suite* | Agent evaluation (AP3) |
| Secrets or data leaving through the agent's context | Agent | [Policy 16 §9](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#9-proibição-de-envio-de-informação-confidencial); `ARC-014` | — |

Two threats call for care that the table does not settle on its own. The first is the verifier that reads the same *skills*, the same rules and the same MCP server as the implementer: even with another model, it inherits the same blind spots, so at least part of the verification should not depend on those sources. The second is text that comes from outside, in a ticket opened by a customer or generated by another system: it is treated as data, not as instruction, and the agent implements the version of the specification that was approved, not the comments that arrive afterwards.

The steps of the exercise are those of the playbook, applied to the factory:
1. **Inventory of the factory:** which agents write, verify and promote, with which models, which knowledge sources they load, and which appetite is declared for each change class.
2. **Draw the diagram** above with the real components, and mark the four boundaries.
3. **Go through the table**, eliminate the threats that do not apply with a short justification, and add the ones the specific factory brings.
4. **Link each threat to the mitigation and the preparation condition** that address it. A threat without an implemented mitigation blocks the appetite that depends on it.
5. **Review the model** with the appetite register and whenever the factory changes: a new agent, verifier, knowledge source or criterion.

### The attacker who uses AI {#atacante-com-ia}

AI used by attackers is a change in the attacker's capability, and it enters the step of the exercise where the attacker profiles are defined and the likelihood of each threat is assessed ([Policy 08 §5.1](/sbd-toe/assets/policies/policy-threat-modeling#51-passos-obrigatórios)). The controls are the same, but some usual assumptions of the exercise should be revisited:
- **The time between the disclosure of a flaw and its exploitation shortens**, because writing an *exploit* from an advisory or a *patch* has become faster. This weighs on the prioritisation of threats; the remediation deadlines remain those of [Policy 19 §4.3](/sbd-toe/assets/policies/policy-estrategia-testes#43-slas-de-triagem-e-resolução).
- **“Hard to exploit” carries less weight as a justification.** A risk accepted because exploitation required rare knowledge should be reviewed, because that knowledge is now within reach of more attackers (`THR-006`).
- **Impersonation of people has become credible**, in writing, by voice and by video. Approvals made through a person-to-person channel, such as the emergency approval of a *deploy* ([Ch. 11](/sbd-toe/sbd-manual/deploy-seguro/addon/excecoes-deploy)) or of an exception, should be confirmed through a second channel registered in advance, not through the same channel the request arrived on.
- **The search for flaws in code, configuration and public repositories is automatic** and continuous, and whatever is public should be modelled as already known to the attacker.

---

## ✅ Good practices {#-boas-práticas}

- Choose the analysis model based on the sensitivity of the system;
- Use versionable diagrams and artefacts that are readable and accessible to the team;
- Ensure traceability between threats, requirements and the controls applied;
- Repeat the exercise at points of change: new architecture, new features or incidents.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                    | Relation to this file                         |
|------------------------------|---------------------------------------------------|
| [Chapter introduction](../intro) | General approach and objectives of threat modelling    |
| [STRIDE application example](../exemplos-aplicacao-stride) | Support for creating DFDs and visual representation    |
| [Validation and evidence](./validacao-evidencia-threat-modeling) | Validation and coverage of the models used      |

---

## 🔗 Useful resources {#-recursos-úteis}

- [OWASP Threat Modelling Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html)
- [OWASP Threat Dragon](https://owasp.org/www-project-threat-dragon/)
- [Microsoft Threat Modeling Tool](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool)
- [IriusRisk](https://www.iriusrisk.com/)
- [STRIDE Method - Microsoft SDL](https://learn.microsoft.com/en-us/security/engineering/stride-overview)
