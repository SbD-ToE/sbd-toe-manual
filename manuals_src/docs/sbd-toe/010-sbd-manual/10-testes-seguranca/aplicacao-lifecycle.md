---
id: aplicacao-lifecycle
title: Como Fazer
description: Integração prática das práticas de validação contínua nas diferentes fases do ciclo de vida da aplicação
tags: [tipo:aplicacao, ciclo-vida, testes, seguranca, integracao, validacao]
genia: us-format-normalization
---

# Aplicação de Testes de Segurança ao Longo do Ciclo de Vida

## 🧭 Quando aplicar {#-quando-aplicar}

Os testes de segurança acompanham a aplicação em todas as fases - não são uma etapa final, mas um **ritmo contínuo** de validação.  
Desde a definição inicial de requisitos até à auditoria final, cada momento do ciclo de vida deve gerar **evidência objetiva** de que a aplicação está protegida contra falhas conhecidas e ameaças emergentes.  

| Fase SDLC / Evento | Ação de testes | Artefacto/Evidência |
|--------------------|----------------|---------------------|
| Especificação      | Definir requisitos de segurança testáveis e critérios de aceitação | Matriz de requisitos + Plano de testes |
| Desenvolvimento    | Executar SAST e linters; criar testes de regressão | Relatórios SAST + regressões |
| Pull request       | Executar SAST automático com comentários inline | Logs CI + SARIF |
| Build / CI         | Executar SCA, SAST, IAST (se aplicável), gerar SBOM | Logs pipeline + SBOM |
| Staging            | Executar DAST autenticado e fuzzing de endpoints críticos | Relatórios DAST + fuzzing |
| Pré-release        | Validar critérios de release e gerir exceções | Checklist release |
| Pós-release        | Fuzzing contínuo / IAST; monitorização dinâmica | Alertas + relatórios |
| Auditoria          | Realizar PenTesting ofensivo baseado em risco | Relatório técnico de PenTest |

---

## 👥 Quem executa cada ação {#-quem-executa-cada-ação}

A responsabilidade pela qualidade dos testes é **coletiva**.  
Cada papel contribui com uma perspetiva única, mas só em conjunto se obtém um processo de validação robusto e auditável.  

| Papel | Responsabilidade |
|-------|------------------|
| **Developer** | Corrigir findings, criar regressões automatizadas |
| **QA** | Executar DAST, fuzzing, validar critérios |
| **AppSec Engineer** | Definir estratégia, *tuning* de regras, gerir findings e exceções |
| **DevOps / SRE** | Integrar scanners, gates e evidências no CI/CD |
| **Product Owner** | Definir os critérios de aceitação da release; o *go/no-go* é aprovado conforme a Política 26 §4.1 (Cap. 11 US-03) |
| **AppSec Engineer (Pentest)** | Validar ofensivamente controlos e relatar impacto |

---

## 📖 User Stories Reutilizáveis {#-user-stories-reutilizáveis}

As histórias seguintes transformam princípios em prática.  
Cada US representa um **controlo essencial**, pensado para ser integrado diretamente no backlog da equipa e aplicado proporcionalmente ao risco da aplicação (L1–L3).  

---

### US-01 - Estratégia formal de testes por aplicação {#us-01---estratégia-formal-de-testes-por-aplicação}

A validação começa com planeamento.  
Sem uma estratégia clara, a cobertura torna-se desigual e impossível de auditar.  

**Contexto.**  
Sem estratégia, a cobertura é desigual e difícil de auditar.

:::userstory
**História.**   
Como **AppSec Engineer**, quero **definir uma estratégia de testes de segurança por aplicação**, para **assegurar cobertura proporcional ao risco e rastreabilidade com requisitos do Cap. 02**.

**Critérios de aceitação (BDD).**  
- **Dado** que a aplicação tem criticidade Lx  
  **Quando** a estratégia é definida  
  **Então** os tipos de teste e gates ficam estabelecidos por L1–L3 e ligados a requisitos
- **Dado** uma estratégia de testes em vigor  
  **Quando** passa um ano desde a última revisão ou muda significativamente o risco ou a arquitetura  
  **Então** a estratégia é revista e a data da revisão fica registada

**Checklist.**  
- [ ] Documento de estratégia versionado  
- [ ] Cobertura mínima por L1–L3 definida  
- [ ] Frequência e responsável por tipologia de teste definidos  
- [ ] Revisão pelo menos anual ou após alteração significativa de risco ou arquitetura, com data registada (TST-001)  
- [ ] Mapeamento Cap. 2 ⇄ testes publicado  

:::

**Artefactos & evidências.** Documento `strategy-testing.md`, matriz requisitos⇄testes.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | SAST + checklist |
| L2 | Sim | L1 + DAST autenticado + PenTest anual |
| L3 | Sim | L2 + fuzzing e IAST + PenTest |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Planeamento | Classificação Lx / kick-off | AppSec Engineer | Até ao fim do 1.º sprint |
| Planeamento | Alteração significativa de risco ou arquitetura | AppSec Engineer | Revisão da estratégia, com data registada |
| Revisão periódica | Um ano desde a última revisão | AppSec Engineer | Pelo menos anual |

---

### US-02 - SAST obrigatório em Pull Request {#us-02---sast-obrigatório-em-pull-request}

Detetar cedo é sempre mais barato.  
Executar SAST no momento do PR garante que vulnerabilidades nunca chegam à *branch* principal.  

**Contexto.**  
PRs sem SAST permitem que vulnerabilidades entrem cedo no código base.

:::userstory
**História.**   
Como **Developer**, quero **executar SAST automático no PR com comentários inline**, para **corrigir vulnerabilidades antes do merge**.

**Critérios de aceitação (BDD).**  
- **Dado** que é aberto um PR  
  **Quando** o pipeline corre SAST  
  **Então** resultados aparecem inline e bloqueiam acima do threshold definido  

**Checklist.**  
- [ ] Trigger em PR ativo  
- [ ] Relatório SARIF anexado  
- [ ] Threshold por Lx aplicado  

:::

**Artefactos & evidências.** Logs CI + SARIF.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Bloqueio High/Critical |
| L2 | Sim | Bloqueio High/Critical |
| L3 | Sim | Bloqueio Medium+ |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Revisão de código | Abertura de PR | Developer + DevOps / SRE | Antes do merge |

---

### US-03 - DAST autenticado em Staging {#us-03---dast-autenticado-em-staging}

Muitas falhas críticas só se revelam após login.  
Executar DAST autenticado em staging é o passo natural antes de promover uma release.  

**Contexto.**  
Muitas falhas surgem apenas autenticadas.

:::userstory
**História.**   
Como **QA**, quero **executar DAST autenticado em staging**, para **detetar vulnerabilidades exploráveis em runtime**.

**Critérios de aceitação (BDD).**  
- **Dado** ambiente staging configurado  
  **Quando** é executado DAST autenticado  
  **Então** relatórios são gerados e findings abertos no backlog  

**Checklist.**  
- [ ] Login flow configurado  
- [ ] Scope definido  
- [ ] Relatório anexado à release  

:::

**Artefactos & evidências.** Relatórios DAST.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Não | DAST manual ou exploratório, opcional (Políticas 01 §2 e 19 §2.1) |
| L2 | Sim | Automático autenticado |
| L3 | Sim | Automático + cobertura ampliada |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Staging | Build/Deploy em staging | QA | Antes da aprovação da release |

---

### US-04 - Gates de segurança no CI/CD {#us-04---gates-de-segurança-no-cicd}

Sem gates, findings tornam-se meros relatórios ignorados.  
Gates automáticos são a barreira que impede regressões graves de avançar.  

**Contexto.**  
Sem gates, findings não impedem regressões.

:::userstory
**História.**   
Como **DevOps / SRE**, quero **integrar gates automáticos no pipeline (SAST/SCA/IAST) com thresholds por Lx**, para **evitar builds inseguros**.

**Critérios de aceitação (BDD).**  
- **Dado** um pipeline em execução  
  **Quando** um finding excede o threshold Lx  
  **Então** o job falha e a promoção é bloqueada até correção ou exceção aprovada pela alçada da Política 05 (em L3, sem exceção para Critical)  

**Checklist.**  
- [ ] Pipelines versionados com gates declarados  
- [ ] Thresholds por Lx publicados  
- [ ] Logs exportados  
- [ ] Exceções aprovadas pela alçada da Política 05 §6, com o processo da 14-US-01; em L3 não há exceção para Critical  

:::

**Artefactos & evidências.** Configuração `ci.yml`, relatórios e registo de exceções.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Bloqueio de Critical; High/Critical em SAST e SCA |
| L2 | Sim | Bloqueio High/Critical |
| L3 | Sim | Bloqueio Medium+ |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| CI/CD | Execução pipeline | DevOps / SRE + AppSec Engineer | Em cada build |

