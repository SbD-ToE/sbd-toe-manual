---
id: skills-agentes
title: Skills e agentes
description: Configurar o cliente AI (Claude, Copilot, Cursor) para consultar o SbD-ToE automaticamente — via skill files, agent files, instruções persistentes.
sidebar_label: Skills e agentes
sidebar_position: 4
tags:
  - mcp
  - skills
  - agentes
  - configuracao
---

# Skills e agentes

Há um efeito subtil no uso diário do MCP: as tools ficam disponíveis assim que o servidor liga, mas o cliente AI não as começa a usar espontaneamente. Falta-lhe o *quando*. Por isso, cada cliente moderno permite injectar instruções persistentes no início da conversa — *skill*, *agent file*, *rules* ou *system prompt*, conforme o cliente. É aí que se ensina o cliente a procurar o manual antes de improvisar.

Escrever estas instruções à mão dá trabalho e elas desactualizam-se depressa, por isso o servidor publica-as em `generate_sbd_toe_skill`. A *skill* gera-se uma vez, guarda-se no caminho canónico do cliente e volta a gerar-se depois de uma actualização do MCP, para ficar alinhada com a fonte.

## Mapeamento canónico cliente → ficheiro {#mapeamento-canónico-cliente--ficheiro}

| Cliente | Caminho do ficheiro | Escopo |
|---|---|---|
| **Claude Code** | Skill de papel: `.claude/skills/sbd-<role>.md` · subagent: `.claude/agents/sbd-<role>.md` (o `suggested_path` devolvido pela tool). O *agent guide* sem papel não traz `suggested_path` — guardá-lo num caminho à escolha, por exemplo `.claude/skills/sbd-toe.md` | Por projecto |
| **GitHub Copilot (VS Code)** | `.github/copilot-instructions.md` | Por repositório |
| **Cursor** | `.cursorrules` | Por projecto |
| **Windsurf / Codeium** | `.codeium/instructions.md` (ou skill equivalente) | Por projecto |
| **Genérico** | `AGENTS.md` na raiz | Por repositório |

## Gerar a skill {#gerar-a-skill}

Após instalado o MCP (ver [Instalação](./03-instalacao.md)), executar no cliente. A tool tem três formas:

| Chamada | Devolve |
|---|---|
| `generate_sbd_toe_skill()` | o *agent guide* canónico completo (sem especialização de papel) |
| `generate_sbd_toe_skill(role="appsec-engineer", format="skill")` | uma *skill* especializada no *slice* desse papel |
| `generate_sbd_toe_skill(role="devops-sre", format="subagent", flavour="harnessed")` | uma definição de *subagent* instalável |

**Parâmetros:**
- `role` — um dos papéis canónicos (aliases resolvem; papel desconhecido → erro com a lista completa). Sem `role`, devolve o *agent guide*.
- `format` — `skill` (ficheiro de orientação) ou `subagent` (definição de agente, `.claude/agents/…`).
- `flavour` — `harnessed` (embebe as tools `mcp__sbd-toe__*`; consulta o manual ao vivo) ou `skilled` (*slice* congelado, sem tools live, offline).
- `risk_level` (default `L2`), `phase`, `include_detail`, `tool_prefix`, `clientType` — opcionais.

A tool devolve `content` + `suggested_path` (nas skills e subagents de papel) + `meta.coverage` (capítulos, *user stories*, *checklist items* — cobertura **declarada**, nada truncado em silêncio). Guardar **bytewise** no `suggested_path` (ou no caminho equivalente da tabela cliente→ficheiro acima). O conteúdo começa com um cabeçalho identificador:

```
---
name: sbd-appsec-engineer
description: SbD-ToE appsec-engineer (L2) — … Queries the SbD-ToE MCP live.
tools: …, mcp__sbd-toe__get_guide_by_role, mcp__sbd-toe__consult_security_requirements, …
---
```

:::tip Refrescar
Uma skill `skilled` (ou o *agent guide* sem `role`) é uma cópia **estática** na altura da geração — re-gerar após cada *upgrade* do MCP. Uma skill/subagent `harnessed` consulta o manual **ao vivo**, por isso reflecte sempre a versão corrente sem re-gerar.
:::

---

## Inicializar a sessão {#inicializar-a-sessão}

Mesmo com a skill carregada, o cliente precisa de saber **risk level + role** do projecto. O *prompt* canónico é:

```
setup_sbd_toe_agent(riskLevel="<L1|L2|L3>", projectRole="<role>")
```

O resultado é o **estado inicial** da sessão:

- A exigência de cada capítulo no `riskLevel` — a aplicabilidade é graduada: todos os capítulos se aplicam, nenhum fica excluído
- *Domains* activos da ontologia
- Regras específicas do *role* (ex.: para `appsec-engineer`, ênfase em capítulos 03/06/10)

Sugestão: cravar este *prompt* como **primeira mensagem** de qualquer sessão em que o tema seja segurança no projecto. Convém não depender só dele: é um *prompt* MCP, e clientes sem suporte de *prompts* (como o Claude Desktop) não o expõem.

