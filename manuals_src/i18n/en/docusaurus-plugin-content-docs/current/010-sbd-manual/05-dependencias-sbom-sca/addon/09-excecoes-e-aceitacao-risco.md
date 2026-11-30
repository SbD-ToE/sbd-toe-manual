---
id: excecoes-e-aceitacao-risco
title: Exceptions and Risk Acceptance for Dependency Vulnerabilities
description: Specifics of exception management in the context of SCA/CVE findings
tags: [dependencias, sbom, sca, exceptions, cve]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/05-dependencias-sbom-sca/addon/09-excecoes-e-aceitacao-risco.md
  source_sha256: 5667783049b6382daada457583b210d05562ed7d4a816d3046e1398bc8f59f16
  source_commit: b48b6504c7507bfe74f97c783cfe9af39315b828
  target_sha256: d3a31ed94ca07a569a6d56f961902f568c677c163f95c531d9a04aa1e049f94b
  engine: claude-opus-5-5
  prompt_sha256: 08d32de4a4f6d574fc1f0eafc6b83ac308535546bb6b11a18a339b25053005c0
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, verificacao_check, verification_taxonomy]
  glossary_sha256: 28cd2e960d5f6da7fa653c83b87e274b2fd9220dce47c3421c49e90ed6b566c1
  translated_at: 2026-11-27T19:36:56Z
  stamped_at: 2026-11-27T19:36:56Z
  reviewed_by: null
---

# Exceptions and Risk Acceptance for Dependency Vulnerabilities

> The base process, approval authorities, mandatory fields, chain of authority and lifecycle are defined in **Ch. 14 - `addon/12-processo-excecoes.md`**. This file defines only the specifics of this domain.
> The approval authorities and deadlines for CVE exceptions are those of [Policy 12](/sbd-toe/assets/policies/policy-excecoes-cve) (§5.2 and §6.1), with the ceilings of Policy 05 §7.

---

## Scope {#âmbito}

Exceptions to software composition analysis (SCA) findings - vulnerabilities in dependencies identified by a scanner, referenced by CVE or equivalent.

---

## Triggers specific to this domain {#triggers-específicos-deste-domínio}

An SCA exception requires that **all** of the following criteria be analysed and documented:

- the vulnerability has no direct impact on the application's execution context (e.g. a dependency used only in the build, not at runtime);
- there is no viable alternative version with the same expected behaviour;
- there are effective and verifiable compensating controls (e.g. sandboxing, WAF, build isolation);
- the residual risk is explicitly documented and formally accepted.

The absence of an available patch is a necessary but not sufficient condition for approval of the exception.

---

## Additional mandatory fields (SCA) {#campos-adicionais-obrigatórios-sca}

| Field | Mandatory | Notes |
|---|---|---|
| CVE / vulnerability ID | Yes | |
| Affected component | Yes | Exact name and version (e.g. `lib-legacy@1.0.4`) |
| Context of use | Yes | `runtime` / `build-only` / `test-only` |
| Fixed version available? | Yes | If so, justification for not applying it |

---

## YAML template {#template-yaml}

```yaml
- cve: CVE-YYYY-NNNNN
  componente: nome-do-pacote@versao
  contexto: build-only | runtime | test-only
  motivo: "Justificação técnica objectiva"
  controlo_compensatorio: "Controlo alternativo aplicado"
  aprovado_por: "nome@funcao"
  validade: "YYYY-MM-DD"
  revisao_agendada: true
```

Suggested location: `/security/excecoes-sca.yaml` in the repository, or a centralised system with traceable equivalence.

---

## Cross-references {#referências-cruzadas}

| Document | Relation |
|---|---|
| `02-analise-sca.md` | Origin of the findings that may give rise to an exception |
| `04-integracao-ci-cd.md` | Verification of the validity of exceptions in the pipeline |
| `08-rastreabilidade-vulnerabilidades.md` | Recording of the risk acceptance decision as a final state |
| Ch. 14 - `addon/12-processo-excecoes.md` | Canonical exception management process |
