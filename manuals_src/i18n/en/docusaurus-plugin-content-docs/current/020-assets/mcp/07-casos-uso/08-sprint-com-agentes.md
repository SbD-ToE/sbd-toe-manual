---
id: sprint-com-agentes
title: A sprint with agents
description: Which tools of the SbD-ToE MCP serve each moment of the sprint in the playbook «A sprint with agents» (ACME Telecom, «My Line» application, L2), with each agent's role and level, from refinement to operations, and in the two variations in which something goes wrong.
sidebar_label: A sprint with agents
sidebar_position: 8
tags:
  - mcp
  - casos-uso
  - agentic
  - sprint
  - apetite
  - especificação
  - testes
translation:
  source_locale: pt
  source_path: 020-assets/mcp/07-casos-uso/08-sprint-com-agentes.md
  source_sha256: ad3e5969350c7be1a632302147863f1ec4b7fb73df5bad807afcc2d92e519dac
  source_commit: a68e9267425db2a7d83a2baea7d7cb3171cad7f9
  target_sha256: 8a08c9588ceed5430438848e0b7cdcf0c0f3c30caf497a2279f54bced97b7ebb
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, chapter_role, deterministic, discipline, eu_startups, framework_source_corpus, lifecycle_phase, mcp, open_closed_world, papel_suporte, practitioner_manual, requirement_runtime, role_tech_lead, sbdtoe_sbd, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: a52382b0408941f549fc7a7e0a9cd8f4aca255a1dd4e985d8280ce40c192e6b9
  translated_at: 2026-12-07T20:35:34Z
  stamped_at: 2026-12-07T20:35:34Z
  reviewed_by: null
---

# Use case — A sprint with agents

This use case is the operational twin of the playbook [«A sprint with agents»](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-sprint-com-agentes). The playbook follows an ACME Telecom product story through a sprint and says what happens at each moment, under AP1, AP2 and AP3. This page says which calls to the server serve each of those moments, with which role and at which level. The process rules, the tables by level and the reasons stay in the playbook; this page covers only what the server does.

The calls below were run against the server with the *snapshot* that `sbd://toe/version` declares. The identifiers cited (`VAL-001`, `ERR-003`, `DEV-004`, …) are those of the playbook, and all of them come from these responses.

## Scenario {#cenario}

The «My Line» customer application is classified at `L2`. It has authenticated users and handles personal data. The story is «As a customer, I want to filter my invoices by period and download an invoice as a PDF». The declaration the team makes to the server for this story is the following, and it is the same at every moment:

```json
{
  "risk_level": "L2",
  "exposure": "authenticated",
  "data_sensitivity": "personal",
  "concerns": ["validation", "api", "logging"],
  "task": "Filtrar faturas por período e descarregar a fatura em PDF (Minha Linha)"
}
```

The server does not infer this declaration from the story. The team writes it, from the application's classification and from what the story touches, using the values of the closed vocabulary in [`sbd://toe/activation-vocabulary`](../06-resources-prompts.md). The `task` is recorded as context and does not change the selection.

## Configuring each agent by role and level {#configurar-agentes}

Each agent in the sprint is configured for its role and for `L2` in the same way: through the `setup_sbd_toe_agent(riskLevel="L2", projectRole="<papel>")` prompt at the start of the session, or through a *skill* generated once with `generate_sbd_toe_skill(role="<papel>", risk_level="L2", format="skill")` and stored in the repository. The roles used in this sprint are `product-owner`, `tech-lead`, `qa`, `developer`, `appsec-engineer` and `devops-sre`. The detail is in [Skills and agents](../04-skills-agentes.md).

## 1. Refinement — the Product Owner's agent {#refinamento}

The Product Owner's agent asks for the closed list of applicable requirements with the declaration above:

```json
select_sbd_toe_requirements({
  "risk_level": "L2", "exposure": "authenticated", "data_sensitivity": "personal",
  "concerns": ["validation", "api", "logging"],
  "task": "Filtrar faturas por período e descarregar a fatura em PDF (Minha Linha)"
})
```