**Detalhes de rastreabilidade (expandido):**  
- Logs de cada execução com timestamp, commit, branch, ferramentas executadas, thresholds aplicados  
- Relatório de exceptions aprovadas (ficheiro JSON com PR, justificação, aprovador, data de expiração)  
- Métricas de gates: % bloqueios por severidade, taxa de override, tempo médio de remediação  
- Dashboard Prometheus/Grafana com série histórica de findings bloqueados vs permitidos  
- Integração com backlog para abertura automática de issues para findings bloqueados  

---

### US-05 - Regressões de segurança automatizadas {#us-05---regressões-de-segurança-automatizadas}

Corrigir não chega - é preciso garantir que a mesma falha não regressa.  
Testes de regressão automatizados transformam cada correção numa proteção futura.  

**Contexto.**  
Falhas corrigidas voltam sem regressão automatizada.

:::userstory
**História.**   
Como **Developer**, quero **criar testes de regressão para findings corrigidos**, para **evitar reintrodução futura**.

**Critérios de aceitação (BDD).**  
- **Dado** um finding resolvido  
  **Quando** é criado o teste de regressão  
  **Então** ele falha se a vulnerabilidade regressar  

**Checklist.**  
- [ ] Teste criado e versionado  
- [ ] Ligação ao finding original (ID)  
- [ ] Execução em builds futuros  

:::

**Artefactos & evidências.** Código de regressão + logs CI.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Para os casos críticos |
| L2 | Sim | Por falha conhecida (`TST-006`) |
| L3 | Sim | Cobertura de regressão para todas as vulnerabilidades corrigidas (`TST-006`) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Dev/CI | Fecho de finding | Developer | No PR de correção |

---

### US-06 - Fuzzing dirigido a APIs críticas {#us-06---fuzzing-dirigido-a-apis-críticas}

Testes convencionais não capturam todas as falhas.  
O fuzzing, ao explorar entradas inesperadas, revela vulnerabilidades invisíveis a olho nu.  

**Contexto.**  
Entradas complexas revelam falhas não cobertas.

:::userstory
**História.**   
Como **QA**, quero **aplicar fuzzing a endpoints críticos**, para **detectar falhas invisíveis em testes convencionais**.

**Critérios de aceitação (BDD).**  
- **Dado** endpoints críticos definidos  
  **Quando** é executado fuzzing  
  **Então** anomalias são registadas com PoC mínima  

**Checklist.**  
- [ ] Targets e perfis definidos  
- [ ] Ambiente isolado de teste  
- [ ] Relatório com casos reproduzíveis  

:::

**Artefactos & evidências.** Relatório de fuzzing + corpora.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Não | Opcional |
| L2 | Recomendado | Endpoints prioritários; um crash confirmado gera alerta, com triagem obrigatória (Política 19 §3) |
| L3 | Sim | Endpoints críticos; um crash confirmado bloqueia a release (Política 19 §3) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Staging | Release candidate | QA | Antes do go-live |

---

### US-07 - Critérios de release e aceitação de risco {#us-07---critérios-de-release-e-aceitação-de-risco}

Cada release é também uma decisão de risco.  
Formalizar critérios e aceitar explicitamente o risco residual é parte da governação.  

**Contexto.**  
Lançamentos sem critérios claros diluem responsabilidade.

:::userstory
**História.**   
Como **Product Owner**, quero **estabelecer critérios de aceitação de segurança por release e um processo de aceitação de risco residual**, para **decisões go/no-go informadas**.

**Critérios de aceitação (BDD).**  
- **Dado** uma release pronta  
  **Quando** os critérios e os findings são verificados  
  **Então** a release é aprovada, atrasada ou excecionada com prazo e compensações, pelos aprovadores da Política 26 §4.1 ([US-03 do Cap. 11](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-03---gates-de-aprovação-no-deploy))  

**Checklist.**  
- [ ] Checklist preenchida  
- [ ] Findings críticos: 0, ou exceção formal em L1/L2 (em L2 com CISO e plano de 7 dias); em L3, 0 sem exceção  
- [ ] Justificação de risco registada  

:::

**Artefactos & evidências.** Checklist de release + registo de exceções.  

> **Referência:** Exceções a findings: alçada e TTL da [Política 05](/sbd-toe/assets/policies/policy-gestao-excecoes); aceitação de risco residual: [Política 03](/sbd-toe/assets/policies/policy-aceitacao-risco); processo na [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco). Quem aprova o *go* em cada nível está na [US-03 do Cap. 11](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-03---gates-de-aprovação-no-deploy).

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Checklist simples + bloqueio pelos limiares dos *gates* que agrega (High/Critical em SAST, SCA e IaC; Critical em imagens) |
| L2 | Sim | Bloqueio High/Critical |
| L3 | Sim | Nenhum Critical em release; não há exceção (Políticas 03 §7 e 05 §6) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Pré-release | Release candidate | Tech Lead + aprovadores do nível (Política 26 §4.1) | Até D-1 do go-live |

**Template de Checklist de Release (L3):**  

```markdown
## 📋 Checklist de Release - v{VERSION}

**Release:** v2.3.0  
**Data planeada:** YYYY-MM-DD  
**Owner:** Tech Lead Z, AppSec Engineer Y  

| Critério | Status | Evidência | Observação |
|---|---|---|---|
| **Findings Críticos** | ✅ ZERO | Screenshot dashboard | Em L3, sem exceção (Políticas 03 §7 e 05 §6) |
| **SAST Thresholds** | ✅ OK | Build log #4521 | Bloqueio High/Critical não acionado |
| **DAST Cobertura** | ✅ 85% | Relatório DAST | Meta L3 = 80%+ |
| **Fuzzing endpoints críticos** | ✅ Completo | Log fuzzer noturno | 3 findings Low resolvidos |
| **Regressões** | ✅ PASS | CI #4521 | Nenhuma regressão detetada |
| **PenTest (se L3)** | ⚠️ Em curso | Relatório preliminar | Conclusão em +5d |
| **SCA cobertura** | ✅ 100% | SBOM + scanning | 0 CVE não mitigadas |
| **Documentação segurança** | ✅ Atualizada | Wiki link | Ameaças, controlos, mitigações |
| **Aprovação formal risco** | ⏳ Pendente | - | Aguarda Tech Lead + AppSec + Security Officer (Política 26 §4.1) |

**Risco residual aceite:**  
- [X] 1 CVE Medium em dependência com patch disponível, com a atualização planeada num PR separado (até 2026-12-31)  
- [X] Endpoint POST /admin/users sem DAST (acesso VPN, compensado por network policy)  

**Aprovações:**  
- Tech Lead Z - aprovado em YYYY-MM-DD  
- AppSec Engineer Y - aprovado em YYYY-MM-DD  
- Security Officer W - aprovado em YYYY-MM-DD  
```

---

### US-08 - PenTesting ofensivo baseado em risco {#us-08---pentesting-ofensivo-baseado-em-risco}

Automação é fundamental, mas não suficiente.  
O olhar humano ofensivo identifica cadeias de ataque que scanners nunca simulam.  

**Contexto.**  
Validação humana complementa automação.

:::userstory
**História.**   
Como **AppSec Engineer (Pentest)**, quero **validar ofensivamente a eficácia dos controlos**, para **detetar falhas exploráveis antes da produção**.

**Critérios de aceitação (BDD).**  
- **Dado** âmbito baseado em risco  
  **Quando** é executado o PenTest  
  **Então** é emitido um relatório com vetores, impacto e recomendações

**Checklist.**  
- [ ] âmbito definido e consentimento  
- [ ] Relatório com PoCs e severidade  
- [ ] Retest planeado para críticos  
- [ ] Quando o sistema tem componente AI/ML, o âmbito inclui prompt injection direta e indireta (LLM01-2025) e a exfiltração provocada por prompt injection (L2–L3); não substitui o corpus de red-team da eval suite (Política 19 §7.1)  

:::

**Artefactos & evidências.** Relatório técnico PenTest + evidências.  

> **Nota de IA:** Esta história aplica-se também a sistemas com componente AI/ML. Nesses sistemas, a superfície de ataque inclui o próprio modelo e os seus dados: prompt injection direta e indireta (LLM01-2025, `AML.T0051.001`), e ataques que combinam técnicas próprias da IA com ataques clássicos, como a exfiltração provocada por prompt injection. A prática é o mesmo pentest baseado em risco, com a mesma cadência; o âmbito passa a incluir o componente AI/ML e estes vetores.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Não | Não aplicável |
| L2 | Sim | Anual + após alteração de arquitectura significativa (Política 36) |
| L3 | Sim | Anual + antes da primeira produção + release major (Política 36) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Auditoria / Pré-produção | Janela de auditoria ou L3 crítico | AppSec Engineer + AppSec Engineer (Pentest) | Relatório antes do go-live |

---

### US-09 - IAST com Instrumentação em Staging {#us-09---iast-com-instrumentação-em-staging}

DAST valida externamente, mas IAST oferece visibilidade interna de fluxos não sanitizados, chamadas inseguras e uso indevido de bibliotecas.  
Obrigatório em L3 e recomendado em L2 para endpoints críticos.  

**Contexto.**  
DAST valida externamente, mas IAST oferece visibilidade interna.

