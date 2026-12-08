---
id: auditoria-pr
title: Auditoria de PR
description: Review automatizada de Pull Requests contra os controlos activos do risk_level — findings citáveis por CTRL-*.
sidebar_label: Auditoria de PR
sidebar_position: 1
tags:
  - mcp
  - casos-uso
  - review
  - audit
---

# Caso de uso — Auditoria de PR

Considere-se um PR aberto a meio da tarde de sexta. Toca autenticação, logging e um ficheiro de configuração — exactamente o tipo de mistura que o reviewer humano tem dificuldade em rever em profundidade quando há outras seis revisões na fila. O objectivo deste caso de uso é dar ao agente uma rotina disciplinada para essa revisão: que examine o diff *contra os controlos activos do projecto*, devolva *findings* com `CTRL-*` reais do manual, e nunca declare conformidade só por o código existir.

## Pré-requisitos {#pré-requisitos}

- MCP instalado (ver [Instalação](../03-instalacao.md))
- Skill canónica em `.claude/skills/sbd-toe.md` (ver [Skills](../04-skills-agentes.md))
- *Risk level* do projecto conhecido — assumir `L2` no exemplo

## Fluxo {#fluxo}

### 1. Identificar o escopo do PR {#1-identificar-o-escopo-do-pr}

```
git diff --name-only origin/main...HEAD
```

→ ex.: `src/auth/login.ts`, `src/middleware/audit.ts`, `config/prod.yaml`

### 2. Mapear ficheiros → capítulos {#2-mapear-ficheiros--capítulos}

```
map_sbd_toe_review_scope({
  "changedFiles": ["src/auth/login.ts", "src/middleware/audit.ts", "config/prod.yaml"],
  "riskLevel": "L2"
})
```

**Output esperado** (forma):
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

Um caminho que a tabela publicada não mapeia não é ignorado: cai na guarda dos capítulos fundacionais, e `pathMapping` diz qual foi o caso de cada ficheiro.

### 3. Listar controlos activos por *concern* {#3-listar-controlos-activos-por-concern}

```
consult_security_requirements({"risk_level": "L2", "concerns": ["auth", "logging", "config"]})
```

Devolve `controls[]` filtrados — usar **apenas estes IDs** no relatório.

:::tip Alternativa declarativa
Em vez de inferir os *concerns* à mão, a lista de ficheiros alterados pode ser declarada diretamente em `changed_files` de [`select_sbd_toe_requirements`](../05-tools-reference.md), que ativa os capítulos pela tabela publicada. Para fechar a auditoria com a evidência esperada, ver a [matriz de verificação](#matriz-de-verificacao).
:::

### 4. Cruzar diff ↔ controlos {#4-cruzar-diff--controlos}

Para cada *hunk* relevante, identificar:

- **`CTRL-*` cobertos** — explicitamente endereçados pelo código
- **`CTRL-*` em risco** — não-cobertos, mas no escopo
- **`CTRL-*` neutros** — não aplicáveis a este *hunk*

### 5. Gerar relatório {#5-gerar-relatório}

Estrutura obrigatória:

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

## Matriz de verificação {#matriz-de-verificacao}

Para cada requisito em jogo, a matriz de verificação diz como se prova e que evidência se espera. Serve a auditoria do PR, para saber o que procurar nos testes e nos registos, e serve o plano de testes antes do código, como no [sprint com agentes](./sprint-com-agentes#plano-testes).

```
get_sbd_toe_verification_matrix({
  "risk_level": "L2",
  "requirement_ids": ["ACC-005", "ERR-003", "LOG-002"]
})
```

Cada linha de `rows` traz o requisito, o padrão de evidência (`evidence_pattern_id`), o controlo a que se liga, o método de validação (`validation_method`) e a evidência esperada (`expected_evidence`). Para o `ACC-005`, o método é testar os *endpoints* sem autenticação e sem autorização e confirmar a rejeição com o código adequado, e a evidência esperada é o registo da rejeição e os testes automatizados dos *endpoints*.

O servidor não preenche uma lacuna com um método inventado. Um identificador que não conhece vem em `unknown_requirement_ids`, e os requisitos sem padrão de evidência publicado são contados em `coverage_gaps.requirements_without_evidence_pattern`, com uma amostra. Sem `requirement_ids`, a matriz cobre todos os requisitos do nível e é paginada com `offset` e `limit`.

## Disciplina de output {#disciplina-de-output}

- **Citar `CTRL-*` exactos**, nunca aproximações textuais.
- Marcar cada *finding* como `manual-grounded` ou `inferred` — nunca `verified` sem leitura humana.
- Para *controlos ausentes do `controls[]`* devolvido, escrever: *"Sem cobertura normativa neste escopo — flag para human review."*
- **Não declarar conformidade regulatória** com base em código.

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

- ❌ Inventar `CTRL-00-99` porque o controlo "encaixa".
- ❌ "PR compliant with NIS2" baseado só em código.
- ❌ Misturar `CTRL-*` de capítulos não devolvidos por `map_sbd_toe_review_scope`.
- ❌ Saltar `consult_security_requirements` e ir directo a `search_sbd_toe_manual` (perde-se o filtro estrutural).

## Relacionado {#relacionado}

- [Codegen grounded](./codegen-grounded) — o reverso: gerar código já cumprindo controlos.
- [Um sprint com agentes](./sprint-com-agentes): a matriz usada no plano de testes, antes do código.
- [`map_sbd_toe_review_scope`](../05-tools-reference.md) na referência.
