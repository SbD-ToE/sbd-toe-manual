---
id: aplicacao-lifecycle
title: Como Fazer
description: Como aplicar as práticas de CI/CD seguro ao longo do ciclo de vida da aplicação, com proporcionalidade por risco, user stories normalizadas e evidências auditáveis
tags: [tipo:aplicacao, ciclo-vida, cicd, devsecops, pipelines, seguranca, rastreabilidade]
genia: us-format-normalization
---

# Aplicação no Ciclo de Vida - CI/CD Seguro

Enquanto o `intro.md` explica **porque os pipelines são críticos** e que práticas devem ser aplicadas, este documento mostra **como transformar essas prescrições em ações concretas** ao longo do ciclo de vida de desenvolvimento e entrega.

O princípio orientador é simples e não negociável:

- o pipeline pode automatizar **execução** e produzir **sinais**;
- mas a organização só ganha segurança quando existe **decisão humana atribuída**, **validação empírica** e **evidência auditável**.

À medida que a automação se torna mais sofisticada, surgem riscos de processo adicionais: não-determinismo, “aprovação implícita” por outputs, evidência plausível sem execução real, fuga de contexto e diluição de responsabilidade.  
Este documento operacionaliza essas preocupações sem “falar de tecnologia”: trata-as como **controlos de engenharia** e **governação do pipeline**.

---

## 🧭 Quando aplicar {#-quando-aplicar}

A segurança em pipelines não acontece apenas quando algo corre mal - ela é parte do seu ADN desde o primeiro commit.  
Sempre que se cria, altera, executa ou promove um pipeline, existem *triggers* que exigem controlos específicos:

| Momento *trigger*                                                   | Objetivo de segurança                                                                 | Papéis principais                               |
|--------------------------------------------------------------------|----------------------------------------------------------------------------------------|------------------------------------------------|
| Criação ou refactor do pipeline                                    | Introduzir controlos base, garantir auditabilidade e evitar alterações “fora do PR”    | Developer, DevOps / SRE                       |
| Alteração de regras de decisão (gates/thresholds)                  | Garantir separação entre sinal automático e decisão; evitar bypass implícito           | AppSec Engineer, DevOps / SRE, GRC / Compliance |
| Alteração de tooling/infra (runners, permissões, segredos)         | Rever isolamento, injeção de segredos, blast radius e não-repúdio                      | DevOps / SRE, AppSec Engineer                 |
| Introdução/atualização de validadores (scanners, testes, policies) | Aumentar cobertura e gates proporcionais ao risco; garantir evidência de execução real | Developer, AppSec Engineer, DevOps / SRE     |
| Integração de serviços externos no pipeline                        | Tratar como dependência; minimizar contexto; mitigar risco de exfiltração              | DevOps / SRE, AppSec Engineer, GRC / Compliance |
| Preparação de release / promoção a produção                        | Validar assinatura, proveniência, rastreabilidade e responsabilidade humana            | DevOps / SRE, AppSec Engineer                 |
| Registo de exceção (*bypass* de gate)                              | Aprovação formal, prazos, compensações e reversão automática                            | GRC / Compliance, Auditores Internos, AppSec Engineer |
| Auditoria ou revisão periódica                                     | Demonstrar rastreabilidade ponta-a-ponta e reprodutibilidade                            | GRC / Compliance, Auditores Internos, DevOps / SRE |

---

## 👥 Quem executa cada ação {#-quem-executa-cada-ação}

A responsabilidade em CI/CD é **partilhada**.  
Um pipeline seguro resulta da soma de esforços: do programador que submete código com validações ativas, ao DevOps que endurece runners e segredos, até ao GRC que controla exceções e evidencia governação.

| Ação operacional                                                                 | Responsável                 | Apoio                                  | Evidência/Artefactos |
|----------------------------------------------------------------------------------|-----------------------------|----------------------------------------|----------------------|
| Definir/alterar pipeline versionado via PR                                        | Developer                  | DevOps / SRE                           | `ci-pipeline.yml`, histórico de revisão |
| Definir regras de decisão (gates/thresholds) explícitas e binárias por risco      | AppSec Engineer            | DevOps / SRE, GRC / Compliance         | Regras de gates, critérios publicados, registos de alteração |
| Endurecer runners (ephemerais, não-privilegiados, segregados)                     | DevOps / SRE                | AppSec Engineer                       | Configuração de runners, imagens base, evidência de isolamento |
| Integrar validadores (SAST, secrets, IaC, containers, SBOM, DAST quando aplicável)| Developer                  | AppSec Engineer, DevOps / SRE         | Relatórios + logs de execução + *exit codes* |
| Injeção segura de segredos (OIDC, TTL curto, masked logs)                         | DevOps / SRE                | AppSec Engineer                       | Políticas de segredos, logs de acesso, evidência de rotação/TTL |
| Assinar artefactos e gerar proveniência                                           | DevOps / SRE                | AppSec Engineer                       | Assinaturas, proveniência, logs de verificação antes de promoção |
| Aprovar promoção/deploy (ações irreversíveis) com owner explícito                 | DevOps / SRE                | AppSec Engineer (L2/L3), GRC (L3)     | Registo nominal de aprovação, contexto e evidência associada |
| Registar exceções e encaminhá-las para a alçada da Política 05 §6 (com prazo e compensações) | GRC / Compliance | AppSec Engineer                   | Registo formal de exceções e aprovações, TTL, plano compensatório |
| Garantir rastreabilidade commit→pipeline→release                                  | DevOps / SRE                | GRC / Compliance, Auditores Internos   | Logs correlacionados, IDs, export imutável (quando aplicável) |
| Garantir higiene de logs/outputs (minimização de contexto sensível)               | DevOps / SRE                | AppSec Engineer                       | Política de logging, evidência de mascaramento/redação, revisão periódica |

---

## 🧾 User Stories normalizadas {#-user-stories-normalizadas}

Cada prática é expressa como **user story reutilizável**, com critérios verificáveis, artefactos concretos e proporcionalidade por nível de risco.

> Nota editorial: estas user stories assumem explicitamente que **“output bonito” não é evidência** e que **sugestões nunca equivalem a decisão**.  
> Sempre que existam sinais automáticos (scores, recomendações, flags), estes são tratados como *inputs* para uma decisão humana formal. Com apetite AP3 declarado, um sinal só decide quando é um critério determinístico pré-aprovado por uma pessoa identificada (`CIC-011`; [«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)).

---

### US-01 - Gestão segura de código fonte {#us-01---gestão-segura-de-código-fonte}

**Contexto.**  
Sem controlo sobre o repositório, qualquer pipeline é vulnerável.

:::userstory
**História.**  
Como **Developer**, quero que todas as alterações ao repositório sejam protegidas por PR e revisão obrigatória, para garantir integridade.

**Critérios de aceitação (BDD).**
- **Dado** que existe um repositório protegido  
  **Quando** um Developer submete um PR para `main`  
  **Então** o PR só é aceite após revisão obrigatória e todos os *checks* concluídos com sucesso.  
- **Dado** que ocorre um *merge*  
  **Quando** são detetados conflitos ou alterações relevantes na superfície de ataque  
  **Então** é exigida nova revisão e reexecução automática dos validadores definidos.  

**Checklist.**
- [ ] Branch protection ativa  
- [ ] Reviewer obrigatório  
- [ ] Status checks configurados  
- [ ] Proibido `force push`
:::

**🧾 Artefactos & evidências.**  
Políticas de branch protection; logs de revisão; histórico Git; auditoria de merges.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|-------|---------------|----------|
| L1 | Sim | Revisão simples e *build check* obrigatório |
| L2 | Sim | Revisor técnico + validação de segurança ativa |
| L3 | Sim | Revisão dupla (code owner + AppSec) e bloqueio em falhas Medium+ (Política 17 §4.1) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| PR/MR | Submissão de PR para `main` | Developer | Antes do *merge* |
| Revisão por alteração | Conflito ou alteração relevante da superfície de ataque num *merge* | Developer | Antes do *merge* |

---

### US-02 - Design seguro dos pipelines (versionamento, determinismo e revisão) {#us-02---design-seguro-dos-pipelines-versionamento-determinismo-e-revisão}

**Contexto.**  
Pipelines inseguros são alvos privilegiados de ataque - e pipelines não reprodutíveis destroem auditoria.

:::userstory
**História.**  
Como **DevOps / SRE**, quero pipelines versionados e aprovados por PR, com comportamento determinístico, para evitar alterações não auditadas e resultados não reproduzíveis.

**Critérios de aceitação (BDD).**
- **Dado** que um DevOps / SRE altera a definição do pipeline  
  **Quando** submete o PR  
  **Então** o PR só é aceite após revisão por DevOps, com AppSec em L3 (Política 15 §2).  
- **Dado** que o pipeline depende de configuração ou parâmetros  
  **Quando** é executado  
  **Então** a configuração efetiva usada é registada como evidência (sem dados sensíveis).  
