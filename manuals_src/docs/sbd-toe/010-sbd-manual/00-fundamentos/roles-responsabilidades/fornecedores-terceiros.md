---
id: fornecedores-terceiros
title: Fornecedores / Terceiros
sidebar_label: 🤝 Fornecedores / Terceiros
description: Responsabilidades de Fornecedores e Terceiros no SbD-ToE
tags: [fornecedores, terceiros, supply-chain, responsabilidades]
sidebar_position: 13
---

# Fornecedores / Terceiros

## Visão Geral {#visão-geral}

Fornecedores e terceiros são **parte da cadeia de responsabilidade e estão fora do domínio de prescrição do manual**.  
O manual diz à organização o que tem de exigir, verificar e registar; não diz ao fornecedor como trabalhar — o que se exige dele vive no contrato. Um fornecedor que adote o SbD-ToE passa a encontrar aqui as suas próprias práticas.

A fronteira desloca-se com o processo, não com o contrato: quem é contratado para trabalhar dentro dos repositórios, pipelines e ambientes da organização opera dentro do processo dela, e as práticas aplicam-se-lhe como a qualquer equipa (Cap. 14, US-15 a US-20).

### Responsabilidades Principais {#responsabilidades-principais}
- Cumprem cláusulas contratuais de segurança (Cap. 14)
- Entregam SBOM atualizado e evidência de conformidade
- Garantem que componentes externos respeitam requisitos de segurança
- Submetem-se a validação periódica

### Contexto Organizacional {#contexto-organizacional}
São críticos para **NIS2** e **DORA**, que obrigam a gestão explícita da cadeia de fornecimento digital (Art. 21 NIS2, Art. 28-30 DORA) e avaliação contínua de terceiros.

## Enquadramento Regulatório {#enquadramento-regulatório}

Gestão da cadeia de fornecimento é exigência explícita em:
- **NIS2**: Art. 21 - Medidas de gestão de risco de cibersegurança da cadeia de abastecimento
- **DORA**: Art. 28-30 - Gestão do risco de ICT de terceiros

---

## Atividades por Capítulo {#atividades-por-capítulo}

O que a organização exige, verifica e regista, por capítulo:

### Cap. 05 - Dependências e SBOM {#cap-05---dependências-e-sbom}
A organização exige **SBOM atualizado** dos componentes entregues e verifica-o na aceitação, para manter rastreabilidade completa da cadeia.

### Cap. 08-09 - IaC e Containers {#cap-08-09---iac-e-containers}
A organização exige **validação de vulnerabilidades e assinatura digital** nos módulos IaC e imagens fornecidos, e verifica-as antes da promoção.

### Cap. 13 - Formação e Onboarding {#cap-13---formação-e-onboarding}
A organização exige e regista a **formação mínima** antes de conceder acesso a sistemas ou dados (NIS2/DORA compliance): obrigatória a partir de L2; em L1 recomendada, com termo de responsabilidade obrigatório.

**User Stories:**
- [US-13: Operacionalização de Formação de Terceiros](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-13---operacionalização-de-formação-de-terceiros) - Receber formação obrigatória (GRC / Compliance / Gestão Executiva responsável por garantir)

### Cap. 14 - Governança e Contratação {#cap-14---governança-e-contratação}
A organização fixa as **cláusulas contratuais de segurança**, valida o fornecedor antes do onboarding, monitoriza a conformidade ao longo do contrato e executa o offboarding formal no fim.

**User Stories:**
- [US-03: Validação contínua de fornecedores](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-03---validação-contínua-de-fornecedores) - GRC valida conformidade
- [US-15: Preparação Técnica e Validação de Contractors pré-Acesso](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-15---preparação-técnica-e-validação-de-contractors-pré-acesso) - Security Champion + RH / PeopleOps executam preparação
- [US-17: Offboarding Seguro de Contractors e Rescisão de Fornecedores](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-17---offboarding-seguro-de-contractors-e-rescisão-de-fornecedores) - Security Champion + RH / PeopleOps + DevOps / SRE executam offboarding
- [US-14: Reavaliação contínua e rotação de fornecedores pós-onboarding](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-14---reavaliação-contínua-e-rotação-de-fornecedores-pós-onboarding) - Submeter-se a reavaliação
- [US-18: Monitorização Contínua de Conformidade de Fornecedores (Alertas e Escalação)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-18---monitorização-contínua-de-conformidade-de-fornecedores-alertas-e-escalação) - Permitir monitorização (AppSec Engineer / Operações (Ops) executam)
- [US-16: Trilho de Formação Obrigatória pré-Acesso (Contractors)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-16---trilho-de-formação-obrigatória-pré-acesso-contractors) - Cumprir a formação antes do acesso (CISO / Training Manager responsável por executar)

---

## Referências aos Capítulos {#referências-aos-capítulos}

Para contexto e enquadramento completo:

- [Cap. 05 - Dependências e SBOM](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro)
- [Cap. 08 - IaC e Infraestrutura](/sbd-toe/sbd-manual/iac-infraestrutura/intro)
- [Cap. 09 - Containers e Imagens](/sbd-toe/sbd-manual/containers-imagens/intro)
- [Cap. 13 - Formação e Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)
- [Cap. 14 - Governança e Contratação](/sbd-toe/sbd-manual/governanca-contratacao/intro)
