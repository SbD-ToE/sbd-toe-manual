---
id: aplicacao-lifecycle
title: Como Fazer
description: Integração prática das práticas de release e deploy seguro no ciclo de vida de software
tags: [tipo:aplicacao, ciclo-vida, deploy, release, rollback, gates, producao]
genia: us-format-normalization
---

# Aplicação de Deploy Seguro no Ciclo de Vida

## 🧭 Quando aplicar {#-quando-aplicar}

Um *deploy* seguro não acontece de repente: é o culminar de várias etapas críticas, desde a construção do artefacto até à auditoria pós-*release*.  
Cada fase tem riscos específicos e, por isso, exige controlos próprios e evidências claras.

A tabela seguinte mostra onde cada prática deve ser aplicada e como comprovar a sua execução:

| Fase SDLC / Evento | Ação | Evidência |
|--------------------|------|-----------|
| Build | Garantir artefacto assinado e versionado | Assinatura + SBOM |
| Pré-release | Validação em *staging* + *gates* | Relatórios de validação |
| Deploy | Execução de pipeline com *rollback* preparado | Logs de deploy |
| Pós-release | Monitorização de saúde e integridade | Métricas + alertas |
| Auditoria | Revisão de rastreabilidade *end-to-end* | Relatórios de auditoria |

---

## 👥 Quem executa cada ação {#-quem-executa-cada-ação}

A responsabilidade por um *deploy* seguro é necessariamente partilhada.  
Não existe um “dono único”: cada papel contribui com uma parte da garantia de integridade.  
O quadro seguinte clarifica esta divisão:

| Papel | Responsabilidade |
|-------|------------------|
| **Developer** | Produzir artefactos prontos a *deploy* |
| **QA** | Validar *staging*, critérios de aceitação |
| **AppSec Engineer** | Aprovar *gates* e gerir exceções |
| **DevOps / SRE** | Executar pipelines, *rollback* e monitorização |
| **Tech Lead** | Aprovar o *go* da release e o *deploy* em produção, com os outros aprovadores do nível (US-03) |
| **Product Owner** | Definir os critérios de aceitação da release; o risco residual é aceite pela alçada da Política 03 §7 |

---

## 📖 User Stories Reutilizáveis {#-user-stories-reutilizáveis}

As histórias seguintes descrevem cenários típicos de risco no *deploy* e como devem ser tratados de forma consistente.  
Ao formalizá-las em *backlog*, a organização consegue alinhar papéis, práticas e evidências de forma auditável.

---

### US-01 - Deploy apenas de artefactos assinados {#us-01---deploy-apenas-de-artefactos-assinados}

A integridade começa pela proveniência: se não controlarmos a origem, todo o processo fica vulnerável.

**Contexto.** *Deploys* de artefactos não confiáveis comprometem todo o sistema.

:::userstory
**História.**  
Como **DevOps / SRE**, quero **executar *deploy* apenas de artefactos assinados e versionados**, para **assegurar integridade e rastreabilidade**.

**Critérios de aceitação (BDD).**  
- **Dado** um pipeline de *deploy*  
  **Quando** um artefacto não está assinado (a partir de L2) ou, em L1, não tem *hash* verificado  
  **Então** o *deploy* é bloqueado

**Checklist.**  
- [ ] Assinatura validada (ex.: cosign / in-toto), obrigatória a partir de L2 (Política 25 §3); em L1, *hash* verificado e assinatura recomendada  
- [ ] SBOM anexo ao artefacto  
- [ ] Proveniência verificada  
:::

**Artefactos & evidências.** Artefacto assinado + SBOM.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | *Hash* verificado (assinatura recomendada) + rejeição automática |
| L2 | Sim | Assinatura + rejeição automática |
| L3 | Sim | Assinatura + rejeição automática |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Build/Release | Produção de artefacto | DevOps / SRE | Cada release |

**Ligações úteis.** [CI/CD Seguro](/sbd-toe/sbd-manual/cicd-seguro/intro) ; [Deploy Seguro](/sbd-toe/sbd-manual/deploy-seguro/intro)

> **Padrão comum:** assinatura e verificação de proveniência ocorrem em múltiplos contextos (CI/CD, IaC, imagens *container*, *deploy*).  
> Este US foca o contexto de validação no *deploy*, onde artefactos são verificados antes de serem promovidos; ver também os US equivalentes nos capítulos 07, 08 e 09 (mesmo princípio: *sign → validate → use*).

---

### US-02 - Validação em *staging* antes da promoção {#us-02---validação-em-staging-antes-da-promoção}

*Staging* é o “ensaio geral”: sem ele, a produção torna-se campo de teste.

**Contexto.** Promover diretamente à produção aumenta o risco de incidentes.

:::userstory
**História.**  
Como **QA**, quero **validar *releases* em *staging* com ambiente segregado, dados controlados e testes funcionais + segurança**, para **garantir *readiness* sem expor dados reais**.

**Critérios de aceitação (BDD).**  
- **Dado** um ambiente de *staging* equivalente a produção (mesmas versões e configuração)  
  **Quando** são executadas as validações (funcionais + DAST + verificação de SBOM)  
  **Então** apenas *releases* validadas por QA e AppSec seguem para a aprovação de promoção da US-03

- **Dado** que *staging* é usado para validar *releases*  
  **Quando** o ambiente e os dados são preparados  
  **Então** são usados apenas dados fictícios/mascarados (nunca dados reais)

- **Dado** que o ambiente de *staging* contém dados de teste e credenciais  
  **Quando** são concedidos acessos  
  **Então** o acesso é segregado (MFA + RBAC) e auditável

**Checklist.**  
- [ ] Ambiente de *staging* com infraestrutura equivalente a produção  
- [ ] Dados de teste (sem dados reais; mascarados/fictícios)  
- [ ] Testes funcionais e regressivos executados  
- [ ] DAST autenticado concluído  
- [ ] SBOM validado (sem dependências maliciosas / não conformes)  
- [ ] Acesso segregado (MFA, permissões por papel)  
- [ ] Relatório de validação anexado à *release*  
- [ ] Validação formal registada (QA + AppSec); a promoção para produção é aprovada conforme a US-03
:::

**Artefactos & evidências.** Relatórios de *staging*.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Não | Opcional; o `DPL-007` aplica-se a partir de L2 |
| L2 | Sim | Validação em *staging* antes da promoção (`DPL-007`) |
| L3 | Sim | Validação em *staging* antes da promoção (`DPL-007`) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Pré-release | Preparação para produção | QA/Testes | Cada release |

**Ligações úteis.** [Testes de Segurança](/sbd-toe/sbd-manual/testes-seguranca/intro)

---

### US-03 - *Gates* de aprovação no *deploy* {#us-03---gates-de-aprovação-no-deploy}

Sem *gates*, a promoção a produção torna-se uma aposta - e a segurança não pode ser um jogo de sorte.

**Contexto.** *Releases* sem *gates* podem promover código inseguro.

:::userstory
**História.**  
Como **AppSec Engineer**, quero **definir *gates* automáticos e *thresholds* no *deploy***, para **bloquear *releases* inseguras**.

**Critérios de aceitação (BDD).**  
- **Dado** uma *release* candidata  
  **Quando** existem *findings* críticos não resolvidos  
  **Então** o *deploy* é bloqueado até decisão formal: correção, ou exceção aprovada pela Política 05. Em L3 não há exceção para Critical.

