---
id: agentic-sdlc
title: Agentic SDLC via MCP
description: Como o MCP server SbD-ToE serve cada paragem do processo de desenvolvimento com agentes, do mandato ao kill-switch, e cada grau de agentificação, até à fábrica sem intervenção humana por alteração.
sidebar_label: Agentic SDLC via MCP
sidebar_position: 7
tags:
  - mcp
  - casos-uso
  - agentic
  - sdlc
  - mandate
  - apetite
  - eval-suite
---

# Caso de uso — Agentic SDLC via MCP

Este caso de uso é o gémeo operacional do playbook [«Agentic SDLC ponta-a-ponta»](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-agentic-sdlc). O playbook diz o que acontece em cada paragem do processo, que graus de agentificação existem e o que cada um exige, com a substância normativa e o cruzamento com o AI Act, a NIS2, o DORA e o CRA. Esta página diz que chamadas ao servidor servem cada paragem e cada grau. O servidor é a fonte do que o Manual diz; as decisões continuam a ser de quem opera o processo.

Há uma simetria neste caso: os agentes que fazem parte do processo (o que classifica o nível de outro agente, o que escreve o *threat model*, o que propõe o mandato, o que monta a *eval suite*) consultam o servidor antes de cada decisão, para que ela assente no Manual.

## Pré-requisitos {#pré-requisitos}

- MCP instalado (ver [Instalação](../03-instalacao.md)).
- Agente configurado pelo papel e pelo nível (ver [Skills e agentes](../04-skills-agentes.md)).
- O [playbook agentic](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-agentic-sdlc) como referência do processo.

## A porta de entrada: o conjunto agentic {#conjunto-agentic}

Para saber que requisitos do Manual se aplicam a um sistema com agentes, a chamada é uma selecção com o *concern* `agents`:

```json
select_sbd_toe_requirements({"risk_level": "L2", "concerns": ["agents"]})
```

O *concern* `agents` activa a categoria `AGN` (`REQ-AGN-001` a `REQ-AGN-004`) e, por regra nomeada, os requisitos de outras categorias que tratam de agentes e de componentes de IA, como `ARC-015`, `THR-008`, `OPS-011` a `OPS-014`, `CIC-011` e parte de `DEP-011` a `DEP-014`. Cada requisito vem com o `selection_trace` que diz porque entrou. O que entra em cada nível está em [`sbd://toe/activation-vocabulary`](../06-resources-prompts.md), no valor `agents`.

Para ler o que o Manual diz sobre agentes, sem selecção para um projecto, `explain_sbd_toe_topic({"category": "AGN", "risk_level": "L2"})` devolve os requisitos com o estado em cada nível (`applies_at`, `recommended_at`, `status_at_your_level`). Em `L1`, `REQ-AGN-003` e `REQ-AGN-004` são recomendados e não exigidos.

## Mapa por paragem do processo {#mapa-mcp-por-paragem-do-processo}

As paragens são as do playbook. Os exemplos usam `L2`.

| Paragem | Chamadas ao servidor | O que devolvem |
|---|---|---|
| **1. Adopção e nível A0–A4** | `select_sbd_toe_requirements` com `concerns: ["agents"]`; `explain_sbd_toe_topic` com `category: "AGN"` | Os `REQ-AGN-*` e o resto do conjunto agentic, com o estado em cada nível |
| **2. Threat modeling** | `get_threat_landscape({"risk_level": "L2", "concerns": ["agents"]})`; `search_sbd_toe_manual` com «playbook agentic threat library» | As ameaças aplicáveis, paginadas, com os controlos que as tratam; o texto do *playbook* agentic do cap. 03 |
| **3. Arquitectura** | `resolve_entities({"record_type": "requirement", "filters": {"requirement_id": "ARC-015"}})`; selecção com `concerns: ["agents", "architecture"]` | O texto completo do `ARC-015` e os requisitos de arquitectura que o acompanham |
| **4. Mandato** | `get_guide_by_role` com o papel de quem aprova; `search_sbd_toe_manual` com «conteúdo mínimo do mandate» | As práticas e as decisões do papel, incluindo as linhas que delegam a aprovação numa política; o texto da Política 38 |
| **5. Identidade na pipeline** | `map_sbd_toe_review_scope({"changedFiles": [".github/workflows/agent-runner.yml"], "riskLevel": "L2"})`; selecção com `concerns: ["agents", "secrets", "build"]` | Os capítulos que os ficheiros da pipeline tocam; os requisitos de identidade e de segredos |
| **6. Prompts e *skills* como código** | `search_sbd_toe_manual` com «prompts como código skill files»; `resolve_entities` para `IDE-004` | O texto do cap. 06 sobre *prompts* como código; o `IDE-004`, para os servidores MCP e as *skills* no posto do programador |
| **7. AI BOM e cadeia de fornecimento** | `explain_sbd_toe_topic({"category": "DEP", "risk_level": "L2"})`; selecção com `concerns: ["supply_chain"]` | `DEP-011` a `DEP-014` e o resto da categoria, com o estado em cada nível |
| **8. *Eval suite*** | `get_guide_by_role` com `role: "qa"` e `phase: "test"`; `search_sbd_toe_manual` com «eval suites contínuas para agentes» | As práticas de teste do papel; a secção C5 do cap. 10 |
| **9. Release** | `get_guide_by_role` com `phase: "deploy"`; `get_sbd_toe_verification_matrix` com os ids do conjunto | As práticas de release; o método de validação e a evidência esperada de cada requisito |
| **10. Telemetria** | `explain_sbd_toe_topic({"category": "OPS", "risk_level": "L2"})` | `OPS-011` a `OPS-014`, com o estado em cada nível (`OPS-014` só é exigido em `L3`) |
| **11. Revisão e renovação** | `get_guide_by_role` com `role: "appsec-engineer"` e `phase: "govern"` | As práticas de revisão do papel |

