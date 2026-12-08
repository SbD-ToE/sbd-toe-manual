---
id: intro
title: Deploy Seguro
description: Princípios e controlos para garantir um processo de deploy seguro, validado e rastreável em ambientes de produção
tags: [deploy, seguranca, producao, rollback, gates, sdlc]
sidebar_position: 0
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="operacional" title="Capítulo Operacional">

Este capítulo é considerado **operacional** no modelo *Security by Design – Theory of Everything (SbD-ToE)*.
A sua função é **aplicar, automatizar e validar** práticas definidas em capítulos basilares, garantindo a sua execução contínua e mensurável.

Os capítulos operacionais implementam o SbD-ToE em contextos técnicos específicos, traduzindo prescrições basilares em práticas de **execução verificável**, com **evidência auditável** ao longo do ciclo de vida do software.

</ChapterTypeCallout>

# Deploy Seguro

## Contexto e objetivo {#contexto-e-objetivo}

O *deploy* é um dos momentos mais delicados do ciclo de vida. A aplicação pode chegar íntegra, testada e auditada e, ainda assim, perder essas garantias se a passagem a produção for feita de forma insegura.

Na fase de *release* e operação inicial, um compromisso pode nascer de falhas de rastreabilidade, ausência de *rollback*, permissões excessivas, gestão deficiente de segredos ou promoção de artefactos sem proveniência verificável.

Este capítulo estabelece as práticas que tornam cada *deploy* auditável, reversível e proporcional ao risco da aplicação. A segurança do *deploy* inclui também governação, ou seja, a capacidade de explicar, perante uma auditoria ou um incidente, quem decidiu, o que foi aprovado, que evidência suportou a decisão e como se garantiu a integridade do que chegou a produção.

Este capítulo complementa dois outros:
- **CI/CD Seguro** - onde se garante integridade do *build*, rastreabilidade técnica e controlo do pipeline.  
- **Monitorização e Operações** - onde se cobre a deteção de anomalias, resposta a incidentes e validação em *runtime*.

---

## 🧭 O que cobre tecnicamente {#-o-que-cobre-tecnicamente}

O âmbito técnico do *deploy* seguro inclui, pelo menos, os seguintes eixos:

- Aprovação formal e *gates* automáticos de *release*, com critérios definidos por severidade e criticidade (L1–L3).  
- Promoção apenas a partir de artefactos assinados, com proveniência verificável e SBOM associado.  
- Validação funcional e de segurança em *staging* antes da promoção.  
- Gestão rigorosa de credenciais e segredos usados no momento do *deploy* (mínimo privilégio, curta duração, auditoria).  
- *Rollback* seguro, configurado e testado periodicamente.  
- Rastreabilidade *end-to-end*, permitindo traçar cada incidente até ao *commit* e artefacto original.  
- Monitorização pós-*deploy*, para avaliar saúde e integridade em tempo útil e suportar decisões de contenção.

Estes elementos devem ser aplicados como um conjunto coerente de controlos, porque a robustez do processo resulta da complementaridade entre prevenção (*gates* e proveniência), deteção (monitorização), contenção (*rollback* e *feature flags*) e auditoria (rastreabilidade e evidência).

---

## Automação e Governação no Deploy {#-automação-e-governação-no-deploy}

O *deploy* seguro combina automação extensiva com governação explícita, e distingue dois tipos de decisão.

### Decisões Determinísticas (Automação Soberana) {#decisões-determinísticas-automação-soberana}

Quando critérios são **objetivos, reprodutíveis e isentos de contexto**, a automação pode operar sem intervenção humana:

- **Gates técnicos**: SCA ou scanner de imagens deteta CVE crítico → bloqueio automático
- **Proveniência**: Assinatura de artefacto inválida → rejeição automática
- **Rollback automático**: Métrica de erro >threshold → reversão imediata
- **Secret scanning**: Credencial detetada → build interrompido