:::userstory
**História.**   
Como **QA + AppSec Engineer**, quero **instrumentar a aplicação em staging com IAST para observar chamadas inseguras em tempo real durante testes**, para **correlacionar findings com contexto de execução real e reduzir falsos positivos**.

**Critérios de aceitação (BDD).**  
- **Dado** que uma aplicação é instrumentada com agent IAST em staging  
  **Quando** testes funcionais ou automáticos são executados  
  **Então** findings são capturados com visibilidade total do stack (função, linha, parâmetro, valor)  

- **Dado** um finding de IAST observado  
  **Quando** é correlacionado com DAST/SAST  
  **Então** o resultado é priorizado como crítico/alto se confirmado em múltiplas camadas  

**Checklist.**  
- [ ] Agent IAST instalado e configurado em staging  
- [ ] Cobertura de instrumentação de endpoints críticos validada  
- [ ] Performance da aplicação monitorizada (overhead `<10%` aceite, escolha do Manual)  
- [ ] Findings de IAST exportados em formato estruturado  
- [ ] Integração com ferramenta centralizada de findings (DefectDojo ou similar)  
- [ ] Dados sensíveis mascarados nos logs de IAST  
- [ ] Retest após correção de findings críticos agendado  

:::

**Artefactos & evidências.** Configuração de agent IAST (YAML/HCL versionado), relatórios IAST (JSON/XML), logs de performance, dashboard de correlação SAST↔DAST↔IAST, métricas de cobertura.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Não | Opcional, investigativo |
| L2 | Recomendado | Em endpoints críticos (autenticação, pagamento) |
| L3 | Sim | Cobertura total + correlação com DAST |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Staging | Deploy de candidato a release | QA + AppSec Engineer | Antes de aprovação formal |

---

### US-10 - Gestão Centralizada de Findings com Triagem e SLA {#us-10---gestão-centralizada-de-findings-com-triagem-e-sla}

Findings dispersos em ferramentas isoladas criam redundância, ruído e falta de visibilidade.  
Centralização com triagem formal, SLA e rastreabilidade é imperativa para governação.  

**Contexto.**  
Findings dispersos criam ruído e falta de visibilidade.

:::userstory
**História.**   
Como **AppSec Engineer + DevOps / SRE**, quero **centralizar todos os findings de SAST, DAST, IAST, SCA, fuzzing e testes manuais numa plataforma unificada com triagem por criticidade, estado e SLA**, para **garantir rastreabilidade completa e priorização eficaz**.

**Critérios de aceitação (BDD).**  
- **Dado** que findings são produzidos por múltiplas ferramentas  
  **Quando** são correlacionados na plataforma centralizada  
  **Então** duplicados são consolidados e metadados unificados (CVE, CWE, CVSS, commit, módulo)  

- **Dado** um finding triado  
  **Quando** obtém estado (Aberto/Em investigação/Aceite/Corrigido/Validado)  
  **Então** SLA é associado e alertas disparados se excedido  

- **Dado** um finding corrigido  
  **Quando** validação ocorre  
  **Então** é marcado como Fechado e rastreabilidade de correção (commit, release) é registada  

**Checklist.**  
- [ ] Plataforma centralizada deployada (DefectDojo, Vulcan, Security Hub, etc.)  
- [ ] Conectores para todas as ferramentas (SAST, DAST, IAST, SCA) configurados  
- [ ] Regras de deduplicação e correlação ativas  
- [ ] Critérios de triagem documentados (CWE, OWASP, risco organizacional)  
- [ ] SLA definidos por severidade e Lx (Política 19 §4.3; p. ex. Crítico: 30 / 7 / 3 dias, Alto: 90 / 30 / 15 dias em L1 / L2 / L3)  
- [ ] Dashboard públicos com KPIs (findings abertos, taxa de resolução, tempo médio)  
- [ ] Integração com backlog (Jira/Azure Boards) para atribuição automática  
- [ ] Exceções aprovadas pela alçada da Política 05 §6 (processo na 14-US-01); auditoria de exceções em L2/L3  

:::

**Artefactos & evidências.** Configuração plataforma centralizada versionada, regras de deduplicação, dashboard de findings, SLA documento, logs de mudança de estado, relatórios mensais KPIs.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Centralização simples: triagem manual, SLA por severidade (Política 19 §4.3) |
| L2 | Sim | Centralização com SLA: estados formais, alertas por exceção |
| L3 | Sim | Centralização com auditoria: SLA rigoroso, exceções pela alçada da Política 05 §6, relatório mensal |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Contínuo | Produção de findings | AppSec Engineer + DevOps / SRE | Em tempo real |

---

### US-11 - Feedback Automático de Findings às Equipas {#us-11---feedback-automático-de-findings-às-equipas}

Findings não comunicados eficazmente são ignorados.  
Feedback automático em canais onde os developers trabalham reduz fricção e acelera correção.  

**Contexto.**  
Findings não comunicados são ignorados.

:::userstory
**História.**   
Como **AppSec Engineer + DevOps / SRE**, quero **automatizar delivery de findings nos pontos de contacto das equipas (comentários em PR, notificações Slack, dashboards IDE)**, para **assegurar visibilidade e acelerar remediação**.

**Critérios de aceitação (BDD).**  
- **Dado** que SAST detecta uma vulnerabilidade num PR  
  **Quando** o pipeline conclui  
  **Então** comentário inline é publicado no PR com contexto (CWE, severidade, recomendação de fix)  

- **Dado** um finding crítico detetado  
  **Quando** é triado na plataforma centralizada  
  **Então** alerta é enviado a Slack/Teams para o team owner com urgência  

- **Dado** um developer a trabalhar  
  **Quando** IDE integrado com SonarQube/Semgrep está ativo  
  **Então** warnings aparecem em tempo real com sugestões de correção  

**Checklist.**  
- [ ] Integração de comentários automáticos em PRs ativa (ex: GitHub Actions, GitLab CI)  
- [ ] Webhooks configurados para envio de notificações (Slack, Teams, Email)  
- [ ] Severidade e contexto incluídos em cada notificação  
- [ ] Evitar duplicação de notificações (coalescing de alerts)  
- [ ] Dashboard público de findings por projeto/team  
- [ ] Feedback de satisfação das equipas coletado (ex: "Muito útil", "Falso positivo")  
- [ ] Ajustes de rules baseado em feedback periodicamente (mensal/trimestral)  

:::

**Artefactos & evidências.** Configuração webhooks e integrações (YAML versionado), templates de comentários em PR, dashboard comunicação, feedback logs, relatório trimestral eficácia.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Relatório semanal agregado, por email ou equivalente |
| L2 | Sim | Comentários no PR + notificação diária no canal de mensagens da equipa, por severidade |
| L3 | Sim | Comentários no PR + canal de mensagens + IDE + dashboard; críticos em tempo real |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Contínuo | Geração/triagem de findings | AppSec Engineer + DevOps / SRE | `<15min` para críticos (escolha do Manual) |

---

### US-12 - Decisão Assistida para Findings de Testes de Segurança {#us-12---decisão-assistida-para-findings-de-testes-de-segurança}

**Contexto.**  
Ferramentas de teste (SAST, DAST, IAST, fuzzing) reportam centenas de findings por build, bloqueando pipelines sem análise de contexto. Sem framework de decisão estruturado, equipas aceitam riscos "às cegas" ou fazem bypass de gates para cumprir deadlines, sem rastreabilidade.

:::userstory
**História.**   
Como **AppSec Engineer + DevOps / SRE**, quero **framework de decisão estruturado para findings de testes de segurança**, para separar sugestão (ferramenta) de decisão (humano), documentar rationale com checklist C1 e escalar conflitos entre timeline e segurança.

**Critérios de aceitação (BDD).**  
- **Dado** que SAST reporta finding CRITICAL (SQL injection)  
  **Quando** Developer analisa com checklist C1 (exploitabilidade, mitigações, remediação, negócio)  
  **Então** decisão é documentada em template T1 (CORRIGIR/ACEITAR/SUPRIMIR/DEFER) com justificação rastreável
- **Dado** finding HIGH em L3  
  **Quando** DevOps propõe ACEITAR-risco mas AppSec discorda  
  **Então** conflito é escalado com template T2 para CISO/Tech Lead, com resolução em SLA 4h
- **Dado** decisão de CORRIGIR-IMEDIATO  
  **Quando** correção é aplicada em PR  
  **Então** revalidação confirma que finding desapareceu e nenhum novo finding CRITICAL foi introduzido
- **Dado** métrica de decisão  
  **Quando** revisão trimestral  
  **Então** >95% findings CRITICAL/HIGH têm C1 documentado, tempo-de-decisão `<4h`, taxa de bloqueio `<10%` (metas indicativas, escolha do Manual)

