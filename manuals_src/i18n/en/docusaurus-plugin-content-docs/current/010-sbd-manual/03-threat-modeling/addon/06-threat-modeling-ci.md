---
id: threat-modeling-ci
title: Threat Modelling in CI/CD
description: Requirements and practical validations to ensure the existence, integrity and impact of threat modelling in the CI/CD lifecycle
tags: [ci, cd, devsecops, threat modeling, automação, validação, iriusrisk]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/03-threat-modeling/addon/06-threat-modeling-ci.md
  source_sha256: 35e496a4ed22ec0ee9dd834c9b44c0fff21f27ed358c91c2ff382dcdce9bbc1a
  source_commit: 493ea79cf8d2998ff84684af84a5cb225e9d4f6e
  target_sha256: b5f49785af52b092c609ebeac5db9222a893a715143053c716e8c10cead76e01
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [como_fazer, cycle_iteration, lifecycle_phase, mapping, practitioner_manual, requirement_runtime, threat, traceability, validation_evaluation]
  glossary_sha256: f1884d7a8eba0e504d49382ca4f0833588b8e77c4f67221ff6b7b950b9ce228a
  translated_at: 2026-12-08T16:50:47Z
  stamped_at: 2026-12-08T16:50:47Z
  reviewed_by: null
---

# Threat Modelling in CI/CD

## Objective {#-objetivo}

To define how to ensure - in a testable and automatable way - that the *threat modelling* activity:

- Has been carried out and is up to date;
- Has produced traceable artefacts that are useful to the project;
- Has influenced real decisions and security controls;
- Is integrated into the lifecycle via CI/CD;
- Meets the requirements of frameworks such as NIST SSDF or SAMM.

---

## 📌 Minimum requirements per project {#-requisitos-mínimos-por-projeto}

Threat modelling has to produce traceable artefacts, effective controls and measurable validations. The elements below are mandatory at L2 and L3, where the formal threat model is required (`THR-001`). At L1 there is no formal threat model; when the application processes personal data, the light LINDDUN analysis (`THR-003`) is kept in the same repository.

| Mandatory element                           | Description                                                                 |
| ---------------------------------------------- | ------------------------------------------------------------------------- |
| Versioned threat model                    | DFD diagram (`dfd.drawio`, `dfd.mmd`), threat list (`threats.yaml`) |
| Threat → requirement → control mapping       | `mitigations.md` file with status and cross-reference                 |
| Documented justifications for accepted risks | `decisions.md` file with date, author and reason for acceptance               |
| Traceability in the backlog or code           | Identifiers such as `THREAT-001` or `ACC-003` referenced in PRs/issues |
| Date of last review                         | `last_reviewed` and `last_trigger` fields in a `threat-model.yml` file   |

---

## 🧲 How to validate in the pipeline (CI/CD) {#-como-validar-no-pipeline-cicd}

The CI/CD pipeline must verify not only that the files are present, but also whether they:

- Are up to date with respect to changes in the code;
- Were used as the basis for development decisions;
- Generated related tickets, commits or tests.

| Stage           | Recommended validation                                                |
| --------------- | -------------------------------------------------------------------- |
| `pre-commit`    | Mandatory files exist (`dfd`, `threats.yaml`)               |
| `build`         | Linting of the models (`yaml`, `mermaid`), parsing of `mitigations.md` |
| `security test` | Threat → control link exists (or has a justification)               |
| `release`       | Last review has been carried out + critical threats have defined plans |

---

## ✅ Minimum compliance CI/CD checklist {#-checklist-cicd-de-conformidade-mínima}

| Item                                                                | Verified |
| ------------------------------------------------------------------- | ---------- |
| `/threat-model/` structure present in the repository                  | ☑️         |
| Main files exist (`dfd`, `threats.yaml`, `mitigations`) | ☑️         |
| `mitigations.md` or `yaml` file has a defined state per threat  | ☑️         |
| `decisions.md` documents accepted risks with date + justification     | ☑️         |
| Commits or issues reference threats (`THREAT-001`, etc.)          | ☑️         |
| Model reviewed within the cadence of Policy 08 and ≤ 30 days after the latest architectural change | ☑️         |

---