### O contrato declarativo {#o-contrato-declarativo}

Para uma tarefa concreta, o que a skill deve ensinar ao cliente é a porta de entrada `select_sbd_toe_requirements`: o agente **declara** o que leu — `risk_level`, `concerns`, `exposure`, `data_sensitivity`, `technologies`, `changed_files` — e o servidor seleciona os requisitos de forma determinística (`exposure: "local"` é válido mas inerte e, declarado sozinho, dá `needs_input`). O `task` fica registado, não é interpretado; sem declaração, a resposta é `needs_input`, com o vocabulário aceite (`sbd://toe/activation-vocabulary`). Para gerar código a seguir, `prepare_sbd_toe_codegen_context`. O `consult_security_requirements` continua útil, mas para outra pergunta: devolve o catálogo do nível, não a seleção para uma tarefa.

### Roles canónicos {#roles-canónicos}

Aceitam *aliases* — o servidor resolve automaticamente.

`developer` · `appsec-engineer` · `arquitetos-software` · `tech-lead` · `devops-sre` · `qa` · `security-champion` · `product-owner` · `scrum-master` · `operacoes` · `grc-compliance` · `gestao-executiva` · `auditores` · `fornecedores-terceiros` · `procurement` · `legal` · `rh-peopleops`

> São os papéis canónicos do manual ([Papéis e Responsabilidades](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)), um conjunto fechado que o servidor publica em [`sbd://toe/activation-vocabulary`](./06-resources-prompts.md), no campo `roles`. O servidor aceita *aliases* comuns (ex.: `appsec`→`appsec-engineer`, `devops`/`sre`→`devops-sre`, `ciso`→`gestao-executiva`, `compliance`→`grc-compliance`) e resolve-os sempre para um papel do conjunto.

---

## Padrões por cliente {#padrões-por-cliente}

### Claude Code {#claude-code}

Para além do `.claude/skills/sbd-toe.md`, é possível criar um *subagent* dedicado — gerável directamente com `generate_sbd_toe_skill(role="auditores", format="subagent")`, ou escrito à mão:

```markdown
---
name: sbd-toe-auditor
description: Auditor de PR contra o manual SbD-ToE — usa o MCP para verificar controlos activos.
tools: Bash, Read, Grep, Glob, mcp__sbd-toe__*
---

Quando recebes um PR para auditar:
1. Identifica o risk_level do projecto (procura em CLAUDE.md ou pergunta ao utilizador).
2. Chama `map_sbd_toe_review_scope` com a lista de ficheiros alterados.
3. Para cada chapter devolvido, chama `consult_security_requirements(risk_level, concerns)`.
4. Compara controlos activos ↔ código alterado; produz relatório com IDs `CTRL-*` citados.
5. Marca cada finding como `manual-grounded` ou `inferred` — nunca como `verified` sem leitura humana.
```

Ver receita completa em [Caso de uso — auditoria de PR](./casos-uso/auditoria-pr).

### GitHub Copilot {#github-copilot}

`.github/copilot-instructions.md` é carregado automaticamente em *Agent mode*. Adicionar uma secção dedicada após o conteúdo canónico:

```markdown
## Quando aplicar SbD-ToE

Sempre que a tarefa toque em segurança (autenticação, validação, logging,
gestão de segredos, IaC, containers, deploy, monitorização) — antes de propor
código, chamar `select_sbd_toe_requirements` declarando o que se leu
(risk_level, concerns, exposure, data_sensitivity, technologies,
changed_files), ou `prepare_sbd_toe_codegen_context` para gerar o código.
```

### Cursor {#cursor}

`.cursorrules` é único — o conteúdo do MCP cohabita com regras de projecto. Manter um **separador** explícito:

```markdown
# Regras do projecto
... regras existentes ...

# SbD-ToE (security guidance — não anula regras do projecto)
<!-- conteúdo do generate_sbd_toe_skill -->
```

---

## Skill *vs* agent file *vs* prompt directo {#skill-vs-agent-file-vs-prompt-directo}

Três níveis de integração — escolher consoante a maturidade da equipa:

| Nível | Quando | Como |
|---|---|---|
| **Prompt directo** | Adoção experimental, sessões pontuais | Chamar tools manualmente: "Usa `select_sbd_toe_requirements`, com a declaração do que foi lido, antes de propor código." |
| **Skill estática** | Adopção em projecto fixo | `generate_sbd_toe_skill(role, format="skill")` → guardar no caminho canónico (auto-carregada) |
| **Subagent / persona** | Workflows recorrentes (auditoria de PR, *codegen*, *threat model*) | `generate_sbd_toe_skill(role, format="subagent", flavour="harnessed")` → `.claude/agents/sbd-<role>.md` |

A receita completa para cada nível está em [Casos de uso](./casos-uso/) — cenários com exemplos *runnable*.

---

## A seguir {#a-seguir}

- Consultar a [referência completa de tools](./05-tools-reference.md) para saber o que cada uma faz e como combinar.
- Os [casos de uso](./casos-uso/) mostram fluxos completos (input → tool calls → output → resultado final).
