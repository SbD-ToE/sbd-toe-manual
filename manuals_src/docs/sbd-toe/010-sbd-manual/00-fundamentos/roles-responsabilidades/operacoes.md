---
id: operacoes
title: SecOps (Operações de Segurança)
sidebar_label: 🔧 SecOps (Operações de Segurança)
description: Responsabilidades de SecOps (Operações de Segurança) no SbD-ToE
tags: [operacoes, secops, runtime, incident-response, responsabilidades]
sidebar_position: 7
---

# SecOps (Operações de Segurança)

## Visão Geral {#visão-geral}

SecOps mantém a **segurança em runtime**: deteção, alertas de segurança e resposta coordenada a incidentes.  
Responsável por **monitorização de segurança contínua**, configuração de alertas e execução de playbooks de resposta. A operação geral — disponibilidade, patching de rotina, rollback — é de [DevOps / SRE](devops-sre).

**Especializações:** SecOps (IR), também dita Resposta a Incidentes; SecOps (SOC); SecOps (Comandante de Incidente); e o on-call de segurança. O on-call de disponibilidade é de DevOps / SRE.

### Responsabilidades Principais {#responsabilidades-principais}
- Asseguram a deteção de eventos de segurança em runtime
- Acionam o patch de segurança quando uma vulnerabilidade em execução o exige
- Coordenam resposta a incidentes (Cap. 12)
- Garantem a notificação de incidentes dentro dos prazos regulatórios

### Contexto Organizacional {#contexto-organizacional}
SecOps é a **linha da frente no cumprimento de NIS2** (resposta a incidentes; alerta rápido em 24 h, notificação de incidente em 72 h e relatório final 1 mês após a notificação, para incidentes significativos) e **DORA** (continuidade operacional e gestão de eventos críticos).

## Enquadramento Regulatório {#enquadramento-regulatório}

Linha da frente em:
- **NIS2**: Alerta rápido de incidentes significativos em 24h (notificação de incidente em 72h)
- **DORA**: Continuidade operacional e resiliência

---

## Atividades por Capítulo {#atividades-por-capítulo}

### Cap. 09 - Containers e Imagens {#cap-09---containers-e-imagens}
Acompanhar **vulnerabilidades em imagens em execução** e acionar o patch de segurança; a manutenção da baseline é de DevOps / SRE.

### Cap. 10 - Testes de Segurança {#cap-10---testes-de-segurança}
Confirmar, depois de DAST, fuzzing ou pentest, que os eventos de segurança esperados foram detetados, num relatório de deteção à parte do relatório de pentest.

**User Stories:**
- [US-23: Confirmar a deteção durante os testes de segurança](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-23---confirmar-a-deteção-durante-os-testes-de-segurança) - Relatório de deteção anexado à release (com AppSec Engineer)

### Cap. 11 - Deploy Seguro {#cap-11---deploy-seguro}
Acionar o **rollback quando um deploy introduz um incidente de segurança**; a execução do rollback é de DevOps / SRE.

### Cap. 12 - Monitorização e Operações {#cap-12---monitorização-e-operações}
Configurar **alertas críticos com SLAs**, integrar alertas com playbooks de incident response, correlacionar eventos multi-fonte, afinar alertas para reduzir falsos positivos, coordenar resposta a incidentes e trabalhar com métricas de deteção e resposta.

**User Stories:**
- [US-03: Alertas com SLAs definidos](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-03---alertas-com-slas-definidos) - Resposta atempada a incidentes
- [US-04: Integração com processos de resposta a incidentes](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-04---integração-com-processos-de-resposta-a-incidentes) - Ação rápida e coordenada
- [US-09: Correlação de Eventos e Deteção Comportamental](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-09---correlação-de-eventos-e-deteção-comportamental) - Deteção de padrões suspeitos (com AppSec Engineer)
- [US-10: Validação e Tuning de Alertas](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-10---validação-e-tuning-de-alertas) - Reduzir falsos positivos (com AppSec Engineer)
- [US-21: Observabilidade de componentes AI/ML não-agentic](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-21---observabilidade-de-componentes-aiml-não-agentic) - Inputs, outputs, *drift* e versões do modelo registados (com AppSec Engineer)

### Cap. 13 - Formação e Onboarding {#cap-13---formação-e-onboarding}
Participar em **simulações de incidentes** (war room, tabletop exercises) para validar processos de resposta.

### Cap. 14 - Governança e Contratação {#cap-14---governança-e-contratação}
Documentar **incidentes e lições aprendidas**, garantindo melhoria contínua dos processos de resposta.

---

## Referências aos Capítulos {#referências-aos-capítulos}

Para contexto e enquadramento completo:

- [Cap. 09 - Containers e Imagens](/sbd-toe/sbd-manual/containers-imagens/intro)
- [Cap. 11 - Deploy Seguro](/sbd-toe/sbd-manual/deploy-seguro/intro)
- [Cap. 12 - Monitorização e Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)
- [Cap. 13 - Formação e Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)
- [Cap. 14 - Governança e Contratação](/sbd-toe/sbd-manual/governanca-contratacao/intro)
