---
id: gestao-executiva
title: Gestão Executiva / CISO
sidebar_label: 🏛️ Gestão Executiva / CISO
description: Responsabilidades da Gestão Executiva no SbD-ToE
tags: [gestao-executiva, ciso, governance, responsabilidades]
sidebar_position: 10
---

# Gestão Executiva / CISO

## Visão Geral {#visão-geral}

Gestão Executiva **dá direção e garante condições de aplicação**.  
Sem patrocínio ao mais alto nível, segurança perde prioridade e recursos. CISO traduz estratégia em programas executáveis.

### Responsabilidades Principais {#responsabilidades-principais}
- Patrocinam e asseguram condições de aplicação do SbD-ToE
- Definem orçamento e apoiam a escolha de ferramentas e formação
- Assumem responsabilidade final pela governação da segurança
- Tomam decisões estratégicas sobre risco residual

### Contexto Organizacional {#contexto-organizacional}
Este papel é **central em NIS2 e DORA**, que explicitamente atribuem ao órgão de gestão a **responsabilidade pela supervisão e execução** de medidas de cibersegurança e resiliência operacional digital.

## Enquadramento Regulatório {#enquadramento-regulatório}

**NIS2** e **DORA** atribuem **responsabilidade explícita ao órgão de gestão** pela segurança digital e resiliência operacional.

---

## Atividades por Capítulo {#atividades-por-capítulo}

### Cap. 01 - Classificação de Aplicações {#cap-01---classificação-de-aplicações}
Publicar **políticas organizacionais formais** (Classificação de Risco, Aceitação de Risco, Revisão Periódica, Rastreabilidade/Auditoria) para assegurar critérios uniformes.

**User Stories:**
- [Políticas organizacionais formais](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle) - Operação uniforme e auditável

### Cap. 02 - Requisitos de Segurança {#cap-02---requisitos-de-segurança}
Aprovar **modelos de requisitos mínimos** e publicar política de aplicação com formação para equipas técnicas.

**User Stories:**
- [US-13: Política, Formação e Procedimentos Operacionais](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-13---política-formação-e-procedimentos-operacionais) - Procedimentos e SLAs claros (com GRC / Compliance)

### Cap. 04 - Arquitetura Segura {#cap-04---arquitetura-segura}
Estabelecer **processo formal de aprovação de arquitetura para L3**, com comité técnico ou governance review.

**User Stories:**
- [US-14: Revisão formal de arquitetura para L3 (governação reforçada)](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-14---revisão-formal-de-arquitetura-para-l3-governação-reforçada) - Mitigar riscos estruturais antes do go-live (com Arquitetos de Software)

### Cap. 05-09 - Tooling e Infraestrutura {#cap-05-09---tooling-e-infraestrutura}
Apoiar **investimento em ferramentas** (SCA, SAST, DAST, SBOM, policy engines) e processos automatizados.

### Cap. 07 - CI/CD Seguro {#cap-07---cicd-seguro}
Visualizar **dashboard de métricas de CI/CD** (cobertura, exceções, gate blocks, tempo remediação) para decisão informada.

**User Stories:**
- [US-12: Métricas e conformidade organizacional](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-12---métricas-e-conformidade-organizacional) - Ação corretiva estratégica

### Cap. 10 - Testes de Segurança {#cap-10---testes-de-segurança}
Estabelecer **critérios de aceitação de segurança por release** e processo de aceitação de risco residual.

**User Stories:**
- [US-07: Critérios de release e aceitação de risco](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-07---critérios-de-release-e-aceitação-de-risco) - Decisões go/no-go informadas

### Cap. 11 - Deploy e Operações {#cap-11---deploy-e-operações}
Decidir sobre **riscos elevados em produção**, garantir rastreabilidade commit → build → release → deploy.

**User Stories:**
- [US-05: Rastreabilidade end-to-end](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-05---rastreabilidade-end-to-end) - Auditar decisões de risco (Product Owner responsável)

### Cap. 13 - Formação e Onboarding {#cap-13---formação-e-onboarding}
Executar **simulações de incidentes** (war room) regularmente, definir KPIs de capacitação, garantir formação mínima para terceiros, definir trilho obrigatório por perfil de contractor.

**User Stories:**
- [US-08: War Room e Simulações de Incidentes](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-08---war-room-e-simulações-de-incidentes) - Validar processos de resposta (com GRC / Compliance)
- [US-14: KPIs de Capacitação e Reporte (GRC)](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-14---kpis-de-capacitação-e-reporte-grc) - Avaliar impacto real (com GRC / Compliance)
- [US-13: Operacionalização de Formação de Terceiros](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-13---operacionalização-de-formação-de-terceiros) - Cumprir NIS2/DORA (com GRC / Compliance)

### Cap. 14 - Governança e Contratação {#cap-14---governança-e-contratação}
Definir e monitorizar **KPIs de governação**, designar Security Champion por aplicação crítica, consolidar e reportar KPIs, formalizar modelo de governação com alçadas.

**User Stories:**
- [US-05: KPIs de governação](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-05---kpis-de-governação) - Avaliar eficácia SbD-ToE
- [US-09: Designação formal de owners de segurança por aplicação](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-09---designação-formal-de-owners-de-segurança-por-aplicação) - Responsabilização clara
- [US-11: Consolidação de KPIs de governação e maturidade](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-11---consolidação-de-kpis-de-governação-e-maturidade) - Avaliar maturidade organizacional
- [US-12: Formalização de modelo de governação por nível de risco](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-12---formalização-de-modelo-de-governação-por-nível-de-risco) - Autoridade apropriada (com AppSec Engineer)
- [US-16: Trilho de Formação Obrigatória pré-Acesso (Contractors)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-16---trilho-de-formação-obrigatória-pré-acesso-contractors) - SLA antes de acesso técnico (com Training Manager)

---

## Referências aos Capítulos {#referências-aos-capítulos}

Para contexto e enquadramento completo:

- [Cap. 01 - Classificação de Aplicações](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)
- [Cap. 02 - Requisitos de Segurança](/sbd-toe/sbd-manual/requisitos-seguranca/intro)
- [Cap. 04 - Arquitetura Segura](/sbd-toe/sbd-manual/arquitetura-segura/intro)
- [Cap. 05 - Dependências e SBOM](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro)
- [Cap. 07 - CI/CD Seguro](/sbd-toe/sbd-manual/cicd-seguro/intro)
- [Cap. 09 - Containers e Imagens](/sbd-toe/sbd-manual/containers-imagens/intro)
- [Cap. 10 - Testes de Segurança](/sbd-toe/sbd-manual/testes-seguranca/intro)
- [Cap. 11 - Deploy Seguro](/sbd-toe/sbd-manual/deploy-seguro/intro)
- [Cap. 12 - Monitorização e Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)
- [Cap. 13 - Formação e Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)
- [Cap. 14 - Governança e Contratação](/sbd-toe/sbd-manual/governanca-contratacao/intro)
