---
id: intro
title: Foundations of the Technical Manual
sidebar_label: Introduction
description: Conceptual foundations of SbD-ToE, structure of the manual, roles, governance and mandatory baseline
tags: [fundamentos, introducao, manual, estrutura, roles, baseline, governanca]
sidebar_position: 0
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/intro.md
  source_sha256: c8505d1080aee6fe30f9a0ab1412b1b6b0986b1a960f10dc380a659a24c7de4e
  source_commit: 69b545bf05499687ff04cb21eb4e2760af095055
  target_sha256: ac821dd176f17b3e4804be093a37bc361a238befcbf0b1b95d92d313747a8c22
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, chapter_role, como_fazer, cycle_iteration, deterministic, eu_ai_system, eu_ai_training_data, instrument, lifecycle_phase, mcp, practitioner_manual, prescriptive, role_procurement, sbdtoe_sbd, slug_threat_modeling, threat, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 1e53da3b2d1564d7a2e6bbe69e64a59e30a9c1868b4c934e24167912c31482da
  translated_at: 2026-12-07T14:12:06Z
  stamped_at: 2026-12-07T14:12:06Z
  reviewed_by: null
---

import UseCaseCard from '@site/src/components/UseCaseCard';
import UseCaseGrid from '@site/src/components/UseCaseGrid';

# Foundations of the Technical Manual

This chapter establishes the **conceptual and operational foundations** of *Security by Design – Theory of Everything (SbD-ToE)*.  
It defines how the manual must be read, applied and governed, and clarifies the **non-negotiable principles** that guide every chapter.

SbD-ToE **is not a catalogue of good practices**, nor an optional guide.  
It is a **prescriptive model**, proportional to risk, grounded in evidence and supported by formal mechanisms of organisational governance.

---

## 🧭 What this manual is (and is not) {#-o-que-este-manual-é-e-não-é}

**SbD-ToE is:**
- An integrated system for designing, developing, operating and governing secure software;
- A model in which technical practices, people and organisational decisions are linked;
- A manual applicable to applications, pipelines, infrastructure, teams and the relationship with suppliers.

**SbD-ToE is not:**
- A set of optional recommendations;
- A manual dependent on specific tools;
- A model based on implicit trust or on untracked local decisions.

---

## 📚 Structure and navigation {#-estrutura-e-navegação}

This chapter serves as the entry point to the foundations of the manual:

1. **[How to Use the Manual](./como-usar)**  
   Reading and application guide by profile (Dev, AppSec, Executive Management, Procurement, etc.).

2. **[Roles and Responsibilities](./roles-responsabilidades/intro)**  
   Clear definition of the roles involved, their responsibilities and their decision authority.

3. **[Mandatory Baseline](./baseline)**  
   Minimum set of technical and organisational obligations that **every application** must meet, regardless of technology or team.

---

## 🏛️ Fundamental principles {#️-princípios-fundamentais}

The following principles apply throughout the manual:

- **Security is neither optional nor local**: practices that are not applied require a formal decision.
- **Automation executes, governance authorises**: pipelines, tools and processes do not replace organisational responsibility.
- **Every exception is explicit, temporary and traceable**.
- **The lifecycle is complete**: training, onboarding, execution, continuous validation and offboarding are part of the model.
- **The manual prescribes to those who operate within its process**: in its own domain it says how to do things; in other domains of the organisation it says what must exist, not how they work; from those who deliver from outside it asks for demonstrable alignment — a supplier's obligation arises from the contract, not from this manual.

These principles are operationalised in the organisational and technical chapters of the manual.

---

## 🤖 The three uses of AI {#tres-usos-ia}

AI enters software in three ways:
1. **Building AI:** training, adjusting (*fine-tuning*) or serving models, with their training data and their weights.
2. **Using AI in the software lifecycle:** people and agents who use AI to specify, write, review, test, deploy and operate software.
3. **AI as a product:** a standalone AI component, or one integrated into a software product or, through software, into a process of the organisation.

In all three cases, AI rests on the same elements as the rest of the software: code, dependencies, *containers*, infrastructure, identities and data. As long as this is the infrastructure, those elements have to be secure by design like any others, and so AI does not have a separate manual and runs across the chapters. What AI adds, such as behaviour that varies from one run to the next, content that can carry hidden instructions or agents that act on real systems, is dealt with in the chapter where the corresponding element is dealt with.

<UseCaseGrid>
  <UseCaseCard
    title="Building AI"
    summary="Training and fine-tuning, datasets, weights and models served on own infrastructure. Covered in Chs. 03, 05, 09 and 10 and in Policy 39."
    to="/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-011"
  />
  <UseCaseCard
    title="Using AI in the lifecycle"
    summary="Assistants and agents that specify, write, review, test and operate software, and the AI tools of the people in the lifecycle. Covered in the automation annex, in Policies 16 and 38 and in the playbooks."
    to="/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos"
  />
  <UseCaseCard
    title="AI as a product"
    summary="AI components, with or without agents, in the product or in processes of the organisation. Covered in Chs. 03, 04, 05, 11 and 12 and in the AI Act cross-check."
    to="/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#ai-ml"
  />
</UseCaseGrid>

The Manual treats AI as an instrument, chosen and assessed by the task it is meant for. An agent does not always behave the same way when given the same request and may do more than it was asked, and no agent or tool is enough on its own to verify what was done. An agent that knows the tool that verifies it can satisfy that tool without being right, and so verification uses instruments that the agent does not control and that are of a different nature, samples reviewed by people and observation of the result in production. A model's errors tend to repeat across many changes, and two agents on the same model are not independent verifiers. What AI did stays visible and recorded, so that its quality can be measured and improved. The [risk appetite model](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite), which decides at which points a person intervenes, rests on these premises.

