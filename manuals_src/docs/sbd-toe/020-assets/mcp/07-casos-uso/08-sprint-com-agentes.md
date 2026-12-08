---
id: sprint-com-agentes
title: Um sprint com agentes
description: Que ferramentas do MCP SbD-ToE servem cada momento do sprint do playbook «Um sprint com agentes» (ACME Telecom, aplicação «Minha Linha», L2), com o papel e o nível de cada agente, do refinamento à operação, e nas duas variações em que algo corre mal.
sidebar_label: Um sprint com agentes
sidebar_position: 8
tags:
  - mcp
  - casos-uso
  - agentic
  - sprint
  - apetite
  - especificação
  - testes
---

# Caso de uso — Um sprint com agentes

Este caso de uso é o gémeo operacional do playbook [«Um sprint com agentes»](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-sprint-com-agentes). O playbook segue uma história de produto da ACME Telecom ao longo de um sprint e diz o que acontece em cada momento, em AP1, AP2 e AP3. Esta página diz que chamadas ao servidor servem cada um desses momentos, com que papel e com que nível. As regras do processo, os quadros por grau e as razões ficam no playbook; aqui fica só o que o servidor faz.

As chamadas abaixo foram corridas contra o servidor com o *snapshot* que `sbd://toe/version` declara. Os identificadores citados (`VAL-001`, `ERR-003`, `DEV-004`, …) são os do playbook e saem todos destas respostas.

## Cenário {#cenario}

A aplicação de cliente «Minha Linha» está classificada em `L2`. Tem utilizadores autenticados e trata dados pessoais. A história é «Como cliente, quero filtrar as minhas faturas por período e descarregar uma fatura em PDF». A declaração que a equipa faz ao servidor para esta história é esta, e é a mesma em todos os momentos:

```json
{
  "risk_level": "L2",
  "exposure": "authenticated",
  "data_sensitivity": "personal",
  "concerns": ["validation", "api", "logging"],
  "task": "Filtrar faturas por período e descarregar a fatura em PDF (Minha Linha)"
}
```

O servidor não deduz esta declaração da história. Quem a escreve é a equipa, a partir da classificação da aplicação e do que a história toca, com os valores do vocabulário fechado em [`sbd://toe/activation-vocabulary`](../06-resources-prompts.md). O `task` fica registado como contexto e não muda a selecção.

## Configurar cada agente pelo papel e pelo nível {#configurar-agentes}

Cada agente do sprint é configurado para o seu papel e para `L2`, da mesma forma: pelo prompt `setup_sbd_toe_agent(riskLevel="L2", projectRole="<papel>")` no início da sessão, ou por uma *skill* gerada uma vez com `generate_sbd_toe_skill(role="<papel>", risk_level="L2", format="skill")` e guardada no repositório. Os papéis usados neste sprint são `product-owner`, `tech-lead`, `qa`, `developer`, `appsec-engineer` e `devops-sre`. O detalhe está em [Skills e agentes](../04-skills-agentes.md).

## 1. Refinamento — agente do Product Owner {#refinamento}

O agente do Product Owner pede a lista fechada de requisitos aplicáveis com a declaração acima:

```json
select_sbd_toe_requirements({
  "risk_level": "L2", "exposure": "authenticated", "data_sensitivity": "personal",
  "concerns": ["validation", "api", "logging"],
  "task": "Filtrar faturas por período e descarregar a fatura em PDF (Minha Linha)"
})
```

A resposta traz em `selection.selected` os requisitos que se aplicam, e entre eles estão os sete que o playbook põe nos critérios: `VAL-001`, `VAL-002`, `VAL-004`, `ACC-005`, `API-001`, `ERR-003` e `LOG-002`. Cada requisito vem com o seu `selection_trace`, o rasto da resolução: que declaração o activou e porquê. O `ERR-003`, por exemplo, entra pela baseline do cap. 02 em `L2`, com a categoria `ERR` activada pelo *concern* `validation`. O que ficou de fora também vem declarado, cada parte com a sua razão: `narrowed_out` (elegível mas não activado), `excluded_by_level` (não aplicável a `L2`), `recommended_at_level` (recomendado, mas não exigido, a este nível) e `out_of_scope_chapters`.

O agente escreve os critérios a partir desta lista, com os identificadores, e regista na história a declaração que usou. É isso que permite ao momento seguinte refazer a mesma pergunta.

