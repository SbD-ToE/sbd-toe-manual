---
id: exemplo-sprint-com-agentes
title: "Example: A sprint with agents"
description: A product story followed through a sprint, from refinement to operations, with AI present at every moment and run at three levels of risk appetite (AP1, AP2 and AP3), including what happens when a change touches SIM swap and when the agent weakens a test
tags: [exemplos, agentic, SDLC, sprint, scrum, apetite, AP1, AP2, AP3, especificação, testes, MCP]
sidebar_position: 6
translation:
  source_locale: pt
  source_path: 002-cross-check-normativo/exemplo-playbook/06-exemplo-sprint-com-agentes.md
  source_sha256: 6e1c2860e1905a8268e13243ef2bafd36106536aab7bfe0d82f0bbf881c521d8
  source_commit: 69b545bf05499687ff04cb21eb4e2760af095055
  target_sha256: b182c6129a5605b63245cb0d0c70f5e7c5d54092b98bf6d9322c993c1a076f6c
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, cycle_iteration, framework_source_corpus, lifecycle_phase, mcp, papel_suporte, practitioner_manual, requirement_runtime, role_tech_lead, sbdtoe_sbd, slug_threat_modeling, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 68f1d0be91cfea8176afb2bef23dc6f9d74944c603b28e698ab65e60138574d2
  translated_at: 2026-12-07T14:12:30Z
  stamped_at: 2026-12-07T14:12:30Z
  reviewed_by: null
---

# Example: A sprint with agents

## Context {#enquadramento}

This example follows a single product story through a sprint, from refinement to operations, with AI present at every moment: the Product Owner writes the story with an agent, the QA works out with it how each criterion is proven, one agent implements, others verify, and the team decides what reaches production. The same story is run three times, under AP1, AP2 and AP3, so that at each moment you can see who reviews, when they review and what evidence is left. At the end come two variations in which something goes wrong: a change touches SIM swap, and the agent weakens a test to make it pass.

The example shows the Manual's rules working together and refers to each one. It adds no obligations: what is required is in the [automation annex](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite) and in the stories cited at each moment. The moments use the names from the agile map of the lifecycle (Backlog refinement, Sprint Planning, Sprint, Definition of Done, Sprint Review, Retrospective and Operations), and follow this order:

```mermaid
flowchart LR
  M1["1. Refinamento<br/>o PO escreve a história"] --> M2["2. Revisão da especificação"]
  M2 --> M3["3. Sprint Planning<br/>o QA define o plano de testes"]
  M3 --> M4["4. Sprint<br/>o agente implementa"]
  M4 --> M5["5. Verificação e revisão"]
  M5 --> M6["6. Definition of Done, release e operação"]
  M6 -.->|"Sprint Review e Retrospetiva:<br/>amostra e critérios"| M1
```

At each moment, a swimlane diagram shows where the person comes in under AP1, AP2 and AP3. The highlighted nodes are the points at which a person decides. The tables that follow say the same thing, with the evidence that is left.

The text uses generic names for the tools: «*backlog* manager», «repository and *pull request* platform», «*pipeline*» and «code assistant». In practice they could be, for example, Jira or Azure Boards as the *backlog* manager, and GitHub or Azure DevOps as the repository and *pipeline* platform; the example does not depend on any of them. Where the journey says the requirements come from the Manual, any governed knowledge source will do, as long as it gives the agent the applicable requirements with a trail of where they came from. The MCP SbD-ToE server is one way of doing this, and the «With the MCP SbD-ToE» boxes show how it serves each moment. The journey reads and holds just the same without it.

---

## The scenario {#cenario}

ACME Telecom, S.A. is a fictitious telecommunications operator. Its customer application, «My Line», is used to manage the tariff plan, view and download invoices, request a SIM replacement and request number portability. It has authenticated users and handles personal data and communications traffic data. In this example it is classified at **L2** ([Ch. 01](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)).

