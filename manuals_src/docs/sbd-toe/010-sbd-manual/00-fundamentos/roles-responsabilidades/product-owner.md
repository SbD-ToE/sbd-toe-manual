---
id: product-owner
title: Product Owner (PO)
sidebar_label: 📋 Product Owner (PO)
description: Responsabilidades do Product Owner no SbD-ToE
tags: [product-owner, po, produto, responsabilidades]
sidebar_position: 8
---

# Product Owner (PO)

## Visão Geral {#visão-geral}

Product Owner **equilibra negócio e segurança**, garantindo que esta não é vista como custo, mas como **valor intrínseco ao produto**.  
Responsável por priorizar requisitos de segurança, validar impacto de decisões arquiteturais e definir os critérios de aceitação de segurança de cada release.

### Responsabilidades Principais {#responsabilidades-principais}
- Equilibram prioridades de negócio com requisitos de segurança
- Garantem que as histórias de segurança entram e permanecem no backlog
- Aprovam critérios de aceitação que incluem segurança
- Definem os critérios de aceitação da release que informam o go/no-go, aprovado pelos papéis da Política 26 §4.1

### Contexto Organizacional {#contexto-organizacional}
O PO suporta obrigações de **DORA** (integração de segurança e continuidade digital em todos os produtos) e de **NIS2** (integração da gestão de risco nos processos de negócio).

## Enquadramento Regulatório {#enquadramento-regulatório}

Apoia:
- **DORA**: Integração da resiliência digital no ciclo de vida
- **NIS2**: Incorporação da gestão de risco no negócio

---

## Atividades por Capítulo {#atividades-por-capítulo}

### Cap. 01 - Classificação de Aplicações {#cap-01---classificação-de-aplicações}
Validar **classificações de risco** em função dos objetivos estratégicos do produto.

### Cap. 02 - Requisitos de Segurança {#cap-02---requisitos-de-segurança}
Selecionar **requisitos aplicáveis ao projeto** proporcionais ao risco. Garantir que cada requisito no backlog contém critérios de aceitação de segurança claros e testáveis.

**User Stories:**
- [US-01: Seleção de requisitos por criticidade](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-01---seleção-de-requisitos-por-criticidade) - Segurança proporcional ao risco
- [US-05: Definição de critérios de validação](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-05---definição-de-critérios-de-validação) - Validação consistente
- [US-23: Especificação de segurança para implementação por agente](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-23) - Especificação versionada, com os requisitos aplicáveis, para cada alteração entregue a um agente (com Tech Lead)

### Cap. 03 - Threat Modeling {#cap-03---threat-modeling}
Priorizar **ameaças identificadas** de acordo com impacto no negócio, otimizando mitigação e investimento.

**User Stories:**
- [US-06: Validação de impacto no negócio](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-06---validação-de-impacto-no-negócio) - Otimizar recursos de mitigação

### Cap. 04 - Arquitetura Segura {#cap-04---arquitetura-segura}
Validar **impacto de requisitos de arquitetura** para priorizar mitigação. Gerir exceções com aprovação e controlos compensatórios.

**User Stories:**
- [US-08: Avaliação de impacto no negócio e priorização de trade-offs](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-08---avaliação-de-impacto-no-negócio-e-priorização-de-trade-offs) - Priorizar mitigação
- [US-10: Gestão de exceções arquiteturais com controlos compensatórios](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-10---gestão-de-exceções-arquiteturais-com-controlos-compensatórios) - Equilibrar risco e entrega (com AppSec Engineer)

### Cap. 05 - Dependências e SBOM {#cap-05---dependências-e-sbom}
Definir os **critérios de aceitação da release** perante findings e exceções; o go/no-go é aprovado pelos papéis da Política 26 §4.1.

### Cap. 07 - CI/CD Seguro {#cap-07---cicd-seguro}
Definir **gates de release** que bloqueiam versões inseguras, garantindo conformidade com thresholds estabelecidos.

### Cap. 11 - Deploy Seguro {#cap-11---deploy-seguro}
Definir os **critérios de segurança da release**; o go e o deploy em produção são aprovados pelos papéis das Políticas 26 §4.1 e 25 §4.

### Cap. 13-14 - Formação e Governança {#cap-13-14---formação-e-governança}
Assegurar que **formação e cláusulas contratuais** refletem práticas seguras e apoiam decisões de produto.

---

## Referências aos Capítulos {#referências-aos-capítulos}

Para contexto e enquadramento completo:

- [Cap. 01 - Classificação de Aplicações](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)
- [Cap. 02 - Requisitos de Segurança](/sbd-toe/sbd-manual/requisitos-seguranca/intro)
- [Cap. 03 - Threat Modeling](/sbd-toe/sbd-manual/threat-modeling/intro)
- [Cap. 04 - Arquitetura Segura](/sbd-toe/sbd-manual/arquitetura-segura/intro)
- [Cap. 05 - Dependências e SBOM](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro)
- [Cap. 07 - CI/CD Seguro](/sbd-toe/sbd-manual/cicd-seguro/intro)
- [Cap. 11 - Deploy Seguro](/sbd-toe/sbd-manual/deploy-seguro/intro)
- [Cap. 13 - Formação e Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)
- [Cap. 14 - Governança e Contratação](/sbd-toe/sbd-manual/governanca-contratacao/intro)
