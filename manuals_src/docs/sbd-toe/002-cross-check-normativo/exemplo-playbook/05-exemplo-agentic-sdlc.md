---
id: exemplo-agentic-sdlc
title: "Exemplo: Agentic SDLC ponta-a-ponta"
description: Mapa transversal do processo de desenvolvimento seguro para sistemas com agentes AI — do mandate ao kill-switch, com paragens em cada capítulo do SbD-ToE e cruzamento com AI Act, NIS2, DORA e CRA
tags: [exemplos, agentic, SDLC, AI, A0-A4, mandate, kill-switch, AI-Act, NIS2, DORA, CRA, transversal]
sidebar_position: 5
---

# Exemplo: Agentic SDLC ponta-a-ponta

## Enquadramento {#enquadramento}

Quando o sistema inclui **agentes AI** com *tool-use* — modelos que executam acções reais (criar PRs, aplicar manifests Kubernetes, contactar APIs externas) — o processo de desenvolvimento seguro ganha **paragens próprias** em cada fase do SDLC. O SbD-ToE distribuiu essas paragens pelos capítulos existentes (não criou capítulo novo), mas a **vista de processo ponta-a-ponta** vive aqui, neste exemplo.

O conteúdo é transversal por desenho: serve **AI Act Art. 9/14/15/26/53/55**, **NIS2 Art. 21** (cadeia de fornecimento + supervisão de risco operacional), **DORA Art. 28–30** (ICT third-party + agente como *principal* não-humano) e **CRA Anexo I** (cybersec by design + vulnerability handling para componentes AI).

O SbD-ToE **prescreve as paragens e a sua substância**; este exemplo demonstra **como as encadear** num caso operacional realista — o caso *baseline* assumido é uma equipa que adopta um agente de auditoria de PR (nível A2) ligando à pipeline.

---

## Visão geral do fluxo {#visão-geral-do-fluxo}

```mermaid
flowchart LR
    subgraph FLUXO [" "]
        A["Decisão de adoptar agente"]
        B["Threat Model"]
        C["Arquitectura"]
        D["Mandate registado"]
        E["Identidade na pipeline"]
        F["Prompts/skills como código"]
        G["Eval suite"]
        H["Release gate"]
        I["Operação + Telemetria"]
        J["Revisão / Renovação"]
    end

    A --> B --> C --> D --> E
    E --> F --> G --> H --> I --> J
    J -.->|"revisão / subida nível"| B
    I -.->|"kill-switch / off-policy"| J
```

Cada paragem do fluxo tem **substância normativa** num capítulo do SbD-ToE, e — quando aplicável — operacionalização em policy. A tabela seguinte é a tradução directa do fluxo em locais do manual.

---

## Paragens do processo agentic {#paragens-do-processo-agentic}

### Paragem 1 — Decisão de adopção e classificação do nível de autonomia {#paragem-1--decisão-de-adopção-e-classificação-do-nível-de-autonomia}

