---
id: integracao-iriusrisk
title: Threat Modelling Platforms and Traceability with Chapter 2
description: How to replace the manual threat → requirement mapping with a threat modelling platform, while maintaining traceability with Chapter 2
tags: [plataformas, integração, ameaças, requisitos, rastreabilidade, capitulo2]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/03-threat-modeling/addon/10-integracao-iriusrisk.md
  source_sha256: 9a8514f86878898094a6c46a1b50fee1a373e152b8e0e18d6aa6cac642f06244
  source_commit: 493ea79cf8d2998ff84684af84a5cb225e9d4f6e
  target_sha256: 6f83bdea85a590bd7e670b4f6c527af7e0f3b48b826d5134a61e01ea66df1731
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, lifecycle_phase, mapping, practitioner_manual, requirement_runtime, sbdtoe_sbd, slug_threat_modeling, threat, traceability, validation_evaluation]
  glossary_sha256: 56a493b25f3fb8fa5859175ddaedd2683fdfed3d454477f88ed3277477a73aba
  translated_at: 2026-12-08T16:50:48Z
  stamped_at: 2026-12-08T16:50:48Z
  reviewed_by: null
---

# Threat Modelling Platforms and Traceability with Chapter 2

## Objective {#-objetivo}

Demonstrate how to apply the normative principles of this chapter using **automated Threat Modelling platforms**, for example IriusRisk, replacing the manual files and maintaining traceability with the requirements defined in **Chapter 2 - Security Requirements**.

This integration aims to:

- Automate the threat → requirement → control mapping;
- Eliminate the need for manual files (`yaml`, `md`, `csv`);
- Enable continuous validation via CI/CD, maintaining coherence with the SbD-ToE model.

---

## 🧭 What the tool replaces {#-o-que-é-substituído-pela-ferramenta}

| Manual file (local model) | Equivalent in IriusRisk                                    |
| ------------------------------ | ----------------------------------------------------------- |
| `threats.yaml`                 | Threats generated automatically from templates               |
| `requisitos.yaml`              | Security Requirements assigned per threat                 |
| `mitigations.md`               | List of controls with status (implemented / planned / n/a) |
| `decisions.md`                 | Risk Decisions documented with justification and date         |
| `mapeamento.md`                | Export of threat → requirement → control mappings        |

---

## 🔗 Link with Chapter 2 - Security Requirements {#-ligação-com-o-capítulo-2---requisitos-de-segurança}

To maintain consistency and traceability, the requirements defined in IriusRisk must:

- Reference the **same requirement codes as Ch. 2**, e.g. `AUT-003`, `ACC-010`;
- Be classified in the same **functional category** (authentication, access control, privacy);
- Have an associated criticality (low / medium / high) according to the risk context;
- Indicate the **current status** of the implementation.

### Example of correspondence: {#exemplo-de-correspondência}

| Threat (IriusRisk)               | Derived requirement (Ch. 2)           | Status       |
| -------------------------------- | ------------------------------------- | ------------ |
| Unsigned JWT token           | `EX-AUT-003`: Mandatory signature | Implemented |
| Endpoint `/admin/config` exposed | `EX-AC-010`: Mandatory RBAC        | In progress     |
| Excessive claims in the JWT         | `EX-DAT-005`: Minimal claims         | Justified  |

*Illustrative identifiers (`EX-…`); they do not correspond to the Requirements Catalogue of Ch. 02.*

---

## 📁 Export structure in the project {#-estrutura-de-exportação-no-projeto}

```
📁 threat-model/
├── iriusrisk-export/
│   ├── threats.json         # Lista de ameaças exportadas via API
│   ├── requirements.csv     # Requisitos de segurança atribuídos por ameaça
│   ├── controls.csv         # Estado de controlos aplicados
│   ├── decisions.csv        # Justificações de risco
├── threat-model.yml         # Metadados (última sincronização, projeto, versão)
```

---

## 🛠️ How to apply with IriusRisk in CI/CD {#️-como-aplicar-com-iriusrisk-no-cicd}

The pipeline may include validations such as:

- Checking that all threats with high criticality have:
  - a control applied **OR**
  - a documented justification;
- Confirming that Ch. 2 requirements with `estado != implemented` have an associated ticket;
- Exporting a summary report with the percentage of threats covered.

### Example (bash pseudocode): {#exemplo-pseudocódigo-bash}

```bash
# Verifica se há threats sem mitigação nem justificação

cat threats.json | jq '.[] | select(.criticality == "High")' |
  while read threat; do
    REQ=$(jq '.requirement_id' <<< "$threat")
    STATUS=$(grep $REQ requirements.csv | cut -d',' -f3)
    if [[ "$STATUS" != "Implemented" && "$STATUS" != "Justified" ]]; then
      echo "❌ Ameaça $REQ sem controlo válido"
      exit 1
    fi
  done
```

---

## ✅ Benefits of the Integration {#-benefícios-da-integração}

| Benefit                          | Impact                                                   |
| ---------------------------------- | --------------------------------------------------------- |
| Eliminates manual files          | Reduces the risk of outdated information, increases reliability     |
| Maintains a direct link to requirements | Facilitates audits and cross-validation with Ch. 2        |
| Enables validation in CI/CD         | Automates security by design as a release requirement |
| Supports formal risk decisions  | Justifications with owner, date and context            |

---

## ✅ Good practices {#-boas-práticas}

- Reuse the threat and requirement templates offered by the tool;
- Keep naming and requirement codes synchronised with Chapter 2;
- Include the automatic export in CI/CD for continuous auditing;
- Use the tool's dashboards to measure coverage and status;
- Validate exports with local scripts and integrate with the backlog.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                        | Relation to this file                                 |
|----------------------------------|-----------------------------------------------------------|
| `addon/07-mapeamento-threats-requisitos.md` | Manual alternative to the mapping between threats and requirements |
| `addon/06-threat-modeling-ci.md` | Validation of threat modelling in CI/CD pipelines           |
| `25-rastreabilidade.md`    | Formal traceability with frameworks and requirements         |
| [Application in the lifecycle](../aplicacao-lifecycle) | Integration with the project lifecycle                 |

---

> The adoption of tools such as IriusRisk must be accompanied by processes that guarantee coherence with the taxonomy and security requirements defined in the SbD-ToE manual. The tool systematises and automates traceability, and responsibility for it remains with the team.
