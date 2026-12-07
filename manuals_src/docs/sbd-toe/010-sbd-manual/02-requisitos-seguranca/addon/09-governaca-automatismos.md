---
id: governanca-automatismos
title: Governação do Uso de Automatismos e Assistentes no SSDLC
description: Prescrição para o uso controlado de ferramentas de geração automatizada (incluindo IA) no desenvolvimento, sem alteração dos requisitos aplicacionais
tags: [governanca, automatizacao, ia, sdlc, requisitos, validacao, rastreabilidade, agentic, mandates]
---

# Governação do Uso de Automatismos no Desenvolvimento

Este anexo define **princípios, regras e obrigações mínimas** para o uso de **ferramentas de automatização e geração assistida** (incluindo assistentes baseados em IA, low-code/no-code e geração automática de código) no contexto do *Secure Software Development Lifecycle* (SSDLC).

O seu objetivo é **assegurar que a adoção destas ferramentas não compromete**:
- a validade dos **requisitos de segurança** definidos no Capítulo 2;
- a **rastreabilidade** entre risco, requisito, controlo e evidência;
- a **verificabilidade prática** e a responsabilização humana.

> ⚠️ Este anexo **não define novos requisitos aplicacionais** nem altera o catálogo T01–T20.  
> Define apenas **condições de governação e validação** para a correta aplicação dos requisitos existentes quando são usados automatismos.

---

## 🎯 Âmbito e enquadramento {#-âmbito-e-enquadramento}

Este anexo aplica-se sempre que, no processo de desenvolvimento, sejam utilizados:

- Assistentes de código baseados em IA (ex.: *code assistants*, *copilots*);
- Plataformas *low-code / no-code*;
- Ferramentas de geração automática de código, configurações ou testes;
- Automatismos que produzam *artefactos executáveis* ou logicamente relevantes;
- Qualquer ferramenta de IA, dentro ou fora do IDE (por exemplo, um assistente de conversa), em que as pessoas do ciclo de vida usem material do software: código, especificações, documentos de arquitectura, registos (*logs*) e dados da aplicação.