| Item | Local no SbD-ToE | O que se faz |
|---|---|---|
| **Modelo A0–A4** | [Cap. 02 §A0–A4](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#niveis-autonomia) | Classificar o nível de autonomia por agente × contexto (projecto / ambiente / tarefa). Regra prática: começar no nível mais baixo compatível com o trabalho real |
| **Requisitos `REQ-AGN-*`** | [Cap. 02 §REQ-AGN](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) | `REQ-AGN-001` mandate · `REQ-AGN-002` nível classificado · `REQ-AGN-003` kill-switch exercitado · `REQ-AGN-004` intent declaration |
| **User story de operacionalização** | [Cap. 02 US-15](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-15) | Classificar e registar o *mandate* do agente |

> 📌 Sem classificação A0–A4 declarada e *mandate* registado, o agente não opera além de A0 (consulta sem efeito real).

---

### Paragem 2 — Threat modeling para o agente {#paragem-2--threat-modeling-para-o-agente}

| Item | Local no SbD-ToE | O que se faz |
|---|---|---|
| **Playbook agentic** | [Cap. 03 §playbook-agentic](/sbd-toe/sbd-manual/threat-modeling/addon/metodologias-e-ferramentas#playbook-agentic) | DFD canónico (humano → cliente → modelo → *tool runtime* → sistema externo); threat library com IDs reais MITRE ATLAS + OWASP LLM Top 10 |
| **User story** | [Cap. 03 US-11](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-11) | Executar o playbook antes da activação e em cada subida de nível |
| **RAG-specific** (se aplicável) | [Cap. 04 §rag-patterns](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#rag-patterns) | Threats RAG: indirect prompt injection via documento, embedding poisoning, cross-namespace contamination |

> 📌 Em sistemas RAG, a fronteira `inference-time` deixa de ser uma só — o conteúdo recuperado é *user-untrusted* por desenho.

---

### Paragem 3 — Arquitectura: agente como *principal* isolado {#paragem-3--arquitectura-agente-como-principal-isolado}

| Item | Local no SbD-ToE | O que se faz |
|---|---|---|
| **`ARC-015`** | [Cap. 04 §ARC-015](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015) | Agente como *principal* não-humano isolado; *workload identity* efémera; *scope* mínimo por *tool* |
| **Padrões `agentes-principals`** | [Cap. 04 §agentes-principals](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#agentes-principals) | Intent declaration; aprovação humana *out-of-band*; kill-switch arquitectónico; audit per *tool invocation* |
| **User story** | [Cap. 04 US-16](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-16) | Revisão de arquitectura para A2+ antes da activação |
| **Self-hosted runtime** (se aplicável) | [Cap. 09 — Inferência Self-Hosted](/sbd-toe/sbd-manual/containers-imagens/addon/self-hosted-inference) | Pesos como activo crítico; GPU isolation; container hardening |

---

### Paragem 4 — Mandate registado e versionado {#paragem-4--mandate-registado-e-versionado}

| Item | Local no SbD-ToE | O que se faz |
|---|---|---|
| **Política 38 — Mandates** | [Política 38](/sbd-toe/assets/policies/policy-mandates-agentes) | Conteúdo mínimo do mandate (16 campos); ciclo de vida proposta → aprovação → activação → revisão → revogação |
| **Política 16 §11** (regras operacionais A2+) | [Política 16 §11](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio) | Regras por nível, proibições, classes de incidente |

---

### Paragem 5 — Identidade e segredos para o agente na pipeline {#paragem-5--identidade-e-segredos-para-o-agente-na-pipeline}

| Item | Local no SbD-ToE | O que se faz |
|---|---|---|
| **User story** | [Cap. 07 US-19](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-19) | Agente AI como *principal* na pipeline — OIDC, *scope* per-*tool*, TTL ≤ 1h, audit completo |
| **Política 18 §9** | [Política 18 §9](/sbd-toe/assets/policies/policy-gestao-segredos) | Identidade dedicada, *scoping* per-*tool*, kill-switch operacional |
| **Política 18 §10** (PII em prompts) | [Política 18 §10](/sbd-toe/assets/policies/policy-gestao-segredos) | Bridge para RGPD quando agente vê dados pessoais |

---

### Paragem 6 — Prompts e *skill files* como código {#paragem-6--prompts-e-skill-files-como-código}

| Item | Local no SbD-ToE | O que se faz |
|---|---|---|
| **Prompts-como-código** | [Cap. 06 §prompts-como-codigo](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/genia-e-seguranca#prompts-como-codigo) | Versionamento em VCS, code review, secret scanning, drift detection vs fonte canónica |
| **Structured outputs** | [Cap. 06 §structured-outputs](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/genia-e-seguranca#structured-outputs) | Schema declarado, validação dupla sintáctica + semântica, *fail-closed* com *fallback* |
| **Política 15** | [Política 15 §2](/sbd-toe/assets/policies/policy-revisao-codigo) | Alcance estendido a prompts/skill files; mudança de `tools_allowlist` tratada como mudança IAM |

---

### Paragem 7 — AI BOM + supply chain de modelos {#paragem-7--ai-bom--supply-chain-de-modelos}

| Item | Local no SbD-ToE | O que se faz |
|---|---|---|
| **`DEP-011..014`** | [Cap. 05 §DEP-011](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-011) | Inventário AI + AI BOM (CycloneDX 1.6 *ml-bom*) + *pinning* + *providers* aprovados |
| **User story** | [Cap. 05 US-14](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-14) | Gerar AI BOM por *build*; *provider* aprovado obrigatório |
| **Política 39** | [Política 39](/sbd-toe/assets/policies/policy-ai-bom-supply-chain) | Ciclo de vida AI BOM; resposta a incidentes *upstream* por classe (`AML.T0019/T0109/T0110`) |
| **Política 33 §10** (contratação) | [Política 33 §10](/sbd-toe/assets/policies/policy-contratacao-segura) | Cláusulas do art. 53.º (e do art. 55.º, se o modelo tiver risco sistémico) declaradas + RGPD Art. 28 |

---

### Paragem 8 — *Eval suite* contínua {#paragem-8--eval-suite-contínua}

| Item | Local no SbD-ToE | O que se faz |
|---|---|---|
| **Cap. 10 §C5** | [Cap. 10 §C5](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#c5-eval-suites) | Regression de prompt/skill, *abuse corpus*, *drift detection*, *A/B testing*, *test telemetry* |
| **Política 19 §7** | [Política 19 §7](/sbd-toe/assets/policies/policy-estrategia-testes) | Composição mínima por nível A0–A4 |

> 📌 Subir nível de autonomia sem *eval suite* à medida é proibido — a Política 19 §7.2 bloqueia.

---

### Paragem 9 — Release gates {#paragem-9--release-gates}

| Item | Local no SbD-ToE | O que se faz |
|---|---|---|
| **User story** | [Cap. 11 US-18](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-18) | *Eval suite* como gate; *model rollback* independente; *canary release* para mudanças de versão maior; *autonomy demotion* automático quando *eval* falha |

---

### Paragem 10 — Operação: telemetria agentic {#paragem-10--operação-telemetria-agentic}

| Item | Local no SbD-ToE | O que se faz |
|---|---|---|
| **`OPS-011..014`** | [Cap. 12 §OPS-011](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes) | OPS-011 (observabilidade AI/ML), [OPS-012](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-012) (audit per *tool invocation*), [OPS-013](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-013) (*token budget*), [OPS-014](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-014) (*jailbreak* / *off-policy*) |
| **User story** | [Cap. 12 US-13](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-13) | Telemetria agentic em produção; sinais alimentam IR |
| **Política 30 §9** | [Política 30 §9](/sbd-toe/assets/policies/policy-monitorizacao-seguranca) | Classes de sinal agentic; cruzamento com IR |

---

### Paragem 11 — Revisão e renovação {#paragem-11--revisão-e-renovação}

| Item | Local no SbD-ToE | O que se faz |
|---|---|---|
| **Ciclo do mandate** | [Política 38 §5.6](/sbd-toe/assets/policies/policy-mandates-agentes) | Revisão pela `review_cadence` declarada (A2 anual · A3 semestral · A4 trimestral); cruzar *intent events*, *off-policy actions*, *kill-switch* exercitado |
| **Revisão organizacional** | [Política 38 §6](/sbd-toe/assets/policies/policy-mandates-agentes) | Revisão do **conjunto** de *mandates* activos com cadência por nível de criticidade (L1 anual · L2 semestral · L3 trimestral) |
| **Formação contínua** | [Política 37 §11](/sbd-toe/assets/policies/policy-formacao-seguranca) | Trilho formativo activo conforme função e cadência |
| **Função composta** | [Cap. 00 — AI Reliability Engineer](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro) | Quem opera o risco no dia-a-dia: `appsec` + `devops` + `grc` sob mandate do `CISO` |

---

## Graus de agentificação do SDLC {#graus-de-agentificacao}

As paragens acima seguem um agente concreto. Esta secção parte da pergunta que a equipa faz: «estamos neste grau de agentificação, o que se aplica?».

### Três escalas que não se confundem {#tres-escalas}

| Escala | O que mede | Onde está definida |
|---|---|---|
| **L1–L3** | O risco da aplicação | [Cap. 01](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro) |
| **A0–A4** | A autonomia de um agente no seu mandato | [Níveis de autonomia](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#niveis-autonomia) |
| **AP1–AP3** | Onde está o humano no processo de alteração da aplicação: em cada alteração (AP1), por amostragem e por excepção (AP2), ou nos critérios e no mandato (AP3) | [Apetite ao risco](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite) |

Uma aplicação L2 pode ter um agente A2 a abrir PRs e declarar AP1, ou declarar AP2 para a lógica de negócio e manter AP1 nas classes sensíveis. O apetite não muda o nível, e o mandato de cada agente não pode exceder o apetite.

Os agentes que constroem o software (abrem PRs, operam o pipeline) e os agentes que fazem parte do produto (actuam em sistemas por instrução de um utilizador) seguem o mesmo modelo: A0–A4, mandato, `REQ-AGN`, *kill-switch*. O apetite diz respeito ao processo de alteração da aplicação, e os agentes do produto têm ainda os requisitos próprios dos componentes de IA (`THR-008`, `ARC-014`, `OPS-011`) e, num sistema de IA de risco elevado, a supervisão humana do AI Act, que nenhum apetite retira.

### Os seis graus {#seis-graus}

| Grau | Como é | Autonomia dos agentes | Apetite mínimo | O que se aplica, além das paragens 1–11 |
|---|---|---|---|---|
| **(i) Assistente no IDE** | Sugestões em linha; o developer aceita ou não | A0/A1 (a sugestão aceite entra pelo PR, com a revisão de A1) | AP1 | Política 16 §1–10; revisão antes de submeter |
| **(ii) Chat ou CLI que escreve ficheiros** | O agente edita ficheiros locais; o commit é humano | A1 | AP1 | Ficheiros de agente e de *skills* revistos como código (Política 15 §2); autoria do agente marcada no commit |
| **(iii) Agente abre PRs, humano revê** | O agente propõe; uma pessoa revê e faz *merge* | A1/A2 | AP1 | Mandato; [revisão independente de PR escrito por agente (06-US-18)](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-18) |
| **(iv) Agente no CI/CD** | O agente age sobre o pipeline ou a infraestrutura | A2/A3 | AP1; acções irreversíveis pelo grau A | [Agente que altera o pipeline ou os *guardrails* (07-US-24)](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-24); [agente que aplica IaC (08-US-20)](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-20); `CIC-004`; *kill-switch* |
| **(v) Vários agentes, humano na release** | Agentes escrevem, verificam e integram; uma pessoa aprova a release | A2/A3 | AP2 | Preparação de AP2: verificação independente, amostragem, escalada, *rollback* testado, *kill-switch* |
| **(vi) Fábrica sem intervenção humana por alteração** | Agentes escrevem, verificam, integram e promovem ao abrigo de critérios aprovados | A3/A4 | AP3 | Preparação de AP3 (secção seguinte) |

Até ao grau (iv) basta o apetite AP1, com uma pessoa em cada alteração. Os graus (v) e (vi) exigem o apetite declarado e a sua preparação; sem ela, a aplicação volta a AP1 e esses graus deixam de ser admitidos.

### A fábrica sem intervenção humana por alteração {#fabrica-sem-intervencao}

O Manual admite-a nas condições desta secção: a pessoa responsável aprova e revê os critérios e o mandato, em vez de cada alteração, e responde por eles.

Para a admitir, tem de estar tudo o que o [AP3 pede](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-preparacao). Quem escreve nunca verifica: há gates determinísticos (SAST, SCA, testes, política como código) e um verificador distinto do autor, que pode ser um modelo diferente do que escreveu ou uma ferramenta de outra natureza; dois agentes sobre o mesmo modelo não contam como verificadores independentes. Os critérios de verificação e de promoção são determinísticos, versionados e pré-aprovados, e uma pessoa nomeada responde por eles, pelos mandatos e pelo registo de apetite. O raio de dano está limitado por *rollback* automático testado, *deploy* progressivo, ausência de dados de produção fora de produção e descida automática da autonomia quando algo falha. Há observação contínua (registo por acção, declaração de intenção, detecção de desvio), um *kill-switch* exercitado, avaliação dos agentes por *eval suite* com revisão periódica dos critérios, e uma amostra revista depois por uma pessoa, com taxa e prazo definidos. A classificação das alterações nas classes sensíveis é determinística e feita pelo pipeline, nunca pela declaração do agente, e na dúvida a alteração vai a uma pessoa ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)). A própria fábrica tem um modelo de ameaças, que liga cada uma destas mitigações às ameaças que trata ([Cap. 03](/sbd-toe/sbd-manual/threat-modeling/addon/metodologias-e-ferramentas#fabrica)).

Os critérios são aprovados pelo dono da aplicação, com o AppSec Engineer, e em L3 pelo CISO. São revistos com o registo de apetite (anualmente, ou semestralmente em L3), em cada incidente causado pela fábrica e sempre que a amostra mostre desvios. Nenhum agente aprova os seus próprios critérios, gates, pipeline, mandato ou *guardrails*, porque são classe sensível e as alterações a eles ficam sempre em AP1.

Quando um gate falha ou um agente sai do mandato, a alteração pára e vai a uma pessoa, com prazo. Uma saída do mandato, uma divergência entre a intenção declarada e a acção, ou um *kill-switch* que falha são incidentes ([Política 16 §11.4](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#114-reporte-de-incidentes-específicos-a-agentes)). Um agente que altera, remove ou enfraquece testes existentes para que a sua alteração passe também sai do mandato: se o pipeline o detecta antes da integração, a alteração pára e vai a uma pessoa e o incidente regista-se, sem a aplicação descer de grau, porque o controlo funcionou; se só se descobre depois, é também uma falha da preparação. Um incidente causado pela fábrica trata-se pela [Política 32](/sbd-toe/assets/policies/policy-irp), como qualquer outro: o post-mortem revê os critérios que deixaram passar a alteração, e o registo de apetite é revisto. Se uma condição de preparação falhou, a aplicação volta a AP1 até ela ser reposta.

Para auditoria fica o registo de apetite com a sua evidência, as versões dos critérios e quem as aprovou, e, para cada promoção, o critério aplicado, a evidência avaliada e a pessoa a quem a promoção se imputa (`CIC-011`). Ficam também o registo das acções dos agentes e das declarações de intenção, a amostra revista e as decisões sobre ela, e os exercícios do *kill-switch*.

Mesmo em AP3, ficam sempre com uma pessoa:
- tudo o que é [classe sensível](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis): autenticação e autorização, criptografia, configuração de segurança, dados pessoais quando muda o tratamento, IAM e rede, integrações e fronteiras de confiança novas, dependências novas e actualizações *major*, módulos partilhados, os próprios critérios e *guardrails*, e o irreversível de facto;
- aceitar risco, aprovar excepções e decidir incidentes;
- nas entidades sujeitas ao DORA, a aprovação da release, porque aí o apetite máximo sem avaliação de conformidade documentada, aprovada dentro da tolerância ao risco definida pelo órgão de administração, é AP2;
- nos agentes de um sistema de IA de risco elevado, a supervisão humana que o AI Act exige.

O playbook [«Um sprint com agentes»](exemplo-sprint-com-agentes) segue uma história de produto do refinamento à operação, corrida em AP1, AP2 e AP3, e mostra a fábrica a funcionar e a falhar de forma controlada: quando uma alteração toca a troca de cartão SIM e quando o agente enfraquece um teste.

### Vários agentes: orquestração {#orquestracao-varios-agentes}

A orquestração de vários agentes ainda não é prática madura, e o Manual não fixa um padrão para ela. Qualquer desenho deve respeitar os princípios seguintes. Cada agente é um *principal* distinto, com identidade, mandato e grau A próprios ([`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015)), e um orquestrador não empresta as suas credenciais a um agente executor. Quando um agente invoca outro, a chamada trata-se como uma invocação de ferramenta, registada (`OPS-012`) e com intenção declarada quando é destrutiva. O resultado de um agente é entrada não confiável para o seguinte, como qualquer entrada externa. Um agente que escreve não verifica o seu próprio trabalho, e o verificador não depende do orquestrador que o escolheu. Por fim, a aprovação humana de uma acção destrutiva pede-se no agente que a executa, e não no orquestrador que a decidiu.

---

## Cruzamento com regulamento {#cruzamento-com-regulamento}

O processo descrito serve em simultâneo várias obrigações regulatórias. Mapeamento sintético:

| Regulamento | Artigo | Paragem do processo |
|---|---|---|
| **AI Act** | Art. 4 (literacia) | Paragem 11 (formação) |
| **AI Act** | Art. 9 (gestão de risco) | Paragens 1, 2 |
| **AI Act** | Art. 10 (dados / governação) | Paragem 7 (AI BOM) |
| **AI Act** | Art. 11 + Anexo IV (doc técnica) | Paragens 4, 7 |
| **AI Act** | Art. 12 + Art. 19 (logging) | Paragem 10 |
| **AI Act** | Art. 13 (transparência e prestação de informações aos responsáveis pela implantação) | Paragem 4 (mandate como fonte) |
| **AI Act** | **Art. 14 (supervisão humana)** ⚡ | Paragens 1, 3, 4 (camada agentic colmata gap histórico) |
| **AI Act** | Art. 15 (exatidão, solidez e cibersegurança) | Paragens 2, 3, 8, 10 |
| **AI Act** | Art. 17 (QMS) | Todo o processo (Política 38 + Política 39 dão *ciclos formais*) |
| **AI Act** | Art. 25 (responsabilidades ao longo da cadeia de valor da IA) | Paragem 7 |
| **AI Act** | Art. 26 (responsáveis pela implantação) | Paragem 4 (mandate do responsável pela implantação) + Paragem 10 |
| **AI Act** | Art. 53 / 55 (GPAI) | Paragens 7, 8, 10 |
| **AI Act** | Art. 72 (acompanhamento pós-comercialização) | Paragem 10 |
| **AI Act** | Art. 73 (incidentes graves) | Paragens 10, 11 |
| **NIS2** | Art. 21 (medidas de gestão de risco) | Paragens 1, 2, 3, 10 |
| **NIS2** | Art. 23 (notificação de incidentes) | Paragem 10 + Política 30 §9.3 |
| **DORA** | Art. 6 (framework de gestão de risco ICT) | Paragens 1, 2 |
| **DORA** | Art. 9 (proteção e prevenção) | Paragens 3, 5, 6 |
| **DORA** | Art. 28–30 (third-party ICT) | Paragem 7 + Cap. 14 US-21 |
| **DORA** | Art. 17 (gestão de incidentes ICT) | Paragens 10, 11 |
| **CRA** | Anexo I Parte I (cybersec by design) | Paragens 3, 5, 6, 8 |
| **CRA** | Anexo I Parte II (vulnerability handling) | Paragem 7 (Política 39 §7) + Paragens 10, 11 |
| **CRA** | Anexo I, Parte II, ponto 1 (SBOM) | Paragem 7 (AI BOM cobre + complementa) |
| **RGPD** | Art. 5(1)(c) (minimização) | Política 18 §10.1 |
| **RGPD** | Art. 6 / 9 (base legal) | Política 18 §10.2 |
| **RGPD** | Art. 28.º (subcontratantes) | Paragem 7 + Política 33 §10 |
| **RGPD** | Art. 44–49 (transferências) | Política 33 §10.2 |

---

## Exemplo concreto: agente de auditoria de PR (nível A2) {#exemplo-concreto-agente-de-auditoria-de-pr-nível-a2}

Cenário ilustrativo, baseado num caso operacional realista — implementável com o servidor MCP SbD-ToE.

| Passo | Acção | Onde aterra |
|---|---|---|
| 1 | Equipa decide adoptar um assistente de código em modo A2 para auditoria automática de PRs no repositório `payments-service` (L2). | Cap. 02 §A0–A4 |
| 2 | `appsec` executa *playbook agentic* de threat modeling, identifica *prompt injection via repo content* como *threat* primária. | Cap. 03 US-11 |
| 3 | Arquitectura confirma `ARC-015`: identidade própria do agente auditor via OIDC, com *scopes* de leitura de PRs e de escrita de comentários, sem permissão de *merge*. | Cap. 04 US-16 |
| 4 | *Mandate* aprovado por `tech lead` + `appsec`: `autonomy_level: A2`, *tools_allowlist*, *kill-switch* documentado (revogação OIDC ≤ 15 s). | Política 38 + Cap. 02 US-15 |
| 5 | Pipeline configura agente como *principal* OIDC; `intent_audit_sink` configurado para SIEM. | Cap. 07 US-19 |
| 6 | Ficheiro de *skill* do auditor versionado em `audit-tooling/`, code-reviewed, secret scanning activo. | Cap. 06 + Política 15 |
| 7 | *AI BOM* declara o modelo fixado por versão (identificador com versão e *digest*) como dependência *pinned*; `DEP-014` confirma o fornecedor na lista aprovada. | Cap. 05 US-14 + Política 39 |
| 8 | *Eval suite* executa 200 PR-cases (boa-fé + adversariais) antes do *cutover*. | Cap. 10 §C5 |
| 9 | Release através do pipeline normal, com `eval_run_id` arquivado e `mandate_ref` no audit *trail*. | Cap. 11 US-18 |
| 10 | Produção: `OPS-012` regista cada *tool invocation* (comentar PR); `OPS-013` aplica *budget* mensal de tokens; `OPS-014` detecta tentativa de *prompt injection* via descrição de PR. | Cap. 12 US-13 |
| 11 | Revisão anual do *mandate*: *kill-switch* exercitado, 3 *off-policy actions* detectadas (todas mitigadas); manter A2. | Política 38 §5.6 |

---

## Anti-padrões transversais {#anti-padrões-transversais}

- ❌ **Subir nível A1 → A2 sem novo *mandate* aprovado** — viola `REQ-AGN-001`/`REQ-AGN-002` e ignora todas as paragens 1–4.
- ❌ **`tools_allowlist` alargada via *commit* sem revisão** — equivalente a alterar IAM policy sem aprovação; viola Política 15 §2 + Política 38 §5.5.
- ❌ ***Kill-switch* documentado mas nunca exercitado** — decorativo. `REQ-AGN-003` exige cadência (anual A2 · trimestral A3 · mensal A4).
- ❌ **Aprovação humana **dentro** do canal do agente** (e.g. *prompt* "*confirmas?*" → utilizador responde *"sim"* no mesmo chat) — *prompt injection* torna trivial a auto-aprovação. Tem de ser *out-of-band*.
- ❌ **Modelo `latest` ou *range* semver** — viola `DEP-013`; expõe a *AI Supply Chain Rug Pull* (`AML.T0109`).
- ❌ ***Eval suite* que nunca falha** — sinal de cobertura insuficiente, não de excelência. Falta *abuse corpus* representativo.
- ❌ ***Audit per tool invocation*** **sem `mandate_ref`** — perde-se a capacidade de auditar o *mandate*, e portanto o cumprimento do Art. 26.
- ❌ ***Off-policy action* a viver apenas em dashboard, sem aterrar em IR** — incidente não é dashboard. `OPS-014` ↔ Cap. 12 US-04.
- ❌ **PII em *prompts* enviada a *provider* fora da lista aprovada** — *shadow AI* com risco RGPD imediato (Política 18 §10).

---

## Como usar este exemplo {#como-usar-este-exemplo}

1. **Para uma equipa que está a adoptar agentes pela primeira vez**: percorrer as paragens 1 → 11 antes da primeira activação operacional. Não é necessário implementar tudo em A1; o nível A1 cobre paragens 1–6 + 10 (sem *eval* nem *release gate* obrigatórios).
2. **Para auditoria interna / externa**: usar a tabela de cruzamento com regulamento para reconstruir a árvore de evidência por artigo.
3. **Para revisão pós-incidente**: identificar em que paragem a falha ocorreu e reforçar (paragens 2, 3, 8, 10 são as mais sensíveis em incidentes operacionais; paragens 4, 7 são as mais sensíveis em auditorias regulatórias).
4. **Para evolução do programa**: cada release significativa do manual revisita este fluxo — se uma paragem ganha novo controlo ou novo requisito, este exemplo é o primeiro a actualizar.

---

## Referências cruzadas {#referências-cruzadas}

- **Mini-site MCP** ([`/sbd-toe/assets/mcp/intro`](/sbd-toe/assets/mcp/intro)) — exemplos práticos de skills/agentes que materializam várias destas paragens
- **AI Act cross-check** ([`/sbd-toe/cross-check-normativo/ai-act/intro`](/sbd-toe/cross-check-normativo/ai-act/intro)) — análise artigo-a-artigo
- — uma arquitectura técnica; uma única presunção de conformidade (CRA, art. 12.º, n.º 1, espelhada no AI Act, art. 42.º, n.º 3, na redacção do Reg. (UE) 2026/1744), limitada aos requisitos de cibersegurança do art. 15.º do AI Act
- **Outros exemplos de playbook**: [Toolchain](./exemplo-toolchain-options), [KPIs](./exemplo-kpis-targets), [RACI](./exemplo-raci-governance), [Relatório de incidentes](./exemplo-relatorio-incidentes)