- **Dado** uma *release* que passou os *gates*  
  **Quando** é pedida a promoção para produção  
  **Então** a promoção só ocorre depois de aprovação humana explícita, registada com identidade, *timestamp* e digest: o *go* da release pelos aprovadores da Política 26 §4.1 e o *deploy* pelos da Política 25 §4, em todos os níveis; com apetite AP3 declarado, a aprovação humana é a dos critérios ao abrigo dos quais a pipeline promove ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras))

**Checklist.**  
- [ ] *Gates* automáticos configurados  
- [ ] *Thresholds* documentados  
- [ ] Exceções registadas e aprovadas
- [ ] Aprovação humana do *go* e do *deploy* registada antes da promoção, desde L1 (DPL-001); em apetite AP3, aprovação dos critérios e registo de cada promoção com o critério aplicado
:::

**Artefactos & evidências.** Configuração de pipeline + registo de exceções.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Bloqueio pelos limiares dos *gates* que agrega (High/Critical em SAST, SCA e IaC; Critical em imagens). Aprovação antes da promoção: Tech Lead (*go* e *deploy*) |
| L2 | Sim | Bloqueio High/Critical. *Go*: Tech Lead + AppSec Engineer; *deploy*: Tech Lead + DevOps / SRE |
| L3 | Sim | Bloqueio Medium+. *Go*: Tech Lead + AppSec Engineer + Security Officer (ou CISO delegado); *deploy*: Tech Lead + DevOps / SRE + AppSec Engineer |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Release | Pedido de promoção a produção | Tech Lead + aprovadores do nível (Políticas 26 §4.1 e 25 §4) | Antes do *deploy* |

**Ligações úteis.** [CI/CD Seguro](/sbd-toe/sbd-manual/cicd-seguro/intro) ; [Testes de Segurança](/sbd-toe/sbd-manual/testes-seguranca/intro) ; [Exceções em deploy](/sbd-toe/sbd-manual/deploy-seguro/addon/excecoes-deploy)

---

### US-04 - *Rollback* rápido e testado {#us-04---rollback-rápido-e-testado}

Falhas acontecem. A diferença entre crise e resiliência está em quão rápido conseguimos voltar atrás.

**Contexto.** Sem *rollback* seguro, falhas em produção ampliam o impacto.

:::userstory
**História.**  
Como **DevOps / SRE**, quero **ter *rollback* rápido e testado periodicamente**, para **reverter *releases* problemáticas**.

**Critérios de aceitação (BDD).**  
- **Dado** um incidente em produção  
  **Quando** é accionado o *rollback*  
  **Então** a versão anterioré restaurada de forma controlada e com evidência registada

**Checklist.**  
- [ ] Em L2/L3: *rollback* automatizado configurado; em L1, *rollback* manual documentado  
- [ ] Testes de *rollback* anuais em L1 e trimestrais em L2/L3 (Política 27 §7)  
- [ ] Data do último teste de *rollback* registada, com o tempo de *rollback* medido; comparado com o RTO da Política 27 §6 (em L1, com o tempo máximo definido pela equipa)  
- [ ] Evidência documentada
:::

**Artefactos & evidências.** Logs de *rollback* + relatórios.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Manual documentado + testado anualmente |
| L2 | Sim | Automatizado + testado trimestralmente |
| L3 | Sim | Automatizado + testado trimestralmente |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Produção | Incidente ou falha | DevOps / SRE | RTO de rollback conforme a Política 27 §6 (≤ 30 min em L2, ≤ 15 min em L3; em L1, tempo máximo definido pela equipa e verificado no teste anual) |

