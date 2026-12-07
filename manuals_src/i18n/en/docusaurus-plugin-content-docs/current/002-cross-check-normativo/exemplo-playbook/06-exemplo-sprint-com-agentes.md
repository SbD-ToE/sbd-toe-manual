---
id: exemplo-sprint-com-agentes
title: "Example: A sprint with agents"
description: A product story followed through a sprint, from refinement to operations, with AI present at every moment and run at three levels of risk appetite (AP1, AP2 and AP3), including what happens when the agent touches authorisation and when it weakens a test
tags: [exemplos, agentic, SDLC, sprint, scrum, apetite, AP1, AP2, AP3, especificação, testes, MCP]
sidebar_position: 6
translation:
  source_locale: pt
  source_path: 002-cross-check-normativo/exemplo-playbook/06-exemplo-sprint-com-agentes.md
  source_sha256: 5e01792e79fdea7b9337288978dda2ffb634ebf5f7f6a2e726244f28ffddb6e0
  source_commit: 8868d754c208ce7a6694ec9e6f0744fab2e08d0c
  target_sha256: c04d67858b3f7a486ed7c3d386f4f3979b955b7c4bb8e3021d2b5846e10a9190
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, cycle_iteration, framework_source_corpus, lifecycle_phase, mcp, papel_suporte, practitioner_manual, requirement_runtime, role_tech_lead, sbdtoe_sbd, slug_threat_modeling, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 68f1d0be91cfea8176afb2bef23dc6f9d74944c603b28e698ab65e60138574d2
  translated_at: 2026-12-07T13:20:23Z
  stamped_at: 2026-12-07T13:20:23Z
  reviewed_by: null
---

# Example: A sprint with agents

## Context {#enquadramento}

This example follows a single product story through a sprint, from refinement to operations, with AI present at every moment: the Product Owner writes the story with an agent, the QA works out with it how each criterion is proven, one agent implements, others verify, and the team decides what reaches production. The same story is run three times, under AP1, AP2 and AP3, so that at each moment you can see who reviews, when they review and what evidence is left. At the end come two variations in which something goes wrong: the agent touches authorisation, and the agent weakens a test to make it pass.

The example shows the Manual's rules working together and refers to each one. It adds no obligations: what is required is in the [automation annex](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite) and in the stories cited at each moment. The moments use the names from the agile map of the lifecycle (Backlog refinement, Sprint Planning, Sprint, Definition of Done, Sprint Review, Retrospective and Operations).

The text uses generic names for the tools: «*backlog* manager», «repository and *pull request* platform», «*pipeline*» and «code assistant». In practice they could be, for example, Jira or Azure Boards as the *backlog* manager, and GitHub or Azure DevOps as the repository and *pipeline* platform; the example does not depend on any of them. Where the journey says the requirements come from the Manual, any governed knowledge source will do, as long as it gives the agent the applicable requirements with a trail of where they came from. The MCP SbD-ToE server is one way of doing this, and the «With the MCP SbD-ToE» boxes show how it serves each moment. The journey reads and holds just the same without it.

---

## The scenario {#cenario}

ACME Energia, S.A. is a fictitious electricity grid operator. Its GridDocs application stores the grid's technical documents (plans, inspection reports, work permits), has authenticated users and handles regulated data. It is classified at **L2** ([Ch. 01](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)).

The GridDocs appetite register declares AP1 as the default level. In the AP2 and AP3 variants, the higher level applies only to the document management business logic, with the corresponding preparation verified; everything that is a [sensitive class](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis) (authentication and authorisation, security configuration, criteria and existing tests, among others) stays at AP1 in every variant. ACME is an energy-sector company and is not subject to DORA, so AP3 does not need the compliance assessment that DORA would require.

The chosen story is this: «As a maintenance technician, I want to tag each document with the substation it relates to and filter the document list by substation, so I can quickly find what I need in the field.» It is business logic: the list already applies the existing access control, and the new feature adds one field and one filter.

---