- **Dado** que há alteração de ferramentas, etapas ou regras de execução  
  **Quando** o pipeline é modificado  
  **Então** é criada nova versão rastreável e auditável (commit/hash + changelog no PR).  
- **Dado** um PR vindo de um fork externo  
  **Quando** o pipeline seria desencadeado  
  **Então** não corre, ou só corre depois de aprovação manual registada.  

**Checklist.**
- [ ] `ci-pipeline.yml` versionado  
- [ ] PR obrigatório  
- [ ] Triggers explícitos  
- [ ] Execuções originadas em forks externos desativadas ou mediadas por aprovação manual registada (CIC-002)  
- [ ] Configuração efetiva registada (sem segredos)  
- [ ] Histórico de versões mantido
:::

**🧾 Artefactos & evidências.**  
Histórico de commits; ficheiro `ci-pipeline.yml`; aprovação PR; logs de revisão; registo de configuração efetiva.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Pipeline versionado no repositório; alterações só por PR com revisão |
| L2 | Sim | Versionamento e revisão obrigatória |
| L3 | Sim | Controlo de alterações assinado e validação reforçada de proveniência |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Criação/refactor | Alteração da definição do pipeline submetida em PR | DevOps / SRE | No PR |
| CI/CD | Execução do pipeline com configuração ou parâmetros | DevOps / SRE | A cada execução (configuração efetiva registada) |
| Revisão por alteração | Alteração de ferramentas, etapas ou regras de execução | DevOps / SRE | No PR (commit/hash + *changelog*) |

---

### US-03 - Scanners integrados (validação empírica obrigatória) {#us-03---scanners-integrados-validação-empírica-obrigatória}

**Contexto.**  
Detetar cedo é mais barato e eficaz - mas só conta se houver execução real.

:::userstory
**História.**  
Como **Developer**, quero que o pipeline execute validadores de segurança com execução observável, para impedir falhas graves em produção.

**Critérios de aceitação (BDD).**
- **Dado** que um Developer submete código  
  **Quando** corre o pipeline  
  **Então** os validadores obrigatórios são executados e produzem logs/artefactos rastreáveis.  
- **Dado** que existem falhas críticas  
  **Quando** os resultados são avaliados  
  **Então** o merge/promoção é bloqueado de acordo com os gates definidos.  
- **Dado** que é introduzido novo tipo de artefacto  
  **Quando** o conjunto atual de validação não o cobre  
  **Então** o AppSec define regra adicional e a mudança é versionada e aprovada.

**Checklist.**
- [ ] SAST ativo  
- [ ] Secrets scanning ativo  
- [ ] IaC scanning (quando aplicável)  
- [ ] Logs/artefactos de execução guardados  
- [ ] Falhas High/Critical bloqueiam merge (L1–L3); em L3, também Medium (Política 17 §4.1)
:::

**🧾 Artefactos & evidências.**  
Relatórios de scanners; logs CI/CD; *exit codes*; registos de bloqueio; dashboards de vulnerabilidades.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Validação base bloqueante (SAST, SCA, secrets) + SBOM por build; scan de imagens quando existam containers |
| L2 | Sim | Base L1 + inclusão de IaC |
| L3 | Sim | Validação completa incluindo containers e SBOM |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI/CD | Submissão de código e execução do pipeline | Developer | A cada execução do pipeline |
| Pré-promoção | Avaliação de resultados com falhas críticas | Developer | Bloqueio do *merge*/promoção no *gate* |
| Revisão por alteração | Novo tipo de artefacto não coberto pela validação atual | AppSec | Na aprovação da regra adicional versionada |

---

### US-04 - Gestão de segredos {#us-04---gestão-de-segredos}

**Contexto.**  
Segredos estáticos expõem a organização - e logs descuidados tornam-se um canal de fuga.

:::userstory
**História.**  
Como **DevOps / SRE**, quero segredos injetados por OIDC com TTL curto e outputs mascarados, para reduzir risco de abuso e exposição indireta.

**Critérios de aceitação (BDD).**
- **Dado** que o pipeline arranca  
  **Quando** credenciais são necessárias  
  **Então** são emitidas *just-in-time*, com TTL curto e sem exposição em logs.  
- **Dado** que o token expira  
  **Quando** é necessário novo acesso  
  **Então** é gerado token temporário novo sem reutilização.  

**Checklist.**
- [ ] OIDC/workload identity configurado: recomendado em L1; obrigatório em L2 onde a plataforma o suporta (caso contrário, segredo de vida curta com rotação); obrigatório em L3  
- [ ] TTL curto  
- [ ] Variáveis mascaradas  
- [ ] Logging revisto para não expor contexto sensível
- [ ] Sem credenciais partilhadas entre pipelines de aplicações distintas, em todos os níveis (`CIC-003`; Política 18 §3)
- [ ] Em L2/L3: rotação definida e evidenciada para as credenciais que não são OIDC, nos TTL da Política 18 §6.1 (CIC-009)
:::

**🧾 Artefactos & evidências.**  
Políticas de segredos; logs de acesso; configuração OIDC; evidência de TTL/rotação.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Segredos em cofre ou variáveis protegidas da plataforma + masking; OIDC/workload identity recomendado |
| L2 | Sim | OIDC/workload identity obrigatório onde a plataforma o suporta (caso contrário, segredo de vida curta com rotação); TTL controlado |
| L3 | Sim | OIDC/workload identity obrigatório; tokens efémeros automáticos e rotação frequente |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI/CD | Arranque do pipeline com necessidade de credenciais | DevOps / SRE | *Just-in-time*, no arranque do *job* |
| Operação | Expiração do token e necessidade de novo acesso | DevOps / SRE | Na expiração, sem reutilização |

---

### US-05 - Isolamento de runners {#us-05---isolamento-de-runners}

**Contexto.**  
Runners inseguros comprometem todo o ecossistema.

:::userstory
**História.**  
Como **DevOps / SRE**, quero runners ephemerais e segregados, para reduzir persistência pós-compromisso e limitar blast radius.

**Critérios de aceitação (BDD).**
- **Dado** que um job termina numa aplicação em L3  
  **Quando** o runner encerra  
  **Então** é destruído sem manter estado.  
- **Dado** que há pipelines paralelos  
  **Quando** são executados  
  **Então** estão isolados por permissões, namespace e segmentação de rede.  

**Checklist.**
- [ ] Em L3: runners efémeros  
- [ ] Sem privilégios excessivos  
- [ ] Segmentação de rede  
- [ ] Sem estado persistente entre jobs
:::

**🧾 Artefactos & evidências.**  
Configuração de runners; logs de execução; registos de isolamento; scripts de provisionamento.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado | Runners partilhados com limites e hardening |
| L2 | Sim | Segregação de runners por projeto |
| L3 | Sim | Runners efémeros + rede isolada + destruição automática |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Provisionamento | Execução de *pipelines* paralelos | DevOps / SRE | A cada execução |
| Operação | Fim do *job* e encerramento do *runner* | DevOps / SRE | No encerramento do *job* |

---

### US-06 - Assinatura e proveniência {#us-06---assinatura-e-proveniência}

**Contexto.**  
Artefactos não assinados perdem legitimidade - e artefactos sem proveniência enfraquecem auditoria e confiança.

:::userstory
**História.**  
Como **DevOps / SRE**, quero que todos os artefactos sejam assinados (a partir de L2; em L1, com hash verificado) e tenham proveniência validada, para garantir confiança e permitir verificação independente.

**Critérios de aceitação (BDD).**
- **Dado** que um artefacto é produzido  
  **Quando** é promovido  
  **Então** a assinatura (a partir de L2) ou o hash (em L1) e a proveniência são verificados antes da promoção.  
- **Dado** que falha verificação  
  **Quando** a assinatura, o hash ou a proveniência não é válida  
  **Então** o artefacto é rejeitado e é emitido alerta.

**Checklist.**
- [ ] Assinatura automática (obrigatória a partir de L2; em L1, hash verificável gerado no build e assinatura recomendada)  
- [ ] Proveniência gerada  
- [ ] Verificação antes de release  
- [ ] Rejeição automática em falha (L1–L3)
:::

**🧾 Artefactos & evidências.**  
Assinaturas digitais; ficheiros de proveniência; logs de promoção; auditoria de build.

> **Referência:** Este US complementa o princípio de gerar SBOM por build, integrando assinatura e proveniência como artefactos de build.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Hash verificável gerado no build + verificação antes da promoção, com rejeição em falha (assinatura recomendada) |
| L2 | Sim | Assinatura automática + verificação obrigatória |
| L3 | Sim | Bloqueio automático + validações reforçadas de proveniência |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Build/Promoção | Produção de artefacto e pedido de promoção | DevOps / SRE | Verificação antes da promoção |
| Promoção | Assinatura ou proveniência inválida | DevOps / SRE | Rejeição e alerta na verificação |

---

