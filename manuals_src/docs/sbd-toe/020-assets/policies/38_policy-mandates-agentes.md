---
id: policy-mandates-agentes
title: Política de Mandates de Agentes AI
description: Política organizacional que define o ciclo de vida do mandate de cada agente AI em uso operacional — registo, ownership, níveis de autonomia A0-A4, escopo de tools, revisão periódica e revogação, em alinhamento com REQ-AGN-001..004 do Cap. 02 e ARC-015 do Cap. 04, proporcional ao nível de criticidade (L1, L2, L3).
tags: [policy, agentic, AI, mandates, autonomy, governance, REQ-AGN, ARC-015, L1, L2, L3, cap02, cap04, cap14]
grupo: governacao
sidebar_position: 38
---

# Política de Mandates de Agentes AI

## 1. Objetivo {#1-objetivo}

Esta política define o **ciclo de vida do *mandate*** de cada agente AI em uso operacional na organização: como se regista, quem é o *owner*, que nível de autonomia (A0–A4) lhe é atribuído, que *tools* pode invocar, em que ambientes opera e com que cadência é revisto.

Operacionaliza directamente o requisito [`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) do Cap. 02 e suporta o requisito arquitectónico [`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015) do Cap. 04. A [Política 16 — Uso de Ferramentas de Apoio ao Desenvolvimento](./policy-uso-ferramentas-apoio) (secção 11) cobre as regras operacionais para agentes A2+; esta Política 38 cobre o *contrato* sob o qual o agente opera.

> A Política 16 diz o que o agente pode e não pode fazer; esta política diz quem o decidiu, com que autoridade, durante quanto tempo e quando a decisão volta a ser revista.

## 2. Âmbito {#2-âmbito}

Esta política aplica-se a qualquer agente AI em uso operacional na organização que opere em nível A1 ou superior, incluindo (sem carácter exclusivo):

- Clientes AI com capacidade de tool-use que actuam em recursos da organização (por exemplo, assistentes de código em modo de agente, agentes de desenvolvimento autónomos e agentes construídos sobre os SDK ou as APIs de agentes dos fornecedores de modelos)
- Agentes integrados em CI/CD (auto-fix de findings SAST, geração e merge de PRs, atualização de dependências assistida)
- Agentes de operação (remediação de alertas, *moderation*, manutenção automatizada)
- Agentes de produto que actuam em sistemas internos por instrução de utilizador final