## 2. Revisão da especificação — Tech Lead {#revisao-especificacao}

Quem revê a especificação repete a chamada com a declaração registada na história. A resposta é a mesma, byte a byte: o servidor é determinístico sobre o mesmo *snapshot*, e o `task` não entra na selecção. Se os critérios da história não batem com `selected`, a diferença está na declaração ou nos critérios, e não numa resposta diferente do servidor.

Para confirmar que nada aplicável ficou esquecido, o revisor lê as partes que ficaram de fora e as suas razões, na mesma resposta. Para saber de onde vem um requisito no Manual, `trace_sbd_toe_requirement_sources({"requirement_ids": ["ERR-003", "LOG-002"]})` devolve as âncoras de origem de cada um.

A classe da alteração e o apetite que se lhe aplica não vêm do servidor. São decisões da equipa, registadas na especificação conforme o [anexo de automatismos](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite).

## 3. Plano de testes — agente do QA {#plano-testes}

O agente do QA pede a matriz de verificação para os identificadores dos critérios:

```json
get_sbd_toe_verification_matrix({
  "risk_level": "L2",
  "requirement_ids": ["VAL-001", "VAL-002", "VAL-004", "ACC-005", "API-001", "ERR-003", "LOG-002"]
})
```

Cada linha de `rows` traz, para um requisito, o padrão de evidência (`evidence_pattern_id`), o controlo a que se liga, o método de validação (`validation_method`) e a evidência esperada (`expected_evidence`). Para o `ACC-005`, por exemplo, o método é testar os *endpoints* sem autenticação e sem autorização e confirmar a rejeição com o código adequado. O servidor não inventa um método quando não o tem: um identificador que não conhece vem em `unknown_requirement_ids`, e os requisitos sem padrão de evidência publicado são contados em `coverage_gaps.requirements_without_evidence_pattern`, com uma amostra. Para estes sete, `unknown_requirement_ids` vem vazio e a contagem é zero.