### US-07 - Gates por risco (separação sinal/decisão) {#us-07---gates-por-risco-separação-sinaldecisão}

**Contexto.**  
Nem todas as apps exigem o mesmo rigor - mas em nenhuma app um “sinal” substitui decisão.

:::userstory
**História.**  
Como **AppSec Engineer**, quero gates distintos por L1–L3 e explicitamente binários, para aplicar segurança proporcional e evitar bypass implícito.

**Critérios de aceitação (BDD).**
- **Dado** que uma aplicação é L3  
  **Quando** há falha Medium, High ou Critical  
  **Então** o gate bloqueia a promoção e exige decisão humana formal para qualquer exceção.  
- **Dado** que uma aplicação é L1  
  **Quando** há falha Medium  
  **Então** é registado alerta sem bloqueio, mas com rastreabilidade e backlog de remediação.  
- **Dado** que existe um output automático (score/recomendação)  
  **Quando** é apresentado  
  **Então** é tratado apenas como input, nunca como aprovação.

**Checklist.**
- [ ] Política publicada  
- [ ] Gates configurados  
- [ ] Thresholds definidos  
- [ ] Separação entre sinal e decisão documentada
:::

**🧾 Artefactos & evidências.**  
Políticas de gates; logs de bloqueio; registos de alteração de thresholds; evidência de decisão em exceções.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Bloqueio High/Critical |
| L2 | Sim | Bloqueio High/Critical + exceções pela alçada da Política 05 §6 |
| L3 | Sim | Bloqueio automático Medium+ + governança reforçada (exceções pela alçada da Política 05 §6) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Pré-promoção | Falha Medium, High ou Critical em aplicação L3 | AppSec Engineer | Bloqueio no *gate*, antes da promoção |
| Pré-promoção | Falha Medium em aplicação L1 | AppSec Engineer | Alerta no *gate*, sem bloqueio |
| Promoção | Apresentação de *score*/recomendação automática | AppSec Engineer | Na decisão de promoção |

---

### US-08 - Cobertura ampliada (containers e SBOM) {#us-08---cobertura-ampliada-containers-e-sbom}

**Contexto.**  
Cobertura limitada cria pontos cegos e fragiliza supply chain.

:::userstory
**História.**  
Como **AppSec Engineer**, quero validação de containers e SBOM em pipelines, para cobrir supply chain e permitir rastreabilidade de componentes.

**Critérios de aceitação (BDD).**
- **Dado** que uma imagem é construída  
  **Quando** corre o pipeline  
  **Então** o SBOM é gerado e anexado ao artefacto.  
- **Dado** que uma imagem base muda  
  **Quando** vulnerabilidade é detetada  
  **Então** é aberta tarefa de mitigação e o risco é rastreável ao release afetado.

**Checklist.**
- [ ] Container scanning ativo, com bloqueio de findings Critical desde L1 (Política 23 §4)  
- [ ] SBOM gerado  
- [ ] Base images validadas  
- [ ] Evidência de execução guardada
:::

**🧾 Artefactos & evidências.**  
Relatórios de scanning; SBOM; auditoria de imagens; logs de builds.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Scan de imagens no pipeline (Critical bloqueia) + SBOM por build |
| L2 | Sim | SBOM obrigatório + validação de base images |
| L3 | Sim | Scans contínuos + correlação de CVEs + bloqueios em risco crítico |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Build | Construção de imagem | AppSec Engineer | A cada *build*, com SBOM anexado ao artefacto |
| Operação | Vulnerabilidade detetada em imagem base em uso | AppSec Engineer + SecOps (acionamento do patch) + DevOps / SRE (execução) | Na deteção, com rastreio ao *release* afetado |

---

### US-09 - Rastreabilidade ponta-a-ponta (commit→pipeline→release) {#us-09---rastreabilidade-ponta-a-ponta-commitpipelinerelease}

**Contexto.**  
Sem rastreio, auditoria é impossível - e investigação de incidentes torna-se especulativa.

:::userstory
**História.**  
Como **GRC / Compliance**, quero rastrear commit→pipeline→release, para suportar auditorias e investigação de incidentes.

**Critérios de aceitação (BDD).**
- **Dado** que ocorre um incidente  
  **Quando** a equipa analisa uma release  
  **Então** consegue traçar a origem até ao commit e à execução do pipeline.  
- **Dado** que um auditor pede evidências  
  **Quando** a consulta é executada  
  **Então** o sistema exporta logs correlacionados e verificáveis (sem dados sensíveis).

**Checklist.**
- [ ] IDs de correlação  
- [ ] Logs de pipeline retidos pelo prazo do nível (Política 06 §10)  
- [ ] Export imutável (quando aplicável)  
- [ ] Ligação explícita entre artefactos e execução
:::

**🧾 Artefactos & evidências.**  
Logs de pipelines; dashboards; registos de auditoria; exports (imutáveis quando exigido).