**Checklist.**  
- [ ] Checklist C1 integrado em workflow de findings (4 perguntas: exploitabilidade, mitigações, remediação, negócio)
- [ ] Template T1 de decisão (CORRIGIR/ACEITAR/SUPRIMIR/DEFER) com campos obrigatórios (Finding ID, análise C1, rationale, implementação, aprovador)
- [ ] Template T2 de escalação para conflitos (Timeline vs. Segurança, FP disputes, Compensating controls)
- [ ] Matriz de decisores por severidade (CRITICAL/HIGH/MEDIUM/LOW) × nível (L1/L2/L3)
- [ ] SLA de análise por severidade (escolha do Manual): 2h CRITICAL (L3), 4h HIGH, 8h MEDIUM, 24h LOW
- [ ] Repositório de decisões em Git (decisoes/DEC-YYYY-MM-DD-XXX.md) linkado a Finding ID
- [ ] Dashboard KPIs: % findings documentados, tempo-de-decisão, taxa bloqueio pipeline, taxa aceitação risco
- [ ] Integração com plataforma centralizada (DefectDojo/Vulcan) para rastreabilidade

:::

**🧾 Artefactos & evidências.**  
- Checklist C1 aplicado para cada finding CRITICAL/HIGH (exploitabilidade, mitigações, remediação, negócio)
- Template T1 preenchido para cada decisão (CORRIGIR/ACEITAR/SUPRIMIR/DEFER com rationale)
- Template T2 de escalação para conflitos documentado (Timeline vs. Segurança, resolução formal)
- Matriz de decisores definida (quem decide por severidade × nível)
- Repositório Git de decisões (decisoes/*.md) com linkagem Finding ID → PR → Commit
- Dashboard de KPIs de decisão (cobertura C1, tempo-decisão, bloqueio, aceitação risco)
- Logs de escalação com timestamps e resolução formal

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Checklist simplificado para CRITICAL apenas, sem SLA rígido |
| L2 | Sim | Checklist C1 obrigatório para CRITICAL+HIGH, template T1, decisores definidos, SLA 4h HIGH |
| L3 | Sim | Checklist C1 para todos findings ≥MEDIUM, template T1+T2, escalação formal, SLA 2h CRITICAL |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| CI/CD | Ferramenta reporta finding | DevOps / SRE + AppSec Engineer | 2h CRITICAL, 4h HIGH, 8h MEDIUM |
| Deploy | Gate bloqueado por finding | DevOps / SRE | Decisão com C1 antes de override |
| Revisão periódica | Trimestral | GRC / Compliance + AppSec Engineer | Análise KPIs (cobertura, tempo-decisão) |

**Ligações úteis.**  
[Addon 08 - Gestão de Findings](/sbd-toe/sbd-manual/testes-seguranca/addon/gestao-findings)
[Addon 10 - Evidência e Reprodutibilidade](/sbd-toe/sbd-manual/testes-seguranca/addon/evidencia-reprodutibilidade)

---

### US-13 - Validação Empírica de Exploitabilidade de Findings {#us-13---validação-empírica-de-exploitabilidade-de-findings}

**Contexto.**  
Ferramentas reportam findings baseados em heurísticas, não em exploração empírica. Falsos positivos bloqueiam pipelines desnecessariamente; falsos negativos deixam vulnerabilidades em produção. Sem validação empírica, decisões são baseadas em "achismo" ("parece seguro") sem evidência.

:::userstory
**História.**   
Como **AppSec Engineer + DevOps / SRE**, quero **framework de validação empírica de findings**, para testar exploitabilidade real com PoC reproduzível, documentar falsos positivos/negativos com evidência técnica, e otimizar configuração de ferramentas.

**Critérios de aceitação (BDD).**  
- **Dado** que SAST reporta SQL injection CRITICAL  
  **Quando** DevOps executa teste T1 (code path analysis + payload test em staging)  
  **Então** se exploitável, finding confirmado; se dead code ou validação bloqueia, marcado como FP com template S1
- **Dado** DAST reporta XSS HIGH  
  **Quando** executa teste T2 (reproduzir payload + testar bypasses WAF)  
  **Então** se bypass funciona, finding confirmado; se WAF bloqueia todos payloads, marcado como mitigado com evidência
- **Dado** fuzzing reporta crash com input >10KB  
  **Quando** executa teste T4 (reproduzir crash + root cause analysis + testar RCE)  
  **Então** se DoS confirmado, severidade ajustada; se apenas edge case handled, marcado como LOW
- **Dado** incidente de produção (XSS explorado)  
  **Quando** se confirma que SAST/DAST não o detetaram  
  **Então** o FN é registado com o template S2 (Root Cause Analysis), as ferramentas são ajustadas e é acrescentado um teste de regressão
- **Dado** métrica de qualidade  
  **Quando** revisão mensal  
  **Então** FP dentro do alvo do `TST-K07` (≤ 30% em L2, ≤ 15% em L3), FN `<5%`, tempo-validação `<4h` (L2) ou `<2h` (L3); as metas além do `TST-K07` são escolha do Manual

**Checklist.**  
- [ ] Taxonomia T1-T5 definida (SAST, DAST, IAST, Fuzzing, Pentesting) com procedimentos de teste por tipo
- [ ] Procedimentos de teste: T1 (code path + payload test), T2 (bypass WAF), T3 (PoC manual IAST), T4 (crash analysis), T5 (reprodução pentesting)
- [ ] Template S1 de supressão FP com campos obrigatórios (Finding ID, análise técnica, evidência de teste, aprovador AppSec)
- [ ] Template S2 de RCA para FN (vulnerabilidade não-detetada, root cause, correção de ferramenta, prevenção futura)
- [ ] Repositório de PoCs versionado em Git (pocs/FINDING-ID-poc.py)
- [ ] Staging environment isolado para testes de exploração (network segmentado, dados não-produção)
- [ ] Dashboard de métricas qualidade: FP rate (alvo do `TST-K07`), FN rate `<5%`, tempo-validação, cobertura testes
- [ ] Integração com ferramentas para supressão automática de FP validados (comentários inline + whitelist)

:::

**🧾 Artefactos & evidências.**  
- Taxonomia T1-T5 aplicada (SAST, DAST, IAST, Fuzzing, Pentesting com procedimentos específicos)
- Testes de exploração executados em staging (T1: code path, T2: WAF bypass, T3: PoC IAST, T4: crash RCA, T5: reprodução pentesting)
- Template S1 de supressão FP preenchido (Finding ID, razão técnica, evidência de teste não-exploitável)
- Template S2 de RCA para FN documentado (vulnerabilidade missed, root cause, ajuste ferramenta)
- Repositório de PoCs versionado em Git (pocs/*.py com payloads reproduzíveis)
- Dashboard de métricas: FP rate (alvo do `TST-K07`), FN rate `<`5%, tempo-validação `<`4h, confirmation rate \>70% (metas além do `TST-K07`: escolha do Manual)
- Logs de testes de exploração com timestamps e evidência (screenshots, HTTP logs, crash dumps)

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Não | Opcional: testes para CRITICAL apenas, sem exigência de tempo-validação |
| L2 | Sim | Testes T1-T5 para CRITICAL+HIGH, template S1 obrigatório, métricas FP ≤ 30% (`TST-K07`), tempo `<4h` |
| L3 | Sim | Testes T1-T5 para todos findings ≥MEDIUM, template S1+S2, métricas FP ≤ 15% (`TST-K07`), FN `<5%`, tempo `<2h` |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| CI/CD | Ferramenta reporta finding | AppSec Engineer + DevOps / SRE | 4h HIGH (L2), 2h CRITICAL (L3) |
| Staging | Deploy de nova versão | AppSec Engineer | Testes T1-T5 antes de produção |
| Revisão periódica | Mensal | AppSec Engineer + GRC / Compliance | Análise métricas (FP, FN, cobertura) |
| Incidente | Vulnerabilidade explorada | AppSec Engineer + CISO | RCA obrigatório com Template S2 |

**Ligações úteis.**  
[Addon 10 - Evidência e Reprodutibilidade](/sbd-toe/sbd-manual/testes-seguranca/addon/evidencia-reprodutibilidade)
[Addon 08 - Gestão de Findings](/sbd-toe/sbd-manual/testes-seguranca/addon/gestao-findings)

---

### US-14 - Validação humana da interpretação final dos resultados {#us-14---validação-humana-da-interpretação-final-dos-resultados}

Ferramentas podem correlacionar, priorizar e sugerir severidade - mas **não substituem validação humana**.  
Esta US garante que a equipa não toma decisões (merge/release/aceitação) com base apenas em scoring automático ou agregação de resultados.

> Com apetite AP2 ou AP3 declarado e a sua preparação, o *pass/fail* de um gate determinístico é um critério pré-aprovado, e a validação humana desta história é a escalada: um gate que falha vai a um humano, que faz a triagem dos *findings* acima do limiar. Aceitar exceções e risco residual é sempre humano ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)).

**Contexto.**  
Resultados “plausíveis” ou bem priorizados podem estar errados, incompletos ou fora de contexto. Sem validação humana, aumenta o risco de falsos positivos/negativos e de decisões não auditáveis.

:::userstory
**História.**  
Como **AppSec Engineer**, quero **validar a interpretação final dos resultados de testes (severidade, exploitabilidade, prioridade e ação recomendada)**, para **garantir que decisões de engenharia e governação se baseiam em evidência e contexto, e não apenas em correlação automática**.

**Critérios de aceitação (BDD).**  
- **Dado** que um conjunto de testes (SAST/DAST/SCA/IAST/fuzzing) produziu findings  
  **Quando** a triagem é concluída  
  **Então** existe validação humana documentada para todos os findings acima do threshold definido para Lx

- **Dado** que um finding é marcado como “falso positivo”, “mitigado” ou “aceite”  
  **Quando** a decisão é registada  
  **Então** existe racional técnico e evidência anexada que suporta a classificação

**Checklist.**  
- [ ] Triagem humana obrigatória para severidade ≥ threshold Lx  
- [ ] Racional registado (porque é crítico/alto/médio/baixo)  
- [ ] Evidência anexada (logs, PoC mínima, referências técnicas)  
- [ ] Falsos positivos com justificação e aprovação  
- [ ] Resultado final publicado (ex: backlog / plataforma central) com responsável identificado  

:::

**Artefactos & evidências.** Registo de triagem (ticket/nota), anexos técnicos, link para finding original e decisão final.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Triagem humana para High/Critical |
| L2 | Sim | Triagem humana para Medium+ |
| L3 | Sim | Igual a L2 (triagem humana para Medium+) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| CI/CD / Staging | Geração de findings | AppSec Engineer + QA | Antes de merge/release |

---

### US-15 - Reprodutibilidade de resultados críticos de testes de segurança {#us-15---reprodutibilidade-de-resultados-críticos-de-testes-de-segurança}

Sem reprodutibilidade não há auditoria fiável.  
Esta US garante que qualquer finding relevante pode ser reexecutado de forma controlada, com contexto suficiente para validação independente.

**Contexto.**  
Testes podem depender de configuração, seeds, estados de ambiente, versões de ferramentas e inputs dinâmicos. Resultados não reproduzíveis degradam governação e aumentam risco de decisões incorretas.

:::userstory
**História.**  
Como **QA**, quero **garantir que resultados críticos/altos de testes de segurança são reprodutíveis**, para **permitir validação independente, auditoria e correção eficaz sem ambiguidade**.

**Critérios de aceitação (BDD).**  
- **Dado** que um finding Critical/High é detetado  
  **Quando** é escalado para correção ou decisão  
  **Então** existe um procedimento documentado que permite reproduzir o resultado em ambiente controlado

- **Dado** que o finding depende de inputs dinâmicos (ex: fuzzing)  
  **Quando** o teste é registado  
  **Então** o input/corpus e o contexto (seed, versão, configuração) são preservados e versionados

- **Dado** um relatório de teste de segurança gerado no pipeline  
  **Quando** é arquivado  
  **Então** fica ligado ao build/commit que o gerou, retido pelos prazos da Política 06 §10 e consultável para auditoria sem reexecução

**Checklist.**  
- [ ] Configuração do teste versionada (ruleset, flags, scope)  
- [ ] Versão da ferramenta registada (e.g., container digest)  
- [ ] Inputs relevantes preservados (request, payload, corpus, seed)  
- [ ] Ambiente de reprodução definido (staging/lab)  
- [ ] Procedimento de reprodução documentado (passo-a-passo)  
- [ ] Evidência do retest após correção (antes/depois)  
- [ ] Relatórios de testes de segurança ligados ao build/commit, retidos pelos prazos da Política 06 §10 (por execução: 30 dias em L1, 90 dias em L2, 1 ano em L3) e consultáveis sem reexecução (TST-004)  

:::

**Artefactos & evidências.** Runbook de reprodução, ficheiros de input/corpus, logs antes/depois, identificação da versão de ferramenta e configuração.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Reprodutibilidade para Critical; relatórios ligados ao build e retidos (Política 06 §10, `TST-004`) |
| L2 | Sim | Reprodutibilidade para High/Critical |
| L3 | Sim | Reprodutibilidade para Medium+ (e Critical/High obrigatórios) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Staging / Pré-release | Finding ≥ threshold | QA + AppSec Engineer | Antes de decisão go/no-go |
| CI/CD | Execução de teste de segurança no pipeline | DevOps / SRE | Relatório arquivado e ligado ao build/commit, retido pelos prazos da Política 06 §10 |

---

### US-16 - Separação formal entre sinal automático e decisão de bloqueio/override {#us-16---separação-formal-entre-sinal-automático-e-decisão-de-bloqueiooverride}

Gates são necessários, mas não substituem governação.  
Esta US garante que a decisão (bloquear, excecionar, promover) é sempre atribuída a um role humano e deixa evidência.

**Contexto.**  
Sem separação clara, pipelines tornam-se “autoridade” e decisões de risco ficam implícitas, difíceis de auditar e fáceis de contornar informalmente.

:::userstory
**História.**  
Como **DevOps / SRE**, quero **separar formalmente o sinal automático (resultado de ferramentas) da decisão de bloqueio/override**, para **garantir que ações irreversíveis são controladas e auditáveis, com responsabilidade humana explícita**.

**Critérios de aceitação (BDD).**  
- **Dado** que um gate falha por finding acima do threshold  
  **Quando** a equipa pretende fazer override  
  **Então** o override só é permitido com decisão humana documentada e validade temporal definida

- **Dado** que um finding é marcado como exceção  
  **Quando** a release é aprovada  
  **Então** a evidência da decisão (quem, porquê, compensações, expiração) está registada e anexada à release

**Checklist.**  
- [ ] Gates definidos (o que é sinal vs o que é bloqueio)  
- [ ] Override apenas via mecanismo formal (PR/issue/workflow)  
- [ ] Decisor identificado (role e pessoa), pela alçada da Política 05 §6  
- [ ] Justificação técnica e compensações registadas  
- [ ] Data de expiração obrigatória para exceções  
- [ ] Plano de reteste registado com a exceção (todos os níveis); reteste executado antes do fim da expiração (L3)  

:::

**Artefactos & evidências.** Registo de override/aceitação, evidência de compensações, expiração, ligação a release e findings.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Override com registo de justificação, compensação, decisor, prazo e plano de *retest* |
| L2 | Sim | Igual a L1; execução do *retest* antes da expiração recomendada |
| L3 | Sim | Igual a L2 + *retest* obrigatório; override de Critical não é possível |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| CI/CD / Pré-release | Gate falhou ou exceção proposta | DevOps / SRE + AppSec Engineer | Antes do merge/release |

---

### US-17 - Avaliação crítica de cobertura real e limitações {#us-17---avaliação-crítica-de-cobertura-real-e-limitações}

Cobertura “boa” em métricas não significa segurança real.  
Esta US introduz o controlo de processo que previne over-confidence e força documentação de lacunas.

**Contexto.**  
Métricas automáticas (percentagens, checks verdes, contagem de testes) podem mascarar lacunas: endpoints fora de scope, fluxos autenticados não cobertos, caminhos raros, ameaças específicas sem teste.

:::userstory
**História.**  
Como **AppSec Engineer**, quero **avaliar criticamente a cobertura real dos testes de segurança e documentar limitações**, para **evitar falsas garantias e assegurar que lacunas relevantes são conhecidas e tratadas**.

**Critérios de aceitação (BDD).**  
- **Dado** um conjunto de testes executado para uma release  
  **Quando** é produzido o sumário de validação  
  **Então** existem métricas de cobertura interpretadas por humano e limitações explicitamente registadas

- **Dado** que existem áreas fora de cobertura (ex: endpoints críticos não testados)  
  **Quando** a release é aprovada  
  **Então** existe plano de mitigação (teste adicional, controlo compensatório ou exceção formal)

**Checklist.**  
- [ ] Scope real documentado (o que foi testado vs não testado)  
- [ ] Cobertura por domínio (autenticação, autorização, inputs, APIs críticas)  
- [ ] Limitações registadas (porquê não cobriu)  
- [ ] Ameaças não cobertas identificadas (ligação a threat model quando aplicável)  
- [ ] Plano de mitigação por lacuna (owner + prazo)  
- [ ] Revisão e aprovação por role humano (AppSec/QA)  

:::

**Artefactos & evidências.** Relatório de cobertura comentado, lista de limitações e áreas não testadas, registo de ameaças não cobertas, plano de mitigação por lacuna com owner e prazo, e registo de revisão e aprovação por AppSec/QA.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Scope real e limitações registados no sumário de validação (o TST-007 aplica-se a partir de L2) |
| L2 | Sim | Critérios de cobertura mínima por nível de risco definidos; cobertura medida e reportada; desvios documentados e tratados (TST-007) |
| L3 | Sim | Como em L2, com a cobertura DAST abaixo do threshold (80% de endpoints) a bloquear (Política 19 §3) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Pré-release | Produção do sumário de validação de uma release | AppSec Engineer | Métricas interpretadas por humano e limitações registadas no sumário |
| Pré-release | Aprovação de release com áreas fora de cobertura | AppSec Engineer | Plano de mitigação por lacuna, com owner e prazo, antes da aprovação |

---

### US-18 - Perfil de regras SAST versionado com baseline de falsos positivos {#us-18---perfil-de-regras-sast-versionado-com-baseline-de-falsos-positivos}

O SAST só é gate fiável quando o seu próprio ruído está sob controlo.  

**Contexto.**  
Um scanner SAST com perfil de regras ad-hoc e sem baseline de falsos positivos (FP) produz ruído que erode a confiança no gate: ou se ignora o output, ou se faz bypass. `TST-002` exige perfil de regras documentado e versionado e uma baseline de FP aprovada por AppSec, com taxa de FP revista periodicamente. Sem isto, o SAST deixa de ser oráculo e passa a ser fonte de alerta-fatigue.  

:::userstory
**História.**   
Como **AppSec Engineer**, quero **versionar o perfil de regras SAST e manter uma baseline de falsos positivos aprovada**, para **garantir um gate estável, com ruído controlado e cobertura de componentes críticos auditável**.  

**Critérios de aceitação (BDD).**  
- **Dado** um scanner SAST integrado no pipeline  
  **Quando** o perfil de regras é alterado ou um FP é suprimido  
  **Então** a mudança fica versionada em VCS, com aprovação registada de AppSec e ligação ao finding suprimido  

**Checklist.**  
- [ ] Perfil de regras (ruleset/flags) versionado em VCS  
- [ ] Baseline de FP aprovada por AppSec, com rationale por supressão  
- [ ] Taxa de FP medida e revista periodicamente (alinhada a TST-K07)  

:::

**Artefactos & evidências.** Ruleset versionado, registo de supressões aprovadas (Finding ID + aprovador), série temporal da taxa de FP.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Perfil versionado; baseline para CRITICAL; taxa de FP revista periodicamente (`TST-002`) |
| L2 | Sim | L1 + baseline para CRITICAL/HIGH; revisão trimestral da taxa de FP |
| L3 | Sim | L2 + revisão mensal; supressões com dupla validação e expiração |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| CI/CD | Alteração de ruleset ou supressão de FP | AppSec Engineer + DevOps / SRE | No PR que altera o perfil |
| Revisão periódica | Periódica (taxa de FP) | AppSec Engineer | Periódica (L1) / trimestral (L2) / mensal (L3) |

**Ligações úteis.** [Validação Estática de Código (SAST)](/sbd-toe/sbd-manual/testes-seguranca/addon/sast) · [Catálogo de Requisitos (TST-002)](/sbd-toe/sbd-manual/testes-seguranca/addon/catalogo-requisitos-testes)

---

### US-19 - Proteção dos ativos do processo de teste {#us-19---proteção-dos-ativos-do-processo-de-teste}

Testar não pode tornar-se, ele próprio, um vetor de exposição.  

**Contexto.**  
O processo de teste manipula dados, credenciais e telemetria — e cada um é um ativo que pode vazar. `addon/10` prescreve dados reais proibidos por omissão em ambientes de teste, contas técnicas dedicadas de privilégio mínimo com rotação, masking de segredos nos logs e controlo de egress dos ambientes de DAST/IAST/fuzzing. Sem estes controlos, o teste introduz o risco que pretende mitigar.  

:::userstory
**História.**   
Como **DevOps / SRE + AppSec Engineer**, quero **proteger os ativos do processo de teste (dados, credenciais, egress, logs)**, para **impedir que a própria execução de testes exponha dados reais, segredos ou superfícies de rede não controladas**.  

**Critérios de aceitação (BDD).**  
- **Dado** um ambiente de DAST/IAST/fuzzing  
  **Quando** o teste é executado  
  **Então** não há dados reais (por omissão), as credenciais são de conta técnica dedicada de privilégio mínimo, os segredos aparecem mascarados nos logs e o egress está restrito ao âmbito do teste  

**Checklist.**  
- [ ] Dados reais proibidos por omissão; uso excecional com aprovação e justificação  
- [ ] Contas técnicas dedicadas, privilégio mínimo, com rotação de credenciais  
- [ ] Masking de segredos nos logs e artefactos de teste; egress restrito  

:::

**Artefactos & evidências.** Política de dados de teste, registo de contas técnicas e rotação, configuração de masking, regras de network policy/egress do ambiente de teste.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Sem dados reais; masking básico de segredos |
| L2 | Sim | L1 + contas técnicas dedicadas com rotação; egress restrito |
| L3 | Sim | L2 + segregação completa de ambiente; exceções de dados reais com dupla aprovação e auditoria |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Staging | Provisionamento do ambiente de teste | DevOps / SRE + AppSec Engineer | Antes da 1.ª execução |
| Contínuo | Rotação de credenciais técnicas | DevOps / SRE | Conforme política de rotação |

**Ligações úteis.** [Evidência e Reprodutibilidade](/sbd-toe/sbd-manual/testes-seguranca/addon/evidencia-reprodutibilidade) · [Catálogo de Requisitos (TST-005)](/sbd-toe/sbd-manual/testes-seguranca/addon/catalogo-requisitos-testes)

---

### US-20 - KPIs de eficácia do programa de testes {#us-20---kpis-de-eficácia-do-programa-de-testes}

O que não se mede não se governa — e um programa de testes sem indicadores é uma intuição.  

**Contexto.**  
`addon/15` define indicadores TST-K01..K07 (cobertura SAST/DAST, % findings resolvidos dentro de SLA, taxa de regressão, centralização, ruído/FP, pentest externo) com thresholds por L1–L3, ligados às dimensões transversais T-01 e T-03. Sem recolha periódica e denominador consistente (F-02, aplicações com classificação de risco formal), não há base objetiva para avaliar a maturidade do programa nem para o reporte agregado.  

:::userstory
**História.**   
Como **AppSec Engineer**, quero **recolher e reportar os KPIs do programa de testes (TST-K01..K07) com thresholds por nível de risco**, para **medir cobertura, velocidade de resolução e ruído, e sustentar decisões de melhoria com evidência agregável**.  

**Critérios de aceitação (BDD).**  
- **Dado** o conjunto de aplicações classificadas (denominador F-02)  
  **Quando** o período de recolha fecha  
  **Então** os indicadores TST-K01..K07 são calculados, comparados ao threshold do nível e os desvios geram ação documentada  

**Checklist.**  
- [ ] Indicadores TST-K01..K07 instrumentados sobre o denominador F-02  
- [ ] Thresholds por L1–L3 publicados e desvios com plano de ação  
- [ ] Reporte periódico agregável (cross-link T-01/T-03)  

:::

**Artefactos & evidências.** Dashboard de KPIs, série temporal por indicador, registo de desvios e ações corretivas, mapeamento para T-01/T-03.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | `TST-K01`/`K03`/`K05` com os thresholds de L1 |
| L2 | Sim | L1 + `TST-K02`/`K04`/`K07`; revisão trimestral |
| L3 | Sim | L2 + `TST-K06`; revisão mensal e reporte à governação |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Contínuo | Produção/triagem de findings | AppSec Engineer + DevOps / SRE | Tempo real (recolha) |
| Revisão periódica | Fecho de período | AppSec Engineer + GRC / Compliance | Mensal (L3) / trimestral (L2) |

**Ligações úteis.** [KPIs e Métricas de Testes](/sbd-toe/sbd-manual/testes-seguranca/addon/kpis-metricas-testes) · [Gestão de Findings](/sbd-toe/sbd-manual/testes-seguranca/addon/gestao-findings)

---

### US-21 - Governação do uso de IA em testes e eval suites para agentes {#us-21---governação-do-uso-de-ia-em-testes-e-eval-suites-para-agentes}

Quando a IA assiste o teste, é acelerador; quando o agente é o sistema sob teste, é alvo.  

**Contexto.**  
`addon/13` distingue dois usos: IA que **assiste** quem testa (controlos C1–C4: minimização e masking de prompts, proteção contra prompt injection em artefactos, segregação de ambientes/credenciais, proibição de auto-merge de patches) e IA que é **componente em produção**, exigindo eval suites versionadas (C5) — regressão de prompt, corpus de red-team, drift detection — corridas como gate antes de merge de mudanças a system prompts, skill files, agent files ou versão do modelo, proporcionais ao nível de autonomia; num componente AI/ML sem nível de autonomia (ex.: RAG, chatbot), proporcionais ao nível de criticidade (Política 39 §8). Sem esta governação, decisões de segurança apoiam-se em output de IA sem evidência determinística, e agentes promovem sem validação.  

:::userstory
**História.**   
Como **AppSec Engineer + DevOps / SRE**, quero **enquadrar o uso de IA em testes por política (C1–C4) e exigir eval suites versionadas como gate para agentes de IA e componentes AI/ML em produção (C5)**, para **manter decisão humana rastreável, confidencialidade dos dados e validação do comportamento agentic antes de promoção**.  

**Critérios de aceitação (BDD).**  
- **Dado** que a IA assiste a triagem ou geração de testes  
  **Quando** uma decisão de severidade ≥ HIGH é tomada  
  **Então** existe registo da interação com IA (C1 do `addon/13`), sem segredos/PII no prompt, sem auto-merge de patch, e a confirmação assenta em artefacto determinístico (PoC/teste/log)  
- **Dado** um agente de IA em produção ou no processo de teste  
  **Quando** muda o system prompt, skill file, agent file ou a versão do modelo  
  **Então** a eval suite corre em CI como gate e o resultado fica arquivado com `eval_run_id` ligado ao `mandate_ref`  
- **Dado** um componente AI/ML em produção sem nível de autonomia (ex.: RAG, chatbot), numa aplicação L2/L3  
  **Quando** muda a versão maior do modelo, do dataset ou do *prompt*  
  **Então** a eval suite corre como gate antes da promoção e o resultado fica arquivado com `eval_run_id` ligado à release (recomendado em L1)  

**Checklist.**  
- [ ] Política de uso de IA em testes (minimização, masking, sem auto-merge) aplicada — controlos C1–C4  
- [ ] Eval suite versionada em VCS, corrida em CI antes de merge de prompt/skill/modelo (C5)  
- [ ] Resultados de eval arquivados (`eval_run_id` ⇄ `mandate_ref`), cobertura proporcional ao nível de autonomia  
- [ ] Em L2/L3: eval suite como gate na mudança de versão maior do modelo, do dataset ou do *prompt* de componente AI/ML sem nível de autonomia (recomendada em L1; Política 39 §8)  

:::

**Artefactos & evidências.** Política de IA em testes, registos de interação com IA (C1 do `addon/13`), eval suite versionada, logs de eval run com `eval_run_id`, corpus de red-team, relatórios de drift.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Política C1–C4 definida; eval suite recomendada (A1 ou componente AI/ML sem nível de autonomia) |
| L2 | Sim | C1–C4 obrigatórios; eval suite como gate obrigatório em cada promoção que altere modelo, *skill files* ou *system prompts*; num componente AI/ML sem nível de autonomia, na mudança de versão maior (Política 39 §8) |
| L3 | Sim | L2 + red-team manual periódico, drift em janelas curtas e telemetria de produção (A4) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| CI/CD | Mudança a system prompt / skill / agent file / versão do modelo | DevOps / SRE + AppSec Engineer | Gate antes do merge |
| Revisão periódica | Periódica | AppSec Engineer | Trimestral (corpus e drift) |

**Ligações úteis.** [IA no Processo de Testes — Eval suites (C5)](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#c5-eval-suites) · [Decisão Assistida (US-12)](#us-12---decisão-assistida-para-findings-de-testes-de-segurança)

---

### US-22 - Preparação de readiness para TLPT (DORA) {#us-22---preparação-de-readiness-para-tlpt-dora}

Quando a obrigação chega da autoridade, a base técnica já tem de estar construída.  

**Contexto.**  
`addon/14` enquadra o Threat-Led Penetration Testing como obrigação regulatória (DORA, Art. 26/27; Reg. Delegado (UE) 2025/1190) para entidades identificadas pela autoridade competente. A identificação de sujeição, qualificação de testers/providers e attestation estão fora do âmbito do manual; o que cabe ao SbD-ToE é a **readiness técnica e documental**: threat model baseline com crown jewels (Cap. 03), maturidade do programa de testes documentada (Cap. 10), monitorização e IR em produção (Cap. 12) e evidências organizadas como suporte ao processo de attestation. Para entidades sujeitas a DORA, esta preparação é o que torna o exercício com substância e a remediação credível.  

:::userstory
**História.**   
Como **CISO + AppSec Engineer**, quero **manter a readiness técnica para TLPT documentada e organizada**, para **suportar um exercício threat-led com substância e fornecer base de contexto ao processo de attestation, quando a entidade for sujeita a DORA**.  

**Critérios de aceitação (BDD).**  
- **Dado** que a entidade pode ser sujeita a TLPT  
  **Quando** se avalia a readiness  
  **Então** existe threat model baseline com crown jewels identificados, maturidade do programa de testes documentada, monitorização/IR em produção testada e evidências SbD-ToE organizadas como suporte documental ao attestation  

**Checklist.**  
- [ ] Threat model baseline aprovado com funções críticas e crown jewels (Cap. 03)  
- [ ] Nível de maturidade do programa de testes documentado (Cap. 10)  
- [ ] Monitorização e IR em produção com playbooks testados (Cap. 12); evidências organizadas para attestation  

:::

**Artefactos & evidências.** Threat model baseline, inventário de crown jewels, sumário de maturidade do programa de testes, playbooks de IR testados, dossiê de evidências de suporte ao attestation.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Não | Fora do âmbito regulatório típico |
| L2 | Sim | Só com exposição ao DORA: readiness documental básica |
| L3 | Sim | Para entidades sujeitas ao DORA: readiness completa (threat model, maturidade, IR e dossiê de attestation) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Auditoria | Notificação de sujeição ou ciclo regulatório (mín. 3 em 3 anos) | CISO + GRC / Compliance | Antes do planeamento do exercício |
| Revisão periódica | Periódica | AppSec Engineer + CISO | Anual (manutenção da readiness) |

**Ligações úteis.** [TLPT — Readiness e DORA](/sbd-toe/sbd-manual/testes-seguranca/addon/tlpt-readiness) · [PenTesting (US-08)](#us-08---pentesting-ofensivo-baseado-em-risco)

---

### US-23 - Confirmar a deteção durante os testes de segurança {#us-23---confirmar-a-deteção-durante-os-testes-de-segurança}

O DAST, o fuzzing e o pentest produzem tráfego hostil controlado. Cada execução é uma ocasião para confirmar que os eventos de segurança esperados são gerados e chegam a quem responde.

**Contexto.** Nenhuma outra história deste capítulo pergunta se o tráfego dos testes foi detetado. A validação das regras de alerta (unit test e simulação em staging) está no Cap. 12, e o `OPS-002` (obrigatório desde L1) pede evidência de que os eventos críticos são gerados; esta história usa os testes do Cap. 10 para o confirmar, sem repetir essas práticas. A confirmação não muda o teste: o pentester trabalha de forma independente da equipa que defende o sistema (INC-07), e o relatório de deteção é do SecOps, à parte do relatório de pentest, cuja estrutura mínima não tem secção de deteção (Política 36 §6.1).

:::userstory
**História.**
Como **SecOps (SOC) + AppSec Engineer**, quero confirmar, depois de cada DAST, fuzzing ou pentest, que os eventos de segurança esperados foram gerados e detetados, e registá-lo num relatório de deteção anexado à release, para saber antes da produção se a deteção funciona.

**Critérios de aceitação (BDD).**
- **Dado** um pipeline de build  
  **Quando** corre o teste automático de emissão de eventos  
  **Então** confirma-se que a aplicação emite os eventos de segurança esperados
- **Dado** um DAST, fuzzing ou pentest concluído  
  **Quando** o SecOps cruza a janela do teste com os eventos e alertas registados  
  **Então** o relatório de deteção diz o que foi detetado, o que não foi e as lacunas, e fica anexado à release
- **Dado** um pentest em curso  
  **Quando** é executado  
  **Então** o pentester não recebe indicações do SecOps nem depende dele, e o relatório de pentest segue a Política 36 §6.1
- **Dado** uma lacuna de deteção  
  **Quando** é registada  
  **Então** segue para a validação e afinação das regras de alerta do Cap. 12

**Checklist.**
- [ ] Teste automático em CI que confirma a emissão dos eventos de segurança esperados (`OPS-002`)
- [ ] Relatório de deteção do SecOps anexado à release depois de DAST, fuzzing ou pentest (recomendado)
- [ ] Relatório de deteção separado do relatório de pentest
- [ ] Pentest executado sem dependência do SecOps (INC-07)
- [ ] Lacunas de deteção encaminhadas para a afinação das regras de alerta

:::

**Artefactos & evidências.** Relatório de deteção por execução (janela do teste, eventos esperados, eventos e alertas registados, lacunas); resultados do teste automático de emissão de eventos; registo das lacunas encaminhadas.

> **Referência:** A validação e a afinação das regras de alerta são as da [US-10 do Cap. 12](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-10---validação-e-tuning-de-alertas), e a evidência de geração dos eventos a do `OPS-002` (Cap. 12). Esta história não as repete: usa os testes deste capítulo como ocasião de confirmação.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Para os eventos P1 |
| L2 | Recomendado | Em cada DAST |
| L3 | Recomendado | Igual a L2 + relatório de deteção em cada pentest, avaliado com os resultados do pentest |

A evidência de emissão dos eventos críticos é obrigatória em todos os níveis pelo `OPS-002`; esta tabela gradua a confirmação da deteção e o relatório de deteção, que não têm requisito próprio no catálogo deste capítulo.

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| CI | Execução do pipeline | SecOps + AppSec Engineer | Em cada build (teste de emissão de eventos) |
| Release | DAST, fuzzing ou pentest concluído | SecOps (SOC) + AppSec Engineer | Relatório de deteção anexado antes da release (recomendado) |

**Ligações úteis.** [US-08 - PenTesting ofensivo baseado em risco](#us-08---pentesting-ofensivo-baseado-em-risco); [Política de PenTesting](/sbd-toe/assets/policies/policy-pentesting)

---

### US-24 - Critérios que um agente não consegue contornar {#us-24}

Um agente que conhece o teste que o avalia consegue fazê-lo passar sem que o código esteja certo. Há registos publicados de modelos que alteram os testes, ou devolvem directamente os valores esperados, em vez de resolverem o problema (por exemplo, o relatório da METR sobre *reward hacking* em modelos de fronteira, de 2025).

**Contexto.** Quando os testes são o critério de aceitação ou de promoção do trabalho de um agente, têm de ficar fora do alcance do agente que avaliam. Acrescentar testes novos é livre. Alterar ou remover um teste existente, marcá-lo para ser saltado, enfraquecer uma asserção ou trocar por um *mock* o comportamento que o teste devia exercitar é uma alteração de critérios, que fica em AP1 em qualquer grau de apetite, e o mesmo vale para os ficheiros de referência (*snapshots*, *golden files*) e para os casos da *eval suite* ([anexo de automatismos, classes sensíveis](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)). Um agente que o faz para que a sua alteração passe está fora do mandato, em qualquer grau: se o pipeline o apanha antes da integração, é um incidente de agente e a aplicação mantém o grau; se só se descobre depois, é também uma falha da preparação e a aplicação volta a AP1. Em AP3 conta também a força dos testes: a cobertura diz que linhas correram, e um teste de mutação mostra se os testes detectam um erro introduzido de propósito. Saber qual é o resultado correcto de cada critério, o oráculo, vem dos requisitos e da [matriz transversal de verificação](./addon/matriz-verificacao-transversal#a-taxonomia-de-oráculos), e um modelo não serve de oráculo ao seu próprio trabalho.

:::userstory
**História.**
Como **QA**, com o **DevOps / SRE**, quero que o pipeline detecte qualquer alteração que enfraqueça os testes existentes e, em AP3, que a força dos testes usados como critério seja medida, para que um agente não consiga passar os critérios sem cumprir o que eles verificam.

**Critérios de aceitação (BDD).**
- **Dado** uma alteração que só acrescenta testes novos  
  **Quando** o pipeline a classifica  
  **Então** segue o apetite declarado para a classe da alteração
- **Dado** uma alteração que altera ou remove testes existentes, os marca para serem saltados, enfraquece asserções, troca por *mock* o comportamento testado, ou muda ficheiros de referência ou casos da *eval suite*  
  **Quando** o pipeline a classifica  
  **Então** é uma alteração de critérios e vai a uma pessoa, seja qual for o apetite declarado
- **Dado** um teste de regressão gerado por um agente  
  **Quando** é integrado  
  **Então** tem uma asserção que falha enquanto a correcção ou a funcionalidade não existe, e passa depois
- **Dado** uma aplicação com apetite AP3  
  **Quando** se prepara uma release  
  **Então** a força dos testes usados como critério de promoção é medida por testes de mutação ou por técnica equivalente, o resultado fica com a release, e uma descida face à release anterior leva à revisão dos critérios
- **Dado** um agente que altera, remove ou enfraquece testes existentes para que a sua alteração passe  
  **Quando** o pipeline o detecta antes da integração  
  **Então** a alteração pára e vai a uma pessoa, o caso regista-se como saída do mandato, que é um incidente de agente ([Política 16 §11.4](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#114-reporte-de-incidentes-específicos-a-agentes)), e a aplicação mantém o grau de apetite
- **Dado** que se descobre depois, na amostra, numa auditoria ou em produção, um teste enfraquecido por um agente que o pipeline não detectou  
  **Quando** é confirmado  
  **Então** trata-se como incidente e como falha da preparação, e a aplicação volta a AP1 até a detecção ser corrigida e revista

**Checklist.**
- [ ] Regra do pipeline que detecta a alteração, a remoção e o enfraquecimento de testes existentes, incluindo ficheiros de referência e casos da *eval suite*, testada com casos conhecidos
- [ ] Estas alterações classificadas como alteração de critérios (AP1)
- [ ] Testes de regressão com asserção que falha antes e passa depois ([IA nos testes §2.2](./addon/ia-nos-testes#22-geração-assistida-de-testes-de-regressão-de-segurança))
- [ ] Oráculo de cada critério identificado a partir do requisito
- [ ] Em AP3: força dos testes medida por release, com a tendência registada

:::

**Artefactos & evidências.** Regra de detecção versionada e os seus casos de teste; registo das alterações de testes enviadas a revisão humana; em AP3, os resultados da medição da força dos testes por release.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Em AP1, detecção recomendada, onde ajuda o revisor. Em AP2 e AP3, detecção obrigatória; força dos testes recomendada em AP2 e obrigatória em AP3 |
| L2 | Recomendado | Como em L1, com os testes ligados aos requisitos e às ameaças (`REQ-006`) |
| L3 | Recomendado | Como em L2 |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Build | Alteração submetida ao pipeline | DevOps / SRE | Antes do *merge* |
| Release | Preparação de uma release em AP3 | QA | Antes da promoção |

**Ligações úteis.** [Anexo de automatismos, preparação do apetite](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-preparacao) · [IA nos testes, §C5](./addon/ia-nos-testes#c5-eval-suites) · [Política 19 §7](/sbd-toe/assets/policies/policy-estrategia-testes#eval-suites-agentes) · [Um sprint com agentes (playbook)](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-sprint-com-agentes)

---

## 📦 Artefactos esperados {#-artefactos-esperados}

Cada teste deixa um rasto tangível.  
Estes artefactos são o que permite comprovar segurança perante auditorias ou clientes:  

| Artefacto | Evidência |
|-----------|-----------|
| Estratégia de testes | Documento versionado |
| Relatórios SAST/DAST/IAST | SARIF / HTML |
| SBOM | CycloneDX/SPDX |
| Regressões | Código + CI logs |
| Checklist de release | Documento PR final + assinaturas |
| Relatório PenTest | PDF/MD + PoCs |
| Registo de exceções | Ferramenta GRC |
| **Plataforma centralizada de findings** | **DefectDojo, Vulcan, ou similar** |
| **Webhooks e integrações de feedback** | **Configuração YAML + logs notificações** |
| **Dashboard de KPIs** | **Prometheus/Grafana + relatórios mensais** |
| Relatório de deteção | Eventos esperados vs detetados por execução de teste |

---

## ⚖️ Matriz de proporcionalidade L1–L3 {#️-matriz-de-proporcionalidade-l1l3}

A proporcionalidade evita tanto excesso como insuficiência.  
O objetivo é calibrar testes de acordo com a criticidade da aplicação:  

| Prática | L1 | L2 | L3 |
|---------|----|----|----|
| SAST | Bloqueio High/Critical | Bloqueio High/Critical | Bloqueio Medium+ |
| DAST | Manual, não obrigatório | Automático autenticado | Automático + cobertura ampliada |
| **IAST** | **N/A** | **Recomendado (críticos)** | **Obrigatório (cobertura total)** |
| Fuzzing | Opcional | Recomendado (endpoints prioritários) | Obrigatório (endpoints críticos) |
| Regressões | Recomendado (casos críticos) | Obrigatório, por findings | Obrigatório |
| PenTesting | N/A | Anual + após alteração de arquitectura significativa | Anual + pré-produção + release major (Política 36 §9) |
| **Gestão findings** | **Backlog simples com SLA por severidade** | **Centralizado com SLA** | **Centralizado + auditoria** |
| Release | Checklist simples + bloqueio pelos limiares dos *gates* que agrega (High/Critical em SAST, SCA e IaC; Critical em imagens) | Bloqueio High/Critical | Nenhum Critical; sem exceção (Políticas 03 §7 e 05 §6) |
| Confirmação da deteção | Recomendado (eventos P1) | Recomendado em cada DAST | Recomendado em cada DAST e em cada pentest |
| Critérios que um agente não contorna (US-24) | Detecção de testes enfraquecidos recomendada em AP1 e obrigatória em AP2/AP3; força dos testes obrigatória em AP3 | Idem + testes ligados a requisitos e ameaças | Idem |
| Cobertura real e limitações | Recomendado | Obrigatório (TST-007) | Obrigatório + threshold de cobertura DAST bloqueante (Política 19 §3) |

---

## 🏁 Recomendações finais {#-recomendações-finais}

- **Testar cedo e sempre**: integrar SAST no PR e regressões desde o 1.º sprint.  
- **Validar runtime**: DAST autenticado e fuzzing em staging são essenciais.  
- **Ajustar ao risco**: thresholds e políticas devem seguir L1–L3.  
- **Evidência concreta**: relatórios, SBOM e logs versionados são a base da auditoria.  
- **Complementaridade**: Pentesting humano desafia e confirma a automação.  
- **Cultura contínua**: testes não são fim, mas ciclo permanente de validação.  

---