## 📂 Suggested structure of the model {#-estrutura-sugerida-do-modelo}

```
📁 threat-model/
📌 README.md              # âmbito e método
📌 dfd.drawio             # Diagrama técnico ou .mmd (Mermaid)
📌 threats.yaml           # Lista de ameaças (id, descrição, severidade, requisito associado)
📌 mitigations.md         # Tabela com status (mitigado, em curso, aceite)
📌 decisions.md           # Justificações de risco aceite
📌 threat-model.yml       # Metadados: última revisão, revisores, etc.
```

---

## 🛠️ Practical examples and automated validations {#️-exemplos-práticos-e-validações-automatizadas}

### Artefact linting: {#linting-de-artefactos}

```yaml
- name: Verificar syntax YAML
  run: yamllint threat-model/threats.yaml
```

### Cross-reference validation: {#validação-de-referências-cruzadas}

```bash
grep -oE 'THREAT-[0-9]{3}' threat-model/mitigations.md | sort -u \
  | while read threat_id; do
    git log --oneline | grep "$threat_id" || echo "❌ Threat $threat_id sem commit associado"
  done
```

### Checking the last review: {#verificar-última-revisão}

```bash
# Datas em formato ISO (AAAA-MM-DD), que se comparam como texto.
REVIEWED=$(yq '.last_reviewed' threat-model/threat-model.yml)
TRIGGER=$(yq '.last_trigger' threat-model/threat-model.yml)   # último trigger de mudança (THR-006)
LIMITE=$(date -d '30 days ago' +%F)
# Falha se o último trigger tem mais de 30 dias e o modelo não foi revisto depois dele.
if [[ "$REVIEWED" < "$TRIGGER" && "$TRIGGER" < "$LIMITE" ]]; then
  echo "❌ Threat model não revisto nos 30 dias após o último trigger"; exit 1;
fi
```

---

## 🔄 Integration with threat modelling platforms {#-integração-com-plataformas}

### 🧠 What a platform can do automatically (for example, IriusRisk): {#-o-que-uma-plataforma-pode-fazer-automaticamente}

| Capability                              | Detail                                               |
| --------------------------------------- | ----------------------------------------------------- |
| Derive threats based on components | Templates model threats by type (e.g. JWT, API, S3) |
| Generate requirements and controls            | Automatic, with criticality and state                  |
| Export data via API                  | JSON/YAML for integration with CI/CD                   |
| Create tickets in Jira / ADO             | Integration with backlog flows                      |

### 🧲 What still has to be verified in CI/CD {#-o-que-ainda-precisa-ser-verificado-no-cicd}

| Required validation                         | How to Do It                                                 |
| -------------------------------------------- | ---------------------------------------------------------- |
| Do the exported threats have a control applied? | Scripts cross-check IDs against code, PRs or tests               |
| Are the justifications documented?         | `decisions.md` extracted from IriusRisk or maintained locally |
| Was the review recent?                       | Check metadata or synchronisation via API               |

---

## ⚠️ Expected pipeline behaviour {#️-comportamento-esperado-da-pipeline}

| Type of failure                                 | Recommended pipeline reaction    |
| --------------------------------------------- | --------------------------------- |
| Model missing                            | ❌ Critical failure                   |
| Outdated model (> 30 days after an architectural change, or outside the cadence of Policy 08) | ⚠️ Alert + conditional block  |
| Threats neither mitigated nor justified        | ⚠️ Warning + requires issue/document |
| Linting fails (invalid YAML, Mermaid)        | ❌ Build fails                     |
| No link between threat and code/backlog | ⚠️ Alert for manual review     |

---

## ✅ Good practices {#-boas-práticas}

- Treat threat modelling, at L2 and L3, as a **mandatory, verifiable artefact**;
- Ensure traceability between threat, control, requirement and backlog;
- Automate freshness and coverage validations in the pipeline;
- Integrate results with risk management tools (e.g. IriusRisk);
- Include references to threats in relevant commits, issues and PRs.

---

## Final considerations {#️-considerações-finais}

Beyond detecting the presence of the model, the CI/CD checks the effect it had on the project: documented decisions, implemented mitigations, derived requirements and accepted risks with an identified owner.
