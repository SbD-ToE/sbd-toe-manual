---
id: aplicacao-lifecycle
title: Como Fazer
description: Integração prática das práticas de monitorização e resposta no ciclo de vida seguro
tags: [tipo:aplicacao, ciclo-vida, monitorizacao, deteccao, operacoes, incidentes]
genia: us-format-normalization
---

# Aplicação de Monitorização & Operações no Ciclo de Vida

## 🧭 Quando aplicar {#-quando-aplicar}

A monitorização e a operação segura acompanham todas as fases do ciclo de vida: desde a primeira linha de código até à revisão de auditoria, a aplicação tem de gerar visibilidade, suportar a deteção e permitir uma resposta coordenada.  

A tabela seguinte mostra os momentos em que cada controlo deve ser aplicado e a forma de o evidenciar:

| Fase / Evento | Ação esperada | Evidência |
|---------------|---------------|-----------|
| Desenvolvimento | Instrumentação de código com métricas e logs | Código + logs de dev |
| QA/Staging | Validação de geração de eventos e alertas | Relatórios QA |
| Deploy | Configuração de pipelines de logging e métricas | Logs centralizados |
| Produção | Monitorização contínua + alertas | Dashboards + alertas |
| Incidente | Execução de playbooks IRP | Relatórios de resposta |
| Auditoria | Revisão de métricas (MTTD/MTTR) | Relatórios GRC |

---

## 👥 Quem executa cada ação {#-quem-executa-cada-ação}

A monitorização e as operações seguras exigem responsabilidades bem distribuídas: ter logs não chega se ninguém responde pela sua criação, pela sua validação e pela reação aos eventos, e por isso cada papel assume uma função clara.  

| Papel | Responsabilidade |
|-------|------------------|
| **Developer** | Expor métricas e logs estruturados |
| **QA** | Validar geração de eventos e thresholds |
| **AppSec Engineer** | Definir eventos críticos e monitorizar alertas |
| **DevOps / SRE** | Configurar pipelines e dashboards |
| **Operações (Ops)** | Analisar alertas e executar playbooks |
| **GRC / Compliance** | Rever métricas e garantir conformidade |

---

## 📖 User Stories Reutilizáveis {#-user-stories-reutilizáveis}

As histórias de utilizador seguintes traduzem os princípios do capítulo em práticas concretas, a partir de situações reais de risco e das medidas que garantem visibilidade, deteção e resposta.

### US-01 - Logging estruturado e centralizado {#us-01---logging-estruturado-e-centralizado}

O primeiro passo para uma operação segura é **garantir visibilidade**.  
Sem logs consistentes e centralizados, qualquer investigação começa às cegas.  

**Contexto.** Quando os logs estão dispersos e não seguem um formato comum, a deteção e a investigação de incidentes demoram mais e falham correlações.  

:::userstory
**História.**   
Como **Developer**, quero **gerar logs estruturados e centralizados**, para **assegurar visibilidade completa em incidentes**.  

**Critérios de aceitação (BDD).**  
- **Dado** código em execução  
  **Quando** ocorre evento relevante  
  **Então** é registado em formato estruturado e enviado ao log central  