> **Referência:** Os prazos desta história (30 dias, 90 dias, ≥ 1 ano) são os dos logs de pipeline CI/CD e dos relatórios de segurança por execução da [Política 06 §10](/sbd-toe/assets/policies/policy-rastreabilidade#10-prazos-de-retenção-mínimos). O pacote de evidências de validação de cada *release* tem prazo próprio (1, 2 e 3 anos, na mesma tabela) e é arquivado na [US-11 do Cap. 06](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-11---arquivo-central-de-evidências-de-validação).

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Logs básicos armazenados 30 dias |
| L2 | Sim | Retenção 90 dias + correlação commit-build |
| L3 | Sim | Retenção ≥1 ano + exportação imutável + auditoria reforçada |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Incidente | Análise de um *release* na sequência de um incidente | GRC / Compliance | Dentro da retenção: 30 dias (L1), 90 dias (L2), ≥1 ano (L3) |
| Auditoria | Pedido de evidências por auditor | GRC / Compliance | Export correlacionado dentro da retenção do nível |

---

### US-10 - Gestão de exceções (bypass controlado) {#us-10---gestão-de-exceções-bypass-controlado}

**Contexto.**  
Exceções mal geridas tornam-se risco estrutural e normalizam bypass.

:::userstory
**História.**  
Como **GRC / Compliance**, quero exceções registadas, aprovadas e temporárias, para evitar acumulação de dívida e manter governação.

**Critérios de aceitação (BDD).**
- **Dado** que uma exceção é pedida  
  **Quando** é analisada  
  **Então** só é aprovada com prazo, owner e compensações definidas.  
- **Dado** que o prazo expira  
  **Quando** não há renovação formal  
  **Então** a exceção é removida e o pipeline volta ao modo normal de controlo.

**Checklist.**
- [ ] Owner registado  
- [ ] Prazo definido  
- [ ] Aprovação conforme a alçada da Política 05 §6 (em L3 High, CISO)  
- [ ] Registo de compensações  
- [ ] Reversão automática no fim do prazo
:::

**🧾 Artefactos & evidências.**  
Registo de exceções; logs de aprovação; relatórios de revisão; prazos automáticos no sistema de GRC.

**Exceção neste domínio.**
| Campo | Neste domínio |
|---|---|
| Gatilho | Bypass de gate de segurança, ferramenta de validação indisponível, aplicação legada sem suporte, janela de migração de pipeline |
| Mecanismo técnico | Sinal explícito no pipeline, ligado ao ID da exceção: label `bypass-security-gate` (GitHub Actions), `exception.yaml` no MR (GitLab CI), override ligado a Work Item (Azure DevOps); reversão automática na expiração |
| Mitigação compensatória típica | Execução manual da ferramenta pós-merge, revisão AppSec do diff, gate alternativo |
| Evidência | Registo de exceções, logs de aprovação e de execução que mostram a exceção ativa |
| Regras | Alçada (§6), TTL e alerta (§7) e reavaliação (§8) da [Política 05](/sbd-toe/assets/policies/policy-gestao-excecoes); processo em [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco). Critical não é aceitável em L3. |
| Mais restritivo neste domínio | Reversão automática no fim do prazo; uma exceção invisível no pipeline conta como bypass não controlado |

Especificidades: [Exceções e visibilidade](/sbd-toe/sbd-manual/cicd-seguro/addon/controle-excecoes-visibilidade).

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Exceção assinalada no pipeline (label ou ficheiro), com registo de uma linha (dono, prazo de no máximo 90 dias e aprovador da alçada da Política 05 §6) |
| L2 | Sim | Exceção assinalada no pipeline + reversão automática na expiração |
| L3 | Sim | Igual a L2 + revisão frequente + auditoria obrigatória |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Exceção | Pedido de exceção submetido a análise | GRC / Compliance | Aprovação só com prazo, *owner* e compensações, pela alçada e no TTL da Política 05 |
| Exceção | Expiração do prazo sem renovação formal | GRC / Compliance | Reversão automática no fim do prazo |

---

### US-11 - Testes de segurança dinâmicos (DAST) {#us-11---testes-de-segurança-dinâmicos-dast}

**Contexto.**  
Testes estáticos apenas cobrem parcialmente; DAST em staging valida comportamento real.

:::userstory
**História.**  
Como **AppSec Engineer**, quero executar DAST em staging após deployment, para validar vulnerabilidades comportamentais antes de produção.

**Critérios de aceitação (BDD).**
- **Dado** que uma build é promovida a staging  
  **Quando** inicia pipeline DAST  
  **Então** são executadas análises relevantes e os resultados são rastreáveis ao commit/release.  
- **Dado** que, numa aplicação em L2/L3, o DAST encontra falha High ou Critical  
  **Quando** o resultado é disponibilizado  
  **Então** bloqueia promoção a produção até correção validada.

**Checklist.**
- [ ] DAST integrado no pipeline  
- [ ] Credenciais de teste segregadas  
- [ ] Relatório correlacionado com commit  
- [ ] Em L2/L3: bloqueio automático da promoção a produção em High/Critical (Política 19 §3)
:::

**🧾 Artefactos & evidências.**  
Relatórios DAST; logs de execução; evidências de correção; rastreabilidade.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado | DAST manual periódico |
| L2 | Sim | DAST em staging pré-release; High/Critical bloqueiam a promoção a produção (Política 19 §3) |
| L3 | Sim | DAST contínuo + bloqueio automático + revalidação pós-correção |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Staging | Promoção de *build* para *staging* | AppSec Engineer | A cada promoção para *staging* |
| Pré-promoção | Falha High/Critical reportada pelo DAST (L2/L3) | AppSec Engineer | Bloqueio da promoção a produção até correção validada |

---

### US-12 - Métricas e conformidade organizacional {#us-12---métricas-e-conformidade-organizacional}

**Contexto.**  
Sem visibilidade centralizada, risco acumula-se invisível.

:::userstory
**História.**  
Como **Gestão Executiva / CISO**, quero visualizar métricas de CI/CD (cobertura, gates, exceções, bloqueios, MTTR), para decisão informada e ação corretiva.

**Critérios de aceitação (BDD).**
- **Dado** que o pipeline executa  
  **Quando** ocorrem eventos (merge, bloqueio, exceção, promoção)  
  **Então** são registados com timestamp, contexto e atores.  
- **Dado** que a Gestão Executiva consulta o dashboard  
  **Quando** filtra por projeto, período ou risco  
  **Então** o dashboard mostra indicadores acionáveis e auditáveis.

**Checklist.**
- [ ] Eventos centralizados  
- [ ] Dashboard com KPIs (cobertura, MTTR, compliance rate)  
- [ ] Alertas em anomalias  
- [ ] Relatórios periódicos para GRC
:::

**🧾 Artefactos & evidências.**  
Dashboard; logs centralizados; relatórios; alertas; evidência de retenção.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado | Relatórios manuais periódicos |
| L2 | Sim | Dashboard com KPIs principais, atualizado diariamente |
| L3 | Sim | Dashboard quase em tempo real + alertas automáticos |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Operação | Evento no pipeline (*merge*, bloqueio, exceção, promoção) | Gestão Executiva / CISO | Registo com *timestamp*, contexto e atores no momento do evento |
| Auditoria | Consulta ao *dashboard* por projeto, período ou risco | Gestão Executiva / CISO | Atualização diária (L2); quase em tempo real (L3) |

---

### US-13 - Validação de integridade de imagens base {#us-13---validação-de-integridade-de-imagens-base}

**Contexto.**  
Imagens base comprometidas propagam risco a todo o ecossistema.

:::userstory
**História.**  
Como **DevOps / SRE**, quero validar integridade de imagens base (hash/assinatura/drift) e correlacionar com vulnerabilidades, para evitar supply chain comprometido.

**Critérios de aceitação (BDD).**
- **Dado** que uma imagem base é usada  
  **Quando** o pipeline inicia  
  **Então** o identificador esperado é validado contra fonte confiável.  
- **Dado** que surge vulnerabilidade relevante  
  **Quando** afeta imagens em uso  
  **Então** é criado alerta e aberta ação de mitigação rastreável ao release.

**Checklist.**
- [ ] Hash/assinatura de imagens base registado  
- [ ] Validação automática no pull  
- [ ] Rejeição em mismatch (L2/L3)  
- [ ] Correlação contínua com vulnerabilidades
:::

**🧾 Artefactos & evidências.**  
Registos de hashes/assinaturas; logs de validação; relatórios de drift; ações de mitigação.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado | Validação manual periódica |
| L2 | Sim | Validação automática no pull com logs |
| L3 | Sim | Validação + assinatura + alertas automáticos em drift/vulnerabilidade |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI/CD | Arranque do pipeline com imagem base | DevOps / SRE | Validação no *pull*, antes do *build* |
| Operação | Vulnerabilidade relevante que afeta imagens em uso | AppSec Engineer (triagem) + SecOps (acionamento do patch) + DevOps / SRE (execução) | Alerta e ação de mitigação na deteção |

---

## 🆕 User Stories adicionais (riscos de processo do CI/CD moderno) {#-user-stories-adicionais-riscos-de-processo-do-cicd-moderno}

As user stories seguintes tornam explícitas as preocupações de processo que, na prática, mais degradam a segurança quando a automação aumenta: **não-determinismo, confusão sinal/decisão, evidência fraca, fuga de contexto e diluição de responsabilidade**.

---

### US-14 - Reprodutibilidade e determinismo do pipeline {#us-14---reprodutibilidade-e-determinismo-do-pipeline}

**Contexto.**  
Sem reprodutibilidade, não há auditoria nem investigação de incidentes.

:::userstory
**História.**  
Como **DevOps / SRE**, quero que execuções do pipeline sejam reprodutíveis e determinísticas (na medida do possível), para permitir verificação independente e auditoria.

**Critérios de aceitação (BDD).**
- **Dado** que um build é executado  
  **Quando** o mesmo pipeline volta a ser executado sobre o mesmo commit  
  **Então** os resultados são equivalentes, ou as divergências são justificadas e registadas.  
- **Dado** que existem parâmetros/configuração  
  **Quando** o pipeline corre  
  **Então** a configuração efetiva usada é registada como evidência (sem segredos).  

**Checklist.**
- [ ] Definição do pipeline versionada  
- [ ] Dependências e versões relevantes estabilizadas/identificadas  
- [ ] Configuração efetiva registada  
- [ ] Divergências documentadas quando inevitáveis
:::

**🧾 Artefactos & evidências.**  
Execução rastreável (logs + config efetiva); ligação a commit; registos de divergência; artefactos produzidos.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Reprodutibilidade “boa-fé” com logging suficiente |
| L2 | Sim | Reprodutibilidade como requisito; validação periódica |
| L3 | Sim | Reprodutibilidade obrigatória + auditoria reforçada e retenção prolongada |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI/CD | Reexecução do mesmo pipeline sobre o mesmo *commit* | DevOps / SRE | Resultado equivalente, ou divergência justificada e registada |
| CI/CD | Execução com parâmetros ou configuração | DevOps / SRE | Configuração efetiva registada a cada execução |

---

### US-15 - Separação formal entre sinal automático e decisão de promoção {#us-15---separação-formal-entre-sinal-automático-e-decisão-de-promoção}

**Contexto.**  
Um “score verde” não é uma decisão; uma decisão exige owner e evidência.

:::userstory
**História.**  
Como **AppSec Engineer**, quero que qualquer recomendação/score/flag seja formalmente classificada como *sinal*, e que a promoção exija decisão humana explícita, para evitar aprovação implícita.

**Critérios de aceitação (BDD).**
- **Dado** que o pipeline produz sinais (scores/recomendações)  
  **Quando** a promoção é considerada  
  **Então** a decisão é registada com owner humano e evidência associada.  
- **Dado** que alguém tenta promover sem decisão formal  
  **Quando** o pipeline avalia a ação  
  **Então** bloqueia e exige registo nominal de aprovação.
- **Dado** uma aplicação em L2/L3 cuja pipeline promove automaticamente entre ambientes não produtivos  
  **Quando** a promoção é executada  
  **Então** segue critérios determinísticos, versionados e pré-aprovados por uma pessoa identificada, e o registo identifica essa pessoa, o critério aplicado e a evidência avaliada.

**Checklist.**
- [ ] Distinção “sinal” vs “decisão” documentada  
- [ ] Promoção exige aprovação nominal  
- [ ] Registo inclui evidência referenciada  
- [ ] Bloqueio automático a promoções “sem owner”
- [ ] Em L2/L3: promoção automática só para desenvolvimento e, quando os gates passam e o staging não tem dados de produção, para staging (Política 25 §4.1); a promoção a produção exige sempre decisão humana nominal (Política 26 §3), que em apetite AP3 é a aprovação nominal dos critérios
- [ ] Em L2/L3: critérios de promoção automática determinísticos, versionados e pré-aprovados por pessoa identificada; a saída de um modelo probabilístico não é critério; quando um agente executa a promoção, o nível de autonomia está declarado (CIC-011)
:::

**🧾 Artefactos & evidências.**  
Registo de aprovação; evidência associada; logs de bloqueio; política publicada.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Aprovação nominal para produção |
| L2 | Sim | Aprovação nominal + regra de separação de funções |
| L3 | Sim | Aprovação nominal + auditoria reforçada + verificação da integridade do controlo de aprovação |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Promoção | Promoção considerada a partir de sinais (*scores*, recomendações) | AppSec Engineer | Decisão nominal registada antes da promoção |
| Promoção | Tentativa de promoção sem decisão formal | AppSec Engineer | Bloqueio até registo nominal de aprovação |

---

### US-16 - Evidência empírica obrigatória (anti-“relatórios sem execução”) {#us-16---evidência-empírica-obrigatória-anti-relatórios-sem-execução}

**Contexto.**  
Resultados plausíveis não substituem execução real.

:::userstory
**História.**  
Como **GRC / Compliance**, quero que qualquer evidência de controlo em CI/CD seja baseada em execução observável (logs, *exit codes*, artefactos), para impedir conformidade aparente sem validação real.

**Critérios de aceitação (BDD).**
- **Dado** que existe um relatório de validação  
  **Quando** é usado como evidência  
  **Então** contém referência verificável à execução (job/run id, logs, artefactos).  
- **Dado** que não existe execução observável  
  **Quando** alguém tenta registar um resultado como evidência  
  **Então** é rejeitado como “não verificável”.

**Checklist.**
- [ ] Evidência liga a uma execução real  
- [ ] Logs e *exit codes* disponíveis  
- [ ] Artefactos preservados conforme retenção  
- [ ] Rejeição de evidência não verificável
:::

**🧾 Artefactos & evidências.**  
Run IDs; logs; *exit codes*; artefactos; política de evidência.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Evidência mínima por execução |
| L2 | Sim | Evidência obrigatória + retenção reforçada |
| L3 | Sim | Evidência obrigatória + export imutável e auditoria |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Auditoria | Uso de um relatório de validação como evidência | GRC / Compliance | Referência verificável à execução (*run id*, logs, artefactos) no registo |
| Auditoria | Registo de resultado sem execução observável | GRC / Compliance | Rejeição imediata como «não verificável» |

---

### US-17 - Contenção de contexto e higiene de logs/outputs {#us-17---contenção-de-contexto-e-higiene-de-logsoutputs}

**Contexto.**  
O pipeline “vê” tudo - logo, é onde a fuga de contexto é mais provável.

:::userstory
**História.**  
Como **DevOps / SRE**, quero que logs e outputs do pipeline sejam minimizados e higienizados, para impedir exposição de segredos, dados sensíveis ou propriedade intelectual.

**Critérios de aceitação (BDD).**
- **Dado** que o pipeline executa  
  **Quando** gera logs  
  **Então** segredos e identificadores sensíveis são mascarados/redigidos por defeito.  
- **Dado** que é necessário debug  
  **Quando** é ativado temporariamente  
  **Então** exige aprovação, é limitado no tempo e produz evidência de desativação.

**Checklist.**
- [ ] Política de logging publicada  
- [ ] Masking/redação ativa por defeito  
- [ ] Debug temporário controlado e auditável  
- [ ] Revisão periódica de logs e configurações
:::

**🧾 Artefactos & evidências.**  
Configuração de logging; evidência de masking; registos de ativação/desativação de debug; relatórios de revisão.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Masking básico + revisão pontual |
| L2 | Sim | Masking + controlo formal de debug |
| L3 | Sim | Controlo formal + auditoria + retenção e export conforme exigência |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI/CD | Geração de logs pelo pipeline | DevOps / SRE | *Masking*/redação por defeito, a cada execução |
| Operação | Ativação temporária de *debug* | DevOps / SRE | Aprovação prévia, janela limitada no tempo e evidência de desativação |

---

### US-18 - Não-repúdio e ownership de promoções (ações irreversíveis) {#us-18---não-repúdio-e-ownership-de-promoções-ações-irreversíveis}

**Contexto.**  
Se ninguém “assina” a promoção, ninguém responde pelo incidente.

:::userstory
**História.**  
Como **DevOps / SRE**, quero que qualquer promoção para produção tenha owner humano explícito e registo de decisão, para garantir não-repúdio e responsabilização.

> Com apetite AP3 declarado, o *owner* humano da promoção é quem aprovou os critérios ao abrigo dos quais a pipeline promove, como na nota do `CIC-011`; o registo de cada promoção identifica essa pessoa. Uma promoção sem ninguém a quem imputar continua bloqueada ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)).