O âmbito é o do [anexo de automatismos](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#-âmbito-e-enquadramento): agentes que executam acções, no SDLC ou no produto. O mandato de um agente não pode exceder o apetite ao risco declarado para a aplicação em que actua ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)).

Não está no âmbito:
- Uso A0 (consulta sem execução), que continua coberto pela Política 16 secções 1–10
- Modelos AI que são parte do produto sem capacidade de tool-use externa (caem em Cap. 04 ARC-014 e cross-check AI Act)

## 3. Princípio fundamental: o mandate é um acto formal de autorização {#3-princípio-fundamental-o-mandate-é-um-acto-formal-de-autorização}

Um *mandate* é a forma como a organização declara, por escrito e versionada, que **autoriza este agente, com este nível de autonomia, a actuar neste escopo, durante este período, sob este *owner*, com este *kill-switch***. Funciona como um contrato interno entre quem opera o agente e quem responde pelo seu efeito.

:::warning
Operar um agente A1+ sem *mandate* válido é o equivalente a dar acesso *production* a uma identidade não-humana sem revisão IAM. Esta prática é proibida em qualquer nível de criticidade.
:::

A4 exige adicionalmente **mandate assinado pelo `CISO`** (ou equivalente); sem essa assinatura, o agente não opera em A4.

## 4. Conteúdo mínimo de um mandate {#4-conteúdo-mínimo-de-um-mandate}

Cada *mandate* é um documento versionado em VCS (em Markdown ou YAML, à escolha da organização) com, no mínimo:

| Campo | Conteúdo | Notas |
|---|---|---|
| `agent_id` | Identificador único do agente | Distinto por agente e por ambiente (e.g. `sbd-toe-pr-auditor@staging`) |
| `agent_runtime` | Cliente AI e versão; modelo subjacente e versão pinned | Por exemplo, o assistente de código com a sua versão e o modelo com a versão fixada; `latest` proibido |
| `autonomy_level` | A0 / A1 / A2 / A3 / A4 | Conforme [Cap. 02](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#niveis-autonomia) |
| `scope` | Repositórios, *namespaces*, sistemas, dados sobre os quais opera | Lista positiva; sem wildcards desnecessários |
| `tools_allowlist` | Tools permitidas com argumentos máximos e *destrutividade* | Cada *tool* etiquetada como `read` / `write` / `destructive` / `external` |
| `environments` | Onde opera (`dev`, `staging`, `prod`, …) | Identidade dedicada por ambiente (Cap. 04 `ARC-011` + [`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015)) |
| `identity_ref` | Workload identity / *service account* / OIDC subject | Sem reuso de credenciais humanas |
| `owner` | Humano responsável pela operação | Necessariamente humano; com *backup* nomeado |
| `approver` | Quem aprovou o mandate | Conforme o nível de autonomia ([§5.3](#53-aprovação)); o `CISO` assina só em A4 |
| `kill_switch` | Procedimento + responsável + tempo máximo de efeito | Documentado e exercitável ([`REQ-AGN-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)). Em A2+: obrigatório em L2 e L3 e sempre que o agente age em produção sem humano no passo; recomendado em L1 fora de produção |
| `intent_audit_sink` | Onde aterram os *intent events* ([`REQ-AGN-004`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) | Sistema observável (Cap. 12). Em A2+: obrigatório em L2 e L3 e sempre que o agente age em produção sem humano no passo; recomendado em L1 fora de produção |
| `review_cadence` | Quando a decisão é revista | A1: anual · A2: anual · A3: semestral · A4: trimestral |
| `effective_from` / `effective_until` | Janela de validade do mandate | `effective_until` obrigatório; sem mandates "para sempre" |
| `risk_residual` | O que esta autorização não cobre / aceita | Honesto sobre limites |

Em A1, o *mandate* pode ter a forma curta: os campos que o [`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn) exige (`agent_id`, `autonomy_level`, `scope` e `tools_allowlist`, `environments`, `owner`, `review_cadence`), mais `approver` e `effective_until`, que dá a data de revogação por omissão. Os restantes campos tornam-se obrigatórios a partir de A2.

## 5. Ciclo de vida do mandate {#5-ciclo-de-vida-do-mandate}

```
[Proposta] → [Avaliação] → [Aprovação] → [Activação] → [Operação] → [Revisão / Renovação | Revogação]
```

### 5.1 Proposta {#51-proposta}

Quem quer operar um agente em A1+ submete proposta de *mandate* com os campos da secção 4 exigidos para o nível (em A1, a forma curta) e justificação do nível de autonomia escolhido. A justificação responde à pergunta *«porquê A2 e não A1?»* com fundamentos, e não apenas com a declaração do nível.

### 5.2 Avaliação {#52-avaliação}

| Critério | Quem avalia |
|---|---|
| Adequação técnica do nível ao trabalho real | `tech lead` + `appsec` |
| Adequação do *scope* e da *tools_allowlist* (least privilege) | `appsec` |
| Adequação do *kill-switch* e tempo de efeito | `appsec` + `devops` |
| Cobertura de testes de revert (A3+) | `qa` + `tech lead` |
| Conformidade regulatória (AI Act, RGPD, etc., se aplicável) | `grc` / `compliance` |

### 5.3 Aprovação {#53-aprovação}

| Nível | Aprovador exigido |
|---|---|
| A1 | `tech lead` |
| A2 | `tech lead` + `appsec` |
| A3 | `tech lead` + `appsec` + `grc` |
| A4 | `CISO` (assinatura formal) + `appsec` + `grc` |

A aprovação é registada no próprio *mandate* (campo `approver` + commit assinado em VCS).

### 5.4 Activação {#54-activação}

Na activação, verificam-se os pré-requisitos operacionais:

- [ ] Identidade efémera do agente criada (`identity_ref` resolve a workload identity real)
- [ ] *Scope* e *tools_allowlist* configurados na infraestrutura (não apenas declarados no doc)
- [ ] *Kill-switch* testado em sandbox/staging com cronómetro registado (quando o campo `kill_switch` é obrigatório, §4)
- [ ] Sink de *intent events* a receber eventos de teste (quando o campo `intent_audit_sink` é obrigatório, §4)
- [ ] Notificação a *owner* + *backup* configurada

Sem todos os pré-requisitos, o agente fica em A1; não opera no nível pedido.

### 5.5 Operação {#55-operação}

Durante a operação o *mandate* é a fonte da verdade do que o agente pode fazer. Qualquer alteração de *scope*, *tools_allowlist* ou *autonomy_level* obriga a um novo ciclo Proposta → Aprovação, sem emendas informais.

### 5.6 Revisão / Renovação {#56-revisão--renovação}

Na cadência declarada (`review_cadence`), o *owner* + `appsec` revêem:

- [ ] *Intent events* da janela: *intent-action divergence* observada?
- [ ] *Off-policy actions* registadas?
- [ ] *Kill-switch* exercitado conforme cadência exigida (A3 trimestral, A4 mensal)?
- [ ] O fornecedor de serviços de IA manteve a versão *pinned* do modelo?
- [ ] *Tools_allowlist* continua proporcional ao trabalho real?

Resultado: renovação (com ou sem alterações), descida de nível, ou revogação.

### 5.7 Revogação {#57-revogação}

A revogação é executada imediatamente pelo *kill-switch* nas situações:

- *Off-policy action* com efeito material
- *Prompt injection* bem-sucedida resultando em tool call não autorizada
- *Credential exposure* da identidade do agente
- Falha de *kill-switch* (mesmo sem incidente material, por quebra de confiança operacional)
- Versão maliciosa do modelo distribuída pelo fornecedor de serviços de IA depois de o modelo ganhar adopção (*AI Supply Chain Rug Pull*, `AML.T0109`); uma alteração silenciosa do modelo que degrade a segurança trata-se da mesma forma

A revogação pode não ser definitiva: depois da análise *post-mortem*, pode ser emitido um *mandate* novo.

## 6. Revisão periódica obrigatória do registo organizacional {#6-revisão-periódica-obrigatória-do-registo-organizacional}

Independentemente das revisões por *mandate*, a organização revê o conjunto dos *mandates* activos com cadência:

| Nível de risco | Cadência da revisão organizacional |
|---|---|
| L1 | Anual |
| L2 | Semestral |
| L3 | Trimestral |

A revisão organizacional cobre: *mandates* sem *owner* activo (ex: pessoa saiu da empresa), *mandates* com `effective_until` ultrapassado, agentes operacionais sem *mandate* correspondente, e *mandates* em níveis que não justificam (sub-uso ou *overprivilege*).

## 7. Responsabilidades {#7-responsabilidades}

| Role | Responsabilidade |
|---|---|
| **Owner do agente** | Submeter proposta de mandate; operar dentro do scope; reportar incidentes; participar em revisões; exercitar o kill-switch conforme cadência |
| **AppSec Engineer** | Avaliar adequação técnica e least privilege; rever intent events; aprovar A2+; auditar mandates activos |
| **Tech Lead** | Aprovar A1/A2; garantir que a equipa segue esta política; nomear *owner* e *backup* |
| **DevOps / SRE** | Provisionar workload identity efémera, kill-switch operacional, sink de intent events; garantir tempo de efeito do kill-switch |
| **GRC / Compliance** | Avaliar conformidade regulatória; aprovar A3/A4; conduzir revisão organizacional periódica |
| **CISO** | Assinar mandates A4; aprovar política e revisões; arbitrar conflitos de escopo |
| **Auditores** | Auditar registo de mandates + intent events vs acções reais; flag de divergências |

## 8. Proporcionalidade por nível de criticidade {#8-proporcionalidade-por-nível-de-criticidade}

| Requisito | L1 | L2 | L3 |
|---|---|---|---|
| Mandate registado para A1+ | Obrigatório | Obrigatório | Obrigatório |
| A2 permitido em produção | Não, salvo apetite AP2/AP3 declarado com a preparação ([anexo de automatismos, «Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)) | Sim (com guardrails) | Sim (com guardrails reforçados) |
| A3 permitido em produção | Não, salvo apetite declarado que o admita, com a preparação | Sim (com revert demonstrado) | Sim (com revert demonstrado e auditoria mensal) |
| A4 permitido | Não | Não (excepto excepção formal aprovada pelo `CISO`) | Sim (com mandate assinado) |
| Revisão organizacional do registo de mandates | Anual | Semestral | Trimestral |
| Mandate assinado pelo `CISO` | — (A4 não permitido) | Apenas A4 | A4 sempre; A3 recomendado |

## 9. Gestão de exceções {#9-gestão-de-exceções}

Excepções a esta política seguem o processo formal definido no Cap. 14 e na [`Política 05 — Gestão de Excepções`](./policy-gestao-excecoes):

- Excepção tem TTL explícito, dentro dos prazos da Política 05 §7 (90 dias é o tecto absoluto).
- Excepção em A3/A4 exige aprovação adicional do `CISO`.
- Excepções acumuladas (>2 sobre o mesmo agente em 12 meses) obrigam a revisão do *mandate*.

## 10. Revisão e auditoria desta política {#10-revisão-e-auditoria-desta-política}

Esta política deve ser revista semestralmente, dada a rápida evolução das capacidades de agentes AI, ou após qualquer um dos seguintes eventos:

- Incidente envolvendo *off-policy action*, *intent-action divergence* ou *prompt injection* bem-sucedida em agente A1+
- Alteração regulatória aplicável (AI Act, NIS2, DORA, RGPD) com impacto em autonomia de agentes
- Mudança significativa nas capacidades dos *runtimes* AI suportados (e.g. nova classe de tool-use)
- Revisão da [Política 16 — Uso de Ferramentas de Apoio ao Desenvolvimento](./policy-uso-ferramentas-apoio) com impacto no perímetro

## 11. Referências normativas e técnicas {#11-referências-normativas-e-técnicas}

| Referência | Relevância |
|---|---|
| SbD-ToE Cap. 02 (addon `09-governaca-automatismos`) | Modelo A0–A4 e requisitos `REQ-AGN-001..004` |
| SbD-ToE Cap. 03 (playbook agentic) | Threat library para agentes com tool-use |
| SbD-ToE Cap. 04 ([`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015)) | Padrões arquitectónicos: agente como *principal* isolado |
| SbD-ToE Cap. 14 — Governança e Contratação | Excepções, contratação, auditoria |
| [Política 16 — Uso de Ferramentas de Apoio ao Desenvolvimento](./policy-uso-ferramentas-apoio) | Regras operacionais A2+ |
| [Política 05 — Gestão de Excepções](./policy-gestao-excecoes) | Processo formal de excepções |
| [Política 18 — Gestão de Segredos](./policy-gestao-segredos) | Identidade efémera (OIDC) — padrão herdado |
| MITRE ATLAS | Catálogo de tactics/techniques adversariais (Threats `AML.T*` referenciadas em Cap. 03 playbook agentic) |
| OWASP Top 10 for LLM Applications (2025) | LLM06-2025 Excessive Agency, LLM01-2025 Prompt Injection |
| OWASP MCP Top 10 (2025) | Aplicável quando o agente expõe ou opera um MCP server próprio — *tool poisoning*, *excessive permissions*, autenticação/autorização, monitorização |
| NIST AI RMF 1.0 (2023) + Generative AI Profile (2024) | GOVERN-1.x (políticas e ownership); MANAGE-4.x (revisão e revogação) |
| NIST SP 800-207 | Zero Trust — agente como *principal* não-humano |
| NIST SP 800-218A | SSDF Profile for GenAI |
| ISO/IEC 42001:2023 | AI Management System — ciclo de vida, ownership, revisão |
| EU AI Act (Reg. (UE) 2024/1689) | Art. 14 (Human oversight); Art. 26 (Obrigações dos responsáveis pela implantação de sistemas de IA de risco elevado) — ver [cross-check AI Act](/sbd-toe/cross-check-normativo/ai-act/intro) |