O plano diz de onde vem cada caso de teste: os de segurança, desta matriz; os funcionais, dos critérios do Product Owner. A matriz completa da aplicação, sem `requirement_ids`, é paginada (`offset`, `limit`). O detalhe está em [Auditoria de PR](./auditoria-pr#matriz-de-verificacao).

## 4. Implementação — agente implementador {#implementacao}

O agente implementador, configurado como `developer` em `L2`, pede o contexto da tarefa com a mesma declaração:

```json
prepare_sbd_toe_codegen_context({
  "risk_level": "L2", "exposure": "authenticated", "data_sensitivity": "personal",
  "concerns": ["validation", "api", "logging"],
  "task": "Filtrar faturas por período e descarregar a fatura em PDF (Minha Linha)",
  "mode": "codegen", "detail": "lista"
})
```

Com esta declaração, o conjunto não cabe no nível `lista`, e a resposta é `needs_decomposition`, com lotes executáveis em `requirement_ceiling.batches`. Executados os lotes, a união dos seus requisitos é exactamente a lista que o Product Owner recebeu no momento 1, sem faltas nem extras. Com `"detail": "full"`, a mesma chamada devolve `ready_for_codegen` com o conjunto inteiro de uma vez. Em qualquer dos casos, os identificadores citáveis formam um mundo fechado: o código, os testes e o PR só citam identificadores que a resposta trouxe.

O PR leva uma ficha com uma linha por requisito: o identificador, onde está a implementação, que teste o prova e o estado (implementado, provado por teste, ou em falta com a razão). O servidor dá os identificadores e o esqueleto de justificação (`security_rationale_template`); a ficha é escrita pelo agente e revista no momento seguinte. O detalhe está em [Codegen grounded](./codegen-grounded) e em [Agentic SDLC via MCP](./agentic-sdlc#ficha-do-pr).

O servidor não regista que *skills*, regras e requisitos o agente carregou. Esse registo, recomendado em AP2 e AP3, é da equipa, e o Manual ainda não lhe fixa um formato.

## 5. Verificação e revisão {#verificacao-revisao}

Quem revê o PR, ou o verificador distinto do autor, mapeia os ficheiros alterados para os capítulos do Manual:

```json
map_sbd_toe_review_scope({
  "changedFiles": ["src/invoices/filter.ts", "src/invoices/download.ts"],
  "riskLevel": "L2"
})
```

e pode pedir o contexto de revisão com a declaração da história e os mesmos ficheiros, com `prepare_sbd_toe_codegen_context` em `"mode": "review"` e `"changed_files"`. A ficha do PR confere-se contra a lista do momento 1: cada requisito tem de lá estar, com implementação e teste, ou com a razão da falta.

A classificação da alteração, isto é, se toca uma classe sensível e se altera testes existentes, é feita pelo pipeline e não pelo servidor, nem pela declaração do agente. O servidor diz que requisitos se aplicam ao que mudou; o pipeline decide a classe.

## 6. Release e operação {#release-operacao}

Na Definition of Done, `get_guide_by_role({"risk_level": "L2"})` mostra quem decide o quê. Em `decision_involvements.delegated_lines` vêm as linhas do Manual que remetem a aprovação para a alçada de uma política, com a alçada citada (`cited_authority`): a aprovação da release segue a Política 26 §4.1. Cada linha separa os papéis que a fonte afirma, por nível (`roles_asserted_by_level`), dos que só nomeia (`roles_not_asserted`). No *go/no-go* do cap. 10, o Product Owner vem nomeado e não afirmado. Com `role`, o campo `this_role` diz em que situação fica esse papel.

Em operação, o agente de triagem das vulnerabilidades trabalha com o AppSec Engineer. A gestão centralizada de *findings* com triagem e SLA (10-US-10) não tem atribuições publicadas e vem em `stories_without_assignments`, com os papéis que nomeia. A decisão assistida sobre *findings* (10-US-12) vem nas atribuições do AppSec Engineer e do DevOps/SRE, em `get_guide_by_role` com o papel e a fase.

## Variação A — uma alteração toca a troca de cartão SIM {#variante-autorizacao}

Quando o agente muda o passo de verificação de identidade antes de activar o novo cartão, a declaração dessa alteração inclui o *concern* `auth` e os ficheiros que mudaram:

```json
select_sbd_toe_requirements({
  "risk_level": "L2", "exposure": "authenticated", "data_sensitivity": "personal",
  "concerns": ["auth"],
  "changed_files": ["src/sim/second-copy/identity-check.ts"]
})
```

A selecção traz o `DEV-004`, a revisão com *checklist* de segurança das alterações a componentes de autenticação, autorização ou dados sensíveis, que o playbook pede ao Tech Lead e ao AppSec Engineer. Que a alteração é da classe 1 e vai sempre a uma pessoa, seja qual for o apetite, é decisão do pipeline. O servidor fornece os requisitos dessa revisão.

## Variação B — o agente enfraquece um teste {#variante-teste-enfraquecido}

A regra está na 10-US-24, «Critérios que um agente não consegue contornar», que `resolve_entities({"record_type": "user_story", "filters": {"id": "10-testes-seguranca-us-24"}})` devolve com os seus critérios BDD. Está atribuída ao QA e ao DevOps/SRE, e aparece em `get_guide_by_role({"risk_level": "L2", "role": "qa", "phase": "build"})`. A pesquisa `search_sbd_toe_manual` com a pergunta «O que acontece quando um agente altera, salta ou enfraquece um teste existente?» traz a mesma história em primeiro lugar, com citação.

Detectar que um teste existente mudou é trabalho do pipeline. O servidor não vê o repositório nem o PR; diz o que o Manual exige quando isso acontece.

## O que o servidor não faz neste sprint {#o-que-nao-faz}

- Não decide a declaração da história, a classe da alteração nem o apetite. Fornece os requisitos e as regras do Manual; as decisões são da equipa e do pipeline.
- Não guarda estado entre chamadas: a mesma declaração dá a mesma resposta, e é a história, no gestor de *backlog*, que guarda a declaração e a lista.
- Não regista o que cada agente carregou, nem as revisões feitas.

## Relacionado {#relacionado}

- [Exemplo: Um sprint com agentes](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-sprint-com-agentes): o playbook do Manual de que esta página é o gémeo.
- [Agentic SDLC via MCP](./agentic-sdlc): as paragens do processo, os graus de agentificação e a ficha do PR.
- [Codegen grounded](./codegen-grounded): os estados do `prepare` e a disciplina de citação.
- [Auditoria de PR](./auditoria-pr): a revisão do diff e a matriz de verificação.
- [Skills e agentes](../04-skills-agentes.md): como configurar cada agente pelo papel e pelo nível.