**Critérios de aceitação (BDD).**
- **Dado** que uma promoção para produção é solicitada  
  **Quando** é executada  
  **Então** existe registo nominal de aprovação e contexto de decisão (evidência referenciada).  
- **Dado** que não existe owner  
  **Quando** alguém tenta promover  
  **Então** o pipeline bloqueia a ação.

**Checklist.**
- [ ] Promoção exige owner humano  
- [ ] Registo nominal e timestamp  
- [ ] Evidência referenciada (runs, artefactos, relatórios)  
- [ ] Bloqueio a promoções sem registo
:::

**🧾 Artefactos & evidências.**  
Registo de aprovação; logs do pipeline; evidência associada; trilho de auditoria.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Aprovação nominal para produção |
| L2 | Sim | Aprovação nominal + separação de funções |
| L3 | Sim | Aprovação nominal + auditoria reforçada e retenção prolongada |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Produção | Promoção para produção executada | DevOps / SRE | Registo nominal e *timestamp* no momento da promoção |
| Produção | Tentativa de promoção sem *owner* humano | DevOps / SRE | Bloqueio imediato da ação |

---

### US-19 - Agentes AI como *principals* na pipeline {#us-19}

**Contexto.**
A US-04 estabelece o padrão para segredos no pipeline: OIDC, TTL curto, sem credenciais *long-lived*. Quando o pipeline passa a ser **operado por agentes AI** — `Claude Code` a criar PRs e accionar *workflows*, `Copilot Workspace` a fazer *merges*, agentes próprios construídos sobre SDKs a executar *deploys* — esses agentes tornam-se **novos *principals* não-humanos** com acesso a recursos sensíveis. O princípio é o mesmo da US-04; o que muda é que o *principal* já não é um *runner* CI tradicional, e os requisitos de auditoria e *scoping* têm de ser ajustados à nova realidade.

:::userstory
**História.**
Como **DevOps / SRE** e **AppSec**, quero que os agentes AI que operam o pipeline recebam credenciais via *workload identity* efémera (OIDC) com *scopes* per-tool e TTL ≤ 1h, e que cada *tool invocation* gere *audit event* estruturado, para garantir auditabilidade, revogabilidade e *least privilege* equivalentes aos runners CI clássicos.

