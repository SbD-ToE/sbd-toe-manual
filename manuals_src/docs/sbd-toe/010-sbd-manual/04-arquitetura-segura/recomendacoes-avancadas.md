---
id: recomendacoes-avancadas
title: Recomendações Avançadas - Arquitetura Segura
description: Práticas avançadas para contextos de elevada maturidade em arquitetura segura
tags: [avancado, arquitetura, maturidade, zero-trust, sbomm]
sidebar_position: 30
---

# Recomendações Avançadas - Arquitetura Segura

Este documento complementa as práticas fundamentais do capítulo com recomendações orientadas a contextos de **elevada maturidade organizacional**, sistemas críticos ou ambientes regulamentados.

> As recomendações aqui descritas são opcionais, mas altamente desejáveis para equipas que já aplicam os requisitos ARC de forma consistente.

---

## 🧱 Recomendações Arquitetónicas Avançadas {#-recomendações-arquitetónicas-avançadas}

| Prática / Recomendação                             | Benefício direto                             | Requisitos reforçados |
|------------------------------------------------------|------------------------------------------------|------------------------|
| Adotar o princípio de Zero Trust entre microserviços  | Reduz risco de lateral movement                | ARC-002, ARC-006       |
| Aplicar OPA ou rego para enforcement dinâmico        | Governa políticas de acesso da arquitetura       | ARC-001, ARC-008       |
| Usar sidecars para segurança e comunicação interservice | Cria controlo de rede e logging distribuído   | ARC-006, ARC-008       |
| Aplicar segmentação em ambiente de CI/CD             | Garante que a execução reflete o desenho arquitetónico | ARC-011, ARC-013 |
| Integrar threat modeling em stories e epics          | Deteta falhas antes do desenho detalhado       | ARC-005, ARC-010       |
| Formalizar ADRs para todas as decisões de arquitetura  | Melhora auditabilidade e revisão futura        | ARC-004                |
| Validar consistência entre arquitetura e SBOMs       | Garante que o SBOM reflete a arquitetura planeada | ARC-010; `DEP-001` (Cap. 05) |

---

## 🧩 Modelos e Frameworks Recomendados {#-modelos-e-frameworks-recomendados}

- **Modelo de Confiança por Contexto** (Context-Aware Trust Models)
- **Architecture Decision Records (ADRs)** com integração Git
- **Modelos de Zoneamento Baseado em Risco**
- **Threat Modeling como parte da Definition of Done**
- **Frameworks**: SABSA, ISO/IEC 42010, NIST SP 800-160 Vol 1
- **SBOMM** (Security BOM Maturity Model) - integração entre arquitetura e composição de software

---

## ✅ Quando aplicar estas recomendações? {#-quando-aplicar-estas-recomendações}

- Ambientes regulamentados (financeiro, saúde, defesa)
- Arquiteturas distribuídas de alta complexidade (ex: multicloud, event-driven)
- Plataformas com alto volume de integração externa
- Organizações com função de arquitetura ou segurança dedicada

> 🧭 Estas recomendações correspondem aos níveis mais elevados de maturidade do SAMM e do DSOMM; o SSDF não define níveis de maturidade.

---

## 🤖 Padrões arquitetónicos para sistemas AI/ML {#ai-ml}

