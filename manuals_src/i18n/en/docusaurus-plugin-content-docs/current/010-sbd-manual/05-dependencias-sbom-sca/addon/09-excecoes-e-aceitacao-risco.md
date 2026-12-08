---
id: excecoes-e-aceitacao-risco
title: Exceptions and Risk Acceptance for Dependency Vulnerabilities
description: Specifics of exception management in the context of SCA/CVE findings
tags: [dependencias, sbom, sca, exceptions, cve]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/05-dependencias-sbom-sca/addon/09-excecoes-e-aceitacao-risco.md
  source_sha256: 7aa78e8036d59b97aff15c336a8ed94e346f20047fa56622abcf28432eaeb7e4
  source_commit: d9c5e4bbd8223e5c560e03889e1a7c425335fc60
  target_sha256: f54c2021eb31465720cef3b4f9080923efaa4bb70aab95dd972eedd514aeda27
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, verificacao_check, verification_taxonomy]
  glossary_sha256: 28cd2e960d5f6da7fa653c83b87e274b2fd9220dce47c3421c49e90ed6b566c1
  translated_at: 2026-12-08T12:45:51Z
  stamped_at: 2026-12-08T12:45:51Z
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

An SCA exception requires at least one of these conditions to be met, as in [US-04](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-04---exceções-a-cves-formais-e-temporárias):

- the vulnerability has no direct impact on the application's execution context (e.g. a dependency used only in the build, not at runtime);
- there is no fixed version or viable alternative with the same expected behaviour.

In either case, the analysis is documented, there are effective and verifiable compensating controls (e.g. sandboxing, WAF, build isolation), and the residual risk is explicitly documented and formally accepted.

The absence of an available patch is not a necessary condition, because there are vulnerabilities with no impact in the execution context.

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
| [`02-analise-sca.md`](./analise-sca) | Origin of the findings that may give rise to an exception |
| [`04-integracao-ci-cd.md`](./integracao-ci-cd) | Verification of the validity of exceptions in the pipeline |
| [`08-rastreabilidade-vulnerabilidades.md`](./rastreabilidade-vulnerabilidades) | Recording of the risk acceptance decision as a final state |
| Ch. 14 - `addon/12-processo-excecoes.md` | Canonical exception management process |