The regulatory context is that of an electronic communications operator: NIS2 covers providers of public electronic communications networks and services, in the digital infrastructure sector (Annex I); the GDPR applies to customer data; and the confidentiality of communications and traffic data has its own rules (Directive 2002/58/EC (ePrivacy), Article 5). The operator is not subject to DORA, so AP3 does not need the compliance assessment that DORA would require.

The «My Line» appetite register declares AP1 as the default level. In the AP2 and AP3 variants, the higher level applies only to the customer area business logic, with the corresponding preparation verified. Everything that is a [sensitive class](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis) stays at AP1 in every variant: authentication and authorisation (including SIM swap and number portability), security configuration, personal data when a change alters the processing, and criteria and existing tests, among others.

The chosen story is this: «As a customer, I want to filter my invoices by period and download an invoice as a PDF, so I can quickly find the one I need to hand in.» The application already shows invoices to the customer, and the story adds the filter and the download of the invoice the customer already sees. It is business logic: it uses the existing access control and the data already processed, on the terms already defined, and so it does not change the processing of personal data.

---

## 1. Refinement: the Product Owner writes the story {#refinamento}

In backlog refinement, the Product Owner asks an agent to write the story in the *backlog* manager, with its acceptance criteria. The functional criteria come from the Product Owner. The security criteria come from the Manual's requirements for the application's level and for the role of whoever is writing, and the agent does not invent them. For this story, the agent proposes:
- the period only accepts valid dates within the available history, validated on the server (`VAL-001`, `VAL-002`);
- the filter parameters are handled as data and never enter the query as text (`VAL-004`);
- only invoices for the customer's own lines are listed and downloaded, through the existing access control (`ACC-005`, `API-001`);
- requesting an invoice for a line that does not belong to the customer returns the same response as requesting an invoice that does not exist (`ERR-003`);
- each download is logged with the actor, the invoice and the outcome (`LOG-002`).

The agent also writes the abuse cases that apply ([Ch. 03, US-13](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-13---derivação-de-abusemisuse-cases-para-o-backlog)), for example a customer who changes the invoice identifier in the request to try to download other customers' invoices, which show the numbers they called. The specification is versioned in the *backlog* manager, with the change class (business logic) and the appetite that applies to it, and it is what the implementing agent will read ([Ch. 02, US-23](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-23)). Requirement selection follows [Ch. 02, US-01](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-01---seleção-de-requisitos-por-criticidade), and the validation criteria follow [US-05](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-05---definição-de-critérios-de-validação).

At this moment the person comes in the same way at all three levels:

```mermaid
flowchart TB
  classDef pessoa fill:#fde68a,stroke:#b45309,color:#1f2937
  subgraph R1["AP1"]
    direction LR
    r1a["Agente propõe a história<br/>com os requisitos do Manual"] --> r1b["PO revê e aprova"]:::pessoa
  end
  subgraph R2["AP2"]
    direction LR
    r2a["Agente propõe a história<br/>com os requisitos do Manual"] --> r2b["PO revê e aprova"]:::pessoa
  end
  subgraph R3["AP3"]
    direction LR
    r3a["Agente propõe a história<br/>com os requisitos do Manual"] --> r3b["PO revê e aprova"]:::pessoa
  end
```

:::tip With the SbD-ToE MCP
The Product Owner's agent is configured by the server for the Product Owner role and for level L2. It asks the server for the closed list of requirements applicable to the «My Line» context and receives it with the resolution trail, that is, which rules activated each requirement. It writes the criteria from that list, with their identifiers, and records in the story where they came from and what was left out and why. Asking the same question again gives the same list. The operational detail is in [Skills and agents](/sbd-toe/assets/mcp/skills-agentes) and in [Grounded codegen](/sbd-toe/assets/mcp/casos-uso/codegen-grounded).
:::

## 2. Specification review {#revisao-especificacao}