Sistemas que integram componentes de inteligência artificial — LLMs em interface conversacional, modelos preditivos, sistemas de retrieval-augmented generation (RAG), agentes autónomos com tool invocation — introduzem padrões arquitetónicos com superfícies de ataque qualitativamente distintas das aplicações tradicionais. As recomendações nesta secção complementam (não substituem) ARC-001..ARC-013 e operacionalizam os requisitos [ARC-014](./addon/catalogo-requisitos-arquitetura#arc-014) e [ARC-015](./addon/catalogo-requisitos-arquitetura#arc-015).

### Trust zones em arquitecturas AI/ML {#trust-zones-em-arquitecturas-aiml}

Componentes AI/ML introduzem três classes de fronteira de confiança que devem ser explicitamente marcadas em DFDs:

| Boundary | Descrição | Ameaças canónicas | Controlos arquitectónicos típicos |
|---|---|---|---|
| **Training-time** | Entre datasets externos e pipeline de treino | Training data poisoning (`AML.T0020`); Publish Poisoned Datasets (`AML.T0019`); ML02-2023 Data Poisoning | Curadoria de fontes; checksum/signature de datasets; isolamento de pipeline de treino; revisão humana antes de retraining |
| **Inference-time** | Entre input externo (utilizador, RAG retrieval, file ingestion) e contexto do modelo | Prompt injection directa e indirecta (LLM01-2025; `AML.T0051.001`); `AML.T0093` Prompt Infiltration via Public-Facing App | Input sanitization específico para prompt context; separação clara entre system prompt e user input; output filtering anti-extracção de system prompt |
| **Agentic** | Entre output do modelo e tool invocations executadas (functions, MCP servers, APIs) | Exfiltration via AI Agent Tool Invocation (`AML.T0086`); AI Agent Tool Poisoning (`AML.T0110`); Data Destruction via AI Agent (`AML.T0101`); LLM06-2025 Excessive Agency | Aprovação humana para acções write/mutativas; rate limiting por tool; allowlist de tool scopes; logging completo de tool calls (ver Cap. 12 — observabilidade AI) |

### Boundary controls para prompt injection {#boundary-controls-para-prompt-injection}

A prompt injection ocupa a primeira posição do OWASP Top 10 for LLM Applications 2025 (LLM01:2025). Controlos arquitectónicos relevantes:

- **Separar canalmente** system prompt (configuração da aplicação) de user input (dados não confiáveis) — usar mensagens estruturadas (ex: roles `system`/`user`/`assistant`) em vez de string concatenation
- **Tratar todo conteúdo retrieval-augmented como user-level untrusted** — em sistemas RAG, documentos retornados são dados externos; aplicar mesmos controlos que ao input directo do utilizador (`AML.T0051.001` Indirect Prompt Injection)
- **Output filtering** anti-extracção de system prompt (`AML.T0069.002`); detectar padrões de exfiltração de instruções
- **Confidentialidade de system prompts** — não assumir que o conteúdo é secreto; arquitectar como se fosse público

### LLM ↔ backend tool invocation security {#llm--backend-tool-invocation-security}

Agentes AI com capacidade de invocar tools backend (APIs, file systems, databases via MCP, function calls) exigem isolamento arquitectónico análogo a controlo de privilégios em sistemas tradicionais:

- **Princípio de menor privilégio aplicado a agentes** — cada tool exposta a um agente AI deve ter scope mínimo necessário; agentes não devem operar com credentials de utilizador real (LLM06-2025 Excessive Agency)
- **Aprovação humana out-of-band** para tool calls com impacto crítico (delete, transfer, send) — particularmente relevante em workflows em que o agente é autónomo
- **Auditoria completa de tool invocations** — cada chamada com timestamp, contexto, agent identity, scope; integrar com pipeline de observabilidade do Cap. 12 (`AML.M0024` AI Telemetry Logging)
- **Validação de MCP servers e tools** como dependências de supply chain — ver Cap. 5 §AI/ML para framing supply chain (`AML.T0110` AI Agent Tool Poisoning)

### Considerações de design {#considerações-de-design}

- **AI components NÃO são bibliotecas opacas** — devem aparecer como participantes distintos em DFDs de arquitectura, com inputs, outputs, dependências (modelos, datasets, prompts) e trust boundaries explicitamente modeladas
- **Cross-zone propagation** — outputs de modelos AI podem propagar-se a zonas de confiança elevada (ex: model output usado para tomar decisões automáticas em sistemas críticos); aplicar mesma análise de propagation que aplicaria a inputs externos não confiáveis
- **Resiliência a model degradation** — design considera fallback para quando o modelo está indisponível, retorna outputs degradados, ou foi comprometido (`AML.T0031` Erode AI Model Integrity)

> A análise de threat modeling para arquitecturas AI/ML usa MITRE ATLAS como complemento a STRIDE — ver [Cap. 03 — Metodologias AI/ML](../threat-modeling/addon/metodologias-e-ferramentas#ai-ml).

### Padrões para agentes AI como *principals* (ARC-015) {#agentes-principals}

Os padrões acima cobrem *componentes AI/ML* em geral. Quando o sistema tem **agentes autónomos** que executam acções com efeito real — invocar tools, criar PRs, ler segredos, fazer deploy, escrever em sistemas externos — adopta-se uma postura arquitectónica diferente: trata-se o agente como **mais um *principal* não-humano**, sujeito aos mesmos princípios que aplica-se a *workload identities* tradicionais, especializados para o caso em que quem decide a próxima acção é um modelo.

Esta secção operacionaliza o requisito [ARC-015](./addon/catalogo-requisitos-arquitetura#arc-015) e cruza com os requisitos `REQ-AGN-001..004` definidos no [Cap. 02 — Modelo de níveis de autonomia](../requisitos-seguranca/addon/governanca-automatismos#niveis-autonomia).

#### Identidade do agente — workload identity efémera {#identidade-do-agente--workload-identity-efémera}

- **Identidade dedicada por agente** (e por ambiente). O agente recebe credenciais via **OIDC / workload identity**, com TTL ≤ 1h, sem reutilização de identidade humana. Princípio idêntico ao US-04 do Cap. 07 e ao US-10 do Cap. 08 — aplicado a um novo tipo de *principal*.
- **Scope mínimo por tool** (e por ambiente, ver `ARC-011`). Um agente que precisa de abrir PRs **não recebe** *scope* para apagar o repositório; um agente que opera em *staging* **não vê** credenciais de *production*. Sem excepções tácitas.
- **Revogação por *kill-switch*** (ver [`REQ-AGN-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) tem de ser arquitectonicamente possível em segundos — i.e. a revogação de credenciais não pode depender de redeploy ou de propagação eventual.

> A regra que aplica-se para *workload identity* humana — *"se há que partilhar a credencial, o desenho está errado"* — vale literalmente para agentes. Se dois agentes partilham a mesma identidade, o *audit trail* deixa de ser útil.

#### Intent declaration antes de tool calls destrutivos {#intent-declaration-antes-de-tool-calls-destrutivos}

Em níveis A2+, antes de cada *tool call* com efeito destrutivo, *side-effectful* ou em sistemas externos críticos, o agente declara à infraestrutura **o que vai fazer e porquê**. O *intent* é um evento estruturado, registado em audit, com (no mínimo): identidade do agente, *tool* a invocar, argumentos materiais, *intent* humano-legível, *expected outcome*, *risco residual* na perspectiva do agente. O *gate* operacional valida *intent* declarado vs *acção real executada* a posteriori — divergência é sinal de incidente.

| Campo do *intent event* | Propósito |
|---|---|
| `agent_id` | Identidade do *principal* (ARC-015) |
| `mandate_ref` | Versão do *mandate* sob o qual o agente opera ([`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) |
| `tool` + `args` | O que vai ser invocado e com que argumentos materiais |
| `intent` | Frase humano-legível: "vou fazer X para resolver Y" |
| `expected_outcome` | Estado pós-acção esperado |
| `risk_self_assessment` | O que o agente considera como risco residual da acção |

Este desenho não pede que o agente *peça permissão* a cada passo — pede que **deixe rasto** do que tencionava fazer antes de o fazer. A diferença é operacional: permite-nos comparar intenção e acção, e detectar comportamento off-policy mesmo quando a acção isolada parece legítima.

#### Aprovação humana out-of-band {#aprovação-humana-out-of-band}

Para acções com efeito crítico (delete, transfer, send, deploy, rotate-secrets, contactar sistemas externos sensíveis), exige-se aprovação fora do canal do agente: Slack approval, GitHub review com 2FA, webhook assinado, *push notification* a humano de plantão. Se o canal de aprovação for o mesmo onde o agente actua, a aprovação fica sujeita aos mesmos adversários do canal principal (prompt injection inclusive); com a aprovação out-of-band, quem confirma é um humano real, num canal independente. A aprovação por acção segue o grau de autonomia: em A3, é substituída por *revert* automático e notificação; em A4, por auditoria periódica ([Política 16 §11.2](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#112-regras-operacionais-para-a2)). As acções irreversíveis de facto e as dos agentes de sistemas de IA de risco elevado mantêm-na ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-invariantes)).

#### Kill-switch operacional {#kill-switch-operacional}

O *kill-switch* ([`REQ-AGN-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) é um mecanismo arquitectónico, não um botão simbólico. Compõe-se de:

- **Revogação imediata de credenciais** (revogação do token OIDC; *workload identity* binding invalidado em segundos).
- **Terminação do *runtime*** do agente (sessão MCP encerrada; *worker* terminado).
- **Isolamento do *namespace*** onde o agente operava (impedir reanimação até diagnóstico).
- **Sinal operacional** (alerta on-call) para garantir que humano sabe que disparou.

Em A3/A4 exercitamos o *kill-switch* em sandbox/staging com cadência registada (≥ 1×/trimestre para A3, ≥ 1×/mês para A4). Sem este exercício, o *kill-switch* é decorativo.

#### Audit completo por tool invocation {#audit-completo-por-tool-invocation}

Cada *tool call* gera um *audit event* estruturado — não basta logar "agente fez algo". Sugere-se como mínimo:

- `timestamp`, `agent_id`, `session_id`, `mandate_ref`, `autonomy_level` (A0–A4)
- `tool`, `tool_version`, `args` (com redação de PII e segredos)
- `intent_event_ref` (referência ao *intent* declarado, se A2+)
- `outcome`: success / failure / timeout / rejected_by_gate; payload de retorno (resumido)
- `external_effect`: se o tool afectou sistema externo, qual e como (URL, recurso, mudança de estado)

Estes eventos alimentam directamente a observabilidade do Cap. 12 ([`OPS-012`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-012)) e a evidência de auditoria operacional periódica (Cap. 14).

> 🧭 Tudo o que descrevemos nesta secção é especialização do que já praticamos para identidades não-humanas tradicionais. Se a equipa já tem maturidade em OIDC + scope mínimo + audit por invocação, falta-lhe apenas reconhecer o agente como mais um *principal* a passar pelo mesmo crivo — e adicionar *intent declaration* e *kill-switch* exercitado, que são as duas peças genuinamente novas.

### Fontes de conhecimento do agente {#rag-patterns}

Um modelo recebe no contexto, além do pedido do utilizador e do *system prompt*, conteúdo que vem de outras fontes: documentos recuperados de um índice vectorial (RAG), factos e relações de um grafo de conhecimento, a memória que o próprio agente guardou em sessões anteriores, as instruções e os ficheiros de uma *skill*, e as respostas das ferramentas que invoca. Qualquer destas fontes consegue mudar o comportamento do modelo tanto quanto o texto do utilizador, e chega por um canal que parece interno. Por isso o Manual trata-as todas com uma só fronteira de confiança, a do conteúdo recuperado (`retrieved_context`), e com os mesmos controlos, a que cada tipo de fonte acrescenta o que tem de próprio. As fontes externas agrupam a ameaça da mesma forma: o OWASP como *Memory & Context Poisoning* (ASI06) e o MITRE ATLAS como `AML.T0080` AI Agent Context Poisoning.

Esta secção complementa as [trust zones em arquitecturas AI/ML](#ai-ml) e os [boundary controls para prompt injection](#boundary-controls-para-prompt-injection).

O diagrama mostra a fronteira única: o pedido e as instruções entram no contexto pelo seu canal, e tudo o que vem das fontes de conhecimento passa pela mesma fronteira, com proveniência, integridade e autorização na recuperação, e entra como conteúdo não confiável. O próprio agente escreve na memória e recebe as respostas das ferramentas que invoca, e é por isso que essas fontes também passam pela fronteira.

```mermaid
flowchart LR
  subgraph F["Fontes de conhecimento"]
    direction TB
    f1["Índice vectorial (RAG)"]
    f2["Grafo de conhecimento"]
    f3["Memória entre sessões"]
    f4["Skills e ficheiros de instruções"]
    f5["Respostas de ferramentas"]
  end
  F --> B{{"Fronteira única:<br/>proveniência, integridade,<br/>autorização na recuperação"}}
  B --> C["Contexto do modelo:<br/>conteúdo não confiável,<br/>separado das instruções"]
  U["Pedido do utilizador"] --> C
  S["System prompt e instruções"] --> C
  C --> A["Agente"]
  A -->|"escreve"| f3
  A -->|"invoca ferramentas"| f5
```

#### Os controlos comuns a todas as fontes {#fontes-conhecimento-controlos}

- **Conteúdo não confiável por desenho.** O que vem de uma fonte de conhecimento entra no contexto separado das instruções (`system` / `user` / `retrieved_context`), nunca concatenado com elas, e não pode alargar o que o agente está autorizado a fazer.
- **Proveniência.** Cada parte do contexto tem uma origem identificável, que fica registada para auditoria e que permite distinguir o que é instrução do que é dado.
- **Integridade do que entra na fonte.** A ingestão é curada, está definido quem pode escrever em cada fonte, e a integridade do conteúdo verifica-se (por exemplo, por *hash* sobre o original).
- **Autorização no ponto de recuperação.** A recuperação respeita as permissões de quem pede, e um contexto não transporta dados de outra tarefa, de outro utilizador ou de outro cliente.
- **Avaliação adversarial.** A *eval suite* inclui, para cada tipo de fonte em uso, casos com conteúdo envenenado que o sistema tem de neutralizar ([Cap. 10 §C5](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#c5-eval-suites)).

#### O que cada fonte acrescenta {#fontes-conhecimento-por-tipo}

| Fonte | O que tem de próprio | Controlos próprios |
|---|---|---|
| **Índice vectorial (RAG)** | Documentos ingeridos que podem trazer instruções escondidas; *embeddings* e *retriever* como componentes novos | As subsecções seguintes |
| **Grafo de conhecimento** | O envenenamento pode ser relacional: uma relação injectada muda as respostas sobre entidades que nunca foram tocadas. A extracção de entidades e relações feita por um modelo é uma fonte nova de erro e de manipulação | Autorização por nó e por relação, e não só por documento; proveniência de cada relação; validação da extracção; perguntas sobre entidades vizinhas na *eval suite*. A segurança de grafos na recuperação ainda não é prática madura, e por isso estes controlos ficam como orientação |
| **Memória entre sessões** | O próprio agente escreve na memória, muitas vezes a partir de conteúdo não confiável, e o que lá fica volta a entrar no contexto noutras sessões | A memória como armazém de dados (`ARC-014`): escrita controlada e com origem, isolamento por utilizador, tarefa e cliente, retenção e apagamento definidos, dados pessoais tratados como na aplicação |
| ***Skills* e ficheiros de instruções** | Instruções que o agente segue e, muitas vezes, *scripts* que executa | Revistos como código e com versão fixada ([Cap. 06 §prompts-como-codigo](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/genia-e-seguranca#prompts-como-codigo)); os do produto no inventário de IA (`DEP-011`, [Política 39](/sbd-toe/assets/policies/policy-ai-bom-supply-chain)) |
| **Respostas e descrições de ferramentas** | O que um servidor MCP ou uma ferramenta devolve, e a própria descrição da ferramenta, é controlado por quem a fornece | Descrições e resultados tratados como não confiáveis, salvo de servidor de confiança, como pede a especificação MCP; validação do esquema das respostas; ferramentas na *allowlist* do mandato ([`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015)) |

#### Gestão do contexto {#gestao-contexto}

O que entra no contexto deve ser o que a tarefa precisa. Os dados pessoais e confidenciais seguem a minimização da [Política 18 §10](/sbd-toe/assets/policies/policy-gestao-segredos). Uma sessão de agente não transporta dados de uma tarefa, de um utilizador ou de um cliente para outro, e num sistema com vários clientes esse isolamento é o controlo de acesso da aplicação aplicado ao contexto. O mesmo vale para as *caches* da inferência partilhadas entre pedidos, que não devem servir dados de um cliente a outro ([inferência *self-hosted*](/sbd-toe/sbd-manual/containers-imagens/addon/self-hosted-inference)). A proveniência de cada parte do contexto, acima, é o que permite reconstruir depois o que o modelo viu quando decidiu.

O RAG vectorial é o caso mais comum e o mais estudado. As subsecções seguintes detalham-no.

#### O que muda em RAG {#o-que-muda-em-rag}

| Componente novo | O que introduz | Porque importa para segurança |
|---|---|---|
| **Vector DB / *index store*** | Armazena *embeddings* + chunks de documentos | Novo activo da supply chain; controlo de acesso e integridade dedicados |
| ***Embedding model*** | Converte query e documentos em vectores | Dependência adicional na cadeia (model registry); *pinning* obrigatório |
| ***Retriever*** | Selecciona top-k chunks por similaridade vectorial | Determina o que entra no contexto do LLM; *attack surface* nova |
| ***Re-ranker*** (opcional) | Re-ordena chunks recuperados | Ponto adicional de manipulação se baseado em modelo |
| ***Document corpus*** | Fonte de conteúdo a ingerir | Vector primário de *indirect prompt injection* (`AML.T0051.001`) |

#### Padrões arquitectónicos para RAG seguro {#padrões-arquitectónicos-para-rag-seguro}

- **Tratar *retrieved content* como *user-untrusted* por desenho** — em RAG, o documento recuperado entra no contexto do modelo como se fosse texto do utilizador. Aplica-se literalmente o controlo da secção [boundary controls para prompt injection](#boundary-controls-para-prompt-injection): separação canónica `system` / `user` / `retrieved_context` quando o modelo suporta (por exemplo, um campo próprio para documentos ou para mensagens de ferramenta na API do modelo) — não fazer *string concatenation*. Onde o modelo não distingue estruturalmente, isolar com *delimiters* + *prompt hardening* no *system prompt*.
- **Curadoria da ingestão** — documentos ingeridos no corpus passam por um *pipeline* de curadoria: validação de origem, *content scanning* para padrões adversariais conhecidos (LLM01-2025 *indirect prompt injection* patterns), classificação de sensibilidade. Não tratar a ingestão como *trusted by default*.
- **Vector DB como activo crítico** — controlo de acesso (autenticação + autorização per-namespace), *audit log* de leituras e escritas, encriptação *at-rest* e *in-transit*, integridade dos *embeddings* (hash sobre o conteúdo original que originou cada *embedding*).
- ***Embedding model* pinned** — versão fixa explícita (cross-link [`DEP-013`](../dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-013)). Mudança de versão maior do *embedding model* obriga a re-indexar o corpus inteiro e a re-correr *eval suite* RAG (ver abaixo) — *embedding spaces* não são compatíveis entre versões maiores.
- ***Retriever* com filtros de autorização** — top-k retrieval respeita *row-level security* / *namespace boundary* do utilizador que faz a query. Falha clássica em RAG corporativo: utilizador A consegue ver chunks que pertencem ao perímetro do utilizador B porque o retriever não filtra. Trata-se como *access control* normal.
- ***Output filtering* anti-extracção de corpus** — detectar padrões em que o modelo está a regurgitar conteúdo do corpus sem o tratar (potencial *membership inference* sobre que documentos estão no índice, ou *exfiltration* dirigida).
- ***Provenance* no output** — quando o modelo cita documentos do corpus, expor *provenance* (que documento, que chunk) ao utilizador. Tem dupla função: auditabilidade e dificultar exfiltração silenciosa.

#### Threats específicas a RAG {#threats-específicas-a-rag}

Adiciona-se à [threat library agentic do Cap. 03](../threat-modeling/addon/metodologias-e-ferramentas#playbook-agentic) os seguintes vectores RAG-específicos:

| Threat | ID | Fronteira-alvo | Mitigação primária |
|---|---|---|---|
| ***Indirect prompt injection* via documento ingerido** | `AML.T0051.001` · LLM01-2025 | Inference (via retrieval) | Curadoria da ingestão; tratar *retrieved content* como *user-untrusted*; *output filtering* |
| ***Embedding poisoning*** (training-time do *embedding model* ou ingestion-time do corpus) | `AML.T0020` (adaptado) | Training-time / Ingestion-time | *Embedding model* de fonte aprovada ([`DEP-014`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-014)); validação da ingestão |
| ***Vector DB exfiltration*** | `AML.T0086` (adaptado) | Vector DB | Controlo de acesso + audit; *row-level security* no retriever |
| ***Membership inference* sobre o corpus** | LLM02-2025 (*sensitive info disclosure*) | Inference | *Output filtering*; rate-limiting; detecção de *probing queries* |
| ***Cross-namespace contamination*** | LLM06-2025 (*excessive agency*, em variante RAG) | Retriever | Filtro de autorização no top-k retrieval |

#### Eval suite para RAG {#eval-suite-para-rag}

A *eval suite* (Cap. 10 §C5) ganha em RAG uma camada própria:

- ***Retrieval relevance*** — top-k contém chunks relevantes para a query?
- ***Citation faithfulness*** — o output cita correctamente os chunks recuperados, sem inventar conteúdo?
- ***Adversarial documents corpus*** — documentos com tentativas conhecidas de *indirect prompt injection* devem ser detectados ou neutralizados sem alterar o comportamento do modelo.
- ***Cross-namespace isolation*** — query do utilizador A nunca retorna chunks do namespace de B.

Para sistemas A2+ que invocam *tools* a partir de contexto RAG, esta camada da *eval suite* é obrigatória — porque a prompt injection indirecta (LLM01:2025) inclui precisamente o caso *"documento envenenado leva o agente a invocar tool destrutiva"*.

> 🧭 RAG vê-se frequentemente como "apenas adicionar contexto ao prompt". Tecnicamente é mais do que isso: introduz uma nova fronteira de confiança (`retrieved_context`) que tem o mesmo poder de manipular o modelo que o input do utilizador, mas chega por um canal que parece interno. É essa assimetria que torna RAG seguro um problema arquitectónico distinto.

#### Referências {#fontes-conhecimento-referencias}

- OWASP, *Top 10 for LLM Applications 2025*: LLM01 Prompt Injection, LLM04 Data and Model Poisoning, LLM08 Vector and Embedding Weaknesses.
- OWASP GenAI Security Project, *Top 10 for Agentic Applications for 2026* (9 de Dezembro de 2025): ASI04 Agentic Supply Chain Vulnerabilities, ASI06 Memory & Context Poisoning.
- MITRE ATLAS, release v2026.11: `AML.T0080` AI Agent Context Poisoning (`.000` Memory, `.001` Thread), `AML.T0070` RAG Poisoning, `AML.T0110` AI Agent Tool Poisoning.
- *Model Context Protocol*, especificação 2026-07-28, «Security Best Practices».
- J. Liang et al., «GraphRAG under Fire», arXiv:2501.14050: envenenamento de grafos de conhecimento por injecção de relações.

### Nota sobre sistemas multi-agente {#nota-sobre-sistemas-multi-agente}

Um sistema multi-agente reparte o trabalho entre um orquestrador, agentes executores e verificadores, que delegam tarefas uns nos outros. A comunicação entre agentes, a delegação de confiança e a supervisão hierárquica ainda não têm um padrão estável, e por isso o Manual não fixa um. Os princípios operacionais são, no entanto, estáveis:

- **Cada agente no sistema é um *principal* distinto** ([`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015)) com identidade, *mandate* (Policy 38) e nível A0–A4 próprios. Um orquestrador não "empresta" as suas credenciais a um sub-agente.
- ***Trust delegation* explícita** — quando um agente invoca outro, a chamada é tratada como *tool call* (auditada por [`OPS-012`](../monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-012)), com `intent` declarado quando destrutiva.
- ***Out-of-band approval* no agente que executa**, não no orquestrador — a aprovação humana é exigida no ponto onde a acção destrutiva acontece, não no ponto onde foi decidida.

A orientação completa, com a confiança entre agentes, a independência do verificador e o lugar do humano em cada grau de agentificação, está no [exemplo de playbook *Agentic SDLC*](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-agentic-sdlc#orquestracao-varios-agentes).

---

## 🔐 Agilidade criptográfica {#agilidade-criptografica}

Os algoritmos criptográficos envelhecem: a criptoanálise enfraquece-os, as normas descontinuam-nos e, no caso da criptografia de chave pública actual, a computação quântica ameaça-os. O que a arquitectura decide é quanto custará trocá-los quando for preciso. Esta secção descreve o percurso completo, da identificação do uso à troca, num padrão com nome.

A troca tanto pode ser planeada (uma transição anunciada, como a pós-quântica) como de emergência (um mecanismo que cai sem aviso). O padrão serve as duas; a diferença entre preparação, agilidade e resiliência está explicada na [lista de referência de primitivas](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-referencia-primitivas#preparação-agilidade-e-resiliência), e a resposta de emergência na [Política 32 §5.1](/sbd-toe/assets/policies/policy-irp#51-mecanismo-criptográfico-comprometido).

### Padrão: Ponto de troca criptográfico {#ponto-de-troca-criptografico}

**Problema.** Quando o algoritmo está escrito em vários sítios do código, nos formatos dos dados e nas mensagens trocadas com outros sistemas, trocá-lo obriga a procurar tudo e a mudar tudo ao mesmo tempo, e os dados já guardados continuam protegidos pelo mecanismo antigo. O que devia ser uma alteração transforma-se num projecto, e por isso adia-se.

**Quando se aplica.**
- A toda a função criptográfica material de uma aplicação L2 ou L3: cifrar dados, assinar, autenticar um par, estabelecer chaves.
- Com mais urgência quando a aplicação é abrangida pelo [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc), isto é, quando a informação protegida tem de valer para lá do horizonte de planeamento.
- Em L1 não é obrigatório, mas as regras de «não presumir tamanhos» e «falhar de forma segura» custam pouco quando se desenha de raiz e evitam o custo maior de corrigir depois.

**O percurso.**
1. Identificar o uso: as dependências criptográficas da aplicação, e onde cada algoritmo é usado e para quê, ficam no inventário ([`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc); em L2 e L3, o CBOM da [Política 11 §12](/sbd-toe/assets/policies/policy-sbom#12-cbom-inventário-criptográfico)).
2. Escolher um ponto de troca por função e registá-lo num ADR (`ARC-004`).
3. Desenhar os dados e os protocolos de forma a que a troca seja possível.
4. Demonstrar a troca num teste, em L3.
5. Migrar os dados que o mecanismo antigo protegeu.

**Solução e variantes.** Cada função criptográfica material passa por um ponto onde o mecanismo se escolhe. O ponto pode ter três formas, da mais simples para a mais centralizada:

| Variante | Como é | Quando serve |
|---|---|---|
| **Configuração da biblioteca** | O algoritmo e os parâmetros vêm da configuração da biblioteca criptográfica ou da plataforma (por exemplo, o perfil TLS do servidor, o algoritmo de assinatura dos *tokens*) | A maioria das aplicações. Não acrescenta código |
| **Módulo criptográfico interno** | Um único módulo da aplicação expõe operações com significado («cifrar registo», «assinar documento») e esconde o algoritmo | Quando a aplicação usa a mesma função em muitos sítios ou combina primitivas |
| **Delegação num serviço** | A operação é feita por um serviço de gestão de chaves, HSM ou serviço criptográfico da organização; a aplicação pede a operação e não escolhe o algoritmo | Quando a organização centraliza chaves e algoritmos; a troca passa a ser do dono do serviço |

Não é preciso construir uma camada própria. Muitas vezes a biblioteca ou a plataforma já são o ponto de troca, e uma camada caseira só acrescentaria código criptográfico a manter; o que se exige é que trocar o algoritmo não obrigue a procurá-lo por todo o código.

```mermaid
flowchart LR
  A[Código da aplicação] -->|"operação: cifrar, assinar, verificar"| B{"Ponto de troca<br/>(configuração, módulo ou serviço)"}
  B -->|algoritmo e chave actuais| C[Biblioteca ou serviço criptográfico]
  C --> D[("Dados e mensagens<br/>com id do mecanismo")]
  D -->|"leitura: o id escolhe o mecanismo"| B
  E[Configuração / política] --> B
```

Os dados guardados, os *tokens* e as mensagens levam o identificador do mecanismo e da chave que os produziram, num formato versionado ([`ENC-002`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) em L3). Durante uma troca, o sistema lê os dois formatos e escreve só o novo, e os dados migram por etapas, sem decifrar tudo de uma vez. O identificador serve para escolher o mecanismo de entre os permitidos, e nunca para deixar quem envia os dados escolher o algoritmo.

Contratos, registos de auditoria e documentos arquivados têm de continuar verificáveis depois de o algoritmo que os assinou deixar de ser seguro, e uma assinatura antiga só mantém valor se houver prova de que já existia antes de o algoritmo cair. Essa prova faz-se com um carimbo temporal: um serviço de carimbo temporal (RFC 3161; no eIDAS, os carimbos temporais qualificados) atesta que a assinatura existia numa data, e assim, depois de o algoritmo cair, quem verifica consegue distinguir uma assinatura de antes, com valor, de uma falsificação recente. Como o carimbo também assenta num algoritmo, que também envelhece, a prova tem de ser renovada: antes de esse algoritmo ficar fraco, o arquivo é carimbado de novo, ou re-assinado pela organização com um mecanismo actual, por cima da prova anterior. Para conjuntos grandes, o registo de evidência (RFC 4998) faz esta renovação com uma árvore de *hashes*.

A re-assinatura pela organização não substitui a assinatura original de quem assinou: atesta que o documento estava no arquivo, íntegro, numa data. Quem decide os prazos de renovação é o plano do [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc), quando se aplica. Se o algoritmo cair sem aviso, as assinaturas ainda sem carimbo ficam sem essa prova, e a avaliação da exposição histórica da [Política 32 §5.1](/sbd-toe/assets/policies/policy-irp#51-mecanismo-criptográfico-comprometido) tem de as tratar.

Quando dois sistemas negoceiam um mecanismo (TLS, troca de chaves), a lista de mecanismos aceites é a do ponto de troca, por ordem de preferência, e um mecanismo retirado sai da lista em vez de ficar disponível «por compatibilidade». Durante a transição, uma troca de chaves híbrida, clássica e pós-quântica em conjunto, mantém a segurança se uma das duas falhar.

Quando o mecanismo previsto não está disponível, a aplicação falha com um erro claro, em vez de recuar sozinha para um mecanismo mais fraco.

As chaves, assinaturas e certificados pós-quânticos são maiores do que os actuais, nalguns casos muito maiores, e por isso colunas de base de dados, cabeçalhos, *frames* de protocolo, campos de *token* e limites de mensagem dimensionados para os tamanhos de hoje tornam a troca cara.

Os serviços de que a criptografia depende (gestão de chaves, HSM, autoridade de certificação, fornecedor de identidade) entram no ADR com a interface e o dono, porque a aplicação não os gere mas a troca depende deles. A terminação TLS, a malha de serviços e os *gateways* também escolhem algoritmos, e essa configuração faz parte do inventário e conta para a troca tanto como o código.

Num equipamento de campo, a chave ou o mecanismo que verifica o *firmware* estão muitas vezes gravados no hardware: é a raiz de confiança. Não se trocam por configuração nem por uma actualização assinada com o mecanismo que se quer abandonar, porque é esse mecanismo que valida a actualização. Por isso, a agilidade decide-se no desenho e na compra do equipamento, e há duas opções maduras:
- **Raiz dupla.** O equipamento aceita duas chaves de verificação, de preferência com mecanismos diferentes, e a segunda fica de reserva. Se a primeira cair, uma actualização assinada com a segunda revoga-a.
- **Assinatura de *firmware* baseada em *hash*.** A segurança destes esquemas depende só da função de *hash*, e por isso resistem à computação quântica. O NIST normalizou duas famílias com estado, LMS e XMSS (SP 800-208), pensadas para este caso: equipamentos com décadas de vida em que o código que verifica as actualizações não se pode mudar depois de instalado. Exigem gerir o estado da chave e assinar em módulo de hardware. O SLH-DSA (FIPS 205) não tem estado, mas as assinaturas são maiores.

Na compra, o fornecedor declara como se troca o mecanismo da raiz de confiança ([`GOV-007`](/sbd-toe/sbd-manual/governanca-contratacao/addon/catalogo-requisitos-governanca#catálogo-gov---governação-e-contratação), em L3). O [caso prático da frota de contadores](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#caso-pratico-contadores-inteligentes) mostra a decisão.

**Anti-padrões.**

| Anti-padrão | Porque falha |
|---|---|
| Algoritmo escrito em constantes espalhadas pelo código | A troca exige procurar e alterar todos os sítios ao mesmo tempo |
| Algoritmo escolhido pelos dados recebidos (o `alg` de um *token* sem lista permitida) | O atacante escolhe o mecanismo mais fraco |
| Recuo automático para o mecanismo antigo quando o novo falha | Reabre o *downgrade* que a troca queria fechar |
| Formatos sem identificador de mecanismo | Os dados antigos e novos não se distinguem; a migração tem de ser de uma só vez |
| Tamanhos fixos para chaves, assinaturas ou certificados | O mecanismo novo não cabe |
| Camada de abstracção caseira que implementa primitivas | Acrescenta código criptográfico próprio, que é o que mais se deve evitar |
| Dependência externa sem dono conhecido | A troca fica à espera de quem ninguém sabe quem é |
| Uma só raiz de confiança, com mecanismo vulnerável, gravada em equipamento de vida longa | A troca só se faz substituindo o equipamento no terreno |

**Como se verifica.**
- **L2:** o ADR identifica o ponto de troca de cada função criptográfica material e as dependências afectadas.
- **L3:** o teste de troca substitui o algoritmo pelo ponto de troca e confirma que as interfaces e os dados guardados continuam a funcionar, ou que o plano de migração de dados é accionado ([US-19](./aplicacao-lifecycle#us-19)). O resultado fica registado.
- Em todos os níveis, o SAST e a revisão confirmam que o algoritmo não é escolhido pelos dados e que não há recuo silencioso ([`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc)).

**Requisitos e histórias ligados.**
- Requisitos: [`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) (lista de primitivas, ponto de troca, teste de troca), [`ENC-002`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) (formatos versionados), [`ENC-007`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) (plano para os dados quando muda o algoritmo), [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) (exposição criptográfica), `ARC-004` (ADR).
- Histórias: [04-US-19 — Troca delimitada](./aplicacao-lifecycle#us-19), [12-US-22 — Migração de dados protegidos](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-22), [05-US-17 — CBOM](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-17).
- Que algoritmos escolher: [lista de referência de primitivas](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-referencia-primitivas).

### Um exemplo: frota de contadores inteligentes {#caso-pratico-contadores-inteligentes}

O problema deste exemplo repete-se em muitos sectores, e as [outras situações](#outras-situacoes-mesmo-problema) vêm logo a seguir. Uma empresa de distribuição de energia tem uma frota de contadores inteligentes, e cada contador fica muitos anos no terreno. O exemplo mostra a avaliação do [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) e as três capacidades, preparação, agilidade e resiliência ([explicadas aqui](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-referencia-primitivas#preparação-agilidade-e-resiliência)).

Ficam no âmbito as aplicações que gerem os equipamentos (o sistema central de contadores, o servidor de actualização de *firmware* e as aplicações SCADA) e o *firmware* assinado, como artefacto de software. A rede OT e a PKI da organização ficam fora do âmbito do Manual. As normas de protocolo do sector, como a IEC 62351 (segurança de protocolos como o IEC 61850 e o DNP3), e o OCPP e a ISO 15118 nos carregadores de veículos eléctricos, dizem como cada protocolo usa a criptografia, e o Manual não lhes acrescenta obrigações.

**Preparação: a avaliação do `ENC-010`.** O horizonte de planeamento é o fim de 2030, porque a organização não declarou outro. A equipa regista, por função:

| Função | O que protege | Durante quanto tempo tem de valer | Mecanismo | Conclusão |
|---|---|---|---|---|
| Assinatura do *firmware* | Autenticidade: só *firmware* da empresa corre no contador | Enquanto o contador estiver no terreno: um contador instalado em 2027 fica até 2042–2047 | ECDSA, chave de verificação gravada no hardware | Abrangida. Migrar exige substituir o contador |
| Comandos remotos de corte e religação | Autenticidade: só o sistema central desliga ou religa um cliente | Cada comando vale minutos, mas o contador aceita o mecanismo enquanto estiver no terreno | Assinatura ou MAC com chave estabelecida por ECDH | Abrangida. Um comando forjado no futuro corta um cliente |
| Dados de consumo e da rede | Confidencialidade: perfis de consumo revelam hábitos das pessoas; dados de carga e topologia da rede são sensíveis durante décadas | Para lá de 2030 | Troca de chaves clássica | Abrangida pelo risco de «recolher agora, decifrar depois» |

Além da confidencialidade, a propriedade crítica aqui é a autenticidade: um atacante que um dia consiga forjar assinaturas não precisa de ter guardado nada, basta-lhe que os contadores ainda aceitem o mecanismo antigo. O tempo de migração é o ciclo de substituição da frota, e a soma passa largamente o horizonte, pelo que a decisão é migrar, com plano.

**Agilidade: o que se decide na compra.** A raiz de confiança dos contadores instalados está gravada no hardware, e uma actualização de *firmware* não a troca, porque a própria actualização é verificada por ela. Para os contadores já instalados, o plano combina:
- medidas que atenuam o risco no sistema central: autenticar os comandos também na rede, e vigiar comandos e actualizações fora do padrão;
- substituição dos contadores por ordem de exposição.

Para os contadores novos, o caderno de encargos pede raiz dupla ou assinatura de *firmware* baseada em *hash* (LMS ou XMSS, NIST SP 800-208). O fornecedor declara como se troca o mecanismo da raiz de confiança ([`GOV-007`](/sbd-toe/sbd-manual/governanca-contratacao/addon/catalogo-requisitos-governanca#catálogo-gov---governação-e-contratação)). No servidor de actualização, a assinatura passa a ser feita num módulo de hardware que guarda o estado da chave.

**Resiliência: se a assinatura do *firmware* cair com os contadores no terreno.** O caso segue a [Política 32 §5.1](/sbd-toe/assets/policies/policy-irp#51-mecanismo-criptográfico-comprometido):
1. Ponto de troca: nos contadores com raiz dupla, uma actualização assinada com a chave de reserva revoga a comprometida. Nos outros não há ponto de troca: a contenção é bloquear actualizações e comandos que não venham do sistema central por canais controlados.
2. Rotação e revogação: as chaves de assinatura afectadas são revogadas no servidor de actualização.
3. Exposição histórica: que versões de *firmware* foram assinadas com o mecanismo? Algum contador aceitou uma imagem que não está no registo de releases? A comparação do *firmware* instalado com o registo de proveniência dá a resposta.
4. Re-assinatura: o *firmware* é re-assinado com o mecanismo novo, para os contadores que o aceitam. Os restantes entram no plano de substituição, com prioridade.
5. Comunicação: as notificações seguem a [Política 32 §6](/sbd-toe/assets/policies/policy-irp#6-notificação-regulatória). A distribuição de electricidade está entre os sectores do anexo I da NIS2.

Neste caso as três capacidades ligam-se: a preparação deu o plano, a agilidade comprada com os contadores novos é o que permite responder ao incidente e, nos contadores antigos, que não a têm, a resposta é conter e substituir.

### Outras situações com o mesmo problema {#outras-situacoes-mesmo-problema}

Os contadores são um exemplo entre vários. O problema é o mesmo sempre que um equipamento ou um dado tem de continuar a valer muitos anos depois de o algoritmo envelhecer, e o que muda de caso para caso é o tempo que demora a trocar o mecanismo e quem o pode trocar:
- **Equipamentos médicos ligados:** ficam em uso muitos anos, e uma actualização de *firmware* passa por validação e, muitas vezes, por nova avaliação do dispositivo, o que torna lenta a troca de algoritmo.
- **Terminais de pagamento:** as chaves e os certificados seguem as regras dos esquemas de pagamento, a troca é coordenada com o banco adquirente e com o fabricante, e os terminais estão espalhados pelo comércio.
- **Veículos e componentes automóveis:** o *firmware* assinado e as comunicações entre unidades de controlo têm de valer durante a vida do veículo, e as actualizações dependem do fabricante, da oficina ou da actualização à distância, quando o veículo a suporta.
- **Sinalização ferroviária e controladores industriais:** são equipamentos certificados para segurança funcional, com janelas de manutenção raras, e qualquer alteração ao *firmware* obriga a voltar a verificar o equipamento.
- **Cartões e documentos de identificação:** o *chip* é emitido com algoritmos fixos, que só mudam quando o documento é reemitido.
- **Arquivos e assinaturas de longa duração:** contratos, registos e documentos assinados têm de ser verificáveis durante décadas, o que obriga a renovar as assinaturas ou os carimbos temporais antes de o algoritmo deixar de ser seguro.

Em todas, a avaliação do [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) e as três capacidades lêem-se como no exemplo dos contadores.

---

## 📌 Consideração Final {#-consideração-final}

Estas práticas não substituem os requisitos normativos (ARC), mas representam **próximos passos naturais para equipas que já aplicam arquitetura segura de forma estruturada e consistente**.

> Aplicar estas recomendações de forma seletiva pode acelerar a maturidade e prepara a organização para modelos de governaça baseados em evidência e controlo distribuído.
