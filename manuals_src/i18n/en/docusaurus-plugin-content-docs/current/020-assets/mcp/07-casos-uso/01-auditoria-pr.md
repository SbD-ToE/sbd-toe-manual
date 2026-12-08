---
id: auditoria-pr
title: PR audit
description: Automated review of Pull Requests against the active controls of the risk_level — findings citable by CTRL-*.
sidebar_label: PR audit
sidebar_position: 1
tags:
  - mcp
  - casos-uso
  - review
  - audit
translation:
  source_locale: pt
  source_path: 020-assets/mcp/07-casos-uso/01-auditoria-pr.md
  source_sha256: 6ff22c18acd3b0d127ece19ddf6ce745c646b905469c2f202606c06f3ecc9ed2
  source_commit: a68e9267425db2a7d83a2baea7d7cb3171cad7f9
  target_sha256: 2d9d1d92aa6272180ade29fe204a9c156818b95241d548e5923a653372075982
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [discipline, gap_family, mcp, practitioner_manual, requirement_runtime, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 717e741b72ee2b98f63db8ebe0ea6b264371f8e66b1668b1256af1414c8b4ab7
  translated_at: 2026-12-07T20:35:29Z
  stamped_at: 2026-12-07T20:35:29Z
  reviewed_by: null
---

# Use case — PR audit

Consider a PR opened in the middle of a Friday afternoon. It touches authentication, logging and a configuration file — exactly the kind of mix that the human reviewer struggles to review in depth when there are six other reviews in the queue. The aim of this use case is to give the agent a disciplined routine for that review: to examine the diff *against the project's active controls*, return *findings* with real `CTRL-*` from the manual, and never declare compliance merely because the code exists.

## Prior requirements {#pré-requisitos}

- MCP installed (see [Installation](../03-instalacao.md))
- Canonical skill in `.claude/skills/sbd-toe.md` (see [Skills](../04-skills-agentes.md))
- Project *risk level* known — assume `L2` in the example

## Flow {#fluxo}

### 1. Identify the scope of the PR {#1-identificar-o-escopo-do-pr}

```
git diff --name-only origin/main...HEAD
```

→ e.g.: `src/auth/login.ts`, `src/middleware/audit.ts`, `config/prod.yaml`

### 2. Map files → chapters {#2-mapear-ficheiros--capítulos}

```
map_sbd_toe_review_scope({
  "changedFiles": ["src/auth/login.ts", "src/middleware/audit.ts", "config/prod.yaml"],
  "riskLevel": "L2"
})
```

**Expected output** (shape):
```json
{
  "bundlesToReview": [
    {"chapterId": "01-classificacao-aplicacoes", "category": "foundation", "reason": "...", "expectedEvidence": ["..."]},
    {"chapterId": "02-requisitos-seguranca", "category": "foundation", "reason": "...", "expectedEvidence": ["..."]},
    {"chapterId": "06-desenvolvimento-seguro", "reason": "...", "expectedEvidence": ["..."]},
    {"chapterId": "10-testes-seguranca", "reason": "...", "expectedEvidence": ["..."]}
  ],
  "pathMapping": [
    {"pattern": "src/**", "matchedFiles": ["src/auth/login.ts", "src/middleware/audit.ts"], "bundles": ["02-requisitos-seguranca", "06-desenvolvimento-seguro", "10-testes-seguranca"]},
    {"pattern": "Guardrail (path não mapeado)", "matchedFiles": ["config/prod.yaml"], "bundles": ["01-classificacao-aplicacoes", "02-requisitos-seguranca"]}
  ]
}
```

A path that the published table does not map is not ignored: it falls under the guard of the foundational chapters, and `pathMapping` says which case applied to each file.

### 3. List active controls by *concern* {#3-listar-controlos-activos-por-concern}

```
consult_security_requirements({"risk_level": "L2", "concerns": ["auth", "logging", "config"]})
```

Returns filtered `controls[]` — use **only these IDs** in the report.

:::tip Declarative alternative
Instead of inferring the *concerns* by hand, the list of changed files can be declared directly in `changed_files` of [`select_sbd_toe_requirements`](../05-tools-reference.md), which activates the chapters through the published table. To close the audit with the expected evidence, see the [verification matrix](#matriz-de-verificacao).
:::

### 4. Cross-reference diff ↔ controls {#4-cruzar-diff--controlos}

For each relevant *hunk*, identify:

- **`CTRL-*` covered** — explicitly addressed by the code
- **`CTRL-*` at risk** — not covered, but in scope
- **`CTRL-*` neutral** — not applicable to this *hunk*

### 5. Generate the report {#5-gerar-relatório}

Mandatory structure:

```markdown
## Findings (manual-grounded)

### `<requisito ou CTRL-…>` — <título>
- **Capítulo:** 06-desenvolvimento-seguro
- **Ficheiro:hunk:** src/auth/login.ts:42-58
- **Status:** ⚠️ partial / ❌ missing / ✅ covered
- **Observação:** <objectiva, refere o controlo>
- **Evidência esperada:** <test path, log shape, scan report — código sozinho NÃO é evidência>

### ...
```

## Verification matrix {#matriz-de-verificacao}

For each requirement in play, the verification matrix says how it is proven and what evidence is expected. It serves the PR audit, to know what to look for in the tests and in the logs, and it serves the test plan before the code, as in the [sprint with agents](./sprint-com-agentes#plano-testes).

```
get_sbd_toe_verification_matrix({
  "risk_level": "L2",
  "requirement_ids": ["ACC-005", "ERR-003", "LOG-002"]
})
```

Each row of `rows` carries the requirement, the evidence pattern (`evidence_pattern_id`), the control it links to, the validation method (`validation_method`) and the expected evidence (`expected_evidence`). For `ACC-005`, the method is to test the *endpoints* without authentication and without authorisation and confirm the rejection with the appropriate code, and the expected evidence is the log of the rejection and the automated tests of the *endpoints*.

The server does not fill a gap with an invented method. An identifier it does not know comes in `unknown_requirement_ids`, and the requirements without a published evidence pattern are counted in `coverage_gaps.requirements_without_evidence_pattern`, with a sample. Without `requirement_ids`, the matrix covers all the requirements of the level and is paginated with `offset` and `limit`.

## Output discipline {#disciplina-de-output}

- **Cite exact `CTRL-*`**, never textual approximations.
- Mark each *finding* as `manual-grounded` or `inferred` — never `verified` without human reading.
- For *controls absent from the returned `controls[]`*, write: *"No normative coverage in this scope — flag for human review."*
- **Do not declare regulatory compliance** on the basis of code.

## Skill / subagent — Claude Code {#skill--subagent--claude-code}

`.claude/agents/sbd-toe-pr-auditor.md`:

```markdown
---
name: sbd-toe-pr-auditor
description: Audita um Pull Request contra os controlos activos do SbD-ToE para o risk_level do projecto.
tools: Bash, Read, Grep, Glob, mcp__sbd-toe__*
---

# Workflow

1. Identifica risk_level (procura em CLAUDE.md, AGENTS.md ou pergunta).
2. Lista ficheiros alterados: `git diff --name-only origin/main...HEAD`.
3. Chama map_sbd_toe_review_scope com changedFiles (a lista) e riskLevel.
4. Para cada chapter devolvido, infere os concerns aplicáveis (ex.: cap. 06 → desenvolvimento; auth/logging se o código toca login/audit).
5. Chama consult_security_requirements(risk_level, concerns).
6. Para cada CTRL-* devolvido, examina os hunks relevantes (Read + Grep).
7. Produz relatório em Markdown com a estrutura da página de caso de uso.
8. Não inventa IDs. Não declara conformidade. Não trata o próprio código como evidência.
```

## Anti-patterns {#anti-patterns}

- ❌ Inventing `CTRL-00-99` because the control "fits".
- ❌ "PR compliant with NIS2" based on code alone.
- ❌ Mixing `CTRL-*` from chapters not returned by `map_sbd_toe_review_scope`.
- ❌ Skipping `consult_security_requirements` and going straight to `search_sbd_toe_manual` (the structural filter is lost).

## Related {#relacionado}

- [Grounded codegen](./codegen-grounded) — the reverse: generating code that already meets the controls.
- [A sprint with agents](./sprint-com-agentes): the matrix used in the test plan, before the code.
- [`map_sbd_toe_review_scope`](../05-tools-reference.md) in the reference.