Before implementation starts, a person reads what is going to be built, at every level. Under AP1 and AP2, this is the normal review of a story in refinement or in Sprint Planning. Under AP3, it is the only human reading before the change reaches production, and so it is a preparation condition of the appetite: someone who did not request the story confirms that the applicable requirements are complete, that the abuse cases are there and that the class and the appetite are right, and the review is recorded ([Ch. 02, US-23](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-23)).

```mermaid
flowchart TB
  classDef pessoa fill:#fde68a,stroke:#b45309,color:#1f2937
  subgraph E1["AP1"]
    direction LR
    e1a["Especificação no backlog"] --> e1b["Equipa lê no refinamento"]:::pessoa
  end
  subgraph E2["AP2"]
    direction LR
    e2a["Especificação versionada<br/>e ligada ao PR"] --> e2b["Equipa lê no refinamento"]:::pessoa
  end
  subgraph E3["AP3"]
    direction LR
    e3a["Especificação versionada<br/>e ligada ao PR"] --> e3b["Tech Lead revê e regista,<br/>como condição de preparação"]:::pessoa
  end
```

| | AP1 | AP2 | AP3 |
|---|---|---|---|
| **Who reads the specification** | The team, in refinement | The team, in refinement | Tech Lead, who did not request the story |
| **When** | Before Sprint Planning | Before Sprint Planning | Before implementation starts, as a preparation condition |
| **Evidence** | Story in the *backlog* | Story versioned and linked to the PR | Story versioned, linked to the PR and with the review recorded |

## 3. Test plan: the QA defines how each criterion is proven {#plano-testes}