**Critérios de aceitação (BDD).**
- **Dado** que um agente AI vai operar no pipeline em nível A1+
  **Quando** se autentica para invocar uma *tool* (ex.: `gh pr create`, `kubectl apply`, `npm publish`)
  **Então** recebe credenciais via OIDC com `scope` mínimo declarado no *mandate* ([`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)), TTL ≤ 1h, sem reuso de identidade humana
- **Dado** que o agente invoca uma *tool* destrutiva (`destructive`/`external` na *allowlist*)
  **Quando** opera em nível A2+
  **Então** emite *intent event* ([`REQ-AGN-004`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) antes da invocação, e a *tool call* gera *audit event* completo
- **Dado** que o *kill-switch* ([`REQ-AGN-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) é accionado
  **Quando** ocorre revogação de credenciais
  **Então** as credenciais do agente ficam inválidas em segundos e a sessão é terminada
- **Dado** que existe divergência entre `intent` declarado e acção real
  **Quando** a divergência é detectada
  **Então** o sinal aterra como incidente IR (Cap. 12) e o *mandate* é revisto

**Checklist.**
- [ ] Identidade *workload* dedicada por agente e por ambiente (sem reuso de credenciais humanas nem cross-env)
- [ ] *Scopes* declarados no *mandate* aplicados na infra (não apenas no documento) — ex.: `gh:pr:write` mas não `gh:repo:delete`
- [ ] TTL das credenciais ≤ 1h; sem chaves *long-lived* (cross-link com US-04)
- [ ] *Audit event* por *tool invocation* com `timestamp`, `agent_id`, `session_id`, `mandate_ref`, `autonomy_level`, `tool`, `tool_version`, `args` (PII redactada), `intent_event_ref`, `outcome`, `external_effect`
- [ ] *Kill-switch* operacional: revogação de credenciais + terminação de runtime + isolamento de namespace + alerta on-call
- [ ] *Kill-switch* exercitado em sandbox/staging com cadência conforme nível de autonomia (trimestral A3, mensal A4)
- [ ] *Secret scanning* + *diff review* sobre *skill files* / *agent files* / *rules* que dirigem o agente (cross-link Política 15 §2)

:::

**🧾 Artefactos & evidências.**
- Configuração OIDC / *workload identity* (IaC) por agente e ambiente
- Registo de `mandate_ref` em audit *trail* de cada *tool invocation*
- *Logs* estruturados de *intent events* + *tool invocation audit events*
- *Log* do exercício do *kill-switch* (timestamp + cronómetro + outcome)
- Evidência de *secret scanning* sobre prompts/skills (cross-link Política 15)

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | OIDC obrigatório; A2+ em produção não, salvo apetite AP2/AP3 declarado com a sua preparação (Política 38 §8) |
| L2 | Sim | OIDC + audit completo + *intent events* em A2+; *kill-switch* exercitado trimestralmente em A3 |
| L3 | Sim | OIDC + audit completo + *intent events* em A2+ + *kill-switch* exercitado mensalmente em A4; revisão independente do AppSec Engineer |

A história aplica-se às aplicações com agentes AI em grau A1 ou superior na pipeline.

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Onboarding do agente | Activação do *mandate* (Política 38) | DevOps / SRE + AppSec Engineer | Antes do primeiro *tool call* |
| Operação | Cada *tool invocation* | Agente (com audit automático) | *Real-time* |
| Revisão periódica | `review_cadence` do *mandate* | AppSec Engineer | Conforme cadência |

> **Referência:** Num agente, a autorização de uma ação irreversível segue o nível de autonomia do *mandate*, e não os níveis L1–L3 da [11-US-16](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-16---separação-entre-ação-automática-e-autorização-irreversível): por ação destrutiva em A2, pós-facto e dentro do *scope* acordado em A3, e pelo *mandate* em A4 ([níveis A0–A4](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#niveis-autonomia)). O princípio de separar a ação automática da autorização humana registada é o mesmo da 11-US-16, da [07-US-18](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-18---não-repúdio-e-ownership-de-promoções-ações-irreversíveis) e da [12-US-18](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-18---governação-de-automação-soar-e-kill-switch-de-alertas). O nível de autonomia rege as ações do agente dentro do *mandate*; não substitui as aprovações de release e de deploy em produção das Políticas 26 §4.1 e 25 §4: um agente não aprova o *go* nem o *deploy* em produção.

**Ligações úteis.**
- 🔗 [Catálogo `REQ-AGN-*` (Cap. 02)](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)
- 🔗 [`ARC-015` — agente como *principal* (Cap. 04)](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015)
- 🔗 [US-04 — Gestão de segredos (padrão herdado)](#us-04---gestão-de-segredos)
- 🔗 [Política 18 — Gestão de Segredos (anexo agentes)](/sbd-toe/assets/policies/policy-gestao-segredos)
- 🔗 [Política 38 — Mandates de Agentes AI](/sbd-toe/assets/policies/policy-mandates-agentes)

---

### US-20 - Identidade empresarial no SCM e assinatura de commits/tags {#us-20}

**Contexto.** Quem escreve no repositório tem de ser identificável, autorizado e não-repudiável. O `CIC-001` exige pipelines como código sujeitos a revisão e o `CIC-002` restringe os *triggers* a fontes autorizadas (*branches* protegidas, *tags* assinadas, *merges* aprovados). Sem acesso de escrita granular ancorado em identidade empresarial (SSO/RBAC) e sem assinatura criptográfica de *commits*/*tags*, a proteção de *branch* da US-01 protege o fluxo mas não garante **quem** o originou — e a autorização de *trigger* por *tag* perde valor se a *tag* não for verificável.  

:::userstory
**História.**   
Como **DevOps / SRE** e **AppSec Engineer**, quero que o acesso de escrita ao SCM seja granular por *branch*/projeto através de identidade empresarial (SSO/RBAC) e que aplicações L3 exijam assinatura verificada das *tags* de release (e, recomendada, dos *commits*), para garantir autorização mínima e não-repúdio na origem do pipeline.  

**Critérios de aceitação (BDD).**  
- **Dado** que um colaborador necessita de escrever num *branch* protegido  
  **Quando** o acesso é concedido  
  **Então** é mediado por SSO/RBAC com âmbito mínimo por *branch*/projeto, sem contas partilhadas nem permissões herdadas em excesso.  
- **Dado** que uma aplicação é L3  
  **Quando** uma *tag* de release entra no fluxo de promoção  
  **Então** a assinatura é verificada e, em falha, o *trigger* é recusado e registado.  
- **Dado** que, numa aplicação L3, um *trigger* é desencadeado por uma *tag*  
  **Quando** a *tag* não está assinada por identidade autorizada  
  **Então** a execução é bloqueada como fonte não confiável.  

**Checklist.**  
- [ ] Acesso de escrita granular por *branch*/projeto via SSO/RBAC  
- [ ] Sem contas partilhadas nem *tokens* pessoais *long-lived* para escrita  
- [ ] Em L3: assinatura das *tags* de release verificada; assinatura de *commits* recomendada  
- [ ] Em L3: falha de assinatura recusa o *trigger* e gera registo  

:::

**🧾 Artefactos & evidências.** Matriz de RBAC do SCM; configuração SSO; política de *branch protection*; registos de verificação de assinatura; logs de *triggers* recusados.  

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Identidade empresarial no SCM; RBAC básico por projeto |
| L2 | Sim | RBAC granular por *branch*; assinatura de *tags* recomendada |
| L3 | Sim | RBAC granular + assinatura das *tags* de release obrigatória e verificada no pipeline; assinatura de *commits* recomendada (`07/addon/00`, gestão segura do código-fonte) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Onboarding/offboarding | Concessão ou revogação de acesso ao SCM | DevOps / SRE + AppSec Engineer | Na alteração de acesso |
| Promoção | Cada *trigger* por *commit*/*tag* | Pipeline (verificação automática) | *Real-time* |
| Revisão periódica | Auditoria periódica de acessos | GRC / Compliance | Semestral |

**Ligações úteis.**  
- 🔗 [Catálogo `CIC-001`/`CIC-002` (Cap. 07)](/sbd-toe/sbd-manual/cicd-seguro/addon/catalogo-requisitos-cicd)  
- 🔗 [Design Seguro dos Pipelines](/sbd-toe/sbd-manual/cicd-seguro/addon/design-seguro-pipelines)  
- 🔗 [US-01 — Gestão segura de código fonte](#us-01---gestão-segura-de-código-fonte)

---

### US-21 - Separação CI/CD, build/test/deploy e templates versionados {#us-21}

**Contexto.** Cada fase do pipeline tem privilégios próprios, e cruzá-los abre caminho ao escalonamento. O `CIC-008` exige *jobs* distintos para *build*, *test* e *deploy*, sem permissões cruzadas e com âmbito de credenciais por *stage*. O checklist acrescenta a separação funcional entre **CI** e **CD** e a reutilização de **templates de pipeline versionados**. A US-02 garante o pipeline como código versionado, mas não impõe a fronteira de privilégios entre fases — um *job* de *test* com credenciais de *deploy* anula a separação na prática.  

:::userstory
**História.**   
Como **DevOps / SRE**, quero pipelines com CI e CD separados por função, fases *build*/*test*/*deploy* em *jobs* distintos sem permissões cruzadas, e *templates* reutilizáveis versionados, para limitar o *blast radius* de cada fase e tornar a configuração efetiva auditável.  

**Critérios de aceitação (BDD).**  
- **Dado** que um *job* de *build* ou *test* é executado  
  **Quando** requer credenciais  
  **Então** recebe apenas o âmbito da sua fase, sem acesso a credenciais de *deploy*/produção.  
- **Dado** que o pipeline reutiliza lógica comum  
  **Quando** essa lógica é alterada  
  **Então** vive num *template* versionado sob PR, e a configuração efetiva da execução é registada como evidência.  
- **Dado** que existe uma fase de promoção (CD)  
  **Quando** é acionada  
  **Então** está separada do fluxo de integração (CI) por função e identidade, sem permissões herdadas entre ambos.  

**Checklist.**  
- [ ] CI e CD separados por função e identidade  
- [ ] *Jobs* distintos para *build*, *test* e *deploy*  
- [ ] Âmbito de credenciais por *stage* documentado e *enforced*  
- [ ] *Templates* de pipeline reutilizáveis e versionados sob PR  

:::

**🧾 Artefactos & evidências.** Definição do pipeline com *stages* separados; *templates* versionados; matriz de credenciais por *stage*; registo da configuração efetiva; logs de execução por fase.  

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado | Fases logicamente distintas; *templates* versionados (`CIC-008` obrigatório desde L2) |
| L2 | Sim | CI/CD separados + âmbito de credenciais por *stage* |
| L3 | Sim | Separação reforçada com identidades dedicadas por *stage* e ausência verificada de permissões cruzadas |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Criação/refactor | Alteração da estrutura do pipeline | DevOps / SRE | No PR |
| Revisão por alteração | Alteração de *templates* ou credenciais de *stage* | AppSec Engineer + DevOps / SRE | No PR |
| Auditoria | Revisão periódica de permissões por *stage* | GRC / Compliance | Semestral |

**Ligações úteis.**  
- 🔗 [Catálogo `CIC-008` (Cap. 07)](/sbd-toe/sbd-manual/cicd-seguro/addon/catalogo-requisitos-cicd)  
- 🔗 [Design Seguro dos Pipelines](/sbd-toe/sbd-manual/cicd-seguro/addon/design-seguro-pipelines)  
- 🔗 [US-02 — Design seguro dos pipelines](#us-02---design-seguro-dos-pipelines-versionamento-determinismo-e-revisão)

---

### US-22 - Proteção contra escalonamento de privilégios em runners {#us-22}

**Contexto.** Um *job* com acesso ao Docker socket tem controlo efetivo do *host*. O `CIC-010` (L3) exige isolamento forte de *runners* — *containers* efémeros ou VMs descartáveis — **sem acesso ao Docker socket** por *jobs* não privilegiados, sem capacidades de escalonamento de privilégios e com logs de tentativas bloqueadas. A US-05 (isolamento de *runners*) cobre efemeridade e segmentação, mas não explicita a interdição de *privesc* nem a evidência de bloqueio, que o checklist trata como controlo próprio.  

:::userstory
**História.**   
Como **DevOps / SRE**, quero que os *runners* não exponham o Docker socket a *jobs* não privilegiados nem permitam escalonamento de privilégios, com registo das tentativas bloqueadas, para impedir comprometimento do *host* a partir de um *job* do pipeline.  

**Critérios de aceitação (BDD).**  
- **Dado** que um *job* não privilegiado é executado num *runner* de uma aplicação L3  
  **Quando** tenta aceder ao Docker socket ou a capacidades privilegiadas  
  **Então** o acesso é negado e a tentativa é registada.  
- **Dado** que uma aplicação é L3  
  **Quando** o *runner* é provisionado  
  **Então** corre em isolamento forte (*container* efémero ou VM descartável) sem capacidades de *privesc*.  
- **Dado** que ocorre uma tentativa de escalonamento  
  **Quando** é detetada  
  **Então** gera evidência auditável e alerta para resposta.  

**Checklist.**  
- [ ] Sem acesso ao Docker socket por *jobs* não privilegiados (L3; recomendado em L2)  
- [ ] Sem capacidades de escalonamento de privilégios nos *runners*  
- [ ] Isolamento forte (efémero/descartável) em L3  
- [ ] Logs de tentativas bloqueadas disponíveis  

:::

**🧾 Artefactos & evidências.** Configuração de *runners* (sem socket exposto); políticas de capacidades/`securityContext`; logs de tentativas bloqueadas; evidência de efemeridade.  

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado | *Hardening* base; sem privilégios desnecessários |
| L2 | Sim | *Runners* segregados (`CIC-006`); socket não exposto a *jobs* não privilegiados recomendado |
| L3 | Sim | Isolamento forte (efémero/descartável) + interdição de *privesc* + logs de bloqueio verificados (`CIC-010`) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Provisionamento | Criação/alteração de *runners* | DevOps / SRE | No PR de infra |
| Operação | Tentativa de acesso privilegiado | *Runner* (deteção automática) | *Real-time* |
| Revisão periódica | Auditoria de configuração de *runners* | AppSec Engineer | Semestral |

**Ligações úteis.**  
- 🔗 [Catálogo `CIC-006`/`CIC-010` (Cap. 07)](/sbd-toe/sbd-manual/cicd-seguro/addon/catalogo-requisitos-cicd)  
- 🔗 [Isolamento e Proteção de Runners](/sbd-toe/sbd-manual/cicd-seguro/addon/isolamento-runners)  
- 🔗 [US-05 — Isolamento de runners](#us-05---isolamento-de-runners)

---

### US-23 - Custódia de artefactos, visibilidade de exceção e integrações externas {#us-23}

**Contexto.** Os artefactos guardados, os canais por onde transitam e os sistemas ligados ao pipeline fazem parte da superfície de ataque. Três prescrições convergem na fronteira do pipeline: o `CIC-007` exige armazenamento e transporte seguros de artefactos com proveniência verificável e deteção de manipulação; o checklist exige que as **exceções** a controlos sejam **sinalizadas visivelmente** no pipeline (não apenas registadas — US-10); e o `intro` trata qualquer sistema externo (scanners, *registries*, serviços) como **dependência de supply chain** e potencial canal de exfiltração. A US-06 cobre assinatura/proveniência, mas não a custódia segura nem a integração externa minimizada.  

:::userstory
**História.**   
Como **DevOps / SRE** e **AppSec Engineer**, quero artefactos armazenados e transportados de forma segura com deteção de manipulação, exceções sinalizadas visivelmente no pipeline, e integrações externas tratadas como dependências de supply chain com contexto minimizado, para preservar integridade na cadeia de entrega e impedir exfiltração silenciosa.  

**Critérios de aceitação (BDD).**  
- **Dado** que um artefacto assinado é armazenado ou transportado  
  **Quando** é consumido a jusante  
  **Então** a integridade é verificada e a manipulação é detetada antes da promoção.  
- **Dado** que um *gate* é alvo de exceção (bypass)  
  **Quando** o pipeline executa  
  **Então** a exceção é sinalizada de forma visível na execução, além de registada formalmente.  
- **Dado** que o pipeline integra um serviço externo  
  **Quando** é configurado  
  **Então** é tratado como dependência (proveniência/confiança avaliada) e recebe apenas o contexto mínimo necessário.  

**Checklist.**  
- [ ] Armazenamento/transporte de artefactos seguros com deteção de manipulação  
- [ ] Verificação de integridade/proveniência antes da promoção  
- [ ] Exceções a *gates* sinalizadas visivelmente na execução do pipeline  
- [ ] Integrações externas tratadas como dependências com contexto mínimo  

:::

**🧾 Artefactos & evidências.** Configuração de *artifact store* (controlo de acesso/transporte); registos de verificação de integridade; sinalização de exceção nos logs/UI da execução; inventário de integrações externas e respetivo âmbito de contexto.  

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Armazenamento controlado; exceção registada |
| L2 | Sim | Transporte seguro + deteção de manipulação + exceção sinalizada na execução |
| L3 | Sim | Custódia reforçada + verificação obrigatória downstream + integrações externas auditadas e contexto minimizado |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Build/Promoção | Produção e consumo de artefactos | DevOps / SRE | A cada promoção |
| Operação | Registo/aplicação de exceção a *gate* | AppSec Engineer + GRC / Compliance | No pedido de exceção |
| Integração | Adição/alteração de serviço externo | DevOps / SRE + AppSec Engineer | No PR de integração |

**Ligações úteis.**  
- 🔗 [Catálogo `CIC-007` (Cap. 07)](/sbd-toe/sbd-manual/cicd-seguro/addon/catalogo-requisitos-cicd)  
- 🔗 [Integridade e Proveniência de Artefactos](/sbd-toe/sbd-manual/cicd-seguro/addon/integridade-proveniencia)  
- 🔗 [Excepções e Visibilidade em CI/CD](/sbd-toe/sbd-manual/cicd-seguro/addon/controle-excecoes-visibilidade)  
- 🔗 [US-06 — Assinatura e proveniência](#us-06---assinatura-e-proveniência)  
- 🔗 [US-10 — Gestão de exceções (bypass controlado)](#us-10---gestão-de-exceções-bypass-controlado)

---

### US-24 - Agente que altera o pipeline ou os próprios *guardrails* {#us-24}

**Contexto.** Um agente com permissão para mudar o pipeline pode mudar os gates que o verificam e, por essa via, dar-se a si próprio mais autonomia. O pipeline, a configuração dos gates, as regras de política como código, os ficheiros de agente e de *skills*, a `tools_allowlist` e os mandatos são os critérios e os *guardrails* ao abrigo dos quais os agentes trabalham. O `CIC-001` pede o pipeline como código; a [Política 15 §2](/sbd-toe/assets/policies/policy-revisao-codigo#2-âmbito-e-obrigatoriedade) pede revisão das alterações ao pipeline, aos ficheiros de agente e à `tools_allowlist`. Estas alterações são classe sensível do apetite: ficam sempre com revisão humana, em qualquer grau, e um agente nunca aprova alterações aos seus próprios critérios, gates, pipeline, mandato ou *guardrails* ([invariante 7](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-invariantes)). Um agente pode propor estas alterações, mas não as aplica sozinho.

:::userstory
**História.**
Como **DevOps / SRE**, com o **AppSec Engineer**, quero que qualquer alteração de um agente ao pipeline, aos gates, às regras de política, aos ficheiros de agente, à `tools_allowlist` ou aos mandatos passe por revisão humana independente e nunca seja aplicada pelo próprio agente, para que nenhum agente consiga alargar a sua própria autonomia.

**Critérios de aceitação (BDD).**
- **Dado** um PR de um agente que altera a definição do pipeline, a configuração de um gate, uma regra de política como código, um ficheiro de agente ou de *skills*, a `tools_allowlist` ou um mandato
  **Quando** é submetido
  **Então** exige revisão humana de um dono designado desses caminhos, distinto do agente e do seu *owner*, seja qual for o apetite declarado
- **Dado** a identidade de um agente
  **Quando** tenta escrever directamente nesses caminhos, ou alterar a configuração dos gates fora do repositório
  **Então** não tem permissão, e a tentativa fica registada
- **Dado** uma alteração aos gates ou às regras aplicada sem essa revisão
  **Quando** é detectada (comparação da configuração em vigor com a versionada)
  **Então** é tratada como incidente de agente (Política 16 §11.4) e a aplicação volta a apetite AP1 até a configuração ser reposta

**Checklist.**
- [ ] Caminhos do pipeline, dos gates, das regras, dos ficheiros de agente, da `tools_allowlist` e dos mandatos com donos designados (por exemplo, *code owners*)
- [ ] A identidade dos agentes não escreve nesses caminhos nem na configuração dos gates
- [ ] Revisão humana independente do agente e do seu *owner*
- [ ] Configuração dos gates em vigor comparada com a versionada; desvio tratado como incidente
- [ ] Alterações ao mandato aprovadas como a Política 38 pede

:::

**Artefactos & evidências.** Ficheiro de donos dos caminhos protegidos; permissões da identidade dos agentes; PRs com a revisão do dono designado; registo da comparação da configuração dos gates; registo de incidentes de agente.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Quando um agente pode alterar estes caminhos: revisão humana e identidade do agente sem permissão de escrita directa |
| L2 | Sim | Igual a L1 + donos designados por caminho + comparação periódica da configuração dos gates |
| L3 | Sim | Igual a L2 + revisão com AppSec + comparação contínua no pipeline |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Build | Agente propõe alteração ao pipeline, aos gates ou aos *guardrails* | DevOps / SRE + AppSec Engineer | Antes do *merge* |
| Operação | Desvio entre a configuração dos gates em vigor e a versionada | DevOps / SRE | Tratamento como incidente |

**Ligações úteis.**
- 🔗 [Catálogo `CIC-001` (Cap. 07)](/sbd-toe/sbd-manual/cicd-seguro/addon/catalogo-requisitos-cicd)
- 🔗 [US-19 — Agentes AI como principals na pipeline](#us-19)
- 🔗 [Política 38 — Mandatos de agentes](/sbd-toe/assets/policies/policy-mandates-agentes)

---

## 📦 Artefactos esperados {#-artefactos-esperados}

Cada prática deixa pegadas técnicas. Sem elas, não há prova de conformidade:

| Artefacto / Evidência                              | Dono                         | Observações |
|---------------------------------------------------|------------------------------|------------|
| `ci-pipeline.yml`                                 | Developer                   | Versionado via PR (US-01, US-02) |
| Registo de configuração efetiva (sem segredos)     | DevOps / SRE                 | Suporta reprodutibilidade (US-02, US-14) |
| Regras de gates/thresholds publicadas              | AppSec Engineer             | Separação sinal/decisão (US-07, US-15) |
| Logs + *exit codes* + artefactos de execução       | DevOps / SRE                 | Evidência empírica (US-03, US-16) |
| Assinaturas + proveniência                         | DevOps / SRE                 | Verificação antes de promoção (US-06) |
| Relatórios de validadores (SAST, secrets, etc.)    | Developer / AppSec Engineer| Sempre ligados a execução real (US-03, US-16) |
| SBOM por build                                     | AppSec Engineer             | Anexado ao artefacto (US-08) |
| Registo de exceções (TTL, compensações, approvals) | GRC / Compliance             | Governação de bypass (US-10) |
| Logs correlacionados commit→pipeline→release        | DevOps / SRE                 | Rastreabilidade auditável (US-09) |
| Política e evidência de higiene de logs            | DevOps / SRE                 | Minimização de contexto (US-17) |
| Registos nominais de promoção/deploy               | DevOps / SRE                 | Não-repúdio (US-18) |
| Dashboard de métricas e eventos                     | Gestão Executiva / CISO      | Visibilidade organizacional (US-12) |

---

## ⚖️ Matriz de proporcionalidade L1–L3 {#️-matriz-de-proporcionalidade-l1l3}

Nem todas as apps exigem o mesmo nível de rigor.  
A matriz assegura que o esforço é proporcional ao risco **sem nunca comprometer**: decisão humana, evidência empírica e rastreabilidade.

| Categoria           | L1 (baixo)                        | L2 (médio)                                 | L3 (crítico) |
|--------------------|-----------------------------------|--------------------------------------------|--------------|
| Branches/PR         | 1 reviewer + build check          | Reviewer + validação de segurança           | ≥2 reviewers + code owners; AppSec nas classes sensíveis e nas alterações ao pipeline (Política 15 §2) |
| Determinismo        | Logging suficiente                 | Reprodutibilidade como requisito            | Reprodutibilidade + auditoria reforçada |
| Sinal vs decisão    | Aprovação nominal para produção    | Aprovação nominal + separação de funções    | Aprovação nominal + controlo reforçado + auditoria |
| Evidência empírica  | Logs básicos + artefactos chave    | Logs + *exit codes* + retenção reforçada    | Evidência completa + export imutável (quando exigido) |
| Scanners            | SAST + SCA + secrets + SBOM (+ imagens, se existirem) | + IaC                                        | + cobertura alargada; bloqueio Medium+ (Política 17 §4.1) |
| Segredos            | Masking + armazenamento seguro; OIDC/workload identity recomendado | OIDC/workload identity obrigatório onde a plataforma o suporta (caso contrário, segredo de vida curta com rotação) + TTL controlado | OIDC/workload identity obrigatório + TTL curto + rotação frequente |
| Runners             | Partilhados com hardening          | Segregados por projeto                       | Efémeros + segmentação de rede + destruição automática |
| Artefactos          | Hash verificado antes da promoção + rejeição em falha; assinatura recomendada | Assinatura + verificação obrigatória        | Bloqueio automático em falha + proveniência reforçada |
| Exceções            | Registo simples, pela alçada da Política 05 §6 | Alçada e TTL da Política 05 (§6–§7)           | Alçada e TTL da Política 05 (§6–§7) + revisão frequente + auditoria |
| Rastreabilidade     | Logs 30 dias                       | Logs 90 dias + correlação commit-build        | ≥1 ano + export imutável + dashboards |
| DAST                | Manual periódico                   | Em staging pré-release + bloqueio High/Critical | Contínuo + bloqueio automático |
| Métricas            | Relatórios manuais                 | Dashboard diário                              | Quase tempo real + alertas |
| Agentes como *principals* (US-19) | OIDC; A2+ em produção só com apetite AP2/AP3 declarado e preparado | + audit completo e *intent events* em A2+; *kill-switch* exercitado em A3 | + *kill-switch* exercitado em A4; revisão independente do AppSec Engineer |
| Identidade e assinatura no SCM (US-20) | Identidade empresarial; RBAC básico | RBAC por *branch*; assinatura de *tags* recomendada | Assinatura das *tags* de release verificada no pipeline; *commits* assinados recomendados |
| Separação de fases (US-21) | Fases distintas; *templates* versionados | CI/CD separados; credenciais por *stage* | Identidades dedicadas por *stage* |
| Privilégios em runners (US-22) | *Hardening* base | *Runners* segregados; socket não exposto recomendado | Isolamento forte; interdição de *privesc* e Docker socket |
| Custódia de artefactos e integrações (US-23) | Armazenamento controlado; exceção registada | Transporte seguro; deteção de manipulação; exceção sinalizada | Custódia reforçada; verificação downstream; integrações auditadas |
| Agente e *guardrails* (US-24) | Revisão humana; agente sem escrita directa | + donos por caminho; comparação periódica dos gates | + AppSec; comparação contínua |

---

## 🏁 Recomendações finais {#-recomendações-finais}

A segurança de pipelines não é opcional: é o **mecanismo de confiança** de toda a entrega contínua.

- **Versiona e revê o pipeline como código** - e exige determinismo suficiente para auditoria.  
- **Define gates binários e governáveis** - e nunca confundas sinais automáticos com decisões.  
- **Exige evidência empírica** - logs, *exit codes* e artefactos, não apenas relatórios.  
- **Protege segredos e minimiza contexto** - o pipeline é um ponto privilegiado de exfiltração.  
- **Atribui ownership às ações irreversíveis** - promoções sem owner são um risco estrutural.  
- **Controla exceções com TTL e compensações** - bypass só existe quando é governado.

Um CI/CD seguro é o garante silencioso de que tudo o que chega a produção é **íntegro, verificável, rastreável e assumido por responsáveis reais**.
