---
id: intro
title: Monitorização & Operações
description: Princípios e práticas para assegurar visibilidade, deteção e resposta eficaz em ambientes de produção
tags: [monitorizacao, operacoes, deteção, resposta, logs, métricas, incidentes]
sidebar_position: 0
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="operacional" title="Capítulo Operacional">

Este capítulo é considerado **operacional** no modelo *Security by Design - Theory of Everything (SbD-ToE)*.
A sua função é **aplicar, automatizar e validar** as práticas definidas nos capítulos basilares, garantindo a sua execução contínua e mensurável.

Os capítulos operacionais implementam o SbD-ToE em contextos técnicos específicos. Estes capítulos traduzem as prescrições basilares em práticas de **execução verificável**, promovendo a **integração contínua da segurança** ao longo do ciclo de vida do software.

</ChapterTypeCallout>


# Monitorização & Operações

Monitorizar é muito mais do que recolher dados técnicos.  
É transformar sinais dispersos em **inteligência acionável** que permite às equipas antecipar riscos, detetar falhas e responder antes que um problema se transforme em incidente grave.  

Em incidentes muito estudados, a falha esteve na resposta aos sinais e não na sua ausência. Na Target (2013), os alertas da intrusão foram gerados e não tiveram seguimento (Senado dos EUA, *A "Kill Chain" Analysis of the 2013 Target Data Breach*, 2014); na Equifax (2017), um certificado expirado num equipamento de inspeção de tráfego impediu durante meses a deteção da exfiltração (GAO-18-559, 2018).  

É por isso que frameworks, como o **SSDF**, e regulamentos como a **NIS2** exigem controlos claros de monitorização e resposta. Não basta prevenir: é preciso **detetar e reagir**.  

👉 Este capítulo liga-se diretamente a:  
- **Cap. 11 - Deploy Seguro**, que garante a entrada em produção de versões observáveis.  
- **Cap. 13 - Formação e Capacitação**, que assegura que as pessoas sabem interpretar alertas e executar playbooks.  

---

## 🧭 O que cobre tecnicamente {#-o-que-cobre-tecnicamente}

Ao falar de monitorização e operações, referimo-nos a um ecossistema completo de controlos:  

- **Logging estruturado e centralizado**, para que cada evento relevante esteja acessível e correlacionado.  
- **Definição de eventos e métricas críticas**, para distinguir ruído do que importa.  
- **Alertas com thresholds e SLAs**, que transformam deteção em obrigação de resposta.  
- **Correlação em SIEM e automação em SOAR**, porque escala humana já não é suficiente.  
- **Integração com processos de resposta a incidentes (IRP)**, garantindo que cada alerta tem um plano associado.  
- **Medição de eficácia (MTTD/MTTR)**, para sabermos se estamos a melhorar.  

Estas práticas são complementares: só fazem sentido quando atuam em conjunto, formando um ciclo contínuo de observação, deteção e reação.

---

## Automação e Governação em Monitorização {#-automação-e-governação-em-monitorização}

A monitorização segura combina **automação extensiva** com **governação explícita**, diferenciando:

### Decisões Determinísticas (Automação Soberana) {#decisões-determinísticas-automação-soberana}

Quando critérios são **objetivos, reprodutíveis e isentos de contexto**, a automação pode operar sem intervenção:

- **Alertas de threshold**: CPU >90% por 5 min → alerta automático
- **Bloqueio de IP por rate limiting**: >1000 req/min → bloqueio automático
- **Correlação temporal simples**: 5 logins falhados em 60s → alerta automático
- **Ingestão em SIEM**: Log válido → parse e indexação automáticos

**Princípio**: Automação determinística **pode operar sem aprovação humana** se critérios estão formalmente definidos e versionados.

### Decisões Não-Determinísticas (Governação Obrigatória) {#decisões-não-determinísticas-governação-obrigatória}

⚠️ **CRÍTICO**: Automação não-determinística **NÃO PODE** operar sem governação humana.

Quando decisões envolvem **contexto, heurísticas ou comportamento**, exigem validação humana:

- **Correlação comportamental**: Padrão suspeito mas não confirmado → IR valida antes de ação
- **Ajuste de thresholds**: Alerta com >30% falsos positivos → AppSec aprova novo threshold
- **Exceções a alertas**: Padrão legítimo mas suspeito → Exceção formal com validade temporal
- **Ações de alto impacto**: Isolar subnet completa → IR + Gestão aprovam

**Princípio**: Decisões não-determinísticas **NÃO PODEM** ser automatizadas sem validação, aprovação e rastreabilidade humanas. A automação pode **assistir**, mas nunca **decidir sozinha**.

### Guardrails de Automação em SOAR {#guardrails-de-automação-em-soar}

