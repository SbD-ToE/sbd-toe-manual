---
id: agentic-sdlc
title: Agentic SDLC via MCP
description: How the SbD-ToE MCP server serves each stop of the development process with agents, from mandate to kill-switch, and each degree of agentification, up to the factory with no human intervention per change.
sidebar_label: Agentic SDLC via MCP
sidebar_position: 7
tags:
  - mcp
  - casos-uso
  - agentic
  - sdlc
  - mandate
  - apetite
  - eval-suite
translation:
  source_locale: pt
  source_path: 020-assets/mcp/07-casos-uso/07-agentic-sdlc.md
  source_sha256: 5595468fdec99219fe7d7fe14f0765c0637dac6597dcfc16c62ced47b3489703
  source_commit: a68e9267425db2a7d83a2baea7d7cb3171cad7f9
  target_sha256: 18c5ce2bb5a155100923945ef604fff67c3744f402614d5787d4bdbeef4d9b29
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, discipline, framework_source_corpus, mcp, open_closed_world, papel_suporte, practitioner_manual, requirement_runtime, risk_level, sbdtoe_sbd, slug_threat_modeling, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: d868ee5cb98aeb96e24ee92f6d0f5a0902e6d4da181c2c76c86db916bce3d874
  translated_at: 2026-12-07T20:35:33Z
  stamped_at: 2026-12-07T20:35:33Z
  reviewed_by: null
---

# Use case — Agentic SDLC via MCP

This use case is the operational twin of the playbook [“End-to-end Agentic SDLC”](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-agentic-sdlc). The playbook says what happens at each stop of the process, which degrees of agentification exist and what each one requires, with the normative substance and the cross-reference with the AI Act, NIS2, DORA and the CRA. This page says which calls to the server serve each stop and each degree. The server is the source of what the Manual says; the decisions remain with whoever operates the process.