The response carries in `selection.selected` the requirements that apply, and among them are the seven that the playbook puts in the criteria: `VAL-001`, `VAL-002`, `VAL-004`, `ACC-005`, `API-001`, `ERR-003` and `LOG-002`. Each requirement comes with its `selection_trace`, the resolution trace: which declaration activated it and why. `ERR-003`, for example, comes in through the Ch. 02 baseline at `L2`, with the `ERR` category activated by the `validation` *concern*. What was left out is also declared, each part with its reason: `narrowed_out` (eligible but not activated), `excluded_by_level` (not applicable at `L2`), `recommended_at_level` (recommended, but not required, at this level) and `out_of_scope_chapters`.

The agent writes the criteria from this list, with the identifiers, and records in the story the declaration it used. This is what lets the next moment ask the same question again.

## 2. Specification review — Tech Lead {#revisao-especificacao}

Whoever reviews the specification repeats the call with the declaration recorded in the story. The response is the same, byte for byte: the server is deterministic over the same *snapshot*, and the `task` does not enter the selection. If the story's criteria do not match `selected`, the difference lies in the declaration or in the criteria, and not in a different response from the server.

To confirm that nothing applicable was forgotten, the reviewer reads the parts that were left out and their reasons, in the same response. To find out where a requirement comes from in the Manual, `trace_sbd_toe_requirement_sources({"requirement_ids": ["ERR-003", "LOG-002"]})` returns the source anchors of each one.

The change class and the appetite that applies to it do not come from the server. They are team decisions, recorded in the specification according to the [automation annex](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite).

## 3. Test plan — the QA's agent {#plano-testes}

The QA's agent asks for the verification matrix for the identifiers of the criteria:

```json
get_sbd_toe_verification_matrix({
  "risk_level": "L2",
  "requirement_ids": ["VAL-001", "VAL-002", "VAL-004", "ACC-005", "API-001", "ERR-003", "LOG-002"]
})
```

Each row of `rows` carries, for one requirement, the evidence pattern (`evidence_pattern_id`), the control it links to, the validation method (`validation_method`) and the expected evidence (`expected_evidence`). For `ACC-005`, for example, the method is to test the *endpoints* without authentication and without authorisation and confirm the rejection with the appropriate code. The server does not invent a method when it does not have one: an identifier it does not know comes in `unknown_requirement_ids`, and requirements without a published evidence pattern are counted in `coverage_gaps.requirements_without_evidence_pattern`, with a sample. For these seven, `unknown_requirement_ids` is empty and the count is zero.