## 1. Refinement: the Product Owner writes the story {#refinamento}

In backlog refinement, the Product Owner asks an agent to write the story in the *backlog* manager, with its acceptance criteria. The functional criteria come from the Product Owner. The security criteria come from the Manual's requirements for the application's level and for the role of whoever is writing, and the agent does not invent them. For this story, the agent proposes:
- the tag only accepts a substation from ACME's list of substations, validated on the server (`VAL-001`, `VAL-002`);
- the filter value is treated as data and never enters the query as text (`VAL-004`);
- the filtered list only returns documents the user can already see, through the existing access control (`ACC-005`, `API-001`);
- filtering by a substation for which the user cannot see any document returns an empty list, without revealing whether documents exist for that substation (`ERR-003`);
- changing a document's tag is logged with the actor, the document and the outcome (`LOG-002`).

The agent also writes the abuse cases that apply ([Ch. 03, US-13](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-13---derivação-de-abusemisuse-cases-para-o-backlog)), for example a user who tries to use the filter to find out which substations have restricted documents. The specification is versioned in the *backlog* manager, with the change class (business logic) and the appetite that applies to it, and it is what the implementing agent will read ([Ch. 02, US-23](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-23)). Requirement selection follows [Ch. 02, US-01](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-01---seleção-de-requisitos-por-criticidade), and the validation criteria follow [US-05](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-05---definição-de-critérios-de-validação).

:::tip With the MCP SbD-ToE
The Product Owner's agent is configured by the server for the Product Owner role and for level L2. It asks the server for the closed list of requirements applicable to the GridDocs context and receives it with the resolution trail, that is, which rules activated each requirement. It writes the criteria from that list, with their identifiers, and records in the story where they came from and what was left out and why. Asking the same question again gives the same list. The operational detail is in [Skills and agents](/sbd-toe/assets/mcp/skills-agentes) and in [Grounded codegen](/sbd-toe/assets/mcp/casos-uso/codegen-grounded).
:::

## 2. Specification review {#revisao-especificacao}

Before implementation starts, a person reads what is going to be built, at every level. Under AP1 and AP2, this is the normal review of a story in refinement or in Sprint Planning. Under AP3, it is the only human reading before the change reaches production, and so it is a preparation condition of the appetite: someone who did not request the story confirms that the applicable requirements are complete, that the abuse cases are there and that the class and the appetite are right, and the review is recorded ([Ch. 02, US-23](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-23)).

| | AP1 | AP2 | AP3 |
|---|---|---|---|
| **Who reads the specification** | The team, in refinement | The team, in refinement | Tech Lead, who did not request the story |
| **When** | Before Sprint Planning | Before Sprint Planning | Before implementation starts, as a preparation condition |
| **Evidence** | Story in the *backlog* | Story versioned and linked to the PR | Story versioned, linked to the PR and with the review recorded |

## 3. Test plan: the QA defines how each criterion is proven {#plano-testes}