**Princípio**: a automação determinística pode operar sem aprovação humana quando os critérios estão formalmente definidos e versionados.

### Decisões Não-Determinísticas (Governação Obrigatória) {#decisões-não-determinísticas-governação-obrigatória}

A automação não determinística não deve operar sem governação humana.

Quando decisões envolvem **contexto, trade-offs ou heurísticas**, exigem validação humana e rastreabilidade:

- **Exceções a findings**: CVE não-aplicável → AppSec aprova + justificação + validade temporal
- **Aprovação de go/no-go**: Risco residual aceite → aprovadores da Política 26 §4.1 (Tech Lead; + AppSec Engineer em L2; + CISO, ou Security Officer por delegação do CISO, em L3, em aprovação por três papéis), com os critérios do Product Owner + evidência
- **Rollback de BD**: Migração reversível mas com perda de dados → SRE + Gestão decidem

**Princípio**: toda a decisão não determinística exige:
- **Quem** (papel responsável)
- **Quando** (timestamp + validade)
- **Porquê** (justificação técnica)
- **Evidência** (documentação auditável)

**Princípio**: no grau por omissão (AP1), as decisões não determinísticas não são automatizadas. A automação pode assistir, e a decisão fica com uma pessoa, com validação, aprovação e rastreabilidade. Com apetite AP2 ou AP3 declarado e a preparação que ele exige, decide-se por critérios pré-aprovados, com a pessoa onde o grau a põe: na amostragem e nas exceções em AP2, nos critérios e no mandato em AP3. As decisões de governação (classificar, aprovar exceções, aceitar risco) ficam sempre com uma pessoa ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)).

### Guardrails de Automação {#guardrails-de-automação}

Mesmo as decisões automatizadas têm limites explícitos para ações irreversíveis:

| Ação | Limite | Razão |
|------|--------|-------|
| Rollback automático | Até N-1 versão apenas (escolha do Manual) | Prevenir cascata de reversões |
| Purga de dados | Sempre manual + aprovação | Irreversível |
| Alteração de permissões | Sempre manual + revisão | Impacto lateral alto |
| Injeção de segredos | Ambientes aprovados apenas | Prevenir fuga de segredos |

**Princípio**: a automação não deve executar ações irreversíveis ou com impacto lateral crítico sem intervenção humana. Mesmo em contextos determinísticos, as ações de alto risco exigem aprovação.

A fronteira é a das [classes sensíveis do apetite](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis): irreversível de facto (purga, destruição, publicação pública), identidades e permissões, rede, configuração de segurança, que ficam sempre com intervenção humana em qualquer grau de apetite. Uma promoção ou um *deploy* que o *rollback* automático testado desfaz não é irreversível para este efeito: com apetite AP3 declarado e a sua preparação, segue os critérios pré-aprovados.

---

## 🔐 Gestão de Exceções {#-gestão-de-exceções}

Exceções a gates automáticos (ex: CVE não-aplicável, falso positivo SAST) seguem processo formal:

1. **Template de exceção** (versionado em repo):
   ```yaml
   exception_id: EX-2026-001
   finding_id: SAST-SQL-001
   justification: "Query parametrizada, não-vulnerável"
   approved_by: "AppSec Engineer (email@example.com)"
   approved_date: "2026-01-04"
   expiration_date: "2026-03-05"  # Tecto da Política 05 §7 (p. ex. 60 dias em L2, Low/Medium)
   evidence: "link/to/code-review-PR-123"
   ```

