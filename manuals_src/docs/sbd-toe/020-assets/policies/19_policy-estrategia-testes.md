---
id: policy-estrategia-testes
title: Política de Estratégia de Testes de Segurança
description: Política organizacional que define os requisitos para a estratégia de testes de segurança ao longo do ciclo de vida de aplicações, incluindo SAST, DAST, SCA, IAST, fuzzing e testes manuais, com gates obrigatórios, SLAs de triagem de findings e gestão centralizada de resultados, proporcional ao nível de criticidade (L1, L2, L3).
tags: [policy, testes de segurança, SAST, DAST, IAST, SCA, fuzzing, gates, findings, triagem, SLA, cap10, L1, L2, L3, governance, DevSecOps]
grupo: testes
sidebar_position: 19
---

# Política de Estratégia de Testes de Segurança

## 1. Objetivo {#1-objetivo}

Esta política define os requisitos para a **estratégia de testes de segurança** ao longo do ciclo de vida de aplicações classificadas como L1, L2 ou L3.

Os testes de segurança são práticas complementares que devem ser integradas em cada etapa do SDLC, desde a revisão de código até à validação em produção. Cada técnica tem âmbito e limitações distintas: o SAST encontra padrões no código estático mas não vê comportamento em runtime; o DAST valida a aplicação em execução mas não cobre todos os caminhos de código; o fuzzing descobre condições inesperadas que nenhuma das anteriores encontra de forma sistemática. A cobertura eficaz requer uma estratégia composta e proporcional ao risco.

O objetivo desta política é garantir que:

- A cobertura de testes de segurança é proporcional ao nível de criticidade da aplicação
- Os gates automáticos bloqueiam regressões graves antes da promoção a produção
- Os findings são geridos de forma centralizada, com triagem formal e SLA definido
- Os relatórios de testes são arquivados como evidência auditável por release

---

## 2. Técnicas de teste e obrigatoriedade {#2-técnicas-de-teste-e-obrigatoriedade}

### 2.1 Matriz de obrigatoriedade por nível {#21-matriz-de-obrigatoriedade-por-nível}

| Técnica | L1 | L2 | L3 |
|---|---|---|---|
| **SAST** (análise estática) | Obrigatório | Obrigatório | Obrigatório |
| **Secret detection** | Obrigatório | Obrigatório | Obrigatório |
| **SCA** (composição de software) | Obrigatório (gate) | Obrigatório (gate) | Obrigatório (gate) |
| **DAST** (análise dinâmica) | Recomendado | Obrigatório em staging | Obrigatório em staging + critérios de cobertura |
| **IAST** (instrumentação em runtime) | Opcional | Recomendado | Obrigatório em staging |
| **Fuzzing** | Opcional | Recomendado (endpoints críticos) | Obrigatório (endpoints públicos + parsing) |
| **Testes manuais de segurança** | Não obrigatório | Recomendado por release | Obrigatório por release major |
| **PenTesting** | Não obrigatório | Obrigatório anual (ver Política de PenTesting) | Obrigatório (ver Política de PenTesting) |

### 2.2 SAST {#22-sast}

- Executado em cada PR e em cada build de integração
- Configurado com rulesets derivados das guidelines de desenvolvimento por stack
- Findings classificados por severidade (Critical, High, Medium, Low, Informational)
- Supressões inline requerem comentário de justificação e são reportadas como métrica

### 2.3 DAST {#23-dast}

- Executado em ambiente de staging após cada promoção bem-sucedida
- Requer ambiente com autenticação configurada para cobertura de endpoints protegidos
- Âmbito definido para evitar teste em sistemas externos reais (mocks ou sandbox para integrações)
- Cobertura mínima de endpoints por release documentada e medida

### 2.4 Fuzzing {#24-fuzzing}

- Focado em parsers de input, endpoints de upload, APIs que aceitem estruturas complexas
- Executado como job noturno ou por release, não necessariamente em cada PR
- Findings classificados e integrados no sistema centralizado de gestão