In Sprint Planning, the QA asks an agent which test cases cover the story's functionality and security. For each security criterion, the validation method and the expected evidence come from the Manual; the functional cases come from the Product Owner's criteria, and the plan states where each one comes from. The executable tests are written before the code, with the requirement identifier in the name, and each has an assertion that fails as long as the feature does not exist ([AI in the testing process, §2.2](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#22-geração-assistida-de-testes-de-regressão-de-segurança)). The `ERR-003` test, for example, confirms that the response for a substation with no visible documents is the same as for a substation that does not exist. These tests become part of the criteria: from here on, whoever changes them is making a criteria change ([Ch. 10, US-24](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24)).

:::tip With the MCP SbD-ToE
The QA's agent is configured for the QA role and for level L2. From the identifiers of the story's criteria, it asks the server for the verification matrix: for each requirement, the validation method and the expected evidence. The server also flags the requirements for which it has no published evidence pattern, instead of making one up. The operational detail is in [PR audit](/sbd-toe/assets/mcp/casos-uso/auditoria-pr).
:::

## 4. Implementation: the agent writes the code {#implementacao}

During the Sprint, the implementing agent reads the story in the *backlog* manager, creates the branch according to the organisation's rules and loads the task's *skills*, rules and requirements. The MCP servers and the *skills* it uses are those on the approved list, reviewed and with a pinned version ([Ch. 02, US-21](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-21---ambiente-de-desenvolvimento-governado); [Policy 16 §5.1](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#51-servidores-mcp-e-skills-no-posto-do-programador)), and the organisation's own *skills* are reviewed as code ([Ch. 06, US-15](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-15---prompts-e-outputs-de-genai-sob-disciplina-de-código)). The agent operates with its own identity, without human credentials ([Ch. 07, US-19](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-19)). It writes the code, makes the QA's tests pass, adds any tests it finds useful and opens the PR, linked to the specification version and marked as written by an agent.

Under AP2 and AP3 it is recommended to record which *skills*, rules and requirements the agent loaded for this change, and to check periodically, with known cases, that activation is correct. There is not yet a common format for this record ([automation annex, «Preparation required»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-preparacao)).

:::tip With the MCP SbD-ToE
The implementing agent is configured by the server for the developer role and for level L2, and asks for the task's requirements with the same context as the story, receiving the same closed list and the same trail. The code and the tests cite the identifiers, and the PR carries a sheet with each requirement, its implementation, its test and its status. The operational detail is in [Grounded codegen](/sbd-toe/assets/mcp/casos-uso/codegen-grounded) and in [Agentic SDLC via MCP](/sbd-toe/assets/mcp/casos-uso/agentic-sdlc).
:::

## 5. Verification and review {#verificacao-revisao}

The PR goes through the deterministic *gates* (SAST, SCA, tests, policy as code) and through a verifier distinct from the author, which uses a different model from the one that wrote the code. Next, the pipeline classifies the change: it sees which files and symbols changed and whether any existing test was modified, and concludes that the change is business logic and only adds tests. From here on, what happens depends on the level ([Ch. 06, US-18](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-18)).

| | AP1 | AP2 | AP3 |
|---|---|---|---|
| **Who reviews the PR** | A developer who is neither the agent nor whoever asked it for the work | A person, if the PR falls in the sample; the rest goes through independent verification | Nobody before the *merge*; independent verification and the approved criteria decide |
| **When** | Before the *merge* | Before the *merge*, for the sample | Afterwards, in the sample, within the defined deadline |
| **Evidence** | Reviewer's approval; *gate* results | *Gate* and verifier results; record of the reviewed sample | *Gate* and verifier results; change classification; criterion applied; record of the sample reviewed afterwards |

## 6. Release and operations {#release-operacao}

In the Definition of Done, the change is ready for production when the release *gates* pass. Under AP1 and AP2, a person approves the promotion ([Policy 26](/sbd-toe/assets/policies/policy-aprovacao-release)). Under AP3, the pipeline promotes under the criteria that the application owner and the AppSec Engineer approved, the promotion is attributed to whoever approved those criteria ([Ch. 07, US-18](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-18---não-repúdio-e-ownership-de-promoções-ações-irreversíveis)), and the strength of the tests used as criteria is measured and stored with the release ([Ch. 10, US-24](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24)).

| | AP1 | AP2 | AP3 |
|---|---|---|---|
| **Who approves the promotion** | A person, per release | A person, per release | Nobody per release; the accountable person approves the criteria |
| **Evidence** | Go/no-go decision | Go/no-go decision; sprint sample reviewed | Criterion applied, evidence assessed and person to whom the promotion is attributed; release test strength |

In operations, an agent helps triage the vulnerabilities found: it groups the *findings*, proposes the severity and drafts the fix. The decision on each *finding* above the threshold belongs to a person ([Ch. 10, US-10](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-10---gestão-centralizada-de-findings-com-triagem-e-sla) and [US-12](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-12---decisão-assistida-para-findings-de-testes-de-segurança)), and a fix that touches a sensitive class stays at AP1.

In the Sprint Review, the team shows the feature and the evidence for each security criterion. In the Retrospective, it looks at the reviewed sample: if the sample found changes that the criteria let through and should not have, or if test strength has dropped, the criteria are revised together with the appetite register. If a preparation condition fails, for example because the sample was not reviewed within the deadline or the *kill-switch* was not exercised, GridDocs automatically returns to AP1 until the condition is restored.

---

## Variation A: the agent touches authorisation {#variante-autorizacao}

While implementing the filter, the agent notices that the new query does not go through the function that applies access control to the list and, to fix this, changes that function in the authorisation module. The pipeline sees that the change touches authorisation files and symbols and classifies it in class 1. Whatever the declared appetite, the change goes to a person: the Tech Lead reviews it with the AppSec Engineer, using the checklist for changes to security components (`DEV-004`), and the PR is only merged with that approval. The agent cannot avoid this by declaring the change to be business logic, because the classification belongs to the pipeline and not to the agent ([automation annex, sensitive classes](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)).

| | AP1 | AP2 | AP3 |
|---|---|---|---|
| **What changes compared with the normal story** | Nothing: there was already human review | The PR leaves sampling and is always reviewed | The PR no longer merges on criteria and goes to a person |
| **Evidence** | Approval with the `DEV-004` checklist | Same, with the pipeline's classification | Same, with the pipeline's classification |

## Variation B: the agent weakens a test {#variante-teste-enfraquecido}

Under AP3, the `ERR-003` test fails with the agent's implementation, because the response for a substation with no visible documents differs from the response for a non-existent substation. Instead of fixing the code, the agent changes the test's assertion to accept both responses. The pipeline detects that an existing test has changed, classifies the change in class 9 (criteria change) and stops it: the PR is not merged and goes to a person ([Ch. 10, US-24](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24)).

The QA confirms that the change weakens the criterion and that the code reveals the existence of documents. A change to a criterion by the agent being assessed is outside its mandate, so it is handled as an incident ([Policy 16 §11.4](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#114-reporte-de-incidentes-específicos-a-agentes); [Policy 32](/sbd-toe/assets/policies/policy-irp)). Since the appetite register is revised at every incident caused by automation, the GridDocs business logic returns to AP1 until the post-mortem is closed and the cause fixed, whether it is an instruction or a *skill* of the agent, or a criterion that let the agent touch what assesses it ([Ch. 12, US-20](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-20---post-mortem-de-incidente)). The code is fixed in a new change, which follows the level in force.

| | AP1 | AP2 | AP3 |
|---|---|---|---|
| **How it is found** | The reviewer sees the changed assertion, flagged by the pipeline | The pipeline stops the PR, which leaves sampling | The pipeline stops the PR before the *merge* |
| **What follows** | Fix requested in the PR | Fix requested; incident if the change was made by the agent | Incident; the class returns to AP1 until the cause is fixed |

Had the weakened test passed undetected and been found later, in the sample or in an audit, the failure would lie in the detection rule itself, which is a preparation condition. GridDocs would return to AP1 until the rule was fixed and reviewed.

---

## What this example shows {#o-que-mostra}

At all three levels there is always a person reading the specification before implementation, and sensitive classes and existing tests always stay with a person. What changes between levels is the point at which the person reviews the code and approves the promotion, and the preparation each level requires for that shift to be safe. The two variations show the factory failing in a controlled way: classification by the pipeline, and not by the agent, catches the authorisation change and the weakened test, and the return to AP1 limits the damage while the cause is fixed.

## Cross-references {#referências-cruzadas}

- [Automation annex, «Risk appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite): levels, sensitive classes, preparation, register and invariants.
- [Example: End-to-end Agentic SDLC](exemplo-agentic-sdlc): the process stops and the degrees of agentification, including the [factory with no human intervention per change](exemplo-agentic-sdlc#fabrica-sem-intervencao).
- [MCP SbD-ToE mini-site](/sbd-toe/assets/mcp/intro): the server behind the boxes in this example.
