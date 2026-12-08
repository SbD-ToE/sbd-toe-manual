---
id: politica-atualizacoes
title: Dependency Update Policies
description: Practices for proactive updating, TTL, locking and secure version management
tags: [dependencias, sbom, sca, supply-chain, policies]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/05-dependencias-sbom-sca/addon/05-politica-atualizacoes.md
  source_sha256: a8f87640f32af118c61ad2b8f3f4db8f0927e96df8e190cc67a99c7ce5119f82
  source_commit: faeb8a1a6b24265468ba8aaad1a93acf6565cd3d
  target_sha256: ff6be7bbe4a2be1d067d66dbfe630d127ab680925dfdc752c734bec905a3293a
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [cycle_iteration, practitioner_manual, requirement_runtime, traceability, validation_evaluation]
  glossary_sha256: a136dadccddf58fa1cef09284fb83be6323820d0f7b9dea77fc70012acfdcfb0
  translated_at: 2026-12-08T12:45:48Z
  stamped_at: 2026-12-08T12:45:48Z
  reviewed_by: null
---

# Dependency Update Policies

## Objective {#-objetivo}

Establish systematic practices for the **proactive updating of third-party libraries and dependencies**, avoiding the accumulation of technical debt and prolonged exposure to known risks.

> ⚠️ A vulnerability with a patch available remains exploitable for as long as the library is not updated; the update policy shortens that window.

---

## ⏲ Principles of secure updating {#-princípios-de-atualização-segura}

1. A **TTL (Time To Live)** may be defined per dependency: the maximum period before it is reviewed (a recommended practice, with no requirement in the catalogue).
2. Mechanisms for **explicit version locking** must be used, to avoid unaudited updates.
3. Updates must be **automated where possible**, but always **validated** before deploy.
4. Periodic updating must be treated as **part of the development cycle**, not as an exception.

---

## 🛠️ Control mechanisms by language {#️-mecanismos-de-controlo-por-linguagem}

| Stack       | Lockfile / Mechanism           | Update tools         |
|-------------|----------------------------------|------------------------------------|
| Node.js     | `package-lock.json`, `npm ci`   | `npm-check-updates`, RenovateBot   |
| Python      | `requirements.txt`, `pip-tools` | `pip-review`, Dependabot           |
| Java (Maven)| `pom.xml`, fixed version          | Versions Maven Plugin              |
| .NET        | `packages.lock.json`, `*.csproj`| `dotnet outdated`, NuKeeper        |
| Go          | `go.sum`, `go.mod`              | `go get -u`, Dependabot            |

> 🔐 Lockfiles guarantee the reproducibility and traceability of the installed versions.

---

## 🔧 Recommended review frequency {#-frequência-recomendada-de-revisão}

| Project type         | Minimum frequency of automated dependency review (scan) |
|--------------------------|------------------------------------------------|
| Critical production (L3)    | Weekly (automatic + manual validation)      |
| Backend / API (L2)       | Fortnightly                                     |
| Internal / Tools (L1)| Monthly                                       |

> SCA findings must be handled **outside this cycle**, in a reactive regime (e.g. a CVE with an alert).

---

## 📅 Update strategies {#-estratégias-de-atualização}

- **Automated proactive**: bots that open update PRs with tests
- **Grouped per sprint**: a periodic "library update" task
- **Semantic control**: defined `^` and `~` limits and ranges
- **Pinning of all versions**, with a *lockfile* and hash integrity (`DEP-003`): e.g. `express@4.18.2` instead of `express@latest`

---

## 📄 Checklist for applying updates {#-checklist-de-aplicação-de-updates}

| Item                                                           | Verified? |
|----------------------------------------------------------------|-------------|
| Is there a lockfile and is it versioned?                              | ☐         |
| Are periodic updates carried out traceably? | ☐         |
| Do all updates go through CI/CD with tests?           | ☐         |
| Are the versions audited by SCA after an update?                 | ☐         |
| Are critical updates triaged within ≤ 24h and fixed within the level SLA (Policy 19 §4.3)? | ☐         |

---

## 🔗 Links to other files {#-ligações-com-outros-ficheiros}

| Document                   | Link with updates                            |
|-----------------------------|-------------------------------------------------------------|
| [`02-analise-sca.md`](./analise-sca) | Detects vulnerabilities that may require an update      |
| [`04-integracao-ci-cd.md`](./integracao-ci-cd) | Automates updates and applies validators in the pipeline         |
| [`03-governanca-libs-terceiros.md`](./governanca-libs-terceiros) | Defines which dependencies may or may not be updated |

---

> ✅ Updating dependencies is a technical and risk management process, which must not be postponed indefinitely nor carried out without validation and traceability.