2. **Aprovador por severidade**: a alçada da [Política 05 §6](/sbd-toe/assets/policies/policy-gestao-excecoes#6-alçadas-de-aprovação-por-nível-e-severidade), por nível e por severidade (em L3, Critical não é aceitável como exceção).

3. **Validade temporal**: Exceções expiram automaticamente (tectos da Política 05 §7: L1 90 dias; L2 60 dias (Low/Medium) e 30 dias (High); L3 30 dias (Low/Medium) e 14 dias (High); Critical 7 dias com plano de remediação, não aceitável em L3)

4. **Reavaliação**: Antes de expiração, nova análise obrigatória

---

## 🧪 Prescrição prática {#-prescrição-prática}

Numa organização madura, o *deploy* funciona como um mecanismo repetível de validação e contenção de risco, com evidência objetiva.

- **O que fazer**  
  Garantir que todos os *deploys* ocorrem apenas a partir de artefactos confiáveis, passam por *gates* e validações em *staging*, e têm *rollback* operacional pronto.

- **Como fazer**  
  Automatizar pipelines com configuração versionada, aplicar princípio do menor privilégio, ensaiar *rollback* em cadência definida e integrar a telemetria do *deploy* com monitorização e resposta a incidentes.

- **Quando**  
  Em cada *release*, em alterações relevantes de infraestrutura/configuração e sempre que um incidente exija contenção ou reversão.

- **Porquê**  
  Porque o *deploy* é o ponto onde uma falha pode ter impacto imediato na disponibilidade, integridade e exposição. Estas práticas alinham-se com controlos de referência (ex.: NIST SSDF na validação e verificação; SLSA na proveniência), e suportam exigências típicas de frameworks e obrigações de cibersegurança aplicáveis ao software em produção.

---

## 👥 Papéis envolvidos {#-papéis-envolvidos}

O *deploy* seguro exige coordenação entre vários papéis:

- **Dev** → garante que o artefacto está pronto, versionado e documentado.  
- **QA/Testes** → executa validações funcionais e de segurança em *staging*.  
- **AppSec** → define *gates*, critérios e processo de exceções com rastreabilidade e validade temporal.  
- **DevOps / SRE** → executa pipelines, prepara *rollback* e assegura rastreabilidade técnica e evidência.  
- **Tech Lead** → aprova o *go/no-go* e o *deploy* em produção, com os outros aprovadores do nível (Políticas 26 §4.1 e 25 §4).  
- **Product Owner** → define os critérios de aceitação da release; o risco residual é aceite pela alçada da Política 03 §7.

É esta distribuição de responsabilidades que permite a cada *deploy* resistir a falhas operacionais e a escrutínio regulatório.

---

## 📜 Políticas Organizacionais Relevantes {#-políticas-organizacionais-relevantes}

| Política | Obrigatória? | Aplicação | Conteúdo mínimo |
|----------|--------------|-----------|-----------------|
| [Política de Deploy Seguro](/sbd-toe/assets/policies/policy-deploy-seguro) | Sim | DevOps / SRE + AppSec | Promoção apenas de artefactos com proveniência verificada (hash em L1; assinatura em L2/L3) e rastreáveis; *gates* de segurança em todos os níveis; validação em staging em L2/L3; evidência |
| [Política de Aprovação de Release](/sbd-toe/assets/policies/policy-aprovacao-release) | Sim | Tech Lead + AppSec (aprovação); Product Owner (critérios) | *Gates* formais; critérios por criticidade; exceções registadas e temporais |
| [Política de Rollback](/sbd-toe/assets/policies/policy-rollback) | Sim | DevOps / SRE | *Rollback* definido por tipo, testado periodicamente, com evidência |
| [Política de Monitorização Pós-Deploy](/sbd-toe/assets/policies/policy-monitorizacao-pos-deploy) | Sim em L2/L3; recomendado em L1 | DevOps / SRE | Métricas/alertas; correlação com eventos de *deploy*; processo de resposta |
| [Política de Logging Estruturado](/sbd-toe/assets/policies/policy-logging-estruturado) | Sim | DevOps / SRE + AppSec | Eventos de segurança obrigatórios; formato estruturado; retenção; correlação com eventos de *deploy* |

Na versão impressa, consultar o **Anexo de Políticas Organizacionais do manual**, onde estas políticas estão consolidadas transversalmente.
