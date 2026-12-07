---
id: arquitetos-software
title: Arquitetos de Software
sidebar_label: 🏗️ Arquitetos de Software
description: Responsabilidades dos Arquitetos de Software no SbD-ToE
tags: [arquitetura, design, seguranca, responsabilidades]
sidebar_position: 6
---

# Arquitetos de Software

## Visão Geral {#visão-geral}

Arquitetos desenham soluções que **resistem ao tempo e às ameaças**.  
Garantem que princípios de segurança estão embutidos nas decisões estruturais desde o início. Aplicam **padrões seguros desde a fundação**.

### Responsabilidades Principais {#responsabilidades-principais}
- Desenham soluções com padrões seguros (Cap. 04)
- Antecipam implicações de risco em integrações e fluxos de dados
- Garantem consistência da arquitetura em pipelines, IaC e deploys
- Tomam decisões arquiteturais documentadas (ADR)
- São donos das regras de desenho: aceitam as *policies* que as verificam de forma automática e aprovam as exceções a essas regras

### Contexto Organizacional {#contexto-organizacional}
O trabalho dos arquitetos suporta princípios de *security by design* previstos em **GDPR**, **AI Act** e também obrigações de **NIS2** relacionadas com planeamento de medidas técnicas adequadas. Sem arquitetura segura, correções posteriores são caras e ineficazes.

## Enquadramento Regulatório {#enquadramento-regulatório}

Concretizam:
- **GDPR** (proteção de dados desde a conceção, art. 25.º) e **AI Act** (sistemas de IA de risco elevado «concebidos e desenvolvidos de maneira que alcancem um nível apropriado de exatidão, solidez e cibersegurança», art. 15.º, n.º 1)
- **NIS2**: Medidas técnicas estruturais adequadas

---

## Atividades por Capítulo {#atividades-por-capítulo}

### Cap. 02 - Requisitos de Segurança {#cap-02---requisitos-de-segurança}
Rever **classificação e requisitos** sempre que ocorra integração crítica ou mudança estrutural relevante.

**User Stories:**
- [US-02: Revisão por alteração relevante](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-02---revisão-por-alteração-relevante) - Atualizar controlos e rastreabilidade
- [US-22: Avaliação da exposição criptográfica](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-22) - Registo e plano de transição quando a protecção tem de valer para lá do horizonte (`ENC-010`)

### Cap. 03 - Threat Modeling {#cap-03---threat-modeling}
Criar **modelo de ameaça inicial** com DFDs e STRIDE/LINDDUN, validar arquitetura identificando ameaças críticas antes do design, atualizar modelo em alterações significativas, aplicar LINDDUN quando há tratamento de dados pessoais.

**User Stories:**
- [US-01: Criação do modelo de ameaça](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-01---criação-do-modelo-de-ameaça) - Riscos visíveis desde o início
- [US-02: Validação de arquitetura com threat modeling](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-02---validação-de-arquitetura-com-threat-modeling) - Identificar ameaças antes do design
- [US-03: Atualização do modelo após alteração técnica](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-03---atualização-do-modelo-após-alteração-técnica) - Manter modelo válido
- [US-08: Aplicação LINDDUN quando existir tratamento de dados pessoais  (novo)](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-08---aplicação-linddun-quando-existir-tratamento-de-dados-pessoais--novo) - Cobertura de ameaças GDPR

### Cap. 04 - Arquitetura Segura {#cap-04---arquitetura-segura}
Definir **princípios de arquitetura segura**, produzir ficha de arquitetura com controlos, registar decisões (ADR) com racional de segurança, rever trust boundaries e integrações, sincronizar modelo de ameaças com decisões, manter triggers de revisão, catálogo de padrões seguros, especificar controlos de isolamento, executar threat modeling no design inicial L2-L3.

**User Stories:**
- [US-01: Definição de princípios e baseline de arquitetura segura](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-01---definição-de-princípios-e-baseline-de-arquitetura-segura) - Orientar decisões técnicas
- [US-02: Ficha de solução com controlos e rastreabilidade arquitetural](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-02---ficha-de-solução-com-controlos-e-rastreabilidade-arquitetural) - Solução segura e escalável
- [US-04: Gestão de decisões arquiteturais (ADR)](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-04---gestão-de-decisões-arquiteturais-adr) - Rastreabilidade e consistência
- [US-05: Revisão de fronteiras de confiança e integrações](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-05---revisão-de-fronteiras-de-confiança-e-integrações) - Validar autenticação, autorização, isolamento
- [US-09: Sincronização Threat Modeling ↔ Arquitetura](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-09---sincronização-threat-modeling--arquitetura) - Controlos cobrem ameaças
- [US-11: Triggers de “arquitetura viva” e disciplina de revisão](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-11---triggers-de-arquitetura-viva-e-disciplina-de-revisão) - Documentação atualizada
- [US-13: Catálogo de padrões de arquitetura segura (reutilização governada)](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-13---catálogo-de-padrões-de-arquitetura-segura-reutilização-governada) - Reutilização de designs validados
- [US-02: Ficha de solução com controlos e rastreabilidade arquitetural](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-02---ficha-de-solução-com-controlos-e-rastreabilidade-arquitetural) - Resiliência a sobre-carga e falhas
- [US-15: Identificação e governação de componentes não determinísticos](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-15---identificação-e-governação-de-componentes-não-determinísticos) - Especificar controlos proporcionais
- [US-19: Troca delimitada de mecanismos criptográficos](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-19) - Ponto de troca em ADR (L2) e troca demonstrada por teste (L3)
- [US-20: Fontes de conhecimento e memória de um agente](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-20) - Fronteira de confiança única para as fontes de conhecimento e memória entre sessões governada (com AppSec Engineer)

### Cap. 08 - IaC e Infraestrutura {#cap-08---iac-e-infraestrutura}
Colaborar na **segregação de ambientes** com tagging e permissões mínimas, governar módulos IaC com origem confiável.

**User Stories:**
- [US-02: Segregação de ambientes, tagging e permissões mínimas](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-02---segregação-de-ambientes-tagging-e-permissões-mínimas) - Isolamento e rastreabilidade
- [US-04: Governança e origem confiável de módulos](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-04---governança-e-origem-confiável-de-módulos) - Evitar propagação de más práticas

### Cap. 11-12 - Deploy e Operações {#cap-11-12---deploy-e-operações}
Apoiar desenho **resiliente de ambientes** de produção com padrões de disponibilidade e recuperação.

---

## Referências aos Capítulos {#referências-aos-capítulos}

Para contexto e enquadramento completo:

- [Cap. 02 - Requisitos de Segurança](/sbd-toe/sbd-manual/requisitos-seguranca/intro)
- [Cap. 03 - Threat Modeling](/sbd-toe/sbd-manual/threat-modeling/intro)
- [Cap. 04 - Arquitetura Segura](/sbd-toe/sbd-manual/arquitetura-segura/intro)
- [Cap. 07 - CI/CD Seguro](/sbd-toe/sbd-manual/cicd-seguro/intro)
- [Cap. 08 - IaC e Infraestrutura](/sbd-toe/sbd-manual/iac-infraestrutura/intro)
- [Cap. 11 - Deploy Seguro](/sbd-toe/sbd-manual/deploy-seguro/intro)
- [Cap. 12 - Monitorização e Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)