| Use | What it includes | Where it is covered |
|---|---|---|
| **Building AI** | Training and *fine-tuning*, *datasets*, weights, models served on the organisation's own infrastructure | [Ch. 03, US-12](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-12---threat-modeling-estendido-para-componentes-aiml-não-agentic); [Ch. 05, `DEP-011` to `DEP-014`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-011) and [Policy 39](/sbd-toe/assets/policies/policy-ai-bom-supply-chain); [Ch. 09, *self-hosted* inference](/sbd-toe/sbd-manual/containers-imagens/addon/self-hosted-inference); [Ch. 10, *eval suites*](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#c5-eval-suites) |
| **Using AI in the lifecycle** | Assistants and agents in specification, code, review, testing, the pipeline, infrastructure and operation; the AI tools that the people in the lifecycle use, inside and outside the IDE | [Ch. 02, automation annex](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos) (A0–A4, `REQ-AGN`, appetite) and requirements [`IDE-*`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#ide); [Policy 16](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio); [Policy 38](/sbd-toe/assets/policies/policy-mandates-agentes); Chs. 06, 07, 08 and 10; the playbooks [Agentic SDLC](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-agentic-sdlc) and [A sprint with agents](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-sprint-com-agentes) |
| **AI as a product** | AI components, with or without agents, in the product or in processes of the organisation | [Ch. 03, US-11](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-11); [Ch. 04, patterns for AI systems](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#ai-ml) (`ARC-014`, `ARC-015`); Ch. 05; [Ch. 11, US-18](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-18); [Ch. 12, US-13](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-13); [AI Act cross-check](/sbd-toe/cross-check-normativo/ai-act/intro) |

What AI changes in each construction chapter:

| Chapter | What AI changes there |
|---|---|
| [01 · Classification](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro) | Automation with real impact and non-deterministic behaviour weigh on the selection of controls through the reinforcement rule; the application's level does not change because AI is used |
| [02 · Requirements](/sbd-toe/sbd-manual/requisitos-seguranca/intro) | Agent autonomy levels, risk appetite, the specification handed to an agent and the AI tools on the workstation |
| [03 · Threat Modelling](/sbd-toe/sbd-manual/threat-modeling/intro) | The threats specific to agents and AI components, and AI used by attackers |
| [04 · Architecture](/sbd-toe/sbd-manual/arquitetura-segura/intro) | AI components as participants at trust boundaries, agents as *principals* and a single boundary for the [agent knowledge sources](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#rag-patterns) |
| [05 · Dependencies](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro) | Models, *datasets*, MCP servers and *prompts* in the AI inventory, pinned versions and approved vendors; packages proposed by agents that do not exist or were registered with malicious code |
| [06 · Development](/sbd-toe/sbd-manual/desenvolvimento-seguro/intro) | Generated code treated as third-party code, *prompts* and *skills* treated as code, and independent review of PRs written by agents |
| [07 · CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro) | Agents as identities in the pipeline, and the pipeline and *guardrails* out of reach of the agents they control |
| [08 · IaC](/sbd-toe/sbd-manual/iac-infraestrutura/intro) | Agents that plan and apply infrastructure, and minimisation of the context that reaches them |
| [09 · Containers](/sbd-toe/sbd-manual/containers-imagens/intro) | Inference on the organisation's own infrastructure, model weights as a critical asset and isolation of inference workloads |
| [10 · Testing](/sbd-toe/sbd-manual/testes-seguranca/intro) | AI in the testing process, *eval suites* for agents and tests that the agent being evaluated cannot weaken |
| [11 · Deploy](/sbd-toe/sbd-manual/deploy-seguro/intro) | Release *gates* for systems with agents, the model *canary* and automatic lowering of autonomy |
| [12 · Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro) | Agent telemetry, logging per tool invocation, the consumption budget and detection of actions outside the mandate |

Outside construction, [Ch. 13](/sbd-toe/sbd-manual/formacao-onboarding/addon/formacao-uso-seguro-ia-tooling) covers training in the secure use of AI, including the literacy that Article 4 of the AI Act requires of the people in the lifecycle, and [Ch. 14](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-21) covers contracting model vendors.

The Manual assumes that the organisation has an AI use policy, as part of its information security and AI governance (for example, in the ISO/IEC 27001 and ISO/IEC 42001 management systems), and covers the part of that policy that touches the software lifecycle: the AI tools in which the people in the lifecycle work with code, specifications, architecture documents, logs or application data, inside or outside the IDE ([Policy 16](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#2-âmbito)). The organisation's general use of AI is outside the scope of the Manual.

AI used by attackers falls outside these three uses, because it is a change in the threat, and it enters *threat modelling* like any other attacker capability ([Ch. 03](/sbd-toe/sbd-manual/threat-modeling/addon/metodologias-e-ferramentas#playbook-agentic)). One of its consequences is to shorten the time between the disclosure of a vulnerability and its exploitation. The Manual's remediation deadlines already treat an indication of active exploitation as a reason to bring remediation forward ([Policy 19 §4.3](/sbd-toe/assets/policies/policy-estrategia-testes#43-slas-de-triagem-e-resolução)), and their adequacy is reviewed along with the policy itself.