The plan states where each test case comes from: the security cases from this matrix; the functional ones from the Product Owner's criteria. The application's full matrix, without `requirement_ids`, is paginated (`offset`, `limit`). The detail is in [PR audit](./auditoria-pr#matriz-de-verificacao).

## 4. Implementation — the implementing agent {#implementacao}

The implementing agent, configured as `developer` at `L2`, asks for the task context with the same declaration:

```json
prepare_sbd_toe_codegen_context({
  "risk_level": "L2", "exposure": "authenticated", "data_sensitivity": "personal",
  "concerns": ["validation", "api", "logging"],
  "task": "Filtrar faturas por período e descarregar a fatura em PDF (Minha Linha)",
  "mode": "codegen", "detail": "lista"
})
```

With this declaration, the set does not fit at the `lista` level, and the response is `needs_decomposition`, with executable batches in `requirement_ceiling.batches`. Once the batches are run, the union of their requirements is exactly the list the Product Owner received at moment 1, with nothing missing and nothing extra. With `"detail": "full"`, the same call returns `ready_for_codegen` with the whole set at once. In either case, the citable identifiers form a closed-world set: the code, the tests and the PR cite only identifiers that the response returned.

The PR carries a sheet with one line per requirement: the identifier, where the implementation is, which test proves it and the status (implemented, proven by a test, or missing with the reason). The server provides the identifiers and the justification skeleton (`security_rationale_template`); the record is written by the agent and reviewed at the next moment. The detail is in [Grounded codegen](./codegen-grounded) and in [Agentic SDLC via MCP](./agentic-sdlc#ficha-do-pr).

The server does not record which *skills*, rules and requirements the agent loaded. That record, recommended under AP2 and AP3, belongs to the team, and the Manual does not yet set a format for it.

## 5. Verification and review {#verificacao-revisao}

Whoever reviews the PR, or the verifier distinct from the author, maps the changed files to the Manual's chapters:

```json
map_sbd_toe_review_scope({
  "changedFiles": ["src/invoices/filter.ts", "src/invoices/download.ts"],
  "riskLevel": "L2"
})
```

and can ask for the review context with the story's declaration and the same files, using `prepare_sbd_toe_codegen_context` with `"mode": "review"` and `"changed_files"`. The PR sheet is checked against the list from moment 1: each requirement must be there, with implementation and test, or with the reason it is missing.

The classification of the change, that is, whether it touches a sensitive class and whether it changes existing tests, is done by the pipeline, and not by the server or by the agent's declaration. The server says which requirements apply to what changed; the pipeline decides the class.

## 6. Release and operations {#release-operacao}

In the Definition of Done, `get_guide_by_role({"risk_level": "L2"})` shows who decides what. `decision_involvements.delegated_lines` carries the Manual's lines that refer approval to the authority of a policy, with the authority cited (`cited_authority`): release approval follows Policy 26 §4.1. Each line separates the roles the source asserts, by level (`roles_asserted_by_level`), from those it only names (`roles_not_asserted`). In the Ch. 10 *go/no-go*, the Product Owner is named and not asserted. With `role`, the `this_role` field says where that role stands.

In operations, the vulnerability triage agent works with the AppSec Engineer. Centralised *findings* management with triage and SLA (10-US-10) has no published assignments and comes in `stories_without_assignments`, with the roles it names. Assisted decision on *findings* (10-US-12) comes in the assignments of the AppSec Engineer and of DevOps/SRE, in `get_guide_by_role` with the role and the phase.

## Variation A — a change touches SIM swap {#variante-autorizacao}

When the agent changes the identity verification step before activating the new card, the declaration for that change includes the `auth` *concern* and the files that changed:

```json
select_sbd_toe_requirements({
  "risk_level": "L2", "exposure": "authenticated", "data_sensitivity": "personal",
  "concerns": ["auth"],
  "changed_files": ["src/sim/second-copy/identity-check.ts"]
})
```

The selection returns `DEV-004`, the review with a security *checklist* of changes to authentication, authorisation or sensitive data components, which the playbook asks of the Tech Lead and the AppSec Engineer. That the change is class 1 and always goes to a person, whatever the appetite, is the pipeline's decision. The server provides the requirements for that review.

## Variation B — the agent weakens a test {#variante-teste-enfraquecido}

The rule is in 10-US-24, «Criteria an agent cannot get around», which `resolve_entities({"record_type": "user_story", "filters": {"id": "10-testes-seguranca-us-24"}})` returns with its BDD criteria. It is assigned to the QA and to DevOps/SRE, and appears in `get_guide_by_role({"risk_level": "L2", "role": "qa", "phase": "build"})`. A `search_sbd_toe_manual` search with the question «What happens when an agent changes, skips or weakens an existing test?» returns the same story first, with a citation.

Detecting that an existing test has changed is the pipeline's job. The server sees neither the repository nor the PR; it says what the Manual requires when that happens.

## What the server does not do in this sprint {#o-que-nao-faz}

- It does not decide the story's declaration, the change class or the appetite. It provides the Manual's requirements and rules; the decisions belong to the team and to the pipeline.
- It keeps no state between calls: the same declaration gives the same response, and it is the story, in the *backlog* manager, that keeps the declaration and the list.
- It does not record what each agent loaded, nor the reviews carried out.

## Related {#relacionado}

- [Example: A sprint with agents](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-sprint-com-agentes): the Manual playbook of which this page is the twin.
- [Agentic SDLC via MCP](./agentic-sdlc): the process stops, the degrees of agentification and the PR sheet.
- [Grounded codegen](./codegen-grounded): the states of `prepare` and the citation discipline.
- [PR audit](./auditoria-pr): the diff review and the verification matrix.
- [Skills and agents](../04-skills-agentes.md): how to configure each agent by role and level.