Mesmo playbooks automatizados têm **limites explícitos**:

| Ação SOAR | Limite | Razão |
|-----------|--------|-------|
| Bloqueio de IPs | Máx 100 IPs/hora | Prevenir DoS self-inflicted |
| Isolamento de máquinas | Máx 10 hosts/hora | Prevenir cascata de isolamentos |
| Purga de logs | **NUNCA automático** | Evidência é irreversível |
| Desativação de alertas | **NUNCA automático** | Cria blind spots |
| Alteração de baselines | Sempre manual + aprovação | Impacto lateral em correlação |

**Princípio**: Automação **NÃO PODE** executar ações irreversíveis ou com impacto operacional crítico sem intervenção humana. Mesmo em contextos determinísticos, ações de alto risco exigem aprovação.

A fronteira é a mesma das [classes sensíveis do apetite](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis) e do Cap. 11: o irreversível de facto e as acções que tocam classes sensíveis (identidades e permissões, rede, configuração de segurança) ficam sempre com intervenção humana, em qualquer grau de apetite.

---

## 🔐 Gestão de Exceções em Alertas {#-gestão-de-exceções-em-alertas}

Exceções a alertas (ex: padrão legítimo mas suspeito) seguem processo formal:

1. **Template de exceção** (versionado em repo):
   ```yaml
   exception_id: ALERT-EX-2026-001
   alert_id: CORR-BEHAVIOR-001
   pattern: "User X downloads 10GB/dia (backup legítimo)"
   justification: "Processo de backup automático, validado com Dev"
   approved_by: "AppSec Engineer (email@example.com)"
   approved_date: "2026-01-04"
   expiration_date: "2026-03-05"  # Tecto da Política 05 §7 (p. ex. 60 dias em L2, Low/Medium)
   evidence: "link/to/ticket-JIRA-123"
   ```