---

## 3. Gates de segurança por nível {#3-gates-de-segurança-por-nível}

Os thresholds de bloqueio devem ser documentados e versionados em `gates-config.yaml` ou equivalente:

| Gate | L1 | L2 | L3 |
|---|---|---|---|
| SAST Critical/High | Bloqueia merge | Bloqueia merge | Bloqueia merge |
| SAST Medium | Não aplicável | Alerta | Bloqueia merge |
| Secret detection (qualquer finding) | Bloqueia | Bloqueia | Bloqueia |
| SCA High/Critical CVE sem exceção | Bloqueia promoção | Bloqueia promoção | Bloqueia promoção |
| SCA Medium CVE sem exceção | Não bloqueia (SLA da §4.3) | Não bloqueia (SLA da §4.3) | Bloqueia promoção |
| DAST High/Critical em staging | Não aplicável | Bloqueia promoção a produção | Bloqueia promoção a produção |
| Cobertura DAST abaixo de threshold | Não aplicável | Alerta | Bloqueia (threshold: 80% de endpoints, escolha do Manual) |
| Fuzzing com crash confirmado | Não aplicável | Alerta (triagem obrigatória) | Bloqueia release |

:::warning
Um gate configurado em modo apenas-alerta num nível em que esta tabela manda bloquear deve ser registado como exceção formal com data de expiração. Exceções a gates de segurança expiradas sem reavaliação são tratadas como não-conformidade.
:::

---

## 4. Gestão centralizada de findings {#4-gestão-centralizada-de-findings}

### 4.1 Plataforma unificada {#41-plataforma-unificada}

Todos os findings de SAST, DAST, IAST, SCA e fuzzing devem ser consolidados numa plataforma centralizada (por exemplo, DefectDojo, SonarQube Security Dashboard, GitHub Security ou GitLab Security Dashboard), com:

- [ ] Deduplicação de findings com a mesma origem em múltiplas ferramentas
- [ ] Metadados unificados: CVE/CWE, severidade, ferramenta, commit, módulo, estado
- [ ] Histórico de estado (aberto, em progresso, resolvido, aceite, suprimido)
- [ ] Rastreabilidade entre finding e PR/commit de resolução

### 4.2 Triagem formal {#42-triagem-formal}

Cada finding bloqueante deve ser triado com decisão documentada:

| Decisão | Condição | Requisito |
|---|---|---|
| **CORRIGIR** | Finding válido e exploitável | Estimativa de resolução; ticket criado |
| **ACEITAR** | Risco avaliado e aceite explicitamente | Exceção formal conforme Política de Exceções |
| **SUPRIMIR (FP)** | Falso positivo demonstrado | Evidência técnica; aprovação de AppSec para High/Critical (§6) |
| **DIFERIR** | Resolução adiada com justificação | Prazo definido; aceitação de risco temporária |

### 4.3 SLAs de triagem e resolução {#43-slas-de-triagem-e-resolução}

| Severidade | SLA de triagem (todos os níveis) | SLA de resolução (L1) | SLA de resolução (L2) | SLA de resolução (L3) |
|---|---|---|---|---|
| Critical (CVSS ≥ 9.0) | 24 horas | 30 dias | 7 dias | 3 dias |
| High (CVSS 7.0–8.9) | 48 horas | 90 dias | 30 dias | 15 dias |
| Medium (CVSS 4.0–6.9) | 5 dias úteis | 180 dias | 90 dias | 45 dias |
| Low (CVSS < 4.0) | 10 dias úteis | 365 dias (ou o próximo ciclo de manutenção, se for anterior) | 180 dias | 90 dias |