**Ligações úteis.** [Monitorização & Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

### US-05 - Rastreabilidade *end-to-end* {#us-05---rastreabilidade-end-to-end}

Se não for possível reconstituir o caminho desde o *commit* até ao *deploy*, não existe governação real.

**Contexto.** Sem rastreabilidade, não é possível auditar incidentes com rigor.

:::userstory
**História.**  
Como **Product Owner**, quero **garantir rastreabilidade entre *commit* → build → release → deploy**, para **auditar e justificar decisões de risco**.

**Critérios de aceitação (BDD).**  
- **Dado** um incidente pós-release  
  **Quando** o histórico é auditado  
  **Então** é possível traçar a origem até ao *commit* inicial e aos artefactos produzidos

**Checklist.**  
- [ ] Logs preservados e correlacionáveis (build/release/deploy)  
- [ ] Relatórios anexados à *release*  
- [ ] Auditoria concluída e registada
:::

**Artefactos & evidências.** Registo de rastreabilidade, logs CI/CD.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Completa (quem aprovou, artefacto + *commit* SHA, quando, ambiente, *gates*) |
| L2 | Sim | Completa |
| L3 | Sim | Completa + auditoria contínua |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Auditoria | Incidente ou revisão periódica | Gestão Executiva + AppSec | Anual |

**Ligações úteis.** [Requisitos de Segurança](/sbd-toe/sbd-manual/requisitos-seguranca/intro) ; [CI/CD Seguro](/sbd-toe/sbd-manual/cicd-seguro/intro)

---

### US-06 - Monitorização pós-deploy {#us-06---monitorização-pós-deploy}

Um *deploy* não termina no *merge*: só se considera concluído quando a versão está estável e visível em produção.

**Contexto.** *Deploys* inseguros podem originar falhas não detetadas.

:::userstory
**História.**  
Como **DevOps / SRE**, quero **ativar monitorização pós-deploy**, para **detetar anomalias e regressões em tempo real**.

**Critérios de aceitação (BDD).**  
- **Dado** uma nova versão em produção  
  **Quando** ocorre uma anomalia relevante (erros, latência, integridade)  
  **Então** são gerados alertas automáticos com encaminhamento para resposta

- **Dado** que, em L2/L3, uma nova versão está na janela de observação pós-deploy (30 min em L2; 60 min em L3, ou até ao primeiro ciclo de *rollout* completo em deploy progressivo; Política 28 §3)  
  **Quando** ocorre uma anomalia nessa janela  
  **Então** é iniciado *rollback* automático, ou gerado alerta urgente para o on-call com o SLA de resposta da Política 28 §5 (Critical ≤ 5 min, High ≤ 15 min, Medium ≤ 60 min)

**Checklist.**  
- [ ] *Dashboards* atualizados  
- [ ] Alertas configurados  
- [ ] Processo de resposta definido
- [ ] Em L2/L3: janela de observação pós-deploy definida por nível (Política 28 §3)  
- [ ] Em L2/L3: anomalia na janela de observação dispara *rollback* automático ou alerta urgente com SLA de resposta por severidade (Política 28 §5 e §6)
:::

**Artefactos & evidências.** Logs + métricas de saúde.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Básica (o `DPL-008` aplica-se a partir de L2) |
| L2 | Sim | Crítica + *rollback* automático na janela de observação (Política 27 §5.1, Política 28 §6) |
| L3 | Sim | Completa + resposta automática |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Pós-release | Entrada em produção | DevOps / SRE | Monitorização ativa ≤ 15 min após a entrada em produção (escolha do Manual) |

**Ligações úteis.** [Monitorização & Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

### US-07 - Controlo de execução com *feature flags* {#us-07---controlo-de-execução-com-feature-flags}

A capacidade de ativar ou desativar funcionalidades em produção sem novo *deploy* é essencial para mitigar riscos e responder rapidamente a incidentes.

**Contexto.** Sem controlo dinâmico, cada problema exige novo *deploy* ou *rollback*, amplificando o impacto.

:::userstory
**História.**  
Como **DevOps/AppSec**, quero **implementar *feature flags* com metadados, *owner* e expiração**, para **permitir ativação/desativação dinâmica de funcionalidades sem novo *deploy* e com rastreabilidade completa**.

**Critérios de aceitação (BDD).**  
- **Dado** que uma funcionalidade nova é entregue  
  **Quando** a *flag* está ativa  
  **Então** a funcionalidade é controlada por regras de âmbito (ambiente, grupo, geo) e registada em auditoria

- **Dado** que uma *flag* é alterada  
  **Quando** a alteração é aplicada  
  **Então** é registado quem alterou, quando e porquê

- **Dado** que uma *flag* tem expiração definida  
  **Quando** a expiração é atingida  
  **Então** a *flag* é automaticamente desativada e reportada

**Checklist.**  
- [ ] *Flags* com metadados (owner, expiração, justificação)  
- [ ] *Flags* versionadas como código (YAML/JSON)  
- [ ] Validação de PRs com aprovação para *flags* críticas  
- [ ] Logs de ativação/desativação em sistema de auditoria  
- [ ] *Kill switch* configurado para funcionalidades sensíveis  
- [ ] Testes de *fallback* para cada *toggle* crítico
:::

**Artefactos & evidências.** Configuração de *flags* (versionada), logs de auditoria, relatório de *flags* expiradas.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Não | Opcional |
| L2 | Recomendado | *Feature flags* para controlo de execução |
| L3 | Recomendado | É uma das formas de contenção que o `DPL-009` admite, com *canary* e *blue-green* |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Deploy/Produção | Ativação de funcionalidade | DevOps + AppSec | Imediato |

**Ligações úteis.** [Monitorização & Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

### US-08 - Gestão segura de segredos no *deploy* {#us-08---gestão-segura-de-segredos-no-deploy}

Segredos embebidos em artefactos criam exposição difícil de revogar e amplificam risco de *supply chain*.

**Contexto.** Credenciais em imagens/artefactos aumentam o impacto de um vazamento e complicam rotação.

:::userstory
**História.**  
Como **DevOps/AppSec**, quero **garantir que segredos nunca são embebidos em artefactos de *deploy***, para **reduzir exposição e permitir rotação dinâmica sem novo *deploy***.

**Critérios de aceitação (BDD).**  
- **Dado** um pipeline de *deploy*  
  **Quando** o artefacto é construído  
  **Então** *secret scanning* bloqueia credenciais embebidas

- **Dado** que uma credencial é necessária em execução  
  **Quando** a aplicação é iniciada  
  **Então** a credencial é injetada apenas em *runtime* via cofre de segredos e com auditoria

- **Dado** que a plataforma suporta identidades de curta duração  
  **Quando** a aplicação ou o pipeline se autentica para obter segredos  
  **Então** é usado OIDC / *workload identity* (sem chaves de longa duração), obrigatório em L3 e em L2 onde a plataforma o suporta (`DPL-006`)

**Checklist.**  
- [ ] *Secret scanning* ativo em CI (ex.: trivy, gitleaks, truffleHog)  
- [ ] Pipeline falha se credenciais forem detetadas  
- [ ] Segredos injetados via mecanismo seguro (*secrets manager*, volumes, env restritas)  
- [ ] OIDC / *workload identity* configurado (sem chaves persistentes): obrigatório em L3, e em L2 onde a plataforma o suporta; preferido em L1 (`DPL-006`)
- [ ] Rotação de segredos documentada (TTL, política de expiração)  
- [ ] Auditoria de acesso a segredos centralizada
:::

**Artefactos & evidências.** Logs de *secret scanning*, configuração de injeção de segredos, relatório de auditoria de acesso.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | *Secret scanning* bloqueante, sem segredos embebidos; OIDC/*workload identity* preferido (`DPL-006`) |
| L2 | Sim | L1 + OIDC/*workload identity* onde a plataforma o suporta; caso contrário, segredos de vida curta com rotação (`DPL-006`) |
| L3 | Sim | L1 + OIDC/*workload identity* (`DPL-006`) + rotação automática |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Build/Deploy | Build de artefacto | DevOps + AppSec | Cada build |

**Ligações úteis.** [CI/CD Seguro](/sbd-toe/sbd-manual/cicd-seguro/intro)

---

### US-09 - Versionamento semântico e *changelog* técnico {#us-09---versionamento-semântico-e-changelog-técnico}

A comunicação clara das alterações em cada *release* é essencial para decisões informadas sobre aceitação de risco e para auditorias pós-incidente.

**Contexto.** Sem *changelog* estruturado, não há forma fiável de comunicar riscos de compatibilidade ou vulnerabilidades corrigidas.

:::userstory
**História.**  
Como **Developer/Gestão Executiva**, quero **manter versionamento semântico com *changelog* técnico e de segurança**, para **comunicar claramente alterações, riscos e compatibilidade de cada *release***.

**Critérios de aceitação (BDD).**  
- **Dado** uma *release* nova  
  **Quando** é criada uma *tag* de versão  
  **Então** a versão segue semântico (MAJOR.MINOR.PATCH) e referencia o *commit* exato

- **Dado** a publicação da *release*  
  **Quando** o *changelog* é atualizado  
  **Então** são registadas alterações técnicas (breaking changes, dependências, CVEs corrigidas) e notas de segurança

**Checklist.**  
- [ ] Versionamento semântico aplicado (vX.Y.Z)  
- [ ] `CHANGELOG.md` atualizado por *release*  
- [ ] Secção de segurança com CVEs/mitigações e severidade  
- [ ] *Owner* da *release* definido e registado  
- [ ] Hash de *commit* e data associados à versão  
- [ ] Documento de compatibilidade / breaking changes quando aplicável
:::

**Artefactos & evidências.** `CHANGELOG.md` versionado, *tags* Git com metadata, relatório de breaking changes (se aplicável).

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Básico |
| L2 | Sim | Completo + notas de segurança |
| L3 | Sim | Completo + notas de segurança + compatibilidade |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Release | Criação de *release* | Developer + Gestão Executiva | Cada versão |

**Ligações úteis.** [Requisitos de Segurança](/sbd-toe/sbd-manual/requisitos-seguranca/intro)

---

### US-10 - *Deploy* progressivo com estratégias *canary*/*blue-green* {#us-10---deploy-progressivo-com-estratégias-canaryblue-green}

Promover para 100% dos utilizadores simultaneamente amplifica o impacto de qualquer falha. Progressividade permite detetar regressões com risco controlado.

**Contexto.** *Deploy* imediato para 100% aumenta a probabilidade de incidente generalizado.

:::userstory
**História.**  
Como **DevOps / SRE / Gestão Executiva**, quero **implementar *deploy* progressivo (*canary*, *blue/green*, regras por etapas)**, para **mitigar risco e permitir *rollback* rápido com impacto minimizado**.

**Critérios de aceitação (BDD).**  
- **Dado** uma *release* candidata com plano de *rollout*  
  **Quando** o *deploy* é iniciado  
  **Então** a versão é promovida gradualmente (ex.: 1% → 5% → 20% → 100%)

- **Dado** que o *rollout* está numa etapa intermédia  
  **Quando** as métricas de sucesso (erros, latência, segurança) são avaliadas  
  **Então** a promoção para a etapa seguinte só ocorre se critérios forem cumpridos; caso contrário, bloqueia ou reverte

- **Dado** um critério de bloqueio acionado  
  **Quando** o *threshold* é ultrapassado  
  **Então** ocorre *rollback* automático ou é exigida decisão humana conforme criticidade

**Checklist.**  
- [ ] Estratégia de *rollout* documentada (*canary* por percentagem ou *blue/green* por validação)  
- [ ] Métricas de sucesso por etapa definidas (baseline vs *canary*)  
- [ ] Critérios de bloqueio parametrizados (ex.: erro 5xx, latência, alertas)  
- [ ] Testes em *canary* validados antes de promoção geral  
- [ ] *Rollback* automático por *threshold* ou manual por *owner*  
- [ ] *Dashboard* de estado do *rollout* em tempo real  
- [ ] Papéis de decisão claros (quem aprova promoção entre etapas)
:::

**Artefactos & evidências.** Configuração de *rollout*, métricas baseline vs *canary*, logs de eventos, *dashboard* com estado.

> **Nota de IA:** Esta história aplica-se também à mudança de versão maior de um modelo AI: mudança de provider, novo fine-tune ou novo system prompt com impacto material. Uma mudança destas altera o comportamento do sistema sem que o binário aplicacional mude. A prática é o mesmo deploy progressivo: fração controlada de tráfego para a nova versão, durante uma janela observável, com critérios objetivos de promoção ou de rollback; em L2, o canary de modelo é obrigatório (DPL-011), ainda que as outras releases só exijam rollout gradual com health checks. A [US-18](#us-18) acrescenta os critérios próprios da IA, como os off-policy events, e remete para esta história.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Manual, por etapas |
| L2 | Recomendado | *Rollout* gradual com *health checks* (*rolling update* serve); *canary*/*blue-green* recomendado |
| L3 | Sim | Progressivo automatizado com métricas (*canary*/*blue-green*) + *rollback* por *threshold* (`DPL-009`) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Deploy | Promoção a produção | DevOps + QA | Por etapa ≤ 30 min (escolha do Manual) |

**Ligações úteis.** [Monitorização & Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

### US-11 - Validações técnicas pré-deploy com *gates* condicionais {#us-11---validações-técnicas-pré-deploy-com-gates-condicionais}

Sem validações estruturadas antes do *deploy*, código inseguro ou não funcional pode chegar a produção.

**Contexto.** Validações inadequadas comprometem a integridade e elevam o risco operacional.

:::userstory
**História.**  
Como **AppSec/QA**, quero **executar validações técnicas (SAST, DAST, SBOM, análise de *findings*) com *gates* condicionais por risco**, para **bloquear automaticamente *releases* inseguras**.

**Critérios de aceitação (BDD).**  
- **Dado** uma *release* candidata  
  **Quando** o pipeline de *deploy* inicia  
  **Então** são executadas validações mínimas (SAST, verificação de SBOM/dependências e, em L2/L3, DAST em *staging*) e é produzido um relatório

- **Dado** o resultado das validações  
  **Quando** existem *findings* acima do limiar definido para Lx  
  **Então** o *deploy* é bloqueado, exceto se existir exceção formal aprovada

**Checklist.**  
- [ ] SAST configurado (ex.: SonarQube, Semgrep ou equivalente)  
- [ ] DAST autenticado em *staging* (L2/L3)  
- [ ] SBOM gerado (CycloneDX/SPDX) e validado  
- [ ] Análise de dependências (CVE/licenciamento/políticas)  
- [ ] *Findings* com decisão justificada (aceite/mitigado/falso positivo)  
- [ ] *Gates* parametrizados por risco L1–L3  
- [ ] Exceções registadas com *owner*, justificação e data de revisão/expiração  
- [ ] Relatório de validação anexado a cada *release*
:::

**Artefactos & evidências.** Relatórios SAST/DAST, SBOM, lista de *findings* com estado, logs de *gates* (bloqueios, aprovações, exceções), configuração de pipeline versionada.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | SAST + bloqueio High/Critical |
| L2 | Sim | SAST + DAST + bloqueio High/Critical |
| L3 | Sim | SAST + DAST + bloqueio Medium+ |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Pré-release | Validação antes de produção | AppSec + DevOps | ≤ 30 min (escolha do Manual) |

**Ligações úteis.** [Testes de Segurança](/sbd-toe/sbd-manual/testes-seguranca/intro)

---

### US-12 - *Rollback* estruturado por tipo (binário, configuração, BD, infra) {#us-12---rollback-estruturado-por-tipo-binário-configuração-bd-infra}

Nem todos os *rollbacks* são iguais. Sem plano específico por tipo, a reversão tende a ser manual, lenta e arriscada.

**Contexto.** *Rollbacks* não planeados amplificam o tempo de recuperação e o risco de inconsistência.

:::userstory
**História.**  
Como **DevOps / SRE**, quero **documentar e testar *rollback* para cada tipo de alteração (binário, configuração, BD, infraestrutura)**, para **reverter incidentes rapidamente com confiança**.

**Critérios de aceitação (BDD).**  
- **Dado** um incidente em produção  
  **Quando** é accionado o *rollback*  
  **Então** existe um procedimentoaplicável ao tipo de alteração e fica evidência registada (quem, quando, versão alvo)

- **Dado** uma alteração de BD ou infraestrutura  
  **Quando** ocorre reversão  
  **Então** existe controlo de consistência (migrações reversíveis/snapshots; estado IaC conhecido) e validação pós-*rollback*

**Checklist.**  
- [ ] Plano de *rollback* por tipo documentado e revisto  
- [ ] *Rollback* binário: *tag* Git anterior identificada + testada  
- [ ] *Rollback* de configuração: *feature flags* / variáveis revertíveis  
- [ ] *Rollback* de BD: migração reversa ou *snapshot* testado  
- [ ] *Rollback* de infra: Terraform/Helm com estado conhecido e procedimento seguro  
- [ ] *Rollback* de modelo e de *prompt*/*skill*, quando o sistema tem um modelo AI *load-bearing* ou agentes AI: versão anterior *pinned* identificada e testada, na cadência dos outros tipos (L2–L3, DPL-010)  
- [ ] Testes de *rollback* executados anualmente em L1 e trimestralmente em L2/L3 (evidência; Política 27 §7)  
- [ ] Data do último teste de *rollback* registada, com o tempo de *rollback* medido; comparado com o RTO da Política 27 §6 (em L1, com o tempo máximo definido pela equipa)  
- [ ] SLA por tipo definido e comunicado  
- [ ] Processo de aprovação e auditoria de *rollback*
:::

**Artefactos & evidências.** Procedimentos (1 por tipo), logs de testes (anuais em L1, trimestrais em L2/L3), evidência de reversão de BD, configuração IaC com reversão, auditoria de *rollbacks* executados.

> **Nota de IA:** Esta história aplica-se também a sistemas com um modelo AI como dependência load-bearing ou com agentes AI. Nesses sistemas, a versão do modelo e os skill files / system prompts podem mudar o comportamento sem que o binário aplicacional mude, e uma versão de modelo degradada em produção (OPS-011, OPS-013, OPS-014) tem de poder ser revertida. O rollback de modelo e de prompt/skill é mais um tipo de rollback: versão anterior pinned identificada e, em L2 e L3, testada com a mesma cadência trimestral dos outros tipos (DPL-010). A [US-18](#us-18) acrescenta que este rollback é independente do aplicacional e remete para esta história.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Manual documentado + testado anualmente |
| L2 | Sim | Automatizado (binário + config) + testado trimestralmente |
| L3 | Sim | Automatizado para todos os tipos + testado trimestralmente |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Incidente | Falha em produção | DevOps / SRE | RTO de rollback conforme a Política 27 §6 (≤ 30 min em L2, ≤ 15 min em L3; em L1, tempo máximo definido pela equipa e verificado no teste anual) |

**Ligações úteis.** [Monitorização & Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

### US-13 - Validação humana obrigatória após deploy automatizado {#us-13---validação-humana-obrigatória-após-deploy-automatizado}

**Contexto.**  
Um deploy automático bem-sucedido não é sinónimo de operação segura.
Esta US complementa o gate prévio da US-03: depois de um deploy aprovado e executado por automação, um responsável humano valida o estado de segurança antes de fechar a release.

> Esta validação humana aplica-se no apetite AP1. Em AP2 e AP3, declarados com a preparação exigida, é a observação contínua com critérios de saúde pré-aprovados durante a janela, e um humano decide quando um critério falha ([Política 28 §7](/sbd-toe/assets/policies/policy-monitorizacao-pos-deploy#7-validação-humana-pós-deploy); [«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)). Em L3, esses critérios são aprovados pelas mesmas duas pessoas da dupla aprovação.

:::userstory
**História.**  
Como **DevOps / SRE** e **AppSec Engineer**, quero **validar explicitamente o estado de segurança após deploy automático**, para **assegurar que não existem impactos inesperados antes de considerar a release concluída**.

**Critérios de aceitação (BDD).**  
- **Dado** que um deploy para produção, aprovado na US-03 e executado por automação, é concluído  
  **Quando** o sistema entra em estado operacional  
  **Então** existe validação humana documentada antes de fechar a release, obrigatória em L2/L3 e amostral em L1

- **Dado** que métricas ou alertas indicam comportamento anómalo  
  **Quando** a validação ocorre  
  **Então** o deploy é marcado como pendente ou revertido até análise concluída

**Checklist.**  
- [ ] Em L2/L3: validação humana do estado de segurança documentada (identidade, *timestamp*, estado observado) antes de fechar a release (Política 28 §7); em L1, validação amostral  
- [ ] Métricas e alertas observados registados com a validação  
- [ ] Comportamento anómalo marca o deploy como pendente ou revertido até a análise estar concluída  
- [ ] Decisão final registada  
- [ ] Em L3: validação com aprovação dupla  
:::

**Artefactos & evidências.** Registo de validação pós-deploy, métricas observadas, decisão final.

> **Referência:** A promoção para produção exige aprovação humana antes do deploy, em todos os níveis (US-03, DPL-001, Política 25 §4). Esta validação pós-deploy não a substitui.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Validação amostral |
| L2 | Sim | Validação antes de fechar a release |
| L3 | Sim | Validação antes de fechar a release, com aprovação dupla (Política 28 §7) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Produção | Pós-deploy | DevOps / SRE + AppSec Engineer | `<`24h |

**Ligações úteis.** [Política de Monitorização Pós-Deploy §7](/sbd-toe/assets/policies/policy-monitorizacao-pos-deploy#7-validação-humana-pós-deploy) · [Monitorização e Reação](/sbd-toe/sbd-manual/deploy-seguro/addon/monitorizacao-e-reacao)

---

### US-14 - Controlo e validação de drift operacional {#us-14---controlo-e-validação-de-drift-operacional}

**Contexto.**  
Automação contínua introduz risco de drift silencioso entre estado desejado e real.

:::userstory
**História.**  
Como **DevOps / SRE**, quero **detetar e validar drift operacional**, para **garantir que alterações automáticas ou manuais não introduzem desvios inseguros**.

**Critérios de aceitação (BDD).**  
- **Dado** um estado desejado definido  
  **Quando** ocorre drift em produção  
  **Então** o desvio é registado, analisado e validado antes de correção automática

**Checklist.**  
- [ ] Estado desejado definido  
- [ ] Drift em produção gera alerta  
- [ ] Desvio registado em relatório de drift  
- [ ] Em L2/L3: desvio analisado e validado, com decisão humana registada, antes da correção automática  
- [ ] Em L3: bloqueio até à validação do desvio  
- [ ] Histórico de correções mantido  
:::

**Artefactos & evidências.** Relatórios de drift, decisão humana, histórico de correções.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Alerta |
| L2 | Sim | Validação do *drift* |
| L3 | Sim | Bloqueio até validação |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Operação contínua | Deteção de drift | DevOps / SRE + SecOps (consultado quando o drift tem impacto de segurança) | `<48h` |

**Ligações úteis.** [Segregação e Validação Operacional](/sbd-toe/sbd-manual/deploy-seguro/addon/08-segregacao-e-validacao-operacional)

---

### US-15 - Reprodutibilidade de incidentes em runtime {#us-15---reprodutibilidade-de-incidentes-em-runtime}

**Contexto.**  
Sem reprodutibilidade, não existe auditoria nem melhoria.

:::userstory
**História.**  
Como **Ops/AppSec**, quero **garantir que incidentes em produção são reprodutíveis**, para **validar causas raiz e eficácia das correções**.

**Critérios de aceitação (BDD).**  
- **Dado** um incidente operacional  
  **Quando** é analisado  
  **Então** existe contexto suficiente para reproduzir o comportamento observado

**Checklist.**  
- [ ] Logs com os atributos mínimos do LOG-002 (quem, quando, o quê, onde), em todos os níveis  
- [ ] Em L2/L3: `trace.id` nos logs, para correlação entre sistemas (Política 29 §3.2); recomendado em L1  
- [ ] Atributos mínimos nos logs de cada novo fluxo crítico antes do *merge*, e IDs de correlação em L2/L3 (schema mínimo da Política 29 §3.2)  
- [ ] Logs versionados e *snapshots* de configuração preservados  
- [ ] Relatório de RCA com o contexto usado para reproduzir o comportamento observado  
:::

**Artefactos & evidências.** Logs versionados, snapshots de configuração, relatório de RCA.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Reprodutibilidade básica (atributos `LOG-002`; `trace.id` recomendado) |
| L2 | Sim | Reprodutibilidade documentada (`trace.id` obrigatório) |
| L3 | Sim | Reprodutibilidade completa e auditável |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Desenvolvimento | Novo fluxo crítico | Developer + DevOps / SRE | Atributos mínimos nos logs antes do *merge*; IDs de correlação em L2/L3 |
| Produção | Incidente | Ops/AppSec | SLA definido |

**Ligações úteis.** [Política de Logging Estruturado](/sbd-toe/assets/policies/policy-logging-estruturado)

---

### US-16 - Separação entre ação automática e autorização irreversível {#us-16---separação-entre-ação-automática-e-autorização-irreversível}

**Contexto.**  
Ferramentas podem agir, mas não decidir impactos irreversíveis.

> Esta história trata do irreversível de facto (purga, destruição, publicação pública) e das acções que tocam classes sensíveis (identidades e permissões, rede, configuração de segurança), que ficam sempre em AP1, em qualquer grau de apetite. Uma promoção ou um *deploy* que o *rollback* automático testado desfaz não é irreversível para este efeito ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)).

:::userstory
**História.**  
Como **DevOps / SRE**, quero **separar execução automática de ações irreversíveis da autorização humana**, para **garantir controlo e responsabilidade explícita**.

**Critérios de aceitação (BDD).**  
- **Dado** que uma ação irreversível é proposta automaticamente  
  **Quando** é executada  
  **Então** existe autorização humana registada previamente

**Checklist.**  
- [ ] Nenhuma ação irreversível proposta pela automação é executada sem autorização humana registada previamente  
- [ ] Autorização registada com a identidade do decisor  
- [ ] Logs de execução ligados à autorização  
- [ ] Em L2/L3: autorização formal  
- [ ] Em L3: dupla aprovação  
:::

**Artefactos & evidências.** Registo de autorização, logs de execução, identidade do decisor.

> **Nota de IA:** O princípio desta história — separar a ação automática da autorização humana registada — vale também para as ações irreversíveis de agentes AI, isto é, para os tool-calls destrutivos ou com efeito externo de um agente A2+. Um agente nestes níveis executa ações com efeito real em sistemas externos, e um prompt injection no canal do agente não deve bastar para aprovar a ação; por isso a ARC-015 exige aprovação humana out-of-band para ações com efeito destrutivo ou em sistemas externos críticos. Num agente, a autorização segue o nível de autonomia do mandate, e não os níveis L1–L3 desta história: por ação destrutiva em A2, pós-facto e dentro do scope acordado em A3, e pelo mandate em A4 (Cap. 02, [níveis de autonomia](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#niveis-autonomia)). O mesmo princípio está na [07-US-18](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-18---não-repúdio-e-ownership-de-promoções-ações-irreversíveis) (owner humano nominal em cada promoção) e na [12-US-18](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-18---governação-de-automação-soar-e-kill-switch-de-alertas) (ações irreversíveis de SOAR nunca automáticas). A 02-US-18, a 04-US-16 e a 07-US-19 remetem para esta história. O nível de autonomia rege as ações do agente dentro do *mandate*; não substitui as aprovações de release e de deploy em produção das Políticas 26 §4.1 e 25 §4: um agente não aprova o *go* nem o *deploy* em produção.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Autorização humana explícita registada |
| L2 | Sim | Autorização formal |
| L3 | Sim | Dupla aprovação |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Produção | Ação crítica | DevOps / SRE | Antes da execução |

**Ligações úteis.** [Anexo de automatismos, classes sensíveis](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis) · [Modelo de Controlo de Execução](/sbd-toe/sbd-manual/deploy-seguro/addon/modelo-controle-execucao)

---

### US-17 - Evidência operacional auditável {#us-17---evidência-operacional-auditável}

**Contexto.**  
Logs e métricas só têm valor quando tratados como evidência.

:::userstory
**História.**  
Como **GRC/AppSec**, quero **tratar evidência operacional como artefacto auditável**, para **demonstrar controlo efetivo em operação**.

**Critérios de aceitação (BDD).**  
- **Dado** um evento relevante (deploy, rollback, incidente)  
  **Quando** ocorre  
  **Então** a evidência é preservada, versionada e acessível para auditoria

**Checklist.**  
- [ ] Evidência de cada deploy, rollback e incidente preservada e versionada  
- [ ] Evidência acessível para auditoria, com trilho de auditoria  
- [ ] Logs de evidência protegidos de modificação (Política 29 §8)  
- [ ] Retenção definida; em L1, pelo menos a retenção mínima da Política 29 §7  
- [ ] Em L3: retenção revista periodicamente  
:::

**Artefactos & evidências.** Logs imutáveis, retenção definida, trilhos de auditoria.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Retenção mínima definida em política |
| L2 | Sim | Retenção definida |
| L3 | Sim | Retenção + revisão periódica |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Operação contínua | Evento | Ops/GRC | Imediato |

**Ligações úteis.** [Política de Rastreabilidade e Auditoria](/sbd-toe/assets/policies/policy-rastreabilidade)

---

### US-18 - Release gates específicos para sistemas com agentes AI {#us-18}

**Contexto.**
Quando o sistema inclui **agentes AI** ou um **modelo AI como dependência *load-bearing***, o *release* deixa de ser apenas "novo binário aplicacional → produção". Há três artefactos novos no caminho crítico que podem mudar comportamento sem o binário aplicacional mudar: **versão do modelo**, ***skill files* / *system prompts*** que dirigem o agente, e ***eval suite*** que sustenta a classificação de autonomia A0–A4. O *release* tem de tratar estes três como dimensões próprias, com *gates*, *rollback* independente e estratégia de *canary*.

:::userstory
**História.**
Como **DevOps / SRE** e **AppSec**, quero que o *release* de sistemas com agentes AI tenha *gates* específicos — *eval suite* como gate; *rollback* de modelo independente do *rollback* aplicacional; *canary release* de versão de modelo — para garantir que mudanças que afectam o comportamento agentic são tão controláveis e reversíveis quanto mudanças de código.

**Critérios de aceitação (BDD).**
- **Dado** uma promoção para produção que altera modelo, *skill files* ou *system prompts*
  **Quando** o pipeline de *release* corre
  **Então** a *eval suite* (Cap. 10 §C5) corre como *gate* obrigatório; *fail* bloqueia a promoção
- **Dado** que uma versão de modelo em produção apresenta degradação ([`OPS-011`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes) *drift*, [`OPS-014`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-014) *off-policy actions* aumentaram, [`OPS-013`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-013) *budget overrun*)
  **Quando** se decide reverter
  **Então** existe procedimento de *rollback* da versão do modelo **sem** reverter o binário aplicacional (e vice-versa)
- **Dado** uma mudança de versão maior do modelo (provider muda, novo *fine-tune*, ou novo *system prompt* com impacto material), em L2/L3
  **Quando** se promove para produção
  **Então** a estratégia é *canary* — fracção controlada de tráfego direccionada à nova versão durante janela observável, com critérios objectivos de promoção ou rollback
- **Dado** um *mandate* de agente (Política 38) com `autonomy_level` declarado, em L3
  **Quando** a *eval suite* falha ou não confirma o nível pretendido
  **Então** o agente desce automaticamente para o nível inferior (e.g. A3 → A2) até resolução; não opera no nível pedido

**Checklist.**
- [ ] *Eval suite* registada como *gate* obrigatório no pipeline (cross-link Cap. 07 [US-19](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-19))
- [ ] `eval_run_id` ligado ao *release* e arquivado como evidência
- [ ] Procedimento de *rollback* de modelo independente documentado (revogar *deployment* do modelo no *artifact registry* / *model registry*, sem tocar no binário aplicacional)
- [ ] Procedimento de *rollback* de *system prompt* / *skill file* independente (revert do *commit* dos *skill files* não obriga a redeploy aplicacional se o *runtime* lê dinamicamente do *registry*)
- [ ] *System prompts* e *skill files* lidos em *runtime* têm versão (commit SHA, Política 39 §5) e *hash* fixados na *release*
- [ ] Em L2/L3: estratégia *canary* configurada para promoções de modelo: fracção inicial definida (ex.: 5–10%, escolha do Manual), critérios de promoção e de *rollback* automático com os sinais que o nível produz: em L2, taxa de erro, latência, resultados da avaliação e *user satisfaction* quando disponível; em L3, também *off-policy events* (`OPS-014`, `DPL-011`)
- [ ] Em L3: *gate* automático que desce o `autonomy_level` quando a *eval suite* não confirma o nível pretendido (cross-link [Política 38](/sbd-toe/assets/policies/policy-mandates-agentes))
- [ ] *Release notes* incluem versão de modelo, versão de *skill files*, *eval suite* version, `mandate_ref`

:::

**🧾 Artefactos & evidências.**
- *Pipeline manifest* com *eval gate* configurado
- `eval_run_id` por *release* arquivado e correlacionado com `mandate_ref`
- *Runbook* de *model rollback* (separado do *rollback* aplicacional)
- *Runbook* de *prompt/skill rollback*
- *Canary release plan* por mudança de versão maior de modelo, com critérios objectivos
- *Logs* de *autonomy demotion* automático quando *eval* falha
- *Release notes* alargadas com versões agentic

> **Referência:** O teste do *rollback* de modelo e de *prompt*/*skill* é o da [US-12](#us-12---rollback-estruturado-por-tipo-binário-configuração-bd-infra), onde é mais um tipo de *rollback*, com a mesma cadência de teste; o *canary* de modelo é o deploy progressivo da [US-10](#us-10---deploy-progressivo-com-estratégias-canaryblue-green). Esta história acrescenta a independência em relação ao *rollback* aplicacional e os critérios próprios da IA, como os *off-policy events*.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | *Eval gate* simples; *rollback* de modelo pode partilhar pipeline com aplicação |
| L2 | Sim | Com agente A1+ ou modelo AI *load-bearing* (`DPL-010`): *eval gate* completo;*rollback* de modelo independente documentado e testado ([US-12](#us-12---rollback-estruturado-por-tipo-binário-configuração-bd-infra)); *canary* obrigatório em mudança de versão maior (DPL-011; [US-10](#us-10---deploy-progressivo-com-estratégias-canaryblue-green)) |
| L3 | Sim | Com agente A1+ ou modelo AI *load-bearing* (`DPL-010`): igual a L2 + *gate* de demoçãoautomática de autonomia (DPL-011) + auditoria do `eval_run_id` |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Pré-promoção | *Eval gate* falha | DevOps + AppSec | Bloqueio imediato |
| Promoção | Mudança de versão maior de modelo / prompt | DevOps + AppSec + *owner* do agente (Política 38) | Janela *canary* declarada |
| Degradação em produção | `OPS-011/013/014` dispara | Ops + AppSec | *Rollback* conforme nível de severidade |
| Auditoria | `review_cadence` do *mandate* | AppSec | Conforme cadência |

**Ligações úteis.**
- 🔗 [Cap. 07 US-19 — Agentes na pipeline](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-19)
- 🔗 [Cap. 10 §C5 — Eval suites](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#c5-eval-suites)
- 🔗 [Cap. 12 — `OPS-011..014`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes)
- 🔗 [Cap. 12 US-13 — Telemetria agentic](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-13)
- 🔗 [Política 38 §5.4 — Activação do mandate](/sbd-toe/assets/policies/policy-mandates-agentes)
- 🔗 [Política 39 §5 — Version pinning](/sbd-toe/assets/policies/policy-ai-bom-supply-chain)
- 🔗 Grounding canónico: [`DPL-010` / `DPL-011`](./addon/catalogo-requisitos-deploy)

---

### US-19 - Credenciais de *deploy* isoladas por aplicação e efémeras {#us-19---credenciais-de-deploy-isoladas-por-aplicação-e-efémeras}

Uma credencial de *deploy* partilhada transforma o compromisso de um pipeline no compromisso de todos os que ela alcança.  

**Contexto.** As credenciais usadas no momento do *deploy* combinam acesso privilegiado a ambientes de produção com automação não-supervisionada. Quando são permanentes ou partilhadas entre aplicações, um único *token* exfiltrado dá movimento lateral a todo o portfólio e torna impossível atribuir uso indevido a uma aplicação concreta. A US-08 cobre segredos *aplicacionais* injetados em *runtime*; esta US trata as credenciais *do pipeline de deploy* — âmbito mínimo, vida curta e isolamento por aplicação (`DPL-006`).  

:::userstory
**História.**   
Como **DevOps / SRE**, quero **que cada aplicação use credenciais de *deploy* próprias, de âmbito mínimo e curta duração, nunca partilhadas entre aplicações**, para **conter o raio de impacto de uma credencial comprometida e tornar o uso atribuível e auditável**.  

**Critérios de aceitação (BDD).**  
- **Dado** um pipeline de *deploy* de uma aplicação  
  **Quando** o pipeline se autentica para promover a produção  
  **Então** usa uma identidade efémera por execução (OIDC / *workload identity*), sem chaves persistentes  
- **Dado** o conjunto de credenciais de *deploy* do portfólio  
  **Quando** se audita o seu âmbito  
  **Então** nenhuma credencial de *deploy* é partilhada entre aplicações e cada uma tem apenas as permissões necessárias ao seu alvo  
- **Dado** uma promoção a produção  
  **Quando** a credencial é usada  
  **Então** o uso fica registado (identidade, aplicação, timestamp, ambiente) e correlacionável com o *deploy*  

**Checklist.**  
- [ ] OIDC / *workload identity* configurado (sem chaves de longa duração no *deploy*)  
- [ ] Credenciais de *deploy* distintas por aplicação (sem partilha entre apps)  
- [ ] Âmbito mínimo por credencial (permissões limitadas ao alvo)  
- [ ] Logs de uso de credenciais centralizados e correlacionáveis com o *deploy*  

:::

**Artefactos & evidências.** Configuração de *workload identity*/OIDC por pipeline, inventário de credenciais de *deploy* por aplicação, logs de uso de credenciais.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Âmbito e duração mínimos documentados; sem partilha entre apps; logs de uso disponíveis; OIDC/*workload identity* preferido |
| L2 | Sim | OIDC/*workload identity* onde a plataforma o suporta (caso contrário, segredo de vida curta com rotação); isolamento por app |
| L3 | Sim | OIDC/*workload identity* + auditoria periódica de âmbito e logs de uso |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Build/Deploy | Autenticação do pipeline | DevOps / SRE | Cada deploy |

**Ligações úteis.** [Catálogo DPL-006](/sbd-toe/sbd-manual/deploy-seguro/addon/catalogo-requisitos-deploy) · [CI/CD Seguro](/sbd-toe/sbd-manual/cicd-seguro/intro)

---

### US-20 - *Feature flags* avaliadas no *backend* como fronteira de confiança {#us-20---feature-flags-avaliadas-no-backend-como-fronteira-de-confiança}

Um *toggle* avaliado no cliente não controla nada: protege apenas o que o utilizador escolhe não contornar.  

**Contexto.** *Feature flags* que decidem exposição de funcionalidades sensíveis têm de ser avaliadas no *backend*. A avaliação *client-side* é manipulável pela UI e permite *bypass* trivial; e um *toggle* nunca substitui controlo de acesso. A US-07 cobre o ciclo de vida da *flag* (metadata, *owner*, expiração, versionamento como código); esta US trata a propriedade de segurança da avaliação — onde a decisão é tomada e como o *fallback* é validado.  

:::userstory
**História.**   
Como **Dev/AppSec**, quero **que toggles que controlam lógica sensível sejam avaliados no *backend*, nunca apenas no *frontend*, e nunca como substituto de controlo de acesso**, para **impedir *bypass* via manipulação da UI e garantir que a fronteira de confiança é o servidor**.  

**Critérios de aceitação (BDD).**  
- **Dado** um *toggle* que controla uma funcionalidade ou fluxo sensível  
  **Quando** a funcionalidade é solicitada  
  **Então** a decisão de ativação é avaliada e imposta no *backend* (a UI não é a fronteira de decisão)  
- **Dado** um *toggle* manipulado no cliente (UI/parâmetro)  
  **Quando** o pedido chega ao servidor  
  **Então** o *backend* impõe o estado correto e o *bypass* não tem efeito  
- **Dado** um *toggle* crítico  
  **Quando** está ativo e quando está desligado  
  **Então** ambos os caminhos lógicos (com e sem *toggle*) são testáveis e têm *fallback* definido  

**Checklist.**  
- [ ] *Toggles* de lógica sensível avaliados no *backend* (não apenas *frontend*)  
- [ ] *Toggle* não usado como substituto de controlo de acesso (autorização independente)  
- [ ] Caminhos com e sem *toggle* testáveis, com *fallback* definido  
- [ ] Avaliação/alteração de *toggle* registada em logs (não silenciosa)  

:::

**Artefactos & evidências.** Evidência de avaliação *server-side* (código/configuração), testes dos caminhos com e sem *toggle*, logs de avaliação de *toggle*.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | *Backend* para *toggles* sensíveis; *fallback* documentado |
| L2 | Sim | *Backend* para todos os *toggles* de lógica; ambos os caminhos testados |
| L3 | Sim | *Backend* + autorização independente + logs auditáveis de avaliação |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Desenvolvimento/Deploy | Introdução ou alteração de *toggle* sensível | Dev + AppSec | Cada PR de *toggle* |

**Ligações úteis.** [Feature Flags e Toggles](/sbd-toe/sbd-manual/deploy-seguro/addon/03-feature-flags-e-toggle) · [Monitorização & Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

## 📦 Artefactos esperados {#-artefactos-esperados}

Cada prática deve deixar um rasto verificável.  
Estes artefactos constituem a evidência objetiva necessária para auditorias e conformidade:

| Artefacto | Evidência |
|-----------|-----------|
| Artefacto assinado + SBOM | Proveniência validada |
| Relatórios de *staging* | Testes funcionais + DAST + segregação de dados |
| Configuração de *gates* | Pipeline versionado |
| Logs de *rollback* | Evidência de reversão |
| Rastreabilidade *end-to-end* | *Commit* → *release* → *deploy* |
| Monitorização pós-deploy | *Dashboards* + alertas |
| Configuração de *feature flags* | Versionada (YAML/JSON) + logs de auditoria |
| Logs de *secret scanning* | Bloqueios em CI + artefactos limpos |
| `CHANGELOG.md` e *tags* Git | Versionamento + metadata de *release* |
| Configuração de *rollout* progressivo | Configuração + métricas por etapa |
| Validações técnicas pré-deploy | Relatórios + decisões de *findings* + evidência |
| Procedimentos de *rollback* por tipo | Documentos + testes periódicos (anuais em L1, trimestrais em L2/L3) |
| Validação humana pós-deploy | Registo de validação, métricas observadas e decisão final |
| Controlo de *drift* operacional | Relatórios de *drift* e decisões de validação |
| Reprodutibilidade de incidentes | Logs com atributos mínimos, *snapshots* de configuração, relatório de RCA |
| Autorização de ações irreversíveis | Registo de autorização humana por ação |
| Evidência operacional | Evidência retida conforme política, com revisão periódica |
| *Release gates* para agentes AI | `eval_run_id` por *release*, *runbooks* de *rollback* de modelo e de *prompt*/*skill*, plano de *canary* |
| Credenciais de *deploy* | Configuração OIDC/*workload identity* por aplicação, logs de uso |
| *Feature flags* no *backend* | Configuração de avaliação no *backend*, testes de ambos os caminhos, logs de avaliação |

---

## ⚖️ Matriz de proporcionalidade L1–L3 {#️-matriz-de-proporcionalidade-l1l3}

Nem todas as aplicações exigem o mesmo nível de controlo.  
A proporcionalidade permite adaptar rigor sem comprometer segurança:

| Prática | L1 | L2 | L3 |
|---------|----|----|----|
| Deploy de artefactos assinados | *Hash* verificado obrigatório (assinatura recomendada) + rejeição automática | Assinatura obrigatória + rejeição automática | Assinatura obrigatória + rejeição automática |
| Validação em *staging* | Opcional | Obrigatório | Obrigatório |
| *Gates* de aprovação | Bloqueio pelos limiares dos *gates* que agrega (High/Critical em SAST, SCA e IaC; Critical em imagens) | Bloqueio High/Critical | Bloqueio Medium+ |
| *Rollback* | Manual + testado anualmente | Automatizado + testado trimestralmente | Automatizado + testado trimestralmente |
| Rastreabilidade | Completa | Completa | Completa + auditoria |
| Monitorização | Básica | Crítica + *rollback* automático na janela de observação | Completa + resposta automática |
| Feature flags e toggles | Opcional | Recomendado | Recomendado (uma das formas de contenção do `DPL-009`) |
| Gestão de segredos (OIDC/Workload Identity) | Obrigatório (sem segredos embebidos; OIDC preferido) |Obrigatório | Obrigatório + rotação automática |
| Versionamento semântico e changelog | Básico | Completo + segurança | Completo + segurança + compatibilidade |
| Deploy progressivo (Canary/Blue-Green) | Recomendado (manual) | Recomendado: *rollout* gradual com *health checks* (*rolling update* serve); *canary*/*blue-green* |Progressivo automatizado com métricas + threshold-triggered rollback |
| Validações técnicas pré-deploy | SAST + bloqueio High/Critical | SAST + DAST + bloqueio High/Critical | SAST + DAST + bloqueio Medium+ |
| Rollback por tipo (binário, config, BD, infra; modelo e *prompt*/*skill* com IA) | Manual documentado + testado anualmente | Automatizado (binário + config) + testado trimestralmente; modelo e *prompt*/*skill* testados (DPL-010) | Automatizado todos os tipos + testado trimestralmente |
| Validação humana pós-deploy (regra do apetite AP1; em AP2/AP3, critérios de saúde pré-aprovados, Política 28 §7, em L3 por dupla aprovação) | Amostral (recomendada) | Obrigatória antes de fechar a release | Obrigatória + aprovação dupla |
| Drift operacional | Alerta | Validação obrigatória | Bloqueio até validação |
| Reprodutibilidade de incidentes | Básica (atributos LOG-002; `trace.id` recomendado) | Documentada (`trace.id` obrigatório) | Completa e auditável |
| Autorização de ações irreversíveis | Autorização humana explícita registada | Autorização formal | Dupla aprovação |
| Evidência operacional | Retenção mínima definida em política | Retenção definida | Retenção + revisão periódica |
| *Release gates* para agentes AI (US-18; com agente A1+ ou modelo AI *load-bearing*) | Recomendado | *Eval gate* + *rollback* de modelo independente + *canary* em versão maior | Igual a L2 + demoção automática de autonomia |
| Credenciais de *deploy* (US-19) | Âmbito e duração mínimos documentados; sem partilha entre apps | OIDC/*workload identity* onde a plataforma o suporta; isolamento por app | OIDC obrigatório + auditoria periódica |
| *Feature flags* no *backend* (US-20) | *Backend* para *toggles* sensíveis | *Backend* para todos os *toggles* de lógica | *Backend* + autorização independente + logs auditáveis |

---

## 🏁 Recomendações finais {#-recomendações-finais}

- **Em L2/L3, nunca promover diretamente** para produção sem validação em staging (DPL-007, US-02); em L1, essa validação é opcional.  
- **Automatizar deploys, rastrear e reverter** sempre que necessário.  
- **Rollback testado regularmente** assegura resiliência.  
- **Monitorização pós-deploy** deve estar integrada com resposta a incidentes (Cap. 12).  
- **Aplicar proporcionalidade L1–L3** garante equilíbrio entre custo e risco.  