2. **Aprovador**: o da alçada da [Política 05 §6](/sbd-toe/assets/policies/policy-gestao-excecoes#6-alçadas-de-aprovação-por-nível-e-severidade), por nível e severidade do risco introduzido pela supressão (por exemplo, Medium com o AppSec Engineer; High com o CISO em L3; Critical não aceitável em L3). O IR Lead é consultado nas exceções a alertas críticos.

3. **Validade temporal**: Exceções expiram automaticamente (tectos da Política 05 §7: L1 90 dias; L2 60 dias (Low/Medium) e 30 dias (High); L3 30 dias (Low/Medium) e 14 dias (High); Critical 7 dias com plano de remediação, não aceitável em L3)

4. **Reavaliação**: Antes de expiração, padrão é reavaliado

---

## 🚨 Kill Switch para Alertas Mal Calibrados {#-kill-switch-para-alertas-mal-calibrados}

Em caso de "alert storm" ou alerta mal calibrado:

1. **Kill switch temporário**: IR pode desativar alerta por máx 2 horas
2. **Notificação obrigatória**: Desativação notifica AppSec Engineer automaticamente
3. **Root cause analysis**: Obrigatória antes de reativar
4. **Documentação**: Template de RCA + correção aplicada

**Exemplo**:
```yaml
kill_switch_id: KS-2026-001
alert_id: CORR-BEHAVIOR-001
reason: "Falsos positivos em 80% dos alertas (threshold mal calibrado)"
disabled_by: "IR Analyst (email@example.com)"
disabled_at: "2026-01-04 14:30"
expiration: "2026-01-04 16:30"  # Máx 2 horas
rca_required: true
```

---

## 🧪 Prescrição prática {#-prescrição-prática}

Na prática, aplicar este capítulo significa responder a quatro perguntas fundamentais:  

1. **O que observar?** - Logs, métricas de integridade, falhas de autenticação, acessos privilegiados.  
2. **Como observar?** - Pipelines de recolha, dashboards em tempo real, thresholds claros.  
3. **Como reagir?** - Alertas com SLAs, playbooks pré-definidos, integração com SOAR.  
4. **Estamos a melhorar?** - Medição contínua de MTTD e MTTR, relatórios para GRC.  

Cada organização deve começar pelo essencial - logging estruturado e centralização - e evoluir até automação completa de resposta. O caminho é proporcional ao risco, mas a lógica é sempre a mesma: **ver cedo, reagir rápido, aprender sempre**.

---

## 👥 Papéis envolvidos {#-papéis-envolvidos}

A monitorização é um esforço coletivo:  

- **Dev** → inclui métricas e logs no código.  
- **QA/Testes** → garante que os eventos gerados são válidos e acionáveis.  
- **AppSec** → define quais os eventos críticos de segurança a seguir.  
- **DevOps/SRE** → mantém pipelines e dashboards operacionais.  
- **Operações (Ops)** → analisa alertas e executa playbooks.  
- **GRC** → mede eficácia e assegura conformidade regulatória.  

Sem esta matriz de responsabilidades, os controlos técnicos tornam-se invisíveis ou ineficazes.

---

## ⚠️ Riscos e armadilhas comuns {#️-riscos-e-armadilhas-comuns}

É frequente cair em erros como:  

- **Demasiados alertas** → sem tuning, gera-se *alert fatigue*. **Relaciona.** Viola `OPS-005`; materializa `MT-201`.  
- **Logs não estruturados** → impedem correlação e atrasam investigações. **Relaciona.** Viola `OPS-001`; materializa `MT-202`.  
- **Falta de integração com IRP** → deteção que não conduz a resposta. **Relaciona.** Viola `OPS-007`; materializa `MT-205`.  
- **Retenção insuficiente** → sem histórico, não há auditoria nem forense. **Relaciona.** Viola `OPS-003`; materializa `MT-198`.  

Reconhecer estes riscos desde início ajuda a construir sistemas mais robustos.

---

## 📝 Exemplos práticos {#-exemplos-práticos}

- Uma equipa DevOps envia *logs* de Kubernetes para um SIEM como Splunk ou Elastic, normalizados em ECS.  
- AppSec define como eventos críticos *logins falhados repetidos*, *acessos root inesperados* e *criação de pods privilegiados*.  
- SREs configuram Prometheus/Grafana para alertar sobre degradação de serviço associada a ataques DoS.  
- O SOC integra SOAR para bloquear automaticamente IPs maliciosos ou fazer rotate de credenciais comprometidas.  


---

## 🔗 Integração no ciclo de vida {#-integração-no-ciclo-de-vida}

A monitorização acompanha o software do primeiro commit até à auditoria:  

- **Desenvolvimento** → instrumentação de logs e métricas no código.  
- **QA/Staging** → validação da geração de eventos.  
- **Deploy** → pipelines configuram recolha e alertas por defeito.  
- **Produção** → dashboards ativos e monitorização contínua.  
- **Incidente** → execução de playbooks com evidência rastreável.  
- **Auditoria** → métricas MTTD e MTTR reportadas a GRC.  

Assim, segurança em runtime deixa de ser reativa e passa a ser parte integrante do SDLC.

---

## 📊 Rastreabilidade organizacional {#-rastreabilidade-organizacional}

A eficácia da monitorização mede-se em métricas.  

- **KPIs chave**: MTTD (tempo médio de deteção) e MTTR (tempo médio de resposta).  
- **Auditoria**: revisão trimestral de logs, dashboards e relatórios.  
- **Governança**: relatórios de operação entregues a GRC e direção, transformando métricas técnicas em decisões de negócio.  

---

## 🏁 Conclusão {#-conclusão}

A segurança não termina no deploy: prolonga-se em runtime através da visibilidade, da deteção e da resposta.  
- Sem logs → não há visibilidade.  
- Sem métricas → não há melhoria.  
- Sem SLAs → não há compromisso de resposta.  
- Sem IRP → não há ação coordenada.  

Este capítulo é **operacional** porque traduz segurança em capacidade de **detetar, reagir e aprender**. É aqui que a teoria se transforma em prática viva, todos os dias, em produção.

---

## 📜 Políticas Organizacionais Relevantes {#-políticas-organizacionais-relevantes}

| Política | Obrigatória? | Aplicação | Conteúdo mínimo |
|----------|--------------|-----------|-----------------|
| [Política de Logging Estruturado](/sbd-toe/assets/policies/policy-logging-estruturado) | Sim | Dev + DevOps | Logs normalizados e centralizados |
| [Política de Monitorização de Segurança](/sbd-toe/assets/policies/policy-monitorizacao-seguranca) | Sim | AppSec + SRE | Métricas críticas, dashboards e thresholds |
| [Política de Gestão de Alertas](/sbd-toe/assets/policies/policy-gestao-alertas) | Sim | Operações (Ops) + AppSec | Alertas classificados por severidade em todos os níveis; SLAs da §3 e on-call em L2/L3 |
| [Política de Integração com IRP](/sbd-toe/assets/policies/policy-irp) | Sim em L2/L3; recomendada em L1 | Operações (Ops) + GRC | Playbooks documentados e rastreabilidade |
| [Política de KPIs de Governação de Segurança](/sbd-toe/assets/policies/policy-kpis-governacao) | Recomendado | GRC | Revisão periódica de MTTD e MTTR |

Na versão impressa, consultar o **Anexo de Políticas Organizacionais do manual**, onde estas políticas estão consolidadas transversalmente.