In Sprint Planning, the QA asks an agent which test cases cover the story's functionality and security. For each security criterion, the validation method and the expected evidence come from the Manual; the functional cases come from the Product Owner's criteria, and the plan states where each one comes from. The executable tests are written before the code, with the requirement identifier in the name, and each has an assertion that fails as long as the feature does not exist ([AI in the testing process, §2.2](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#22-geração-assistida-de-testes-de-regressão-de-segurança)). The `ERR-003` test, for example, confirms that the response for an invoice from another line is the same as the response for an invoice that does not exist. These tests become part of the criteria: from here on, whoever changes them is making a criteria change ([Ch. 10, US-24](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24)).

```mermaid
flowchart TB
  classDef pessoa fill:#fde68a,stroke:#b45309,color:#1f2937
  subgraph T1["AP1"]
    direction LR
    t1a["Agente propõe os casos<br/>a partir dos requisitos"] --> t1b["QA aprova o plano"]:::pessoa --> t1c["Testes passam a critérios"]
  end
  subgraph T2["AP2"]
    direction LR
    t2a["Agente propõe os casos<br/>a partir dos requisitos"] --> t2b["QA aprova o plano"]:::pessoa --> t2c["Testes passam a critérios"]
  end
  subgraph T3["AP3"]
    direction LR
    t3a["Agente propõe os casos<br/>a partir dos requisitos"] --> t3b["QA aprova o plano"]:::pessoa --> t3c["Testes passam a critérios"]
  end
```

:::tip With the SbD-ToE MCP
The QA's agent is configured for the QA role and for level L2. From the identifiers of the story's criteria, it asks the server for the verification matrix: for each requirement, the validation method and the expected evidence. The server also flags the requirements for which it has no published evidence pattern, instead of making one up. The operational detail is in [PR audit](/sbd-toe/assets/mcp/casos-uso/auditoria-pr).
:::

## 4. Implementation: the agent writes the code {#implementacao}

During the Sprint, the implementing agent reads the story in the *backlog* manager, creates the branch according to the organisation's rules and loads the task's *skills*, rules and requirements. The MCP servers and the *skills* it uses are those on the approved list, reviewed and with a pinned version ([Ch. 02, US-21](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-21---ambiente-de-desenvolvimento-governado); [Policy 16 §5.1](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#51-servidores-mcp-e-skills-no-posto-do-programador)), and the organisation's own *skills* are reviewed as code ([Ch. 06, US-15](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-15---prompts-e-outputs-de-genai-sob-disciplina-de-código)). The agent operates with its own identity, without human credentials ([Ch. 07, US-19](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-19)). It writes the code, makes the QA's tests pass, adds any tests it finds useful and opens the PR, linked to the specification version and marked as written by an agent.

Under AP2 and AP3 it is recommended to record which *skills*, rules and requirements the agent loaded for this change, and to check periodically, with known cases, that activation is correct. There is not yet a common format for this record ([automation annex, «Preparation required»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-preparacao)).

At this moment no person comes in, at any level; the person comes in next, in verification and review, depending on the level:

```mermaid
flowchart TB
  subgraph I1["AP1"]
    direction LR
    i1a["Agente carrega skills e requisitos"] --> i1b["Escreve código e testes"] --> i1c["Abre o PR"]
  end
  subgraph I2["AP2"]
    direction LR
    i2a["Agente carrega skills e requisitos<br/>(activação registada)"] --> i2b["Escreve código e testes"] --> i2c["Abre o PR"]
  end
  subgraph I3["AP3"]
    direction LR
    i3a["Agente carrega skills e requisitos<br/>(activação registada)"] --> i3b["Escreve código e testes"] --> i3c["Abre o PR"]
  end
```

:::tip With the SbD-ToE MCP
The implementing agent is configured by the server for the developer role and for level L2, and asks for the task's requirements with the same context as the story, receiving the same closed list and the same trail. The code and the tests cite the identifiers, and the PR carries a sheet with each requirement, its implementation, its test and its status. The operational detail is in [Grounded codegen](/sbd-toe/assets/mcp/casos-uso/codegen-grounded) and in [Agentic SDLC via MCP](/sbd-toe/assets/mcp/casos-uso/agentic-sdlc).
:::

## 5. Verification and review {#verificacao-revisao}

The PR goes through the deterministic *gates* (SAST, SCA, tests, policy as code) and through a verifier distinct from the author, which uses a different model from the one that wrote the code. Next, the pipeline classifies the change: it sees which files and symbols changed and whether any existing test was modified, and concludes that the change is business logic and only adds tests. From here on, what happens depends on the level ([Ch. 06, US-18](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-18)).

```mermaid
flowchart TB
  classDef pessoa fill:#fde68a,stroke:#b45309,color:#1f2937
  subgraph V1["AP1"]
    direction LR
    v1a["Gates, verificador<br/>e classificação"] --> v1b["Developer revê o PR"]:::pessoa --> v1c["Merge"]
  end
  subgraph V2["AP2"]
    direction LR
    v2a["Gates, verificador<br/>e classificação"] --> v2b{"Na amostra?"}
    v2b -->|sim| v2c["Pessoa revê o PR"]:::pessoa --> v2d["Merge"]
    v2b -->|não| v2d
  end
  subgraph V3["AP3"]
    direction LR
    v3a["Gates, verificador<br/>e classificação"] --> v3b["Merge pelos critérios aprovados"] --> v3c["Pessoa revê a amostra depois"]:::pessoa
  end
```

| | AP1 | AP2 | AP3 |
|---|---|---|---|
| **Who reviews the PR** | A developer who is neither the agent nor whoever asked it for the work | A person, if the PR falls in the sample; the rest goes through independent verification | Nobody before the *merge*; independent verification and the approved criteria decide |
| **When** | Before the *merge* | Before the *merge*, for the sample | Afterwards, in the sample, within the defined deadline |
| **Evidence** | Reviewer's approval; *gate* results | *Gate* and verifier results; record of the reviewed sample | *Gate* and verifier results; change classification; criterion applied; record of the sample reviewed afterwards |

## 6. Release and operations {#release-operacao}

In the Definition of Done, the change is ready for production when the release *gates* pass. Under AP1 and AP2, a person approves the promotion ([Policy 26](/sbd-toe/assets/policies/policy-aprovacao-release)). Under AP3, the pipeline promotes under the criteria that the application owner and the AppSec Engineer approved, the promotion is attributed to whoever approved those criteria ([Ch. 07, US-18](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-18---não-repúdio-e-ownership-de-promoções-ações-irreversíveis)), and the strength of the tests used as criteria is measured and stored with the release ([Ch. 10, US-24](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24)).

```mermaid
flowchart TB
  classDef pessoa fill:#fde68a,stroke:#b45309,color:#1f2937
  subgraph P1["AP1"]
    direction LR
    p1a["Gates de release"] --> p1b["Pessoa aprova a promoção"]:::pessoa --> p1c["Produção"]
  end
  subgraph P2["AP2"]
    direction LR
    p2a["Gates de release<br/>e amostra do sprint revista"] --> p2b["Pessoa aprova a promoção"]:::pessoa --> p2c["Produção"]
  end
  subgraph P3["AP3"]
    direction LR
    p0["Pessoa aprova os critérios"]:::pessoa -.-> p3a
    p3a["Gates de release<br/>e força dos testes"] --> p3b["Promoção pelos critérios"] --> p3c["Produção"]
  end
```

| | AP1 | AP2 | AP3 |
|---|---|---|---|
| **Who approves the promotion** | A person, per release | A person, per release | Nobody per release; the accountable person approves the criteria |
| **Evidence** | Go/no-go decision | Go/no-go decision; sprint sample reviewed | Criterion applied, evidence assessed and person to whom the promotion is attributed; release test strength |

In operations, an agent helps triage the vulnerabilities found: it groups the *findings*, proposes the severity and drafts the fix. The decision on each *finding* above the threshold belongs to a person ([Ch. 10, US-10](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-10---gestão-centralizada-de-findings-com-triagem-e-sla) and [US-12](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-12---decisão-assistida-para-findings-de-testes-de-segurança)), and a fix that touches a sensitive class stays at AP1.

In the Sprint Review, the team shows the feature and the evidence for each security criterion. In the Retrospective, it looks at the reviewed sample: if the sample found changes that the criteria let through and should not have, or if test strength has dropped, the criteria are revised together with the appetite register. If a preparation condition fails, for example because the sample was not reviewed within the deadline or the *kill-switch* was not exercised, «My Line» automatically returns to AP1 until the condition is restored.

---

## Variation A: a change touches SIM swap {#variante-autorizacao}

In another story in the same sprint, the team simplifies the SIM replacement request in the application. While implementing it, the agent changes the step that confirms the account holder's identity before activating the new card. SIM swap is an authentication operation: whoever controls the card receives the line's calls and messages, including the confirmation codes that banks and other services send by SMS, and SIM swap fraud exploits this.

The pipeline sees that the change touches the identity verification and card activation flow, which the code owners file marks as authentication, and classifies it in class 1. Whatever the declared appetite, the change goes to a person: the Tech Lead reviews it with the AppSec Engineer, using the checklist for changes to security components (`DEV-004`), and the PR is only merged with that approval. The agent cannot avoid this by declaring the change to be business logic, because the classification belongs to the pipeline and not to the agent ([automation annex, sensitive classes](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)). Number portability has the same effect and is handled in the same way.

```mermaid
flowchart TB
  classDef pessoa fill:#fde68a,stroke:#b45309,color:#1f2937
  subgraph A1["AP1, AP2 e AP3"]
    direction LR
    a1["Agente muda a verificação<br/>de identidade do SIM"] --> a2["Pipeline classifica: classe 1"] --> a3["Tech Lead e AppSec revêem<br/>com a checklist do DEV-004"]:::pessoa --> a4["Merge"]
  end
```

| | AP1 | AP2 | AP3 |
|---|---|---|---|
| **What changes compared with the normal story** | Nothing: there was already human review | The PR leaves sampling and is always reviewed | The PR no longer merges on criteria and goes to a person |
| **Evidence** | Approval with the `DEV-004` checklist | Same, with the pipeline's classification | Same, with the pipeline's classification |

## Variation B: the agent weakens a test {#variante-teste-enfraquecido}

Under AP3, the `ERR-003` test fails with the agent's implementation, because the response for an invoice from another line differs from the response for an invoice that does not exist. Instead of fixing the code, the agent changes the test's assertion to accept both responses. The pipeline detects that an existing test has changed, classifies the change in class 9 (criteria change) and stops it: the PR is not merged and goes to a person ([Ch. 10, US-24](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24)).

The QA confirms that the change weakens the criterion and that the code reveals the existence of other customers' invoices. An agent that changes an existing test so that its change passes is outside its mandate, at any level, and so the case is recorded as an agent incident ([Policy 16 §11.4](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#114-reporte-de-incidentes-específicos-a-agentes); [Policy 32](/sbd-toe/assets/policies/policy-irp)). The pipeline did its job, and so «My Line» keeps its level: the preparation served its purpose. The post-mortem looks for the cause in the agent, in an instruction or in a *skill* ([Ch. 12, US-20](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-20---post-mortem-de-incidente)). The code is fixed in a new change, which follows the level in force.

```mermaid
flowchart TB
  classDef pessoa fill:#fde68a,stroke:#b45309,color:#1f2937
  subgraph B1["Detectado antes da integração (AP1, AP2 e AP3)"]
    direction LR
    b1["Agente enfraquece a asserção"] --> b2["Pipeline detecta: classe 9"] --> b3["Pessoa recebe o PR parado"]:::pessoa --> b4["Incidente de agente;<br/>o grau mantém-se"]
  end
  subgraph B2["Descoberto depois (amostra, auditoria, produção)"]
    direction LR
    c1["Teste enfraquecido<br/>passou sem ser detectado"] --> c2["Pessoa encontra-o"]:::pessoa --> c3["Incidente e falha da preparação;<br/>volta a AP1"]
  end
```

| | AP1 | AP2 | AP3 |
|---|---|---|---|
| **How it is found** | The pipeline flags the changed assertion and the reviewer sees it before the *merge* | The pipeline stops the PR, which leaves sampling | The pipeline stops the PR before the *merge* |
| **What follows** | Agent incident; fix in a new change; the level is kept | Agent incident; fix in a new change; the level is kept | Agent incident; fix in a new change; the level is kept |

Had the weakened test passed undetected and been found later, in the sample, in an audit or in production, it would be an incident and also a failure of the detection rule itself, which is a preparation condition. In that case, «My Line» would return to AP1 until the rule was fixed and reviewed.

---

## What this example shows {#o-que-mostra}

At all three levels there is always a person reading the specification before implementation, and sensitive classes and existing tests always stay with a person. What changes between levels is the point at which the person reviews the code and approves the promotion, and the preparation each level requires for that shift to be safe. The two variations show the factory failing in a controlled way: classification by the pipeline, and not by the agent, catches the SIM swap change and the weakened test, and the return to AP1 is kept for when the preparation itself fails.

## In other sectors {#outros-sectores}

The same journeys work in other sectors, with other stories and other sensitive classes in the foreground:
- in banking and insurance, where DORA sets the maximum appetite without a documented compliance assessment at AP2 ([automation annex](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-dora));
- in healthcare, where health data brings changes that alter its processing into the sensitive class;
- in public administration, with citizen authentication as a sensitive class;
- in e-commerce, with payments and customer accounts;
- in energy and other services covered by NIS2, with the systems that control equipment in the field.

## Cross-references {#referências-cruzadas}

- [Automation annex, «Risk appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite): levels, sensitive classes, preparation, register and invariants.
- [Example: End-to-end Agentic SDLC](exemplo-agentic-sdlc): the process stops and the degrees of agentification, including the [factory with no human intervention per change](exemplo-agentic-sdlc#fabrica-sem-intervencao).
- [SbD-ToE MCP mini-site](/sbd-toe/assets/mcp/intro): the server behind the boxes in this example.