:::note
Esta é a escada única de remediação do Manual, para todos os findings (testes, SCA, imagens, pipeline, pentest), e os KPI medem o seu cumprimento. Os prazos são o mínimo recomendado pelo Manual (escolha do Manual), não prazos regulamentares: o CRA pede que as vulnerabilidades sejam resolvidas e corrigidas «sem demora» (anexo I, parte II, ponto 2), e a NIS2 (art. 21.º, n.º 2, al. e)) e o DORA (art. 24.º, n.º 5) pedem processos de tratamento e correção, sem fixar dias. Com indício de exploração ativa (por exemplo, KEV) ou em produtos no âmbito do CRA, o prazo do nível é um tecto: estes sinais só antecipam. Prevalece o mais exigente de entre a lei, os supervisores, o sector e os contratos — ver a [cláusula de precedência da Política 29 §7](/sbd-toe/assets/policies/policy-logging-estruturado#7-retenção-de-logs).
:::

---

## 5. Rastreabilidade e evidência por release {#5-rastreabilidade-e-evidência-por-release}

Para cada release, deve existir evidência dos testes realizados:

- [ ] Relatórios de SAST, DAST, SCA e fuzzing (quando aplicável) arquivados como artefactos do pipeline
- [ ] Checklist de release preenchida com estado de cada gate
- [ ] Findings críticos com estado documentado (corrigidos, exceções aprovadas)
- [ ] Cobertura de DAST medida e registada
- [ ] Aprovação formal de release com referência aos relatórios (ver Política de Release Seguro)

---

## 6. Tratamento de falsos positivos {#6-tratamento-de-falsos-positivos}

Falsos positivos (FP) são inevitáveis em qualquer ferramenta de análise estática ou dinâmica. O processo para suprimir um finding como FP deve ser formal:

- [ ] Evidência técnica da não-exploitabilidade documentada (code path analysis, prova de conceito falhada)
- [ ] Aprovação por AppSec Engineer para findings High/Critical
- [ ] Registo da supressão na plataforma centralizada com motivo, responsável e data
- [ ] Supressões inline no código (ex: `# nosec`, `// noqa`) associadas ao identificador do finding suprimido e sujeitas a revisão periódica

Métricas de FP por ferramenta devem ser acompanhadas para calibrar as configurações dos scanners.

---

## 7. *Eval suites* para agentes AI {#eval-suites-agentes}

Quando o sistema inclui um agente AI em operação (ou quando um agente faz parte do processo de teste, por exemplo um auditor de PR automatizado), as **eval suites** contam-se entre as técnicas de teste obrigatórias. Complementam o SAST, o DAST e o SCA, e cobrem o comportamento do agente, que essas ferramentas não analisam.

### 7.1 Composição mínima {#71-composição-mínima}

Por cada agente AI em nível A1+ no projecto:

| Componente | A1 | A2 | A3 | A4 |
|---|:--:|:--:|:--:|:--:|
| **Regression tests de prompt / skill** | Recomendado | Obrigatório | Obrigatório | Obrigatório |
| **Abuse / red-team corpus** (*prompt injection*, *jailbreak*) | — | Recomendado | Obrigatório | Obrigatório |
| **Drift detection** entre versões de modelo / prompt | — | Recomendado | Obrigatório | Obrigatório (janela curta) |
| **A/B testing** antes de promover skill / system prompt | — | Recomendado | Obrigatório | Obrigatório |
| **Test telemetry** correlacionada com sinais reais em produção (Cap. 12) | — | — | Recomendado | Obrigatório |

### 7.2 Operação {#72-operação}

- *Eval suite* versionada em VCS, com `eval_run_id` arquivado em cada release e ligado a `mandate_ref` (Política 38).
- Acrescentar casos à *eval suite* é livre. Alterar ou remover casos existentes, ou relaxar a tolerância declarada de um caso, é uma alteração de critérios, que fica em AP1 em qualquer grau de apetite e nunca é aprovada pelo agente avaliado ([anexo de automatismos, classes sensíveis](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)).
- Corre em CI antes do *merge* de mudanças a *system prompts* / *skill files* / *agent files*, e após *bump* da versão do modelo; o gate antes do *merge* é o da [10-US-21](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-21---governação-do-uso-de-ia-em-testes-e-eval-suites-para-agentes) e o gate de release o da [11-US-18](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-18), e os prompts tratam-se como código conforme o [Cap. 06](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/genia-e-seguranca#prompts-como-codigo).
- *Eval failure* bloqueia *merge* ou força descida de nível de autonomia até estar resolvido.
- Cobertura tem de ser proporcional ao nível de autonomia declarado, e é proibido subir de nível sem uma suite à medida.

### 7.3 Anti-padrões {#73-anti-padrões}

- ❌ Validação apenas por impressão informal (*vibe checks*).
- ❌ Suite que nunca falha, sinal de que falta cobertura adversarial.
- ❌ Métricas agregadas sem inspecção dos casos críticos.
- ❌ Suite num repositório separado da skill/prompt, o que a deixa divergir sem que se note.

> O detalhe operacional está em [Cap. 10 — IA nos testes §C5](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#c5-eval-suites).

---

## 8. Responsabilidades {#8-responsabilidades}

| Role | Responsabilidade |
|---|---|
| Developer | Executar análise local antes de submeter PR; triar findings de SAST em PRs; não suprimir sem registo |
| AppSec Engineer | Definir e calibrar thresholds; gerir plataforma centralizada de findings; aprovar supressões de FP High/Critical; definir estratégia de DAST |
| DevOps / SRE | Integrar ferramentas no pipeline; configurar jobs de DAST em staging; arquivar relatórios |
| Tech Lead | Garantir resolução de findings dentro de SLA; escalar conflitos entre timeline e gates |
| Product Owner | Participar na aceitação de risco em findings que não podem ser resolvidos antes da release, pela alçada da Política 03 §7 |

---

## 9. Revisão e auditoria desta política {#9-revisão-e-auditoria-desta-política}

Esta política deve ser revista anualmente ou após qualquer um dos seguintes eventos:

- Vulnerabilidade introduzida em produção que deveria ter sido detetada por uma das técnicas cobertas
- Adoção de nova técnica de teste ou ferramenta com impacto na estratégia
- Alteração de thresholds com impacto material na taxa de bloqueio de builds

---

## 10. Referências normativas e técnicas {#10-referências-normativas-e-técnicas}

| Referência | Relevância |
|---|---|
| SbD-ToE Cap. 10 - Testes de Segurança | Estratégia, gates, findings, triagem, SLA; **C5 — eval suites para agentes** |
| SbD-ToE Cap. 07 - CI/CD Seguro | SAST, DAST e SCA integrados no pipeline; US-19 eval gates |
| SbD-ToE Cap. 02 — Requisitos ([`REQ-AGN-002`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) | Justificação do nível de autonomia evidenciada por eval suite |
| Política de DAST e Fuzzing (`01_policy-dast-fuzzing.md`) | Requisitos específicos de DAST e Fuzzing |
| Política de Release Seguro (`20_policy-release-seguro.md`) | Checklist de release e aprovação com base nos testes |
| Política 38 — Mandates de Agentes AI | Eval suite ligada a `mandate_ref` |
| OWASP Testing Guide (v4.2) | Metodologia de referência para testes de segurança |
| OWASP DAST Guide | Boas práticas de análise dinâmica |
| OWASP Top 10 for LLM Applications (2025) | LLM01 prompt injection; LLM06 excessive agency — corpus de red-team |
| NIST SP 800-115 | Technical Guide to Information Security Testing |
| NIST AI RMF 1.0 (MEASURE-2.x) | Avaliação contínua de sistemas AI em produção |
| SSDF PW.8 | Test executable code to identify vulnerabilities and verify compliance with security requirements |
| Plataformas de gestão de vulnerabilidades (por exemplo, DefectDojo) | Gestão centralizada de findings |