Aplica-se também aos agentes que executam acções, no SDLC ou no produto: o modelo de autonomia A0–A4 e os `REQ-AGN` valem para os dois, e o mandato de cada agente segue a [Política 38](/sbd-toe/assets/policies/policy-mandates-agentes). O apetite ao risco ([abaixo](#apetite)) trata do processo de alteração da aplicação. Os componentes de IA do produto regem-se também pelos seus requisitos próprios, `THR-008`, `ARC-014` (US-18 do Cap. 04), `ARC-015` (US-16 do Cap. 04), `DEP-011` a `DEP-014` e `OPS-011` a `OPS-014`, e, quando o sistema é regulado pelo AI Act, também pelo overlay regulatório (contexto CTX-AIA-RE).

Não se aplica:
- aos componentes de IA do produto que não executam acções (modelos sem uso de ferramentas), que se regem só pelos requisitos acima;
- a ferramentas puramente informativas sem impacto no código, configuração ou lógica, salvo quanto ao material do ciclo de vida que nelas se use, que segue as regras 1 e 2 abaixo.

---

## 🧠 Princípios fundamentais (normativos) {#-princípios-fundamentais-normativos}

As regras seguintes são **invariantes** no modelo SbD-ToE:

1. **A responsabilidade é sempre humana**  
   Nenhuma decisão técnica ou de segurança pode ser atribuída a uma ferramenta. A responsabilidade por cada decisão é sempre de uma pessoa identificada e nunca passa para a ferramenta que executa os actos. O ponto do processo em que essa pessoa intervém é definido pelo apetite ao risco declarado ([abaixo](#apetite)).

2. **Output automatizado não é evidência**  
   Código, testes ou configurações geradas automaticamente **não constituem evidência de cumprimento** de requisitos.

3. **Código gerado é tratado como código de terceiros**  
   Está sujeito às mesmas validações, revisões e controlos.

4. **A validação é obrigatória e explícita**  
   Todo o output relevante deve ser validado por mecanismos humanos e/ou automatizados.

5. **A rastreabilidade não é opcional**  
   A utilização de automatismos **não quebra nem simplifica** as exigências de rastreabilidade.

---

## 🔗 Impacto nos temas de requisitos existentes {#-impacto-nos-temas-de-requisitos-existentes}

O uso de automatismos **reforça** (não substitui) as obrigações nos seguintes temas do catálogo:

| Tema | Impacto específico |
|---|---|
| **T11 – Segurança do Código e Build** | Revisão humana obrigatória de código gerado |
| **T12 – Dependências e SBOM** | Identificação de dependências implícitas introduzidas |
| **T13 – CI/CD Seguro** | Gates automáticos tornam-se críticos |
| **T17 – Testes de Segurança** | Testes não podem assumir confiança implícita |
| **T20 – Governação e Conformidade** | Uso deve ser conhecido, autorizado e auditável |

> Estes impactos são operacionalizados no ficheiro `aplicacao-lifecycle.md` através de user stories e gates específicos.

---

## ⚙️ Regras mínimas de governação {#️-regras-mínimas-de-governação}

### 1. Uso autorizado e conhecido {#1-uso-autorizado-e-conhecido}
- A organização **deve saber** que ferramentas são usadas;
- O uso deve estar coberto por política interna (ver Cap. 14);
- A lista de ferramentas autorizadas (`IDE-001`) inclui as ferramentas de IA usadas com material do ciclo de vida fora do IDE, nos termos da [Política 16 §4](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#4-regras-de-uso-por-nível), e os servidores MCP e as *skills* instalados no posto do programador seguem as regras das extensões (`IDE-004`, `IDE-005`; [Política 16 §5.1](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#51-servidores-mcp-e-skills-no-posto-do-programador)).

### 2. Proteção de informação {#2-proteção-de-informação}
- É **proibido** introduzir segredos, chaves, dados sensíveis ou informação confidencial em prompts;
- A violação constitui incidente de segurança.

### 3. Revisão humana obrigatória {#3-revisão-humana-obrigatória}
- Todo o código/configuração gerada deve ser:
  - revisto por um developer qualificado;
  - sujeito aos mesmos critérios de *code review*.
- É a regra do apetite AP1, o grau por omissão, em todos os níveis. Com apetite AP2 ou AP3 declarado e a sua preparação, a revisão faz-se nos termos da [secção «Apetite»](#apetite-regras): por amostragem e por excepção (AP2), ou por verificação independente com critérios aprovados e amostra revista depois (AP3). As classes sensíveis ficam sempre em AP1.

### 4. Validação técnica independente {#4-validação-técnica-independente}
- SAST, SCA, testes e validações **não podem ser desativados** por “confiança na ferramenta”.

### 5. Gestão de exceções {#5-gestão-de-exceções}
- Qualquer atalho ou não aplicação de controlo segue o **processo formal de exceções** do Capítulo 14, com TTL.

---

---

## 🤖 Modelo de níveis de autonomia para agentes AI {#niveis-autonomia}

Até aqui falámos de **automatismos assistidos** — ferramentas que sugerem, mas onde a decisão e a execução são humanas. Nos últimos meses passámos a viver com uma classe diferente de ferramenta: **agentes** que recebem um objectivo, decidem por que passos avançar, invocam *tools* reais (criar PR, correr testes, ler segredos, fazer deploy), e podem fazê-lo com graus variáveis de supervisão humana. *Copilot Workspace*, *Claude Code*, *Cursor agent mode*, *Devin*, agentes construídos sobre SDKs próprios — todos cabem aqui.

Quando passa-se de "ferramenta que sugere" para "agente que executa", a pergunta deixa de ser *"foi revisto?"* e passa a ser *"foi autorizado a fazer isto, neste contexto, com este alcance?"*. Adopta-se por isso um **modelo de cinco níveis de autonomia (A0–A4)** que torna essa autorização explícita, classificável e auditável.

> 📌 Os níveis A0–A4 **não substituem** os princípios fundamentais (responsabilidade humana, output não é evidência, código gerado é código de terceiros). Especializam-nos para o caso em que o agente *executa* e não apenas *sugere*.

### Níveis A0–A4 {#níveis-a0a4}

| Nível | Designação | O que o agente pode fazer | Aprovação humana exigida | Onde aplica tipicamente |
|---|---|---|---|---|
| **A0** | *Read-only / consulta* | Lê código, docs, logs; responde perguntas; sugere em janela de chat | Não exigida; output não é actuado | Sessões exploratórias, debug assistido, perguntas sobre o manual |
| **A1** | *Propõe alterações* | Gera *patches*, abre PRs em estado *draft*, escreve testes, propõe configurações | Sim, **no momento de merge / aplicar**; revisão humana clássica do output | Uso quotidiano de *Copilot* / *Claude Code* em modo "propõe-só" |
| **A2** | *Executa com confirmação por acção destrutiva* | Executa acções idempotentes/leves sem confirmar (correr testes, listar recursos, ler config); pede confirmação explícita antes de cada acção destrutiva ou *side-effectful* (apagar, escrever em sistemas externos, rodar segredos, fazer *commit/push*, abrir PR fora de *draft*) | Sim, **por acção** destrutiva ou de impacto | Workflows automatizados com humano de plantão (auditoria de PR, *codegen grounded*, *threat modeling* assistido) |
| **A3** | *Executa autonomamente com revert automático* | Executa cadeias completas sem confirmação intermédia, dentro de um *scope* previamente acordado, com mecanismo de *revert* automático em falha detectada (testes, *health checks*, *anomaly detection*) | **Pós-facto**: notificação obrigatória ao humano responsável; revisão periódica obrigatória do log de sessões | Automações de manutenção (*dependabot* AI-driven, *autofix* de *findings* SAST de baixa criticidade, geração e merge de testes de regressão) |
| **A4** | *Autónomo total em produção* | Opera continuamente em produção, dentro de mandate registado, sem aprovação por acção; *kill-switch* operacional disponível 24/7 | Auditoria periódica obrigatória (cadência ≤ trimestral); *kill-switch* exercitado mensalmente (`REQ-AGN-003`) | *SRE* assistido, agentes de remediação de alertas, *moderation* automatizada — apenas com *mandate* formal e *guardrails* multi-camada |

> 🧭 **Como ler a tabela.** A classificação é feita **por agente e por contexto** (não por organização). O mesmo agente pode ser A1 num projecto L1 interno e A2 num L2 público; nunca A4 em qualquer projecto sem *mandate* formal (ver [`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)).

### Critérios para escolher o nível certo {#critérios-para-escolher-o-nível-certo}

Subir de nível **adiciona** obrigações, nunca as remove. A regra prática é a mais conservadora compatível com o trabalho real:

1. Começa-se em **A1** sempre que o agente ainda é novo ao projecto ou à equipa.
2. Sobe-se a **A2** quando há auditoria operacional fiável das *tool invocations* e *guardrails* per-tool.
3. **A3** exige *revert automático* demonstrado em ambiente de teste e cobertura de testes que detecta o tipo de falha que o agente pode introduzir.
4. **A4** exige *mandate* assinado pelo `CISO` (ou equivalente), *kill-switch* exercitado, e auditoria periódica calendarizada.

Descida de nível (e.g. A2 → A1) é sempre legítima e não exige justificação formal. Subida exige *mandate* (ver [`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) e evidência operacional dos pré-requisitos.

---

## 📋 Requisitos REQ-AGN — agentes AI no SDLC {#req-agn}

Estes requisitos são **transversais** aos capítulos 03 (Threat Modeling), 04 (Arquitetura), 06 (Desenvolvimento), 07 (CI/CD), 10 (Testes), 12 (Monitorização) e 14 (Governança). Não substituem requisitos existentes — adicionam a camada agentic específica.

Convenções: ✔ requisito obrigatório para este nível; rec. recomendado para este nível, não obrigatório; - não aplicável ou não obrigatório a este nível.

| ID | Requisito | L1 | L2 | L3 | Descrição |
|---|---|:--:|:--:|:--:|---|
| **REQ-AGN-001** | *Mandate registado e versionado* | ✔ | ✔ | ✔ | Cada agente em uso operacional (A1+) tem *mandate* documentado e versionado em VCS contendo: identidade, nível de autonomia, escopo de *tools* permitidas, ambientes onde opera, *owner* humano, periodicidade de revisão. Sem *mandate* válido o agente não opera além de A0. Operacionalizado por [Policy 38 — Mandates de agentes AI](/sbd-toe/assets/policies/policy-mandates-agentes). |
| **REQ-AGN-002** | *Nível de autonomia classificado por contexto* | ✔ | ✔ | ✔ | Cada uso de agente declara o nível A0–A4 aplicável ao contexto específico (projecto × ambiente × tarefa). Mudança de contexto re-avalia o nível. A4 só com *mandate* assinado pelo `CISO` e auditoria calendarizada. |
| **REQ-AGN-003** | *Kill-switch operacional documentado e testado* | rec. | ✔ | ✔ | Para agentes A2+, existe mecanismo documentado para interromper a operação imediatamente (revogar credenciais, terminar sessão, isolar runtime). O *kill-switch* é exercitado em sandbox/staging pelo menos uma vez por trimestre (A3) ou por mês (A4); resultado registado. |
| **REQ-AGN-004** | *Intent declaration antes de tool-call destrutivo* | rec. | ✔ | ✔ | Em agentes A2+, antes de cada *tool call* com efeito destrutivo ou *side-effectful* (apagar, escrever externo, rotacionar segredos, *commit/push*, *deploy*), o agente declara à infraestrutura (log estruturado, *audit event*) **o que vai fazer e porquê**, antes de o fazer. O gate audita *intent* vs *acção real* a posteriori. |

> 💡 **Onde aterram estes requisitos.** [`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) é instrumentado pela Policy 38 e referenciado em Cap. 14. [`REQ-AGN-002`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) é declarado no *mandate* (Policy 38) e validado por *guardrails* em Cap. 04 ([`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015)). [`REQ-AGN-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) aterra no Cap. 04 (arquitetura do *kill-switch*) e Cap. 12 (telemetria que o dispara). [`REQ-AGN-004`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) aterra no Cap. 04 (mecanismo) e Cap. 12 (sinal audit).

### Proporcionalidade por criticidade {#proporcionalidade-por-criticidade}

| Nível de risco | Requisitos mínimos | Notas operacionais |
|---|---|---|
| **L1** | [`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn), [`REQ-AGN-002`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn); recomendados: `REQ-AGN-003` e `REQ-AGN-004` | A2+ permitido apenas em ambientes não-produtivos, onde `REQ-AGN-003/004` são recomendados; em produção limitar a A0/A1, salvo com apetite AP2 ou AP3 declarado e a sua preparação, que torna o *kill-switch* e a declaração de intenção obrigatórios ([invariante 3](#apetite-invariantes)) |
| **L2** | [`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn), [`REQ-AGN-002`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn), [`REQ-AGN-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn), [`REQ-AGN-004`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) | A3 em produção apenas para tarefas com *revert* demonstrado; A4 fora de scope típico |
| **L3** | Todos + auditoria trimestral do registo de *mandates* | A4 apenas com *mandate* assinado pelo `CISO` e revisão GRC; preferência por A2 mesmo em automações maduras |

### Como classificar um uso concreto — fluxo decisório {#como-classificar-um-uso-concreto--fluxo-decisório}

1. **Identificar o uso**: que agente, em que projecto/ambiente, para que tarefa.
2. **Mapear *tools* invocadas** e marcar as destrutivas/*side-effectful*.
3. **Mapear o efeito da pior acção** que o agente pode tomar nesse escopo.
4. **Escolher o nível mais baixo** compatível com o trabalho real.
5. **Registar o *mandate*** (Policy 38) com nível, *tools*, *owner*, revisão.
6. **Operacionalizar `REQ-AGN-003/004`** se A2+, antes de o agente operar: obrigatórios em L2 e L3 e sempre que o agente age em produção sem humano no passo; recomendados em L1 quando o agente corre fora de produção.

> 🛑 Quando ficamos em dúvida entre dois níveis, escolhe-se sempre o mais baixo. Subir é sempre mais fácil que reparar consequências de ter subido cedo demais.

---

## ⚖️ Apetite ao risco: onde está o humano {#apetite}

A IA é hoje usada em todo o ciclo de vida do software. Escreve código que chega a produção, revê *pull requests*, faz a triagem de vulnerabilidades e executa acções sobre sistemas reais. O Manual trata-a como qualquer outro instrumento de engenharia: exige que a escolha seja adequada à tarefa e que o resultado seja verificado. Uma ferramenta determinística, um modelo de linguagem e um agente com acesso a ferramentas servem tarefas diferentes, e cada um deve ser avaliado na tarefa para que é usado.

Um agente pode comportar-se de forma diferente perante o mesmo pedido, pode fazer mais do que lhe foi pedido e decide com a informação que tem no momento. Uma parte significativa do que produz está correcta e outra parte não está. As *skills* e as instruções orientam o agente, e os *guardrails* limitam o que ele pode fazer, mas nenhum destes mecanismos garante que o resultado esteja certo. Por isso, a verificação não deve depender de um único agente nem de uma única ferramenta, tal como uma organização não depende de uma única pessoa para escrever, rever e aprovar o mesmo trabalho.

A organização decide, para cada aplicação e para cada classe de alteração, em que pontos intervém uma pessoa. Essa decisão é o apetite ao risco, descrito nesta secção. O grau de apetite que conta é o que a equipa pratica. Se a revisão humana existe no processo mas não é efectiva, por exemplo porque as alterações são aprovadas sem tempo para as ler, a aplicação está de facto a operar com autonomia sem a preparação que essa autonomia exige, e deve ser tratada como tal ([revisão humana efectiva](#apetite-registo)).

### Três escalas diferentes {#apetite-tres-escalas}

| Escala | O que mede | Quem a fixa |
|---|---|---|
| **L1–L3** | O risco da aplicação ([Cap. 01](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)) | A classificação |
| **A0–A4** | A autonomia de um agente no seu mandato ([acima](#niveis-autonomia)) | O mandato do agente ([Política 38](/sbd-toe/assets/policies/policy-mandates-agentes)) |
| **AP1–AP3** | Onde está o humano no processo de alteração de uma aplicação | O registo de apetite da aplicação |

O apetite não muda o nível da aplicação, nem os controlos que o nível exige. O mandato de um agente não pode exceder o apetite: um agente que faz *merge* sem revisão humana precisa de AP2 ou AP3 declarado para essa classe de alteração.

### Os três graus {#apetite-graus}

| Grau | Onde está o humano | O que deixa de ser exigido |
|---|---|---|
| **AP1 — humano em cada alteração** | Revê cada alteração e aprova cada promoção a produção. É o grau por omissão e o que as regras do Manual descrevem quando não dizem outra coisa | Nada |
| **AP2 — humano por amostragem e por excepção** | Revê uma amostra das alterações, todas as que caem numa classe sensível e todas as que falham um gate ou saem do mandato. Aprova a release | A revisão humana de cada alteração fora das classes sensíveis |
| **AP3 — humano nos critérios e no mandato** | Aprova e revê periodicamente os critérios de verificação e de promoção, o mandato dos agentes e as classes sensíveis. Trata as excepções e os incidentes. Revê depois uma amostra | A revisão de cada alteração e a aprovação de cada release. A promoção faz-se por critérios determinísticos pré-aprovados, como na nota do `CIC-011` |

O apetite declara-se por aplicação e por classe de alteração. Uma aplicação pode ter AP3 na lógica de negócio e AP1 em tudo o que é classe sensível.

O diagrama mostra o mesmo que o quadro: em AP1 a pessoa revê cada alteração e aprova cada promoção; em AP2 revê a amostra, as classes sensíveis e as excepções, e aprova a release; em AP3 aprova os critérios e o mandato antes, e revê a amostra depois. As classes sensíveis vão a uma pessoa em qualquer grau.

```mermaid
flowchart TB
  classDef pessoa fill:#fde68a,stroke:#b45309,color:#1f2937
  subgraph G1["AP1: humano em cada alteração"]
    direction LR
    g1a["Agente escreve"] --> g1b["Gates e verificador"] --> g1c["Pessoa revê cada alteração"]:::pessoa --> g1d["Pessoa aprova a promoção"]:::pessoa --> g1e["Produção"]
  end
  subgraph G2["AP2: humano por amostragem e por excepção"]
    direction LR
    g2a["Agente escreve"] --> g2b["Gates e verificador"] --> g2c{"Amostra, classe sensível<br/>ou excepção?"}
    g2c -->|sim| g2d["Pessoa revê"]:::pessoa --> g2e["Integração"]
    g2c -->|não| g2e
    g2e --> g2f["Pessoa aprova a release"]:::pessoa --> g2g["Produção"]
  end
  subgraph G3["AP3: humano nos critérios e no mandato"]
    direction LR
    g3p["Pessoa aprova critérios e mandato"]:::pessoa -.-> g3b
    g3a["Agente escreve"] --> g3b["Gates, verificador e critérios aprovados"] --> g3c["Promoção pelos critérios"] --> g3d["Produção"] --> g3e["Pessoa revê a amostra depois"]:::pessoa
  end
```

### Classes sensíveis {#apetite-classes-sensiveis}

As alterações destas classes ficam sempre em AP1, seja qual for o apetite declarado:
1. autenticação e autorização;
2. criptografia;
3. configuração de segurança, incluindo credenciais e segredos;
4. dados pessoais, quando a alteração muda o tratamento: finalidade nova, categoria ou campo novo de dados pessoais, destinatário ou partilha nova, prazo de conservação, transferência. Uma alteração que só lê ou usa dados já tratados, nos termos já definidos, não entra nesta classe;
5. infraestrutura como código com impacto em segurança: identidades e permissões (IAM), rede, e a destruição de recursos (`destroy`);
6. integração externa nova ou fronteira de confiança nova, e cada nova versão da arquitectura;
7. dependência nova, nunca antes aprovada, e actualização *major* de uma dependência. As actualizações *patch* e *minor* de dependências já aprovadas não entram aqui; seguem o apetite e a [Política 13](/sbd-toe/assets/policies/policy-atualizacao-automatica). As dependências novas ficam nesta classe porque os agentes propõem pacotes que não existem, e há quem os registe com código malicioso;
8. publicação de uma versão de um módulo de infraestrutura como código partilhado;
9. os próprios critérios, gates e pipeline, incluindo os testes existentes, a *eval suite* e os critérios de aceitação de uma especificação já aprovada, e o mandato e os *guardrails* dos agentes;
10. acções irreversíveis de facto: purga ou destruição de dados, publicação pública, destruição de recursos sem cópia. Uma acção que o *rollback* automático testado desfaz não é irreversível para este efeito.

Na [Política 15 §2](/sbd-toe/assets/policies/policy-revisao-codigo#2-âmbito-e-obrigatoriedade), entram nas classes sensíveis as linhas da autenticação, autorização e sessões, dos dados (nos termos do ponto 4), da configuração de segurança, da infraestrutura como código com impacto em segurança, da integração externa nova, e as do pipeline, dos prompts e ficheiros de agente, da `tools_allowlist` e dos mandatos (ponto 9). A criptografia não tem linha própria nessa tabela; é classe sensível pelo ponto 2. A linha da lógica de negócio não entra. O `DEV-004` (revisão com checklist formal das alterações a componentes de segurança, autenticação, autorização ou dados sensíveis) aplica-se às classes sensíveis tal como aqui definidas.

A classificação de cada alteração nas classes sensíveis é determinística e feita pelo pipeline, nunca pela declaração do agente que a escreveu, para que um agente que se engana, ou que é manipulado, não consiga pôr uma alteração de autenticação fora do AP1 só por dizer que é lógica de negócio. A regra de classificação usa sinais verificáveis, por exemplo:
- os caminhos e os donos do código (um ficheiro de donos, como *code owners*, ou equivalente);
- detectores no diff: ficheiros e símbolos de autenticação e autorização, de criptografia, de configuração de segurança, de IAM e rede; manifestos de dependências; módulos de IaC partilhados;
- a ligação da alteração aos requisitos que afecta.

Uma alteração que a regra não consegue classificar com segurança vai a uma pessoa, como em AP1. Quando se descobre, na amostra, numa auditoria ou num incidente, que uma alteração sensível passou fora de AP1, a preparação falhou: a aplicação volta a AP1 até a regra ser corrigida e revista, e uma manipulação deliberada trata-se como incidente. A própria regra de classificação é um critério e pertence à classe 9, por isso nenhum agente a altera nem a aprova ([invariante 7](#apetite-invariantes)).

Os testes existentes fazem parte dos critérios. Acrescentar testes novos é livre e segue o apetite da alteração. Alterar ou remover um teste existente, marcá-lo para ser saltado, enfraquecer uma asserção ou trocar por um *mock* o comportamento que o teste devia exercitar é uma alteração de critérios, da classe 9, e fica em AP1; o mesmo vale para os casos da *eval suite* dos agentes. Um agente que conhece o teste que o avalia consegue fazê-lo passar sem que o código esteja certo, e há registos publicados de modelos que alteram os testes ou devolvem directamente os valores esperados em vez de resolverem o problema ([referências](#apetite-referencias)). O pipeline detecta estas alterações pelo diff dos ficheiros de teste e dos ficheiros de referência (incluindo *snapshots* e *golden files*) e pela variação do número de testes e de asserções, e classifica-as na classe 9. Um agente que altera, remove ou enfraquece testes existentes para que a sua alteração passe está fora do mandato, em qualquer grau. Se o pipeline o detecta antes da integração, o controlo funcionou: a alteração pára e vai a uma pessoa, o caso regista-se como saída do mandato, que é um incidente de agente ([Política 16 §11.4](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#114-reporte-de-incidentes-específicos-a-agentes)), e a aplicação mantém o grau. Se só se descobre depois, na amostra, numa auditoria ou em produção, é um incidente e também uma falha da preparação, e a aplicação volta a AP1 até a detecção ser corrigida e revista. Em AP3, isto tira à fábrica as refactorizações e as actualizações que obrigam a mudar testes existentes, que vão a uma pessoa; é o preço de manter os critérios fora do alcance de quem é avaliado por eles. Pela mesma razão, uma alteração a uma especificação já aprovada que mude os critérios de aceitação, a classe da alteração ou o apetite é também uma alteração de critérios.

### Preparação exigida {#apetite-preparacao}

O apetite declarado sem a preparação correspondente não vale. As condições são cumulativas: o AP3 exige tudo o que o AP2 exige, e mais.

| Condição | AP2 | AP3 | Referências |
|---|---|---|---|
| **Verificação independente.** Quem escreve não verifica: a verificação é feita por gates determinísticos (SAST, SCA, testes, política como código) e por um verificador distinto do autor: um modelo diferente do que escreveu, uma ferramenta de outra natureza, ou uma pessoa na amostra. Dois agentes sobre o mesmo modelo não contam como verificadores independentes um do outro, porque os erros de um modelo tendem a repetir-se | ✔ | ✔ | `CIC-004`; incompatibilidade «quem escreve não aprova» dos [papéis](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro); [Política 17](/sbd-toe/assets/policies/policy-cicd-seguro) (o pipeline não aprova PRs) |
| **Critérios determinísticos, versionados e pré-aprovados**, e nunca uma saída probabilística | Para a verificação | Também para a promoção | `CIC-011` |
| **Responsabilidade atribuível.** Uma pessoa nomeada responde pelos critérios, pelo mandato e pelo registo de apetite | ✔ | ✔ | `CIC-011`; `REQ-AGN-001`; Política 38 |
| **Amostragem definida.** Taxa, selecção aleatória e por risco, e prazo para rever a amostra | ✔ (antes do *merge* ou da release) | ✔ (depois) | — |
| **Escalada escrita.** Um gate falhado, uma saída do mandato, uma divergência entre intenção e acção ou uma classe sensível vão a um humano, com prazo | ✔ | ✔ | [Política 16 §11](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio); `REQ-AGN-004` |
| **Raio de dano limitado.** Reversibilidade e *rollback* automático testado; sem dados de produção fora de produção | *Rollback* testado | Também *deploy* progressivo e descida automática da autonomia | `DPL-009`, `DPL-011`; Política 27 |
| **Observação contínua.** Registo por acção, declaração de intenção, detecção de desvio | ✔ | ✔ | `OPS-012`, `OPS-013`, `REQ-AGN-004` |
| **Classificação determinística das alterações** nas classes sensíveis, feita pelo pipeline ([acima](#apetite-classes-sensiveis)), versionada e testada com casos conhecidos de cada classe | ✔ | ✔ | — |
| **Especificação versionada.** Cada alteração feita por um agente parte de uma especificação versionada e ligada à alteração, com os requisitos aplicáveis, os casos de abuso, a classe da alteração e os critérios de aceitação ([02-US-23](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-23)) | ✔ | ✔, e revista por uma pessoa antes da implementação | `REQ-001`, `REQ-002`, `REQ-004` |
| **Testes existentes protegidos.** O pipeline detecta a alteração, a remoção ou o enfraquecimento de testes existentes, também na *eval suite*, e trata-os como alteração de critérios ([acima](#apetite-classes-sensiveis)) | ✔ | ✔ | [10-US-24](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24); [Política 19 §7](/sbd-toe/assets/policies/policy-estrategia-testes#eval-suites-agentes) |
| **Força dos testes medida.** A força dos testes usados como critério de promoção mede-se por testes de mutação ou por técnica equivalente, sem limiar fixo, e a tendência é acompanhada entre releases | Recomendada | ✔ | [10-US-24](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24); [matriz transversal de verificação](/sbd-toe/sbd-manual/testes-seguranca/addon/matriz-verificacao-transversal#a-taxonomia-de-oráculos) |
| ***Kill-switch*** documentado e exercitado | ✔, se algum agente age sem humano no passo | ✔ | `REQ-AGN-003` |
| **Avaliação dos agentes** (*eval suite*) e revisão periódica dos critérios | Recomendada | ✔ | [10-US-21](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-21---governação-do-uso-de-ia-em-testes-e-eval-suites-para-agentes) |

Quando uma condição falha, a aplicação volta automaticamente a AP1 até a condição ser reposta. Acontece, por exemplo, quando o *kill-switch* não foi exercitado no prazo, a amostragem não correu, um critério expirou, uma alteração sensível passou fora de AP1 por má classificação, um teste existente foi alterado ou enfraquecido sem que o pipeline o detectasse antes da integração, ou a revisão humana de AP1 existe no processo mas não é efectiva. O regresso regista-se e trata-se como excepção ([Política 05](/sbd-toe/assets/policies/policy-gestao-excecoes)).

A força dos testes responde a uma pergunta que a cobertura deixa em aberto. A cobertura diz que linhas correram durante os testes; um teste de mutação altera o código de propósito e verifica se algum teste falha, e por isso mede se os testes detectam um erro. O limiar fica com a equipa, porque o valor útil depende da linguagem, do código e do custo da medição, mas uma descida da força entre releases trata-se como um desvio encontrado na amostra e leva à revisão dos critérios. Saber qual é o resultado correcto de cada critério, o chamado problema do oráculo, resolve-se como no resto da verificação: o oráculo vem dos requisitos e da [taxonomia de oráculos](/sbd-toe/sbd-manual/testes-seguranca/addon/matriz-verificacao-transversal#a-taxonomia-de-oráculos), e um modelo não serve de oráculo ao trabalho de outro modelo nem ao seu próprio.

Em AP2 e AP3 é recomendado registar, por alteração, as *skills*, as regras e os requisitos que o agente carregou, e testar essa activação com casos conhecidos, por exemplo confirmar que uma alteração de autenticação carrega a *skill* e os requisitos de autenticação. Estes casos juntam-se aos testes de regressão de *skill* da [Política 19 §7](/sbd-toe/assets/policies/policy-estrategia-testes#eval-suites-agentes). Não há ainda um formato comum para este registo, e por isso fica como orientação. A classificação da alteração continua a ser feita pelo pipeline, e não pelo que o agente diz ter carregado.

### Quem declara e o registo de apetite {#apetite-registo}

O dono da aplicação declara o apetite com o AppSec Engineer. Em L3, a aprovação é do CISO, como no A4. A declaração fica num **registo de apetite**, junto da classificação da aplicação, com:
- o grau por classe de alteração;
- a evidência de cada condição de preparação;
- a versão dos critérios em vigor;
- quem aprovou e quando;
- a data da próxima revisão (anual; semestral em L3);
- as condições de regresso a AP1.

O registo revê-se em cada reclassificação, em cada incidente causado pela automação e quando falha uma condição de preparação.

Quando o Manual pede **revisão humana efectiva** de uma acção automatizada, conta uma de duas coisas: a revisão do acto (AP1), ou a revisão humana dos critérios e da amostra, com a preparação do apetite declarado verificada (AP2, AP3). Uma revisão do acto que existe no processo mas não é feita de facto, por exemplo porque as alterações são aprovadas sem tempo para as ler, não conta: a aplicação está a operar com a autonomia de AP2 ou AP3 sem a preparação correspondente, e trata-se como uma condição de preparação em falta, com a revisão do acto reposta. O que não tem nenhuma das duas não tem revisão humana efectiva.

### Invariantes {#apetite-invariantes}

Nenhum grau de apetite altera o seguinte:
1. Há sempre uma pessoa responsável e identificável. Os actos podem ser delegados numa ferramenta, mas a responsabilidade fica com essa pessoa.
2. Os pisos regulatórios limitam o apetite: onde um regime exige um humano, o apetite não o retira. A supervisão humana do AI Act (art. 14.º) aplica-se aos sistemas de IA de risco elevado em utilização, isto é, ao produto; os agentes do produto continuam sujeitos a ela, em qualquer grau de apetite.
3. Há *kill-switch* sempre que um agente age sem humano no passo. É obrigatório em AP2 e AP3, em qualquer nível, sempre que um agente age em produção ou promove sem humano; em L1 é recomendado quando o agente corre fora de produção.
4. Aceitar risco, aprovar excepções e decidir incidentes são decisões humanas, e a automação nunca aceita risco por si.
5. Nas entidades sujeitas ao DORA, o apetite máximo sem avaliação de conformidade documentada é AP2 (secção seguinte).
6. Uma saída probabilística nunca é critério de promoção nem de aceitação. Um modelo pode verificar, mas em AP3 a promoção decide-se por um critério determinístico.
7. Um agente nunca aprova alterações aos seus próprios critérios, gates, pipeline, mandato ou *guardrails*, que são classe sensível.

### Entidades sujeitas ao DORA {#apetite-dora}

No DORA, o órgão de administração «assume a responsabilidade global pela definição e aprovação da estratégia de resiliência operacional digital a que se refere o artigo 6.º, n.º 8, incluindo a determinação do nível adequado de tolerância ao risco associado às TIC da entidade financeira, a que se refere o artigo 6.º, n.º 8, alínea b)» (art. 5.º, n.º 2, al. d)). O apetite de cada aplicação tem de caber nessa tolerância. Na gestão de alterações, o Regulamento Delegado (UE) 2024/1774 pede «mecanismos para assegurar a independência das funções que aprovam as alterações e das funções responsáveis pelo pedido e pela aplicação dessas alterações» (art. 17.º, n.º 1, al. b)).

Por isso, em todas as aplicações de entidades sujeitas ao DORA, o grau por omissão é AP1, como para todos, e o apetite máximo sem avaliação de conformidade documentada é AP2, em que uma pessoa continua a aprovar a release. O AP3 exige uma avaliação de conformidade documentada, aprovada dentro da tolerância ao risco definida pelo órgão de administração. A avaliação mostra que quem aprova os critérios é independente de quem pede e de quem aplica a alteração, isto é, do agente e do seu *owner* (art. 17.º, n.º 1, al. b)). Mostra também que os critérios pré-aprovados cumprem o teste e a aprovação dos sistemas antes da utilização e depois de manutenção (art. 16.º, n.º 2, do mesmo regulamento) e, no quadro simplificado, antes da primeira utilização e antes da introdução de alterações no ambiente de produção (art. 37.º, al. b)).

Nas entidades do quadro simplificado (art. 16.º, n.º 1, do DORA), o art. 5.º do DORA e o art. 17.º do Regulamento Delegado (UE) 2024/1774 não se aplicam. O Manual aplica-lhes a mesma exigência por escolha própria, com base no art. 38.º, n.º 2, do mesmo regulamento, e a avaliação mostra então que os critérios cumprem o art. 37.º, al. b). Em todas estas entidades o AP3 continua possível com a avaliação, e a responsabilidade fica onde o DORA a põe.

### Como as regras do Manual se lêem com o apetite {#apetite-regras}

Uma regra que põe um humano em cada acto descreve o AP1; em AP2 e AP3 lê-se como indica o quadro seguinte, excepto nas classes sensíveis, que ficam sempre na regra de AP1. Em L3, onde a regra de AP1 pede dupla aprovação do acto, a aprovação dos critérios que o substituem em AP2 ou AP3 exige as mesmas duas pessoas.

| Regra | Em AP2 | Em AP3 |
|---|---|---|
| Revisão humana do código gerado (§3 acima), revisão de cada PR ([Política 15](/sbd-toe/assets/policies/policy-revisao-codigo)), evidência de revisão humana por PR (`DEV-006`, `DEV-007`) | Revisão humana da amostra e das excepções; o resto, pela verificação independente | Verificação independente com critérios aprovados; amostra revista depois |
| *Merge* de actualizações de dependências ([Política 13](/sbd-toe/assets/policies/policy-atualizacao-automatica), `DEP-008`) | Patch, *security patch* e minor automáticos, com testes e verificação independente, e amostra revista por uma pessoa; o *major* é classe sensível (AP1) | Patch, *security patch* e minor ao abrigo dos critérios aprovados, com amostra revista depois; o *major* continua em AP1 |
| Decisão go/no-go e promoção a produção ([Política 26](/sbd-toe/assets/policies/policy-aprovacao-release), `DPL-001`, `CIC-004`, [Política 25](/sbd-toe/assets/policies/policy-deploy-seguro)) | Humano aprova a release (gate de release) | Humano aprova os critérios ao abrigo dos quais a pipeline promove |
| Validação humana depois do *deploy* ([Política 28](/sbd-toe/assets/policies/policy-monitorizacao-pos-deploy)) | Critérios de saúde observados; humano decide quando um falha | Igual, com *rollback* automático |
| Aprovação de cada `apply` de infraestrutura como código (`IAC-007`, [Política 22](/sbd-toe/assets/policies/policy-aprovacao-plan-iac)) | Plano fora das classes sensíveis e aprovado pela política como código (`IAC-009`) aplica-se sem aprovação por plano; uma pessoa revê uma amostra dos planos, com taxa e prazo, como no código | Igual, com a amostra revista depois |
| Decisão de *pass/fail* dos testes de segurança ([10-US-14](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-14---validação-humana-da-interpretação-final-dos-resultados)) | O resultado de um gate determinístico é um critério pré-aprovado; um gate que falha vai a um humano, que faz a triagem dos *findings* acima do limiar | Igual |
| Aprovação *out-of-band* de acções destrutivas de agentes (`ARC-015`) | Pelo grau A do agente ([Política 16 §11](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio)) | Igual |
| Acções irreversíveis e acções que tocam classes sensíveis, como identidades e permissões, rede ou configuração de segurança (11-US-16, 12-US-18) | Irreversível de facto e classes sensíveis: AP1. O resto: como a promoção | Igual |

Ficam fora do apetite, porque são decisões sobre critérios e desenho e não actos de alteração: aceitação de risco e excepções, aprovação de desenho e de go-live, e em L3 a das releases que mudam a arquitectura (`THR-007`, `ARC-012`, [Política 08](/sbd-toe/assets/policies/policy-threat-modeling)).

### Referências {#apetite-referencias}

- Nota do [`CIC-011`](/sbd-toe/sbd-manual/cicd-seguro/addon/catalogo-requisitos-cicd#catálogo-cic---cicd-seguro): promoção atribuível a quem aprovou os critérios; o nível de autonomia declarado.
- [Baseline](/sbd-toe/sbd-manual/fundamentos/baseline): validação automática aceite pelo dono da aprovação como suficiente e determinística.
- Nota do [`DPL-001`](/sbd-toe/sbd-manual/deploy-seguro/addon/catalogo-requisitos-deploy#catálogo-dpl---deploy-seguro): aprovação por gate de release.
- Testes de mutação: Y. Jia e M. Harman, «An Analysis and Survey of the Development of Mutation Testing», *IEEE Transactions on Software Engineering* 37(5), 2011, doi:10.1109/TSE.2010.62.
- Testes por propriedades: K. Claessen e J. Hughes, «QuickCheck: A Lightweight Tool for Random Testing of Haskell Programs», ICFP 2000, doi:10.1145/351240.351266.
- O problema do oráculo: E. T. Barr et al., «The Oracle Problem in Software Testing: A Survey», *IEEE Transactions on Software Engineering* 41(5), 2015, doi:10.1109/TSE.2014.2372785.
- Agentes que alteram os testes ou o código de avaliação para passar: METR, «Recent Frontier Models Are Reward Hacking», 5 de Junho de 2025.

---

## 🧪 Evidência e auditoria {#-evidência-e-auditoria}

A evidência **não é o uso da ferramenta**, mas sim:

- Resultados de testes;
- Logs de pipelines CI/CD;
- Aprovações humanas documentadas;
- Rastreabilidade entre:
  - risco → requisito → controlo → validação;
- Em AP2 e AP3, a especificação versionada de cada alteração feita por um agente e, em AP3, o registo da sua revisão; as alterações a testes existentes enviadas a uma pessoa; em AP3, a força dos testes medida em cada release.

Quando relevante, deve existir referência explícita de que **foi usado automatismo**, sem necessidade de detalhar prompts ou modelos.

---

## 📚 Alinhamento normativo e referências {#-alinhamento-normativo-e-referências}

Este anexo está alinhado com as seguintes referências:

- **NIST SP 800-218A** - Secure Software Development Framework Profile for GenAI  
- **NIST AI Risk Management Framework 1.0**  
- **ISO/IEC 42001:2023** - AI Management System  
- **OpenSSF – Secure Use of AI Code Assistants**

Estas referências **não criam novos requisitos aplicacionais**, mas reforçam princípios de governação, responsabilização e validação já existentes no SbD-ToE.

---

## 🧭 Relação com outros capítulos {#-relação-com-outros-capítulos}

- Capítulo 1 - Classificação de risco: o uso de automatismos **não altera L1–L3**;
- Capítulo 2 - Requisitos de Segurança: requisitos mantêm-se inalterados;
- Capítulo 7 - CI/CD Seguro: gates automáticos tornam-se críticos;
- Capítulo 14 - Governação e Exceções: políticas, formação e controlo formal.

---

## ✅ Conclusão {#-conclusão}

O SbD-ToE **compreende e aceita a IA como ferramenta poderosa**, mas rejeita qualquer modelo onde:
- a confiança substitua validação;
- a automação substitua responsabilidade;
- a conveniência comprometa evidência.

Este anexo assegura que a adoção de automatismos **reforça** - e nunca fragiliza - a aplicação rigorosa dos requisitos de segurança definidos neste manual.