There is a symmetry in this case: the agents that are part of the process (the one that classifies another agent's level, the one that writes the *threat model*, the one that proposes the mandate, the one that assembles the *eval suite*) consult the server before each decision, so that the decision rests on the Manual.

## Prior requirements {#pré-requisitos}

- MCP installed (see [Installation](../03-instalacao.md)).
- Agent configured by role and level (see [Skills and agents](../04-skills-agentes.md)).
- The [agentic playbook](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-agentic-sdlc) as the reference for the process.

## The entry point: the agentic set {#conjunto-agentic}

To find out which Manual requirements apply to a system with agents, the call is a selection with the `agents` *concern*:

```json
select_sbd_toe_requirements({"risk_level": "L2", "concerns": ["agents"]})
```

The `agents` *concern* activates the `AGN` category (`REQ-AGN-001` to `REQ-AGN-004`) and, by a named rule, the requirements of other categories that deal with agents and AI components, such as `ARC-015`, `THR-008`, `OPS-011` to `OPS-014`, `CIC-011` and part of `DEP-011` to `DEP-014`. Each requirement comes with the `selection_trace` that says why it was included. What is included at each level is in [`sbd://toe/activation-vocabulary`](../06-resources-prompts.md), under the `agents` value.

To read what the Manual says about agents, without a selection for a project, `explain_sbd_toe_topic({"category": "AGN", "risk_level": "L2"})` returns the requirements with their status at each level (`applies_at`, `recommended_at`, `status_at_your_level`). At `L1`, `REQ-AGN-003` and `REQ-AGN-004` are recommended, not required.

## Map by process stop {#mapa-mcp-por-paragem-do-processo}

The stops are those of the playbook. The examples use `L2`.

| Stop | Calls to the server | What they return |
|---|---|---|
| **1. Adoption and level A0–A4** | `select_sbd_toe_requirements` with `concerns: ["agents"]`; `explain_sbd_toe_topic` with `category: "AGN"` | The `REQ-AGN-*` and the rest of the agentic set, with their status at each level |
| **2. Threat modelling** | `get_threat_landscape({"risk_level": "L2", "concerns": ["agents"]})`; `search_sbd_toe_manual` with «playbook agentic threat library» | The applicable threats, paginated, with the controls that address them; the text of the agentic *playbook* in Ch. 03 |
| **3. Architecture** | `resolve_entities({"record_type": "requirement", "filters": {"requirement_id": "ARC-015"}})`; selection with `concerns: ["agents", "architecture"]` | The full text of `ARC-015` and the architecture requirements that accompany it |
| **4. Mandate** | `get_guide_by_role` with the role of whoever approves; `search_sbd_toe_manual` with «conteúdo mínimo do mandate» | The role's practices and decisions, including the lines that delegate approval to a policy; the text of Policy 38 |
| **5. Identity in the pipeline** | `map_sbd_toe_review_scope({"changedFiles": [".github/workflows/agent-runner.yml"], "riskLevel": "L2"})`; selection with `concerns: ["agents", "secrets", "build"]` | The chapters that the pipeline files touch; the identity and secrets requirements |
| **6. Prompts and *skills* as code** | `search_sbd_toe_manual` with «prompts como código skill files»; `resolve_entities` for `IDE-004` | The Ch. 06 text on *prompts* as code; `IDE-004`, for the MCP servers and the *skills* on the developer's workstation |
| **7. AI BOM and supply chain** | `explain_sbd_toe_topic({"category": "DEP", "risk_level": "L2"})`; selection with `concerns: ["supply_chain"]` | `DEP-011` to `DEP-014` and the rest of the category, with their status at each level |
| **8. *Eval suite*** | `get_guide_by_role` with `role: "qa"` and `phase: "test"`; `search_sbd_toe_manual` with «eval suites contínuas para agentes» | The role's testing practices; section C5 of Ch. 10 |
| **9. Release** | `get_guide_by_role` with `phase: "deploy"`; `get_sbd_toe_verification_matrix` with the ids of the set | The release practices; the validation method and the expected evidence for each requirement |
| **10. Telemetry** | `explain_sbd_toe_topic({"category": "OPS", "risk_level": "L2"})` | `OPS-011` to `OPS-014`, with their status at each level (`OPS-014` is only required at `L3`) |
| **11. Review and renewal** | `get_guide_by_role` with `role: "appsec-engineer"` and `phase: "govern"` | The role's review practices |

When a stop asks for content that the served *snapshot* does not have, the agent consults the published Manual instead of inventing (see [content lag](../10-troubleshooting-faq.md#content-lag)).

## Degrees of agentification {#graus-de-agentificacao}

The playbook describes six degrees, from the assistant in the IDE to the factory with no human intervention per change, and the three scales that are not to be confused: the application's risk level (`L1`–`L3`), the autonomy of each agent (A0–A4) and the appetite, that is, where the human is in the change process (AP1–AP3). The server receives only the risk level, in `risk_level`. Autonomy and appetite are declared in the mandate and in the appetite register, which live in the team's repository; the server serves the Manual's rules about them.

| Degree | What the server serves |
|---|---|
| **(i) Assistant in the IDE** and **(ii) chat or CLI that writes files** | Consultation: `explain_sbd_toe_topic`, `search_sbd_toe_manual`; `IDE-004` for the installed MCP servers and *skills* |
| **(iii) Agent opens PRs, human reviews** | The closed set for the task (`select_sbd_toe_requirements`, `prepare_sbd_toe_codegen_context`), the [PR sheet](#ficha-do-pr) and the review of the diff ([PR audit](./auditoria-pr)) |
| **(iv) Agent in the CI/CD** | The same, with the pipeline and infrastructure files in `changed_files`, and the `build`, `deployment` and `iac` *concerns* |
| **(v) Several agents, human at the release** | The same declaration gives the same list to whoever writes and to whoever verifies, who thus work on the same set without copying each other |
| **(vi) Factory with no human intervention per change** | See the next section |

The use case [“A sprint with agents”](./sprint-com-agentes) shows these calls in a concrete story, moment by moment, with the role and level of each agent.

## The factory with no human intervention per change {#fabrica-sem-intervencao}

At AP3, the responsible person approves the criteria and the mandate instead of each change. The server gives that factory an input that can be audited: the same declaration, on the same *snapshot*, always gives the same list, byte for byte; each requirement carries the trace of why it was included; what was left out is declared with the reason (`narrowed_out`, `excluded_by_level`, `recommended_at_level`, `out_of_scope_chapters`); and the citable identifiers form a closed-world set. A promotion criterion can therefore require the PR record to cover the list that the server returns for the declaration recorded in the story, and an auditor can ask the question again and get the same answer.

The server does not do the rest of what AP3 asks for, and this page does not replace it. Classifying changes into the sensitive classes is the pipeline's job. Independent verification, the sample reviewed by a person, the *rollback*, the *kill-switch* and the approval of the criteria belong to the team, the pipeline and whoever answers for the appetite register. The server keeps no state between calls and does not record which agent asked for what.

## PR sheet {#ficha-do-pr}

A PR written by an agent carries a sheet with one line per requirement in the list that the server returned for the task:

| Requirement | Implementation | Test | Status |
|---|---|---|---|
| `ERR-003` | `src/invoices/download.ts`, single response for an invoice that does not exist or belongs to another line | `tests/invoices/err003.test.ts` | Proven by test |
| `LOG-002` | `src/invoices/download.ts`, record of the actor, the invoice and the result | `tests/invoices/log002.test.ts` | Proven by test |
| `…` | | | Missing, with the reason |

The sheet is written by the agent and reviewed at verification. The server provides the identifiers, the full requirement for each one and the justification skeleton (`security_rationale_template` of `prepare`). Every identifier in the sheet must be in the response: an identifier that is not there is not cited.

## Output discipline {#disciplina-de-output}

At each stop, the agent that consults the server:

1. Cites the exact identifier returned (`REQ-AGN-001`, `ARC-015`, `DEP-012`, `OPS-014`), without improvising.
2. Marks the epistemic label (see [Epistemic discipline and anti-patterns](../09-epistemica-anti-patterns.md)): `manual-grounded` for what came from the server, `observed` for what it verified in the repository or the system, `inferred` for the combination of the two, and `not verified` when it has no evidence.
3. Preserves `mandate_ref` in every artefact it generates (pipeline *manifests*, audit events, *eval* reports), so that the audit can reconstruct which agent acted, under which mandate and with what authority.
4. Distinguishes code, tests and evidence (see [Grounded codegen](./codegen-grounded)): tests are evidence, code is not.

## Typical sequence in a session {#sequência-típica-numa-sessão}

For a concrete decision, for example whether an agent can move up from A2 to A3:

1. The `setup_sbd_toe_agent(riskLevel="L2", projectRole="appsec-engineer")` prompt configures the session by role and level.
2. The agent reads `sbd://toe/agent-guide`, once per session.
3. `select_sbd_toe_requirements({"risk_level": "L2", "concerns": ["agents"]})` confirms that `REQ-AGN-002` (classified autonomy level) applies.
4. `search_sbd_toe_manual` with «níveis de autonomia A0 A4 critérios para subir de nível» returns the promotion rule, with a citation.
5. `get_guide_by_role({"risk_level": "L2", "role": "appsec-engineer", "phase": "govern"})` returns the applicable review practices.
6. The agent reads the actual state in the repository: the mandate in force, the *kill-switch* exercises and the *eval suite* results.
7. The agent returns the recommendation to the person who asked, with the identifiers cited (`manual-grounded`), what it verified (`observed`), the conclusion (`inferred`) and what is missing (`not verified`). The decision to move up a level is not the agent's.

## Skill / subagent — Claude Code {#skill--subagent--claude-code}

`.claude/agents/sbd-toe-agentic-sdlc.md`:

```markdown
---
name: sbd-toe-agentic-sdlc
description: Suporta o processo agentic SDLC consultando o MCP SbD-ToE em cada paragem. Não decide; recolhe evidência grounded e propõe a uma pessoa.
tools: Read, Glob, Grep, mcp__sbd-toe__*
---

# Workflow

1. Ler sbd://toe/agent-guide (uma vez por sessão).
2. Identificar a paragem do processo em causa (referência: o playbook
   /sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-agentic-sdlc).
3. Para essa paragem, invocar as chamadas indicadas no «Mapa por paragem».
   O conjunto agentic vem de select_sbd_toe_requirements com concerns ["agents"].
4. Combinar com a leitura do repositório (mandatos, relatórios de eval,
   registos de auditoria), separando manual-grounded de observed.
5. Devolver a uma pessoa:
   - os identificadores do Manual citados (manual-grounded)
   - o estado observado (observed)
   - a inferência sustentada (inferred)
   - o que falta (not verified)
   - a recomendação, com as dúvidas

# Hard rules

- Só se citam identificadores devolvidos pelo servidor.
- Na dúvida, marcar not verified em vez de assumir.
- Em decisões A3/A4, propor e nunca decidir; a escalada ao CISO segue
  a Política 38 §5.3.
- O mandate_ref fica em todos os artefactos produzidos.
```

## Anti-patterns {#anti-patterns}

- ❌ **“The agent consulted the MCP and said yes”** with no identifiers cited: this loses the reason for using the server, which is the verifiable citation.
- ❌ **Not separating `manual-grounded` from `observed`**: what the Manual says and the state of the repository are different facts, and the conclusion that joins them is an inference.
- ❌ **Skipping stops because they are “implicit”**: each stop has its own acceptance criterion, and what is implicit is not evidence.
- ❌ **Moving up an A level on the strength of a chat conversation, without `mandate_ref`**: this violates Policy 38 §5.5, which admits no informal amendments.
- ❌ **Treating the server as the decision-maker**: the server returns what the Manual says; applying it to the concrete case is for whoever operates the process.

## Related {#relacionado}

- [Example: End-to-end Agentic SDLC](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-agentic-sdlc): the Manual playbook of which this page is the twin.
- [A sprint with agents](./sprint-com-agentes): a story followed moment by moment, with the role and level of each agent.
- [Grounded codegen](./codegen-grounded): the citation discipline applied to code generation.
- [Threat modelling](./threat-modeling): stop 2 in detail.
- [Governance bootstrap](./governance-bootstrap): the governance artefacts, including those of the mandate.
- [PR audit](./auditoria-pr): the review of the diff and the verification matrix.
- [Epistemic discipline and anti-patterns](../09-epistemica-anti-patterns.md): the `manual-grounded`, `observed`, `inferred` and `not verified` labels.