**Checklist.**  
- [ ] Logs em formato JSON/ECS  
- [ ] Pipeline de centralização configurado  
- [ ] Retenção conforme política  
- [ ] Eventos do catálogo de eventos críticos ([US-02](#us-02---definição-de-eventos-e-métricas-críticas), OPS-002) emitidos com os atributos mínimos (LOG-002; Política 29 §3.2 e §4); `event.action` e `trace.id` obrigatórios em L2/L3  

:::

**Artefactos & evidências.** Logs centralizados.  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Estruturado, persistido fora da instância (`OPS-001`) |
| L2    | Sim | Estruturado + centralizado (SIEM ou sistema central equivalente, `OPS-004`) |
| L3    | Sim | Estruturado + correlação no SIEM (`OPS-008`) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Desenvolvimento/Deploy | Execução de código | Dev + DevOps | Contínuo |

**Ligações úteis.** [Deploy Seguro](/sbd-toe/sbd-manual/deploy-seguro/intro)  

---

### US-02 - Definição de eventos e métricas críticas {#us-02---definição-de-eventos-e-métricas-críticas}

Visibilidade sem contexto gera apenas ruído.  
É fundamental decidir **o que merece ser observado** e quais eventos devem acionar alertas.  

**Contexto.** Os alertas só refletem os riscos reais da aplicação se os eventos e as métricas críticas estiverem definidos à partida.  

:::userstory
**História.**   
Como **AppSec Engineer**, quero **definir eventos e métricas críticas de segurança**, para **assegurar que a monitorização cobre riscos relevantes**.  

**Critérios de aceitação (BDD).**  
- **Dado** uma ficha de solução ou um threat model aprovado  
  **Quando** o AppSec Engineer define, com SecOps e DevOps / SRE, os eventos e métricas críticas  
  **Então** o catálogo de eventos críticos é aprovado (recomendado: antes da implementação), e dashboards e alertas refletem riscos reais  
- **Dado** uma release significativa  
  **Quando** o catálogo é revisto  
  **Então** os eventos novos ou alterados ficam no catálogo, com evidência de que são gerados e retidos (OPS-002)  

**Checklist.**  
- [ ] Catálogo de eventos críticos aprovado pelo AppSec Engineer (Política 30 §3); recomendado: antes da implementação  
- [ ] Catálogo revisto em cada release significativa (OPS-002)  
- [ ] Dashboards configurados  
- [ ] Alertas testados  

:::

**Artefactos & evidências.** Lista de eventos + dashboards.  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Catálogo de eventos críticos definido, verificado e revisto por release significativa |
| L2    | Sim | Catálogo definido e verificado, revisto por release significativa |
| L3    | Sim | Definição completa + revisão trimestral |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Design | Ficha de solução ou threat model aprovado, antes da implementação | AppSec Engineer (aprova) + SecOps + DevOps / SRE | Antes da implementação (recomendado) |
| Operação | Release significativa | AppSec Engineer | Por release significativa (L1 e L2); por release significativa e trimestral (L3) |

**Ligações úteis.** [Monitorização & Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

### US-03 - Alertas com SLAs definidos {#us-03---alertas-com-slas-definidos}

Um alerta sem prazo de resposta é apenas ruído.  
Para que a monitorização tenha impacto, é preciso ligar cada alerta a um **compromisso temporal**.  

**Contexto.** Um alerta crítico sem SLA associado não tem prazo nem responsável pela resposta.  

:::userstory
**História.**   
Como **Ops**, quero **configurar alertas críticos com SLAs definidos**, para **assegurar resposta atempada a incidentes**.  

**Critérios de aceitação (BDD).**  
- **Dado** alerta crítico  
  **Quando** SLA é excedido  
  **Então** incidente é escalado automaticamente (L2 e L3, Política 31 §5)  

**Checklist.**  
- [ ] Alertas classificados por severidade, em todos os níveis (Política 31 §3)  
- [ ] SLAs documentados: os da Política 31 §3, com on-call, em L2 e L3; em L1, o SLA definido pela equipa, em horário laboral  
- [ ] Alertas configurados  
- [ ] Escalonamento testado (L2 e L3)  

:::

**Artefactos & evidências.** Configuração de alertas + relatórios SLA.  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Alertas classificados por severidade (Política 31 §3); SLA definido pela equipa, em horário laboral |
| L2    | Sim | SLAs da Política 31 §3 + on-call (`OPS-006`) + escalonamento automático por SLA excedido (Política 31 §5) |
| L3    | Sim | Como em L2 |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Release | Pré go-live: alertas críticos configurados e escalonamento testado | SecOps + DevOps / SRE | Antes do go-live (obrigatório em L2 e L3; recomendado em L1; Política 28 §2 e §5) |
| Produção | Incidente crítico | Ops + AppSec | Conforme SLA |

**Ligações úteis.** [Alertas e Eventos Críticos](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/alertas-eventos-criticos)

---

### US-04 - Integração com processos de resposta a incidentes {#us-04---integração-com-processos-de-resposta-a-incidentes}

A deteção só cria valor quando conduz a uma resposta.  
Alertas isolados não resolvem nada: precisam de estar ligados a **playbooks claros e testados**.  

**Contexto.** Um alerta que não está ligado ao processo de resposta a incidentes (IRP) não conduz a nenhuma ação coordenada.  

:::userstory
**História.**   
Como **Ops**, quero **integrar alertas com playbooks de resposta a incidentes**, para **assegurar ação rápida e coordenada**.  

**Critérios de aceitação (BDD).**  
- **Dado** alerta de segurança  
  **Quando** é confirmado  
  **Então** playbook associado é executado  

**Checklist.**  
- [ ] Runbook ligado a cada alerta antes da ativação: obrigatório em L2/L3, recomendado em L1 (Política 31 §4)  
- [ ] Playbooks definidos  
- [ ] Integração com SIEM/SOAR  
- [ ] Execução validada  

:::

**Artefactos & evidências.** Playbooks + logs SOAR.  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Recomendado | Resposta manual; o plano de resposta a incidentes é recomendado (Política 32 §2) |
| L2    | Sim | Playbooks definidos (`OPS-007`) |
| L3    | Sim | Playbooks definidos; automação recomendada, com os guardrails da [US-18](#us-18---governação-de-automação-soar-e-kill-switch-de-alertas) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Release | Pré go-live: alerta novo | SecOps | Runbook ligado antes de ativar o alerta (obrigatório em L2/L3; recomendado em L1; Política 31 §4) |
| Operação | Alerta confirmado | Operações (Ops) | Por severidade, conforme as Políticas 31 e 32 (P1: primeira resposta ≤ 5 min, triagem ≤ 15 min) |

**Ligações úteis.** [Integração da Monitorização com Resposta a Incidentes](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/monitorizacao-operacoes); [Política 32 — Integração com IRP](/sbd-toe/assets/policies/policy-irp)

---

### US-05 - Métricas de eficácia (MTTD/MTTR) {#us-05---métricas-de-eficácia-mttdmttr}

Só é possível melhorar aquilo que se mede.  
Sem métricas de eficácia, qualquer esforço de monitorização corre o risco de se tornar estático e complacente.  

**Contexto.** A melhoria da deteção e da resposta só se demonstra medindo-a, com indicadores como o MTTD e o MTTR.  

:::userstory
**História.**   
Como **GRC / Compliance**, quero **medir MTTD e MTTR de incidentes**, para **avaliar eficácia da monitorização e resposta**.  

**Critérios de aceitação (BDD).**  
- **Dado** incidentes registados  
  **Quando** as métricas são calculadas  
  **Então** MTTD e MTTR são reportados periodicamente  

**Checklist.**  
- [ ] Métricas definidas  
- [ ] Em L2/L3: cálculo automático (OPS-006)  
- [ ] Em L2/L3: relatórios trimestrais (OPS-006; em L3, comparados com ciclos anteriores, OPS-010)  

:::

**Artefactos & evidências.** Relatórios de métricas.  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Básico: tempos de deteção e de resposta registados por incidente (`OPS-K03`, `OPS-K04`) |
| L2    | Sim | Métricas calculadas e reportadas |
| L3    | Sim | Métricas + metas definidas e revistas (`OPS-010`) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Auditoria | Revisão periódica | GRC | Trimestral (L2/L3) |

**Ligações úteis.** [Monitorização & Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

### US-06 - Classificação e Cobertura de Domínios de Monitorização {#us-06---classificação-e-cobertura-de-domínios-de-monitorização}

Uma abordagem eficaz de monitorização não cobre tudo indiscriminadamente: deve ser **proporcional e focada nos domínios que mais importam** para a segurança e operação de cada aplicação.

**Contexto.** Sem um mapeamento dos domínios a monitorizar, a cobertura fica com lacunas e o esforço concentra-se onde não é preciso.

:::userstory
**História.**  
Como **AppSec/DevOps**, quero **classificar e mapear domínios de monitorização** (técnica, segurança, negócio, conformidade, CI/CD), para **assegurar que a cobertura de logging é proporcional ao risco e abrange fluxos críticos**.

**Critérios de aceitação (BDD).**  
- **Dado** uma aplicação com classificação de risco  
  **Quando** os domínios aplicáveis são mapeados  
  **Então** cada domínio tem fontes de dados, ferramentas e retenção definidas  
- **E** a cobertura é documentada e validada periodicamente  

**Checklist.**  
- [ ] Mapeamento de domínios por aplicação  
- [ ] Fontes de dados identificadas por domínio  
- [ ] Ferramentas selecionadas (logs app, métricas infra, eventos CI/CD, etc.)  
- [ ] Proporcionalidade ao risco definida  
- [ ] Sinais de saúde: em L1, monitorização básica de health e erros (Política 30 §2); em L2/L3, os componentes críticos expõem um sinal explícito de saúde, prontidão ou disponibilidade, monitorizado continuamente fora da instância, ligado a alerta acionável e coberto pelo inventário de serviços (OPS-015)  
- [ ] Cobertura revista anualmente  

:::

**Artefactos & evidências.** Documento de mapeamento de domínios, lista de fontes, matriz de cobertura.

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Técnica (health e erros básicos) + segurança (eventos críticos) |
| L2    | Sim | Técnica + segurança + CI/CD (deploys, gates, aprovações; Política 30 §4); sinal contínuo de saúde dos componentes críticos (OPS-015) |
| L3    | Sim | Completo (técnica, segurança, negócio, conformidade, CI/CD); sinal contínuo de saúde dos componentes críticos (OPS-015) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Design/Planeamento | Classificação da aplicação | AppSec + DevOps | Antes do design |

**Ligações úteis.** [Domínios de Monitorização](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/dominios-monitorizacao)

---

### US-07 - Segurança e Integridade de Logs {#us-07---segurança-e-integridade-de-logs}

Logs são evidência: se forem alteráveis, a evidência perde valor.  
Garantir imutabilidade, acesso auditado e retenção apropriada transforma logs em ativos de segurança e conformidade.

**Contexto.** Logs que podem ser alterados ou perdidos deixam de servir de evidência em investigações e auditorias.

:::userstory
**História.**  
Como **DevOps/GRC**, quero **garantir segurança e integridade de logs** (retenção WORM, acesso restrito, assinatura/hash, isolamento de função), para **impedir alteração ou perda de evidência em caso de incidente**.

**Critérios de aceitação (BDD).**  
- **Dado** logs em central  
  **Quando** aplicadas políticas de proteção  
  **Então** logs são imutáveis, acesso auditado e integridade verificável  
- **E** retenção respeita requisitos regulatórios  

**Checklist.**  
- [ ] Retenção WORM ativada no armazenamento: obrigatória em L3, recomendada em L2 (Política 29 §8)  
- [ ] Acesso a logs restrito e auditado  
- [ ] Hash ou assinatura digital aplicada por lote: obrigatória em L3, recomendada em L2 (Política 29 §8)  
- [ ] Logs separados de aplicação (forwarder, sidecar, serviço)  
- [ ] Retenção mínima conforme a [Política 29](/sbd-toe/assets/policies/policy-logging-estruturado#7-retenção-de-logs): logs de segurança 90 dias (L1), 1 ano (L2), 2 anos (L3); logs operacionais 30 dias (L1), 90 dias (L2), 1 ano (L3); em L1 estes prazos são recomendados (`OPS-003` aplica-se a partir de L2), e prevalece sempre o prazo legal aplicável (Política 29 §7)  
- [ ] Registos gerados automaticamente por sistemas de IA de risco elevado (OPS-011/012) retidos conforme a [Política 29 §7](/sbd-toe/assets/policies/policy-logging-estruturado#7-retenção-de-logs): pelo menos 6 meses (L1), 1 ano (L2), 2 anos (L3); prevalece o prazo legal mais exigente  
- [ ] Mapa de retenção mantido por tipo de registo, com o regime que fixa o prazo e o valor adotado (o mais exigente dos aplicáveis), revisto quando muda um regime aplicável (Política 29 §7)  
- [ ] Em L2/L3: processo de arquivo e purga documentado e auditável, com evidência de cumprimento (OPS-003)  
- [ ] Teste de reversão de retenção trimestralmente  

:::

**Artefactos & evidências.** Configuração de WORM, políticas de acesso, logs de auditoria de acesso, hashes/assinaturas.

> **Nota de IA:** Esta história aplica-se também aos registos gerados automaticamente por sistemas de IA de risco elevado (OPS-011/012). O AI Act obriga a conservá-los por um período adequado à finalidade prevista do sistema, de pelo menos seis meses (art. 19.º, n.º 1, e art. 26.º, n.º 6). A prática é a mesma retenção protegida desta história, com a proteção de cada nível, e com o prazo da Política 29 §7 para este tipo de registo: pelo menos 6 meses em L1, 1 ano em L2 e 2 anos em L3.

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Persistidos fora da instância, protegidos contra alteração; retenção recomendada de 30 dias (operacionais) e 90 dias (segurança), prevalecendo o prazo legal aplicável |
| L2    | Sim | Protegidos contra alteração (WORM recomendado) + 1 ano (segurança) |
| L3    | Sim | WORM + 2 anos (segurança) + integridade verificável |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Deploy/Operação | Entrada em produção | DevOps + GRC | Imediato |

**Ligações úteis.** [Controlos de Logging Centralizado](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/controles-logging-centralizado)

---

### US-08 - Integração com SIEM e Normalização de Eventos {#us-08---integração-com-siem-e-normalização-de-eventos}

Logs isolados têm valor limitado.  
Um SIEM com eventos normalizados permite **correlação, busca rápida e deteção automatizada** que seria impossível em silos de dados.

**Contexto.** Os logs que não chegam ao SIEM não entram na análise operacional nem na correlação.

:::userstory
**História.**  
Como **DevOps/AppSec**, quero **integrar logs com SIEM** (parsing, normalização, enriquecimento), para **permitir correlação eficaz e deteção centralizada de anomalias**.

**Critérios de aceitação (BDD).**  
- **Dado** logs estruturados emitidos  
  **Quando** enviados para SIEM  
  **Então** são parseados, normalizados em ECS/formato comum, enriquecidos com contexto  
- **E** disponíveis para queries, dashboards e alertas  

**Checklist.**  
- [ ] Forwarder configurado (Filebeat, Fluentbit, Vector)  
- [ ] Canal seguro (TLS 1.2+) com autenticação  
- [ ] Parser/ingest pipeline configurado  
- [ ] Tagging por aplicação/ambiente  
- [ ] Validação de ingestão (volume, latência, formato)  
- [ ] Teste de failover e buffering  

:::

**Artefactos & evidências.** Configuração de forwarder, parsing rules, dashboards SIEM, logs de ingestão.

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Não | `OPS-004` aplica-se a partir de L2 |
| L2    | Sim | SIEM ou sistema central equivalente (`OPS-004`) |
| L3    | Sim | Como L2 + normalização ECS completa |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Deploy/Operação | Construção de pipeline | DevOps + AppSec | Antes do go-live |

**Ligações úteis.** [Integração SIEM](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/integracao-siem)

---

### US-09 - Correlação de Eventos e Deteção Comportamental {#us-09---correlação-de-eventos-e-deteção-comportamental}

Eventos isolados podem ser inofensivos; padrões de eventos revelam intenções.  
A correlação transforma dados em **inteligência** e permite antecipar ataques ou falhas encadeadas.

**Contexto.** Os ataques em várias etapas só se tornam visíveis quando eventos de fontes diferentes são correlacionados.

:::userstory
**História.**  
Como **AppSec/IR**, quero **correlacionar eventos entre múltiplas fontes** (aplicação, infraestrutura, CI/CD) e detetar padrões comportamentais suspeitos, para **antecipar ataques ou falhas encadeadas**.

**Critérios de aceitação (BDD).**  
- **Dado** eventos de múltiplas fontes centralizadas  
  **Quando** aplicadas regras de correlação  
  **Então** padrões suspeitos (ex: login + download massivo) geram alertas de severidade elevada  
- **E** desvios de baseline por utilizador/IP/role são detetados  

**Checklist.**  
- [ ] Regras de correlação temporal/contextual definidas  
- [ ] Baselines de comportamento por utilizador/role criadas  
- [ ] Baseline documentada, com cadência de atualização definida e processo de aprovação de desvios; alterações à baseline sempre manuais e aprovadas (OPS-009)  
- [ ] Janelas temporais para correlação ajustadas (5m, 15m, 1h)  
- [ ] IDs persistentes (user.id, session.id, trace.id) normalizados  
- [ ] Alertas de correlação testados com eventos simulados  
- [ ] Score agregado por utilizador/device/aplicação implementado  

:::

**Artefactos & evidências.** Regras de correlação (SIEM), baselines comportamentais, alertas de correlação testados, documentação de padrões.

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Não | `OPS-008` aplica-se em L3 |
| L2    | Recomendado | Correlação recomendada |
| L3    | Sim | Correlação e deteção comportamental (`OPS-008`, `OPS-009`) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Operação | Após 1 mês de dados em produção | AppSec + Operações (Ops) | Implementação contínua |

**Ligações úteis.** [Correlação de Anomalias](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/correlacao-anomalias)

---

### US-10 - Validação e *Tuning* de Alertas {#us-10---validação-e-tuning-de-alertas}

Um alerta mal calibrado é pior que nenhum alerta: causa ruído e descredibiliza o sistema.  
Validar e afinar alertas é **trabalho contínuo**, não pontual.

**Contexto.** Alertas que não são validados nem afinados geram falsos positivos e, com eles, fadiga de alertas.

:::userstory
**História.**  
Como **AppSec/IR**, quero **validar e afinar alertas** (teste de *trigger*, simulação ativa, replay com dados reais, *tuning* de *thresholds*), para **reduzir falsos positivos e assegurar que alertas refletem risco real**.

**Critérios de aceitação (BDD).**  
- **Dado** um alerta configurado  
  **Quando** é testado  
  **Então** comporta-se conforme esperado em cenários reais e simulados  
- **E** threshold está ajustado para minimizar falsos positivos  
- **E** está documentado com runbook associado  

**Checklist.**  
- [ ] Simulação ativa (*trigger* evento em staging)  
- [ ] Unit test de regra (testes automáticos de lógica)  
- [ ] Replay com dados históricos para validação retroativa  
- [ ] Threshold ajustado com base em estatísticas reais  
- [ ] Falsos positivos documentados e causa identificada  
- [ ] Runbook/playbook associado ao alerta  
- [ ] Revisão periódica dos alertas conforme a Política 31 §8 (anual em L1, semestral em L2, trimestral em L3)  

:::

**Artefactos & evidências.** Testes de alertas, logs de simulação, relatório de ajustes, runbooks, documentação de falsos positivos.

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Revisão anual do inventário de alertas (Política 31 §8); validação manual ocasional |
| L2    | Sim | Validação periódica; recomendado: unit test da regra e simulação em staging antes da ativação |
| L3    | Sim | Validação contínua + automação; recomendado: unit test e simulação automáticos |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| CI | PR com regra de alerta nova ou alterada | SecOps + DevOps / SRE + AppSec Engineer | Recomendado a partir de L2: unit test da regra no PR, antes do merge (L1: manual ocasional) |
| Release | Regra pronta a ativar em produção | SecOps + AppSec Engineer | Recomendado a partir de L2: simulação em staging antes da ativação (L1: manual ocasional) |
| Operação | Criação/revisão de alerta | AppSec + Operações (Ops) | Antes de ativação em produção |

**Ligações úteis.** [Alertas e Eventos Críticos](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/alertas-eventos-criticos)

---

### US-11 - Proporcionalidade de Controlos por Risco (L1–L3) e Domínios {#us-11---proporcionalidade-de-controlos-por-risco-l1l3-e-domínios}

Nem todas as aplicações exigem o mesmo nível de monitorização. É fundamental que organizações apliquem controlos de forma proporcional ao risco, garantindo eficiência sem subestimar ameaças.

**Contexto.** Os controlos de monitorização devem ser proporcionais ao risco da aplicação e aos domínios que ela expõe.

:::userstory
**História.**  
Como **AppSec/GRC**, quero **aplicar controlos de monitorização de forma proporcional ao nível de risco da aplicação**, para **equilibrar custo operacional com cobertura de segurança adequada**.

**Critérios de aceitação (BDD).**  
- **Dado** uma aplicação classificada em risco L1, L2 ou L3  
  **Quando** a arquitetura de monitorização é definida  
  **Então** são aplicados os controlos mínimos obrigatórios conforme o nível  
- **E** documentação reflete a matriz de proporcionalidade  
- **E** exceções (ex: L1 com dados sensíveis) são aprovadas e auditadas  

**Checklist.**  
- [ ] Classificação de risco da aplicação realizada  
- [ ] Matriz de proporcionalidade L1–L3 referenciada  
- [ ] Controlos mínimos por nível identificados (logging, retenção, alertas, SIEM, correlação)  
- [ ] Justificação de exceções documentada se aplicável  
- [ ] Revisão anual de proporcionalidade agendada  
- [ ] Rastreabilidade entre classificação → controlos aplicados  

:::

**Artefactos & evidências.**  
Documento de classificação de risco, matriz de proporcionalidade com controlos selecionados, justificação de exceções, revisão anual documentada.

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Logging estruturado persistido fora da instância + catálogo de eventos críticos + mapeamento de domínios básico |
| L2    | Sim | Requisitos `OPS-*` de L2 aplicados; SIEM e alertas implementados |
| L3    | Sim | Requisitos `OPS-*` de L3 aplicados + revisão contínua com métricas |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Design/Risco | Classificação da aplicação | AppSec Engineer + GRC / Compliance + DevOps / SRE + SecOps (a partir de L2) | Antes do design |

**Ligações úteis.**  
[Catálogo de Requisitos de Monitorização e Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes)

---

### US-12 - Rastreabilidade e Conformidade com Regulações (SSDF, NIS2, ISO 27001) {#us-12---rastreabilidade-e-conformidade-com-regulações-ssdf-nis2-iso-27001}

A monitorização não é um exercício técnico isolado: é um requisito regulatório cada vez mais exigente. Deve existir rastreabilidade clara entre controlos técnicos e requisitos regulatórios, com evidência auditável.

**Contexto.** Sem rastreabilidade entre os controlos de monitorização e as obrigações regulatórias, a organização não consegue demonstrar conformidade.

:::userstory
**História.**  
Como **GRC/Auditoria**, quero **documentar e demonstrar conformidade entre controlos de monitorização e requisitos regulatórios** (SSDF, NIS2, ISO 27001), para **assegurar que a postura de segurança está alinhada com regulações**.

**Critérios de aceitação (BDD).**  
- **Dado** um framework de conformidade aplicável (SSDF, NIS2, ISO 27001)  
  **Quando** os controlos técnicos são mapeados (logging, alertas, correlação, IRP, métricas)  
  **Então** cada controlo técnico é rastreável até um requisito regulatório específico  
- **E** existe evidência auditável (logs, dashboards, relatórios, métricas)  
- **E** relatórios de conformidade são gerados trimestralmente  

**Checklist.**  
- [ ] Mapeamento de controlo técnico → requisito regulatório criado e versionado  
- [ ] Matriz de rastreabilidade (ex: US-01 Logging → ISO 27001 A.12.4.1)  
- [ ] Evidência técnica documentada (screenshots, logs, configurações)  
- [ ] Métricas de compliance (% de controls active, MTTD vs alvo, etc.)  
- [ ] Relatórios trimestrais gerados e revistos por auditoria  
- [ ] Gaps identificados e plano de remediação criado  
- [ ] Auditorias internas agendadas (anual)  

:::

**Artefactos & evidências.**  
Matriz de rastreabilidade (controlo → regulação), evidência técnica por controlo, relatórios de conformidade trimestrais, métricas de compliance, plano de remediação, relatórios de auditoria interna.

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Recomendado | Mapeamento básico |
| L2    | Sim | Mapeamento + evidência documentada |
| L3    | Sim | Mapeamento + evidência + métricas + auditoria contínua |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Conformidade | Requisito regulatório, auditoria | GRC + Auditoria Interna | Trimestral |

**Ligações úteis.**  
[Monitorização & Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro); [Requisitos de Segurança](/sbd-toe/sbd-manual/requisitos-seguranca/intro) (requisitos)

---

### US-13 - Telemetria de agentes AI em produção {#us-13}

**Contexto.**
A US-01 a US-12 deste capítulo cobrem o programa operacional clássico — logs, alertas, SIEM, IRP, MTTD/MTTR. Quando o sistema inclui **agentes AI em operação** (agentes que executam *tool calls* reais com efeito em sistemas externos), surgem três sinais que a observabilidade tradicional não vê e que precisam de instrumentação dedicada: *tool invocations* (quem fez o quê, sob que *mandate*), *token spend* (consumo do modelo, *runaway* protection), e *off-policy actions* / *jailbreak* (divergência entre o que o agente declara querer fazer e o que faz). Esta história operacionaliza os requisitos [`OPS-012`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-012), [`OPS-013`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-013) e [`OPS-014`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-014).

:::userstory
**História.**
Como **Ops / AppSec**, quero recolher telemetria dedicada de operação de agentes AI em produção — *tool invocations* com audit completo, *token spend* com budget enforcement, deteção de *jailbreak* e *off-policy actions* — para detectar abuso, *runaway loops* e acções fora do *mandate* em tempo útil, antes de impacto material.

**Critérios de aceitação (BDD).**
- **Dado** que um agente AI opera no sistema em nível A1+
  **Quando** invoca uma *tool*
  **Então** é emitido *audit event* estruturado com `agent_id`, `session_id`, `mandate_ref`, `autonomy_level`, `tool`, `args` (PII redactada), `intent_event_ref` (A2+), `outcome`, `external_effect` (cross-link [`OPS-012`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-012))
- **Dado** que o *token spend* do agente atinge o threshold de aviso definido no *mandate*
  **Quando** o sistema observa
  **Então** alerta vai ao *owner* humano; no threshold máximo a sessão pausa ou *kill-switch* é accionado conforme nível de autonomia (cross-link [`OPS-013`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-013))
- **Dado** que, numa aplicação L2 ou L3, existe divergência material entre `intent_event` declarado e *tool invocation audit event* real
  **Quando** o detector funciona
  **Então** o sinal é tratado como incidente IR (Cap. 12 US-04) com escalation imediata ao *owner* (cross-link [`OPS-014`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-014))
- **Dado** que, numa aplicação L3, se detecta padrão de *jailbreak* ou *off-policy action*
  **Quando** ocorre em A2+
  **Então** o sinal alimenta a *eval suite* offline (Cap. 10 §C5) para regressão futura

**Checklist.**
- [ ] *Tool invocation audit events* a fluir para o SIEM (OPS-004) com schema mínimo de OPS-012
- [ ] *Budget* de *token spend* declarado por *mandate*, com thresholds de aviso e máximo
- [ ] Em L2/L3: detector de divergência `intent` ↔ acção configurado para todos os agentes A2+ (OPS-012)
- [ ] Em L3: corpus de detecção de *jailbreak* (LLM01-2025) actualizado conforme cadência do *mandate* (recomendado em L2; Política 30 §9.4)
- [ ] Sinais OPS-012/013/014 ligados a *runbooks* IR (US-04 deste capítulo)
- [ ] *Drift detection* da *eval suite* (Cap. 10 §C5) realimentada por incidentes detectados em produção

:::

**Artefactos & evidências.**
- *Audit events* estruturados de *tool invocation* (OPS-012)
- Configuração de *budget* + métricas de *token spend* por agente / mandate (OPS-013)
- Regras / modelos de detecção activos para *jailbreak* / *off-policy* (OPS-014)
- *Runbooks* IR específicos para incidentes agentic
- Dashboards de SIEM com sinais agentic; relatórios periódicos por *mandate_ref*

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado para A1+; obrigatório quando a aplicação declara apetite AP2 ou AP3 ([preparação exigida](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-preparacao)) | OPS-012 e OPS-013 (com budget simples) recomendados; OPS-014 não-obrigatório |
| L2 | Sim para A1+ | OPS-012 + OPS-013 obrigatórios; OPS-014 recomendado |
| L3 | Sim para A1+ | OPS-012 + OPS-013 + OPS-014 obrigatórios; corpus de detecção actualizado conforme a cadência do *mandate* (OPS-014) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Onboarding do agente | Activação do *mandate* (Política 38) | DevOps / SRE + AppSec Engineer | Antes da operação em produção |
| Operação | Cada *tool invocation* | Agente (audit automático) + AppSec Engineer (revisão de sinais) | *Real-time* |
| Incidente | OPS-014 dispara | AppSec Engineer + SecOps | Conforme severidade (US-04 deste capítulo) |
| Revisão periódica | `review_cadence` do *mandate* | AppSec Engineer + *owner* | Conforme cadência |

**Ligações úteis.**
- 🔗 [`OPS-012` — Audit completo por *tool invocation*](./addon/catalogo-requisitos-operacoes#ops-012)
- 🔗 [`OPS-013` — Budget e *runaway* detection](./addon/catalogo-requisitos-operacoes#ops-013)
- 🔗 [`OPS-014` — Detecção de *jailbreak* / *off-policy*](./addon/catalogo-requisitos-operacoes#ops-014)
- 🔗 [Catálogo `REQ-AGN-*` (Cap. 02)](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)
- 🔗 [Eval suites contínuas (Cap. 10 §C5)](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#c5-eval-suites)
- 🔗 [Política 30 — Monitorização de Segurança (anexo agentic)](/sbd-toe/assets/policies/policy-monitorizacao-seguranca)
- 🔗 [Política 38 — Mandates de Agentes AI](/sbd-toe/assets/policies/policy-mandates-agentes)

---

### US-14 - Não-logging de secrets e gestão de exceções operacionais {#us-14---não-logging-de-secrets-e-gestão-de-exceções-operacionais}

Um log que captura uma password é uma fuga de credenciais à espera de acontecer.  

**Contexto.** A centralização de logs (US-01, US-08) amplifica um risco silencioso: secrets, tokens e PII em claro nos próprios eventos transformam o SIEM num repositório de credenciais expostas. A proibição de dados sensíveis em claro nos logs é do [`ENC-005`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base) (Cap. 02, obrigatório desde L1) e da [Política 29 §5](/sbd-toe/assets/policies/policy-logging-estruturado#5-proibições-absolutas-nos-logs); o `OPS-001` exige que esses logs sejam estruturados e persistidos fora da instância. Quando um padrão legítimo aciona alertas indevidamente, a supressão segue um processo formal de exceção.  

:::userstory
**História.**   
Como **DevOps/AppSec**, quero **assegurar que nenhum secret ou PII é registado em claro e que qualquer exceção a alertas segue processo formal**, para **impedir fuga de credenciais via logs e manter a supressão de alertas auditável e temporária**.  

**Critérios de aceitação (BDD).**  
- **Dado** um componente em produção que emite logs  
  **Quando** um campo contém credencial, token ou PII  
  **Então** o valor é redactado/mascarado antes da persistência e a redacção é verificável por amostragem  
- **Dado** um padrão legítimo que dispara um alerta indevido  
  **Quando** se pretende suprimi-lo  
  **Então** é criada uma exceção versionada com justificação, aprovador por severidade e data de expiração (alçada e TTL da Política 05 §6–§7)  

**Checklist.**  
- [ ] Redacção/masking de secrets e PII aplicada antes da persistência, desde L1 (ENC-005; Política 29 §5)  
- [ ] Verificação por amostragem de ausência de dados sensíveis em claro  
- [ ] Template de exceção versionado (justificação, aprovador, expiração, evidência)  

:::

**Artefactos & evidências.** Regras de redacção/masking, relatório de amostragem de logs, registo de exceções com validade temporal e aprovação por severidade.  

**Exceção neste domínio.**
| Campo | Neste domínio |
|---|---|
| Gatilho | Supressão de alerta (`OPS-005`), retenção de logs abaixo do mínimo (`OPS-003`), fonte não integrada no SIEM (`OPS-004`) |
| Mecanismo técnico | Regra de supressão versionada com data de fim e ID da exceção; nunca silenciar sem data |
| Mitigação compensatória típica | Alerta alternativo, revisão manual periódica da fonte |
| Evidência | Registo de exceções com validade e aprovador, relatório de amostragem de logs |
| Regras | Alçada (§6), TTL e alerta (§7) e reavaliação (§8) da [Política 05](/sbd-toe/assets/policies/policy-gestao-excecoes); processo em [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco). Critical não é aceitável em L3. |
| Mais restritivo neste domínio | Abaixo do mínimo legal de retenção não há exceção; nas reduções de retenção com implicação regulatória, a aprovação inclui Jurídico ou GRC |

Especificidades: [Exceções em operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/excecoes-operacoes).

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Redacção de credenciais, *tokens* e PII, verificada por amostragem + exceções na forma simples (registo de uma linha com dono, prazo ≤ 90 dias e aprovador da Política 05 §6) |
| L2    | Sim | Redacção verificada por amostragem + exceções formais (TTL da Política 05 §7) + alerta pré-expiração |
| L3    | Sim | Redacção verificada por amostragem + exceções (TTL da Política 05 §7) + reavaliação pré-expiração |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Desenvolvimento/Operações | Emissão de log / criação de exceção | DevOps + AppSec | Antes de persistência / antes de supressão |

**Ligações úteis.** [Controlos de Logging Centralizado](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/controles-logging-centralizado); [Exceções em Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/excecoes-operacoes)

---

### US-15 - Deteção de falha de ingestão e dashboards operacionais {#us-15---deteção-de-falha-de-ingestão-e-dashboards-operacionais}

O silêncio de uma fonte de logs pode ser tão grave como um alerta explícito.  

**Contexto.** O `OPS-004` exige que a centralização de logs tenha **ingestão verificável** e que **falhas de envio sejam detectadas e alertadas** — uma fonte que deixa de reportar cria um *blind spot* que nenhum alerta de conteúdo deteta. Esta visibilidade do próprio pipeline materializa-se em dashboards operacionais que tornam a cobertura, o volume e a latência observáveis de forma contínua.  

:::userstory
**História.**   
Como **DevOps/SRE**, quero **detetar e alertar falhas de ingestão de logs e expor o estado do pipeline em dashboards**, para **eliminar blind spots causados por fontes silenciosas e tornar a cobertura de monitorização observável**.  

**Critérios de aceitação (BDD).**  
- **Dado** uma fonte de logs esperada no SIEM  
  **Quando** o volume cai abaixo do baseline ou a fonte fica silenciosa além da janela esperada  
  **Então** é gerado alerta de falha de ingestão acionável para a equipa responsável  
- **Dado** o pipeline de monitorização em operação  
  **Quando** se observa o estado  
  **Então** dashboards refletem cobertura por fonte, volume, latência e falhas de ingestão  

**Checklist.**  
- [ ] Alerta de falha/ausência de ingestão por fonte configurado  
- [ ] Baseline de volume/latência por fonte estabelecido  
- [ ] Dashboards de cobertura, volume e latência do pipeline disponíveis  

:::

**Artefactos & evidências.** Regras de deteção de falha de ingestão, baselines de volume por fonte, dashboards operacionais do pipeline de logging.  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Recomendado | Verificação manual de fontes |
| L2    | Sim | Alerta de falha de ingestão (`LOG-008`) + dashboard básico |
| L3    | Sim | Deteção por baseline + dashboards completos de cobertura/latência |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Deploy/Operação | Construção do pipeline / fonte silenciosa | DevOps + SRE | Contínuo |

**Ligações úteis.** [Integração SIEM](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/integracao-siem); [Métricas e Indicadores](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/metricas-indicadores)

---

### US-16 - Cobertura ATT&CK e priorização EPSS/KEV {#us-16---cobertura-attck-e-priorização-epsskev}

Detetar sem mapear cobertura é confiar na sorte; remediar sem priorizar é desperdiçar esforço.  

**Contexto.** As regras de deteção devem declarar as técnicas **MITRE ATT&CK** que cobrem (com a versão ATT&CK em uso registada), tornando explícitas as lacunas de cobertura. Em paralelo, a priorização de remediação deve aplicar **EPSS** (probabilidade de exploração) e **KEV** (exploração confirmada) sobre os SLAs por severidade, mantendo o SLA por severidade como piso.  

:::userstory
**História.**   
Como **AppSec/IR**, quero **mapear as regras de deteção a técnicas MITRE ATT&CK e priorizar a remediação com EPSS e KEV**, para **expor lacunas de cobertura de deteção e concentrar o esforço de remediação no risco realmente explorável**.  

**Critérios de aceitação (BDD).**  
- **Dado** o conjunto de regras de deteção ativas  
  **Quando** se mapeia a cobertura  
  **Então** cada regra declara as técnicas ATT&CK que cobre e a versão ATT&CK em uso está registada  
- **Dado** uma vulnerabilidade a remediar  
  **Quando** se define a prioridade  
  **Então** EPSS e KEV ajustam a ordem sobre o SLA por severidade, que se mantém como piso  

**Checklist.**  
- [ ] Regras de deteção mapeadas a técnicas ATT&CK com versão registada  
- [ ] Lacunas de cobertura ATT&CK identificadas e priorizadas  
- [ ] EPSS e KEV aplicados na priorização, com SLA por severidade como piso  

:::

**Artefactos & evidências.** Matriz de cobertura ATT&CK por regra com versão, registo de lacunas, política de priorização com EPSS/KEV e SLA por severidade.  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | KEV na priorização (exploração ativa antecipa o SLA) |
| L2    | Sim | Mapeamento ATT&CK das regras críticas + KEV na priorização |
| L3    | Sim | Cobertura ATT&CK completa + EPSS/KEV com revisão contínua |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Threat Modeling | Ameaça priorizada no threat model (Cap. 03) sem deteção, em L2 e L3 | SecOps (SOC) + AppSec Engineer | Antes da aprovação do baseline; o mapeamento para ATT&CK faz-se do lado da deteção, e a aprovação continua com o AppSec Engineer (Política 08 §12) |
| Operação | Criação/revisão de regra / triagem de vulnerabilidade | AppSec + Operações (Ops) | Por release / por triagem |

**Ligações úteis.** [MITRE ATT&CK como Vocabulário de Detection Engineering](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/attack-detection-engineering); [Priorização com EPSS e KEV](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/epss-kev-priorizacao)

---

### US-17 - Exercícios de resposta a incidentes end-to-end {#us-17---exercícios-de-resposta-a-incidentes-end-to-end}

Um playbook que nunca foi executado é uma hipótese, não uma capacidade.  

**Contexto.** O `OPS-007` exige integração com o processo formal de resposta a incidentes e **evidência de ativação de playbooks num incidente real ou exercício documentado no último ciclo**. Sem exercícios end-to-end — do alerta à resolução — a cadeia deteção→escalada→resposta permanece não validada e o MTTR real é desconhecido.  

:::userstory
**História.**   
Como **IR/AppSec**, quero **executar exercícios de resposta a incidentes end-to-end com periodicidade definida**, para **validar a cadeia alerta→playbook→resolução e confirmar que os tempos de resposta cumprem o SLA antes de um incidente real**.  

**Critérios de aceitação (BDD).**  
- **Dado** um cenário de incidente representativo  
  **Quando** o exercício é executado  
  **Então** o playbook associado é ativado de ponta a ponta e os tempos (acknowledge/resolve) são medidos contra o SLA  
- **Dado** a conclusão do exercício  
  **Quando** se faz o balanço  
  **Então** lacunas são registadas e geram ações corretivas rastreáveis  

**Checklist.**  
- [ ] Cenário de exercício representativo definido  
- [ ] Playbook ativado end-to-end com tempos medidos contra SLA  
- [ ] Lacunas e ações corretivas registadas no último ciclo  

:::

**Artefactos & evidências.** Plano e relatório de exercício, registo de tempos vs SLA, lista de lacunas e ações corretivas.  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Recomendado | Tabletop anual (`OPS-007` aplica-se a partir de L2) |
| L2    | Sim | Exercício semestral de playbooks críticos (tabletop + simulação) |
| L3    | Sim | Exercícios semestrais end-to-end (war room com simulação activa) + medição de MTTR e melhoria contínua |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Operação | Ciclo de exercício / revisão de playbook | Operações (Ops) + AppSec | No último ciclo (Política 32 §8: semestral em L2/L3; em L1, tabletop anual recomendado) |

**Ligações úteis.** [Monitorização & Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro); [Catálogo de Requisitos de Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes)

---

### US-18 - Governação de automação SOAR e kill-switch de alertas {#us-18---governação-de-automação-soar-e-kill-switch-de-alertas}

Uma automação que executa ações irreversíveis sem aprovação humana é, ela própria, um risco operacional, e por isso o irreversível de facto fica com aprovação humana em qualquer grau de apetite ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)).  

**Contexto.** A automação em SOAR combina decisões determinísticas (que podem operar sem aprovação) com decisões não-determinísticas (que exigem validação humana), e tem guardrails explícitos: as ações irreversíveis (purga de logs, desativação de alertas, alteração de baselines) nunca são automáticas. Quando um alerta mal calibrado provoca uma *alert storm*, o kill-switch permite desativação temporária com limite temporal, notificação obrigatória e RCA antes de reativar.  

:::userstory
**História.**   
Como **IR/AppSec**, quero **governar a automação SOAR com guardrails explícitos e um kill-switch controlado de alertas**, para **impedir que automação execute ações irreversíveis sem aprovação humana e travar alert storms sem criar blind spots permanentes**.  

**Critérios de aceitação (BDD).**  
- **Dado** uma ação automatizada em SOAR  
  **Quando** a ação é irreversível ou de alto impacto (purga de logs, desativação de alertas, alteração de baselines, isolamento massivo)  
  **Então** exige aprovação humana e respeita os limites de guardrail definidos  
- **Dado** uma *alert storm* causada por alerta mal calibrado  
  **Quando** o kill-switch é acionado  
  **Então** a desativação tem limite temporal (máx 2h), notifica o AppSec Engineer automaticamente e exige RCA documentado antes de reativar  

**Checklist.**  
- [ ] Guardrails de SOAR documentados (ação, limite, razão) com aprovação humana para ações irreversíveis  
- [ ] Kill-switch com limite temporal, notificação automática e RCA obrigatório antes de reativar  
- [ ] Distinção determinístico/não-determinístico aplicada na decisão de automatizar  
- [ ] Recomendado em L2/L3: cada automação SOAR tem owner nominal  
- [ ] Recomendado em L2/L3: âmbito de permissões de cada automação SOAR declarado (ações e sistemas sobre que atua)  
- [ ] Recomendado em L2/L3: revogação das credenciais e permissões de cada automação SOAR testada  

:::

**Artefactos & evidências.** Tabela de guardrails SOAR versionada, registos de aprovação de ações de alto impacto, registos de kill-switch com RCA associado; em L2/L3, quando adotados (recomendado), owner e âmbito de permissões por automação e registo do teste de revogação.  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Quando há automação: determinística simples; ações irreversíveis manuais |
| L2    | Sim | Guardrails documentados + kill-switch com RCA |
| L3    | Sim | Guardrails + kill-switch + auditoria de aprovações e revisão de limites |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Operação | Ação SOAR de alto impacto / alert storm | Operações (Ops) + AppSec | Conforme severidade (kill-switch ≤ 2h) |

**Ligações úteis.** [Monitorização & Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro); [Exceções em Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/excecoes-operacoes)

---

### US-19 - Cópias de segurança com restauro testado e objetivos de recuperação {#us-19---cópias-de-segurança-com-restauro-testado-e-objetivos-de-recuperação}

Uma cópia que nunca foi reposta é uma hipótese, não um controlo.

**Contexto.** O `OPS-016` exige, desde L1, cópias de segurança dos dados e da configuração necessários para repor a aplicação, com restauro testado; o `OPS-017` exige, desde L2, RTO e RPO definidos por aplicação e um procedimento de recuperação documentado. O rollback de um deploy não devolve dados apagados, corrompidos ou cifrados por *ransomware*: só a cópia de segurança o faz. Por isso os objetivos de recuperação desta história são distintos do RTO de rollback da Política 27 §3.1.

:::userstory
**História.**
Como **DevOps / SRE**, quero manter cópias de segurança dos dados e da configuração da aplicação, guardadas fora do sistema de origem e com restauro testado face ao RTO e ao RPO, para conseguir repor a aplicação depois de perda, corrupção ou cifra de dados.

**Critérios de aceitação (BDD).**
- **Dado** uma aplicação L2 ou L3 em design
  **Quando** se definem os objetivos de recuperação
  **Então** o RTO e o RPO ficam definidos a partir da classificação de risco (ou da BIA existente) e o procedimento de recuperação fica documentado, com condições de ativação, ordem de recuperação e dependências, incluindo fornecedores
- **Dado** uma aplicação em produção
  **Quando** corre o ciclo de cópias
  **Então** existem cópias dos dados e da configuração necessários para a repor, com acesso controlado e guardadas fora do sistema de origem
- **Dado** o calendário de testes de restauro
  **Quando** a aplicação é reposta a partir das cópias
  **Então** o tempo e a completude ficam registados face ao RTO e ao RPO, os apagamentos de dados pessoais pedidos depois da data da cópia são reaplicados e as falhas são corrigidas
- **Dado** um incidente que exige recuperação
  **Quando** o procedimento de recuperação é ativado
  **Então** o DevOps / SRE executa a recuperação a partir das cópias

**Checklist.**
- [ ] Âmbito e frequência das cópias definidos pela criticidade (RPO)
- [ ] Cópias com acesso controlado e guardadas fora do sistema de origem
- [ ] Em L2: pelo menos uma cópia isolada ou imutável e integridade verificada regularmente
- [ ] Em L3: verificação automatizada e cópia num domínio de falha separado
- [ ] RTO e RPO de recuperação definidos (L2+), separados do RTO de rollback da Política 27 §3.1
- [ ] Procedimento de recuperação documentado e revisto após alterações significativas (L2+)
- [ ] Restauro testado na cadência do nível, com tempo e completude registados
- [ ] Apagamentos pedidos depois da data da cópia reaplicados no restauro (Política 29 §8.1)

:::

**Artefactos & evidências.** Plano de cópias (âmbito, frequência, localização); RTO e RPO por aplicação; procedimento de recuperação; registos dos testes de restauro (tempo, completude, falhas e correções); registo da reaplicação de apagamentos.

> **Referência:** As cadências dos testes são escolha do Manual (`OPS-016`, `OPS-017`); um regime aplicável pode fixar outras. O rollback de deploy é o da [US-12 do Cap. 11](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-12---rollback-estruturado-por-tipo-binário-configuração-bd-infra) e da Política 27; a BIA, quando existe, é a do Cap. 01.

**Proporcionalidade L1–L3.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Cópias com acesso controlado, fora do sistema de origem; restauro testado anualmente |
| L2    | Sim | Frequência derivada do RPO; cópia isolada ou imutável; integridade verificada; RTO, RPO e procedimento de recuperação; restauro testado semestralmente |
| L3    | Sim | Verificação automatizada; cópia num domínio de falha separado; restauro testado trimestralmente; recuperação exercitada pelo menos uma vez por ano, com o RTO medido |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Design | Classificação da aplicação (L2+) | DevOps / SRE | RTO, RPO e procedimento na definição da solução; revistos após alterações significativas |
| Operação | Ciclo de cópias | DevOps / SRE | Conforme o RPO |
| Revisão periódica | Calendário de testes de restauro | DevOps / SRE | Anual (L1), semestral (L2), trimestral (L3) |
| Incidente | Perda, corrupção ou cifra de dados | SecOps (IR) + DevOps / SRE | Recuperação dentro do RTO |

**Ligações úteis.** [Catálogo de Requisitos de Operações (OPS-016, OPS-017)](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes); [Política 32 — Resposta a Incidentes](/sbd-toe/assets/policies/policy-irp)

---

### US-20 - Post-mortem de incidente {#us-20---post-mortem-de-incidente}

Um incidente fecha-se com a causa raiz analisada e os artefactos afetados revistos, não apenas com o serviço reposto.

**Contexto.** A [Política 32 §4.6](/sbd-toe/assets/policies/policy-irp#46-post-mortem) fixa o post-mortem: realizado no prazo máximo de 5 dias úteis após a resolução, com todas as funções envolvidas, análise de causa raiz, plano de ações corretivas com owner e prazo, lições aprendidas partilhadas e revisão dos artefactos afetados, com a disposição registada por artefacto. A US-04 termina na execução do playbook e a US-17 trata dos exercícios; esta história trata do que se faz depois de um incidente real. O post-mortem é obrigatório desde L2 e recomendado em L1 (Política 32 §2); sob DORA ou NIS2, é também obrigatório em L1 para os incidentes que atingem o limiar de notificação (Política 32 §1).

:::userstory
**História.**
Como **GRC / Compliance**, quero gerir o post-mortem de cada incidente até 5 dias úteis após a resolução, com causa raiz, ações corretivas com owner e prazo e revisão dos artefactos afetados, para que o que permitiu o incidente seja corrigido onde foi decidido.

**Critérios de aceitação (BDD).**
- **Dado** um incidente resolvido
  **Quando** decorre o prazo de 5 dias úteis
  **Então** o post-mortem está realizado, com todas as funções envolvidas, análise de causa raiz (5 Whys ou equivalente) e plano de ações corretivas com owner e prazo
- **Dado** o post-mortem em curso
  **Quando** se reveem os artefactos afetados
  **Então** fica registada a disposição de cada um (revisto, ou sem alteração com a razão): análise de risco e classificação, threat model, catálogo de requisitos, modelo de acessos, configurações, arquitetura, contratos de fornecedores, KPIs e o próprio IRP
- **Dado** o post-mortem concluído
  **Quando** é arquivado
  **Então** as lições aprendidas são partilhadas internamente e o registo é conservado pelo prazo da Política 32

**Checklist.**
- [ ] Post-mortem realizado no prazo máximo de 5 dias úteis após a resolução
- [ ] Participação de todas as funções envolvidas
- [ ] Análise de causa raiz (5 Whys ou equivalente)
- [ ] Plano de ações corretivas com owner e prazo
- [ ] Disposição registada por artefacto afetado, incluindo o threat model (Política 08 §4.1), o catálogo de requisitos (Política 07 §5) e a análise de risco e classificação (Política 04 §4.1)
- [ ] Documento arquivado e lições aprendidas partilhadas internamente

:::

**Artefactos & evidências.** Documento de post-mortem; plano de ações corretivas com owner e prazo; registo de disposição por artefacto afetado; registo da partilha das lições aprendidas. A timeline, o post-mortem e as notificações conservam-se por 1 ano em L1 e L2 e por 3 anos em L3 (Política 32 §6).

> **Referência:** O prazo de 5 dias úteis é o mesmo do KPI de post-mortem da [Política 35 §3.3](/sbd-toe/assets/policies/policy-kpis-governacao#33-operações-e-resposta-a-incidentes). A revisão do threat model segue o Cap. 03 e a da classificação o Cap. 01; esta história regista a disposição, não repete essas práticas.

**Proporcionalidade L1–L3.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Recomendado | Política 32 §2; sob DORA ou NIS2, obrigatório nos incidentes que atingem o limiar de notificação (Política 32 §1) |
| L2    | Sim | No prazo de 5 dias úteis |
| L3    | Sim | No prazo de 5 dias úteis |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Incidente | Incidente resolvido | GRC / Compliance + AppSec Engineer + SecOps (IR) | ≤ 5 dias úteis após a resolução; o post-mortem é gerido pelo GRC / Compliance (Política 32 §9) |

**Ligações úteis.** [Política 32 — Resposta a Incidentes](/sbd-toe/assets/policies/policy-irp); [US-04 - Integração com processos de resposta a incidentes](#us-04---integração-com-processos-de-resposta-a-incidentes); [US-17 - Exercícios de resposta a incidentes end-to-end](#us-17---exercícios-de-resposta-a-incidentes-end-to-end)

---

### US-21 - Observabilidade de componentes AI/ML não-agentic {#us-21---observabilidade-de-componentes-aiml-não-agentic}

Um modelo que muda de comportamento sem mudar de código só se vê se os seus inputs, outputs e versões ficarem registados.

**Contexto.** O [`OPS-011`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes) (L2–L3) pede telemetria dedicada a todos os componentes AI/ML em produção: LLMs, modelos preditivos e RAG, além dos agentes. A US-13 trata só dos agentes que executam *tool calls* sob um *mandate* (`OPS-012` a `OPS-014`). Um LLM em interface, um modelo preditivo ou um RAG sem *tool-use* fica de fora, e é nesses que o *drift*, a degradação de precisão e a prompt injection passam despercebidos se nada for registado. Esta história cobre esses componentes; não há *mandate* a auditar.

:::userstory
**História.**
Como **SecOps**, com o **AppSec Engineer**, quero recolher telemetria dedicada dos componentes AI/ML não-agentic em produção (inputs e outputs com PII sanitizada, *drift* e degradação de precisão, anomalias de *prompt* e versões de modelo e de dataset), para detetar abuso e degradação do modelo em tempo útil e poder reconstruir o que o sistema respondeu e com que versão.

**Critérios de aceitação (BDD).**
- **Dado** um componente AI/ML em produção sem *tool-use* (LLM em interface, modelo preditivo ou RAG)
  **Quando** recebe um input e produz um output
  **Então** ambos são registados com a PII sanitizada antes da persistência, com a versão do modelo servido e a do dataset usado em inferência, e o registo chega ao SIEM ou ao pipeline de observabilidade (`OPS-004`)
- **Dado** um input com padrão de prompt injection
  **Quando** é detetado
  **Então** é gerado um alerta, tratado pelo SecOps segundo os SLAs da US-03 e os playbooks da US-04
- **Dado** que o comportamento do modelo se afasta do esperado (*drift* ou degradação de precisão)
  **Quando** é registado
  **Então** fica disponível para análise; em L3, é tratado como anomalia com *baseline* AI-aware (`OPS-009`)

**Checklist.**
- [ ] Componentes AI/ML não-agentic em produção identificados no inventário de serviços
- [ ] Inputs e outputs do modelo registados, com sanitização de PII segundo as proibições da [Política 29 §5](/sbd-toe/assets/policies/policy-logging-estruturado#5-proibições-absolutas-nos-logs)
- [ ] *Drift* de comportamento e degradação de precisão registados
- [ ] Alertas para anomalias de *prompt input* (potencial prompt injection) configurados e ligados a runbook (US-04)
- [ ] *Audit trail* das versões de modelo servidas e das versões de dataset usadas em inferência
- [ ] Registos integrados no SIEM ou no pipeline de observabilidade existente (`OPS-004`)
- [ ] Retenção segundo o mapa de retenção da Política 29 §7; os registos gerados automaticamente por sistemas de IA de risco elevado ficam 1 ano em L2 e 2 anos em L3
- [ ] Em L3: deteção de anomalias AI/ML (*drift*, padrões de prompt injection) com *baselines* AI-aware (`OPS-009`)

:::

**Artefactos & evidências.** Configuração de logging de inputs e outputs com regras de sanitização de PII; registos de versão de modelo e de dataset por inferência; alertas de anomalia de *prompt* com runbook; relatórios de *drift* e de precisão; mapa de retenção com o prazo dos registos de IA.

> **Referência:** Os agentes que executam *tool calls* têm a telemetria da [US-13](#us-13) (`OPS-012` a `OPS-014`), que se soma a esta. A retenção dos registos de IA de risco elevado é a da [US-07](#us-07---segurança-e-integridade-de-logs) e da [Política 29 §7](/sbd-toe/assets/policies/policy-logging-estruturado#7-retenção-de-logs), com a precedência que lá se descreve; a configuração da retenção é do DevOps / SRE (Política 29 §9). A arquitetura que origina estes eventos está na [US-18 do Cap. 04](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-18---padrões-arquitetónicos-para-sistemas-aiml-não-agentic).

**Proporcionalidade L1–L3.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Não | `OPS-011` aplica-se a partir de L2 |
| L2    | Sim | Inputs e outputs com PII sanitizada, *drift* e precisão, alertas de *prompt*, versões de modelo e de dataset, integração no SIEM ou na observabilidade; registos de IA de risco elevado retidos 1 ano |
| L3    | Sim | Como L2, com deteção por *baselines* AI-aware (`OPS-009`); registos de IA de risco elevado retidos 2 anos |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Operação | Cada inferência de componente AI/ML não-agentic em produção | SecOps + AppSec Engineer | Contínuo |
| Operação | Alerta de anomalia de *prompt input* | SecOps | Conforme severidade (US-03 e US-04 deste capítulo) |
| Operação | Retenção dos registos de IA | DevOps / SRE | Prazo da Política 29 §7 para o nível |

**Ligações úteis.** [Catálogo de requisitos — `OPS-011`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes) · [Política 29 — Logging Estruturado](/sbd-toe/assets/policies/policy-logging-estruturado) · [Política 30 — Monitorização de Segurança](/sbd-toe/assets/policies/policy-monitorizacao-seguranca)


---

### US-22 - Migração de dados protegidos por criptografia {#us-22}

Trocar o algoritmo de uma chave é rápido, mas os dados que essa chave protegeu ficam como estavam: cópias de segurança, arquivos e registos assinados continuam a depender do mecanismo antigo até alguém tratar deles.

**Contexto.** O [`ENC-007`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) pede, em L2 e L3, um plano para os dados guardados sempre que muda o algoritmo de uma chave que os protege: re-cifrar, voltar a embrulhar a chave de dados com a chave nova (quando há cifra de envelope), ou mantê-los decifráveis até ao fim da retenção. Em L3, o `ENC-002` pede formatos que identificam o mecanismo e a chave, para que a migração se faça por etapas. Uma migração interrompida a meio não pode deixar dados ilegíveis nem cópias por migrar esquecidas.

:::userstory
**História.**
Como **DevOps/SRE**, com o **Developer**, quero migrar os dados guardados quando muda o algoritmo que os protege, com plano, dono e prazo, incluindo as cópias de segurança, para que a troca de mecanismo não deixe dados expostos nem ilegíveis.

**Critérios de aceitação (BDD).**
- **Dado** a mudança de algoritmo de uma chave que protege dados guardados
  **Quando** a mudança é aprovada
  **Então** existe um plano com o método escolhido (re-cifrar, voltar a embrulhar a chave de dados, ou manter decifrável até ao fim da retenção), dono e prazo
- **Dado** uma migração em curso
  **Quando** é interrompida
  **Então** retoma sem perda, porque cada registo indica o mecanismo e a chave com que está protegido
- **Dado** cópias de segurança protegidas com o mecanismo antigo
  **Quando** a migração termina
  **Então** um restauro de teste confirma que essas cópias continuam legíveis até expirarem, ou que foram migradas
- **Dado** que a migração termina
  **Quando** já não há dados que dependam da chave antiga
  **Então** a chave antiga é destruída, com registo (Política 18 §6.4)
- **Dado** que o mecanismo que protege dados guardados é declarado comprometido (incidente pela [Política 32 §5.1](/sbd-toe/assets/policies/policy-irp#51-mecanismo-criptográfico-comprometido))
  **Quando** a migração de emergência começa
  **Então** os dados e as assinaturas que ainda têm de valer migram primeiro, por ordem da avaliação da exposição histórica, sem esperar pelo prazo do plano; o que já possa ter sido capturado fica registado nessa avaliação, porque re-cifrar não protege cópias que já saíram

**Checklist.**
- [ ] Em L2/L3: plano de migração de dados com método, dono e prazo
- [ ] Em L3: formato dos dados identifica mecanismo e chave
- [ ] Migração retomável e com progresso registado
- [ ] Cópias de segurança incluídas e restauro de teste feito (ver [US-19](#us-19---cópias-de-segurança-com-restauro-testado-e-objetivos-de-recuperação))
- [ ] Chave antiga destruída só quando nenhum dado depende dela

:::

**Artefactos & evidências.** Plano de migração; registo de progresso; resultado do restauro de teste; registo da destruição da chave antiga.

**Proporcionalidade L1–L3.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Recomendado | Plano de migração recomendado |
| L2    | Sim | Plano com método, dono e prazo |
| L3    | Sim | Idem, com formatos versionados e migração retomável |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Alteração | Mudança de algoritmo de uma chave que protege dados guardados | DevOps/SRE + Developer | Plano antes da mudança |
| Operação | Execução e conclusão da migração | DevOps/SRE | No prazo do plano |
| Incidente | Mecanismo em uso declarado comprometido | DevOps/SRE + Developer, sob o Incident Commander | Prioridades e prazos do incidente (Política 32 §5.1) |

**Ligações úteis.** [`ENC-007` e `ENC-002`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) · [Política 18 §6.4 — Ciclo de vida das chaves](/sbd-toe/assets/policies/policy-gestao-segredos#64-ciclo-de-vida-das-chaves-e-inventário-de-certificados)

---

## 📦 Artefactos esperados {#-artefactos-esperados}

Cada prática deixa artefactos verificáveis, que são a evidência objetiva usada em auditorias e na demonstração de conformidade regulatória:  

| Artefacto | Evidência |
|-----------|-----------|
| Logs estruturados | JSON/ECS centralizados |
| Lista de eventos críticos | Documento versionado |
| Configuração de alertas | Dashboards + relatórios |
| Playbooks IRP | Documento + logs SOAR |
| Relatórios métricas | Relatórios GRC |
| Mapeamento de domínios | Documento de cobertura por domínio |
| Configuração WORM e integridade | Logs imutáveis + hashes/assinaturas |
| Configuração de forwarder e SIEM | Parsing rules + dashboards SIEM |
| Regras de correlação | Baselines comportamentais + alertas correlacionados |
| Testes de alertas | Simulações, unit tests, relatórios de *tuning* |
| Matriz de proporcionalidade L1–L3 | Controlos aplicados por nível + justificações |
| Rastreabilidade regulatória | Matriz de mapeamento controlo → regulação + evidência auditável |
| Plano de cópias e testes de restauro | RTO/RPO, procedimento de recuperação, registos de restauro |
| Post-mortem de incidente | Causa raiz, ações corretivas, disposição por artefacto |
| Telemetria de componentes AI/ML não-agentic | Inputs e outputs sanitizados, versões de modelo e de dataset, alertas de *prompt*, relatórios de *drift* |

---

## ⚖️ Matriz de proporcionalidade L1–L3 {#️-matriz-de-proporcionalidade-l1l3}

A matriz seguinte gradua os controlos pelos níveis de risco (L1–L3), para que o esforço acompanhe o risco de cada aplicação:  

| Prática | L1 | L2 | L3 |
|---------|----|----|----|
| Logging | Estruturado, persistido fora da instância | Estruturado + SIEM (ou equivalente) | Estruturado + SIEM + correlação |
| Eventos críticos | Catálogo definido, verificado e revisto por release | Catálogo definido e verificado, revisto por release | Completa + revisão trimestral |
| Alertas | Classificação por severidade; SLA definido pela equipa (horário laboral) | SLAs da Política 31 §3 + on-call + escalonamento automático (§5) | Como em L2 |
| Integração IRP | Manual (recomendado) | Playbooks definidos | Playbooks definidos; automação recomendada (US-18) |
| Métricas | Básico | Calculadas | Calculadas + metas |
| Domínios de monitorização | Técnica (health e erros básicos) + segurança (eventos críticos) | Técnica + segurança + CI/CD (Política 30 §4); sinal contínuo de saúde dos componentes críticos (OPS-015) | Completo (técnica, segurança, negócio, conformidade, CI/CD); sinal contínuo de saúde dos componentes críticos (OPS-015) |
| Segurança de logs | Persistidos fora da instância + proteção contra alteração | Proteção contra alteração (WORM recomendado) + acesso controlado | WORM + assinatura + isolamento de função |
| Integração SIEM | Não aplicável (`OPS-004` a partir de L2) | Obrigatória: forwarder para SIEM ou sistema central equivalente (OPS-004) | SIEM + parsing + dashboards |
| Correlação comportamental | Não aplicável | Recomendado | Obrigatório |
| Validação de alertas | Revisão anual do inventário (Política 31 §8) + validação manual ocasional | Periódica; recomendado: unit test + simulação em staging antes da ativação | Contínua + automação; recomendado: unit test + simulação automáticos |
| Proporcionalidade por domínio | Logging estruturado fora da instância + catálogo de eventos críticos + mapeamento básico | Requisitos `OPS-*` de L2; SIEM e alertas implementados | Requisitos `OPS-*` de L3 + revisão contínua com métricas |
| Rastreabilidade regulatória | Mapeamento básico (recomendado) | Mapeamento + evidência documentada | Mapeamento + evidência + métricas + auditoria contínua |
| Telemetria de agentes AI (US-13) | Recomendada para A1+; obrigatória com apetite AP2 ou AP3 | Obrigatória para A1+ (`OPS-012`, `OPS-013`) | Obrigatória para A1+ (`OPS-012` a `OPS-014`) |
| Não-logging de secrets e exceções (US-14) | Redacção verificada por amostragem + exceções na forma simples (prazo ≤ 90 dias) | Idem + TTL da Política 05 §7 + alerta pré-expiração | Idem + reavaliação pré-expiração |
| Falha de ingestão e dashboards (US-15) | Verificação manual de fontes | Alerta de falha de ingestão + dashboard básico | Deteção por baseline + dashboards completos |
| Cobertura ATT&CK e EPSS/KEV (US-16) | KEV na priorização | Mapeamento ATT&CK das regras críticas + KEV | Cobertura ATT&CK completa + EPSS/KEV |
| Exercícios de resposta a incidentes (US-17) | Tabletop anual (recomendado) | Semestral: tabletop + simulação | Semestral: end-to-end com simulação activa + MTTR |
| Automação SOAR e kill-switch (US-18) | Automação determinística simples; ações irreversíveis manuais | Guardrails + kill-switch com RCA | Guardrails + kill-switch + auditoria de aprovações |
| Cópias de segurança e recuperação | Cópias fora do sistema de origem; restauro anual | Cópia isolada ou imutável; RTO/RPO e procedimento; restauro semestral | Domínio de falha separado; restauro trimestral; recuperação exercitada anualmente |
| Post-mortem de incidente | Recomendado; sob DORA ou NIS2, obrigatório nos incidentes que atingem o limiar de notificação | Obrigatório (≤ 5 dias úteis) | Obrigatório (≤ 5 dias úteis) |
| Observabilidade de IA não-agentic (US-21) | Não obrigatória | Obrigatória (`OPS-011`); registos de IA de risco elevado retidos 1 ano | Obrigatória + *baselines* AI-aware (`OPS-009`); registos de IA de risco elevado retidos 2 anos |
| Migração de dados protegidos (US-22) | Recomendada | Plano com método, dono e prazo | Idem, com formatos versionados e migração retomável |

---

## Recomendações finais {#-recomendações-finais}

- A partir de L2, cada alerta tem SLA e playbook associados, porque um alerta sem eles não leva a nenhuma ação; em L1, o playbook é recomendado.  
- Em L1, o foco está no logging estruturado persistido fora da instância e no catálogo de eventos críticos; a automação e as metas pertencem a L3.  
- Em L3, o MTTD e o MTTR são medidos de forma contínua e comparados entre ciclos (`OPS-010`), para que a melhoria se possa demonstrar.  