Quando uma paragem pede conteúdo que o *snapshot* servido não tem, o agente consulta o Manual publicado em vez de inventar (ver [content lag](../10-troubleshooting-faq.md#content-lag)).

## Graus de agentificação {#graus-de-agentificacao}

O playbook descreve seis graus, do assistente no IDE à fábrica sem intervenção humana por alteração, e as três escalas que não se confundem: o nível de risco da aplicação (`L1`–`L3`), a autonomia de cada agente (A0–A4) e o apetite, isto é, onde está o humano no processo de alteração (AP1–AP3). O servidor recebe só o nível de risco, em `risk_level`. A autonomia e o apetite são declarados no mandato e no registo de apetite, que vivem no repositório da equipa; o servidor serve as regras do Manual sobre eles.

| Grau | O que o servidor serve |
|---|---|
| **(i) Assistente no IDE** e **(ii) chat ou CLI que escreve ficheiros** | Consulta: `explain_sbd_toe_topic`, `search_sbd_toe_manual`; o `IDE-004` para os servidores MCP e as *skills* instalados |
| **(iii) Agente abre PRs, humano revê** | O conjunto fechado da tarefa (`select_sbd_toe_requirements`, `prepare_sbd_toe_codegen_context`), a [ficha do PR](#ficha-do-pr) e a revisão do diff ([Auditoria de PR](./auditoria-pr)) |
| **(iv) Agente no CI/CD** | O mesmo, com os ficheiros da pipeline e da infraestrutura em `changed_files`, e os *concerns* `build`, `deployment` e `iac` |
| **(v) Vários agentes, humano na release** | A mesma declaração dá a mesma lista a quem escreve e a quem verifica, que assim trabalham sobre o mesmo conjunto sem se copiarem |
| **(vi) Fábrica sem intervenção humana por alteração** | Ver a secção seguinte |

O caso de uso [«Um sprint com agentes»](./sprint-com-agentes) mostra estas chamadas numa história concreta, momento a momento, com o papel e o nível de cada agente.

## A fábrica sem intervenção humana por alteração {#fabrica-sem-intervencao}

Em AP3, a pessoa responsável aprova os critérios e o mandato, em vez de cada alteração. O servidor dá a essa fábrica uma entrada que se pode auditar: a mesma declaração, sobre o mesmo *snapshot*, dá sempre a mesma lista, byte a byte; cada requisito traz o rasto de porque entrou; o que ficou de fora vem declarado com a razão (`narrowed_out`, `excluded_by_level`, `recommended_at_level`, `out_of_scope_chapters`); e os identificadores citáveis formam um mundo fechado. Um critério de promoção pode, por isso, exigir que a ficha do PR cubra a lista que o servidor devolve para a declaração registada na história, e um auditor pode refazer a pergunta e obter a mesma resposta.

O servidor não faz o resto do que o AP3 pede, e esta página não o substitui. A classificação das alterações nas classes sensíveis é do pipeline. A verificação independente, a amostragem revista por uma pessoa, o *rollback*, o *kill-switch* e a aprovação dos critérios são da equipa, do pipeline e de quem responde pelo registo de apetite. O servidor não guarda estado entre chamadas nem regista que agente pediu o quê.

## Ficha do PR {#ficha-do-pr}

Um PR escrito por agente leva uma ficha com uma linha por requisito da lista que o servidor devolveu para a tarefa:

| Requisito | Implementação | Teste | Estado |
|---|---|---|---|
| `ERR-003` | `src/invoices/download.ts`, resposta única para fatura inexistente ou de outra linha | `tests/invoices/err003.test.ts` | Provado por teste |
| `LOG-002` | `src/invoices/download.ts`, registo do actor, da fatura e do resultado | `tests/invoices/log002.test.ts` | Provado por teste |
| `…` | | | Em falta, com a razão |

A ficha é escrita pelo agente e revista na verificação. O servidor fornece os identificadores, o requisito completo de cada um e o esqueleto de justificação (`security_rationale_template` do `prepare`). Os identificadores na ficha têm de estar todos na resposta: um identificador que lá não está não se cita.

## Disciplina de output {#disciplina-de-output}

Em cada paragem, o agente que consulta o servidor:

1. Cita o identificador exacto devolvido (`REQ-AGN-001`, `ARC-015`, `DEP-012`, `OPS-014`), sem improvisar.
2. Marca o rótulo epistémico (ver [Epistémica e anti-patterns](../09-epistemica-anti-patterns.md)): `manual-grounded` para o que veio do servidor, `observed` para o que verificou no repositório ou no sistema, `inferred` para a combinação dos dois, e `not verified` quando não tem evidência.
3. Preserva o `mandate_ref` em todos os artefactos que gera (*manifests* da pipeline, eventos de auditoria, relatórios de *eval*), para que a auditoria reconstrua que agente agiu, sob que mandato e com que autoridade.
4. Distingue código, testes e evidência (ver [Codegen grounded](./codegen-grounded)): os testes são evidência, o código não é.

## Sequência típica numa sessão {#sequência-típica-numa-sessão}

Para uma decisão concreta, por exemplo se um agente pode subir de A2 para A3:

1. O prompt `setup_sbd_toe_agent(riskLevel="L2", projectRole="appsec-engineer")` configura a sessão pelo papel e pelo nível.
2. O agente lê `sbd://toe/agent-guide`, uma vez por sessão.
3. `select_sbd_toe_requirements({"risk_level": "L2", "concerns": ["agents"]})` confirma que `REQ-AGN-002` (nível de autonomia classificado) se aplica.
4. `search_sbd_toe_manual` com «níveis de autonomia A0 A4 critérios para subir de nível» devolve a regra de promoção, com citação.
5. `get_guide_by_role({"risk_level": "L2", "role": "appsec-engineer", "phase": "govern"})` devolve as práticas de revisão aplicáveis.
6. O agente lê o estado real no repositório: o mandato em vigor, os exercícios do *kill-switch* e os resultados da *eval suite*.
7. O agente devolve a recomendação à pessoa que pediu, com os identificadores citados (`manual-grounded`), o que verificou (`observed`), a conclusão (`inferred`) e o que falta (`not verified`). A decisão de subir de nível não é do agente.

## Skill / subagent — Claude Code {#skill--subagent--claude-code}

`.claude/agents/sbd-toe-agentic-sdlc.md`:

```markdown
---
name: sbd-toe-agentic-sdlc
description: Suporta o processo agentic SDLC consultando o MCP SbD-ToE em cada paragem. Não decide; recolhe evidência grounded e propõe a uma pessoa.
tools: Read, Glob, Grep, mcp__sbd-toe__*
---

# Workflow

1. Ler sbd://toe/agent-guide (uma vez por sessão).
2. Identificar a paragem do processo em causa (referência: o playbook
   /sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-agentic-sdlc).
3. Para essa paragem, invocar as chamadas indicadas no «Mapa por paragem».
   O conjunto agentic vem de select_sbd_toe_requirements com concerns ["agents"].
4. Combinar com a leitura do repositório (mandatos, relatórios de eval,
   registos de auditoria), separando manual-grounded de observed.
5. Devolver a uma pessoa:
   - os identificadores do Manual citados (manual-grounded)
   - o estado observado (observed)
   - a inferência sustentada (inferred)
   - o que falta (not verified)
   - a recomendação, com as dúvidas

# Hard rules

- Só se citam identificadores devolvidos pelo servidor.
- Na dúvida, marcar not verified em vez de assumir.
- Em decisões A3/A4, propor e nunca decidir; a escalada ao CISO segue
  a Política 38 §5.3.
- O mandate_ref fica em todos os artefactos produzidos.
```

## Anti-patterns {#anti-patterns}

- ❌ **«O agente consultou o MCP e disse que sim»** sem identificadores citados: perde-se a razão de usar o servidor, que é a citação verificável.
- ❌ **Não separar `manual-grounded` de `observed`**: o que o Manual diz e o estado do repositório são factos diferentes, e a conclusão que os junta é uma inferência.
- ❌ **Saltar paragens por estarem «implícitas»**: cada paragem tem o seu critério de aceitação, e o implícito não é evidência.
- ❌ **Subir de nível A com base em conversa no chat, sem `mandate_ref`**: viola a Política 38 §5.5, que não admite emendas informais.
- ❌ **Tratar o servidor como quem decide**: o servidor devolve o que o Manual diz; a aplicação ao caso concreto é de quem opera o processo.

## Relacionado {#relacionado}

- [Exemplo: Agentic SDLC ponta-a-ponta](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-agentic-sdlc): o playbook do Manual de que esta página é o gémeo.
- [Um sprint com agentes](./sprint-com-agentes): uma história seguida momento a momento, com o papel e o nível de cada agente.
- [Codegen grounded](./codegen-grounded): a disciplina de citação aplicada à geração de código.
- [Threat modeling](./threat-modeling): a paragem 2 em detalhe.
- [Bootstrap de governança](./governance-bootstrap): os artefactos de governação, incluindo os do mandato.
- [Auditoria de PR](./auditoria-pr): a revisão do diff e a matriz de verificação.
- [Epistémica e anti-patterns](../09-epistemica-anti-patterns.md): os rótulos `manual-grounded`, `observed`, `inferred` e `not verified`.
