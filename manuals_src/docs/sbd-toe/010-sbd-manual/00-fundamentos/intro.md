---
id: intro
title: Fundamentos do Manual Técnico
sidebar_label: Introdução
description: Fundamentos conceptuais do SbD-ToE, estrutura do manual, papéis, governação e baseline obrigatório
tags: [fundamentos, introducao, manual, estrutura, roles, baseline, governanca]
sidebar_position: 0
---

import UseCaseCard from '@site/src/components/UseCaseCard';
import UseCaseGrid from '@site/src/components/UseCaseGrid';

# Fundamentos do Manual Técnico

Este capítulo estabelece os **fundamentos conceptuais e operacionais** do *Security by Design – Theory of Everything (SbD-ToE)*.  
Define como o manual deve ser lido, aplicado e governado, e clarifica os **princípios não negociáveis** que orientam todos os capítulos.

O SbD-ToE **não é um catálogo de boas práticas** nem um guia opcional.  
É um **modelo prescritivo**, proporcional ao risco, baseado em evidência e suportado por mecanismos formais de governação organizacional.

---

## 🧭 O que este manual é (e não é) {#-o-que-este-manual-é-e-não-é}

**O SbD-ToE é:**
- Um sistema integrado para desenhar, desenvolver, operar e governar software seguro;
- Um modelo onde práticas técnicas, pessoas e decisões organizacionais estão ligadas;
- Um manual aplicável a aplicações, pipelines, infraestrutura, equipas e à relação com fornecedores.

**O SbD-ToE não é:**
- Um conjunto de recomendações facultativas;
- Um manual dependente de ferramentas específicas;
- Um modelo baseado em confiança implícita ou decisões locais não rastreadas.

---

## 📚 Estrutura e navegação {#-estrutura-e-navegação}

Este capítulo funciona como ponto de entrada para os fundamentos do manual:

1. **[Como Usar o Manual](./como-usar)**  
   Guia de leitura e aplicação por perfil (Dev, AppSec, Gestão, Procurement, etc.).

2. **[Papéis e Responsabilidades](./roles-responsabilidades/intro)**  
   Definição clara dos papéis envolvidos, respetivas responsabilidades e alçadas de decisão.

3. **[Baseline Obrigatório](./baseline)**  
   Conjunto mínimo de obrigações técnicas e organizacionais que **todas as aplicações** devem cumprir, independentemente de tecnologia ou equipa.

---

## 🏛️ Princípios fundamentais {#️-princípios-fundamentais}

Ao longo de todo o manual, aplicam-se os seguintes princípios:

- **A segurança não é opcional nem local**: práticas não aplicadas requerem decisão formal.
- **A automação executa, a governação autoriza**: pipelines, ferramentas e processos não substituem responsabilidade organizacional.
- **Toda a exceção é explícita, temporária e rastreável**.
- **O ciclo de vida é completo**: formação, onboarding, execução, validação contínua e offboarding fazem parte do modelo.
- **O manual prescreve a quem opera dentro do seu processo**: no seu domínio diz como fazer; noutros domínios da organização diz o que tem de existir, não como trabalham; a quem entrega de fora pede alinhamento demonstrável — a obrigação de um fornecedor nasce do contrato, não deste manual.

Estes princípios são operacionalizados nos capítulos organizacionais e técnicos do manual.

---

## 🤖 Os três usos da IA {#tres-usos-ia}

A IA entra no software de três formas:
1. **Construir IA:** treinar, ajustar (*fine-tuning*) ou servir modelos, com os seus dados de treino e os seus pesos.
2. **Usar IA no ciclo de vida do software:** pessoas e agentes que usam IA para especificar, escrever, rever, testar, implantar e operar software.
3. **A IA como produto:** um componente de IA autónomo, ou integrado num produto de software ou, através de software, num processo da organização.

Nos três casos, a IA assenta nos mesmos elementos que o resto do software: código, dependências, *containers*, infraestrutura, identidades e dados. Enquanto a infraestrutura for esta, esses elementos têm de ser seguros por desenho como quaisquer outros, e por isso a IA não tem um manual à parte e atravessa os capítulos. O que a IA acrescenta, como o comportamento que varia de uma execução para a seguinte, o conteúdo que pode trazer instruções escondidas ou os agentes que actuam sobre sistemas reais, é tratado no capítulo onde o elemento correspondente é tratado.

<UseCaseGrid>
  <UseCaseCard
    title="Construir IA"
    summary="Treino e fine-tuning, datasets, pesos e modelos servidos em infraestrutura própria. Tratado nos caps. 03, 05, 09 e 10 e na Política 39."
    to="/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-011"
  />
  <UseCaseCard
    title="Usar IA no ciclo de vida"
    summary="Assistentes e agentes que especificam, escrevem, revêem, testam e operam software, e as ferramentas de IA das pessoas do ciclo de vida. Tratado no anexo de automatismos, nas Políticas 16 e 38 e nos playbooks."
    to="/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos"
  />
  <UseCaseCard
    title="A IA como produto"
    summary="Componentes de IA, com ou sem agentes, no produto ou em processos da organização. Tratado nos caps. 03, 04, 05, 11 e 12 e no cross-check do AI Act."
    to="/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#ai-ml"
  />
</UseCaseGrid>

O Manual trata a IA como um instrumento, escolhido e avaliado pela tarefa a que se destina. Um agente nem sempre se comporta da mesma forma perante o mesmo pedido e pode fazer mais do que lhe pediram, e nenhum agente nem nenhuma ferramenta chega sozinho para verificar o que foi feito. Um agente que conhece a ferramenta que o verifica consegue satisfazê-la sem estar certo, e por isso a verificação usa instrumentos que o agente não controla e de natureza diferente, amostras revistas por pessoas e a observação do resultado em produção. Os erros de um modelo tendem a repetir-se em muitas alterações, e dois agentes sobre o mesmo modelo não são verificadores independentes. O que a IA fez fica visível e registado, para que a sua qualidade se possa medir e melhorar. O [modelo de apetite ao risco](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite), que decide em que pontos intervém uma pessoa, assenta nestas premissas.

| Uso | O que inclui | Onde é tratado |
|---|---|---|
| **Construir IA** | Treino e *fine-tuning*, *datasets*, pesos, modelos servidos em infraestrutura própria | [Cap. 03, US-12](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-12---threat-modeling-estendido-para-componentes-aiml-não-agentic); [Cap. 05, `DEP-011` a `DEP-014`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-011) e [Política 39](/sbd-toe/assets/policies/policy-ai-bom-supply-chain); [Cap. 09, inferência *self-hosted*](/sbd-toe/sbd-manual/containers-imagens/addon/self-hosted-inference); [Cap. 10, *eval suites*](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#c5-eval-suites) |
| **Usar IA no ciclo de vida** | Assistentes e agentes na especificação, no código, na revisão, nos testes, no pipeline, na infraestrutura e na operação; as ferramentas de IA que as pessoas do ciclo de vida usam, dentro e fora do IDE | [Cap. 02, anexo de automatismos](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos) (A0–A4, `REQ-AGN`, apetite) e requisitos [`IDE-*`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#ide); [Política 16](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio); [Política 38](/sbd-toe/assets/policies/policy-mandates-agentes); caps. 06, 07, 08 e 10; os playbooks [Agentic SDLC](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-agentic-sdlc) e [Um sprint com agentes](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-sprint-com-agentes) |
| **A IA como produto** | Componentes de IA, com ou sem agentes, no produto ou em processos da organização | [Cap. 03, US-11](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-11); [Cap. 04, padrões para sistemas de IA](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#ai-ml) (`ARC-014`, `ARC-015`); Cap. 05; [Cap. 11, US-18](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-18); [Cap. 12, US-13](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-13); [cross-check do AI Act](/sbd-toe/cross-check-normativo/ai-act/intro) |

O que a IA muda em cada capítulo de construção:

| Capítulo | O que a IA muda ali |
|---|---|
| [01 · Classificação](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro) | A automação com impacto real e o comportamento não determinístico pesam na selecção de controlos pela regra de reforço; o nível da aplicação não muda por se usar IA |
| [02 · Requisitos](/sbd-toe/sbd-manual/requisitos-seguranca/intro) | Os graus de autonomia dos agentes, o apetite ao risco, a especificação entregue a um agente e as ferramentas de IA do posto de trabalho |
| [03 · Threat Modeling](/sbd-toe/sbd-manual/threat-modeling/intro) | As ameaças próprias de agentes e de componentes de IA, e a IA usada pelos atacantes |
| [04 · Arquitetura](/sbd-toe/sbd-manual/arquitetura-segura/intro) | Os componentes de IA como participantes nas fronteiras de confiança, os agentes como *principals* e uma fronteira única para as [fontes de conhecimento do agente](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#rag-patterns) |
| [05 · Dependências](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro) | Modelos, *datasets*, servidores MCP e *prompts* no inventário de IA, versões fixadas e fornecedores aprovados; pacotes propostos por agentes que não existem ou foram registados com código malicioso |
| [06 · Desenvolvimento](/sbd-toe/sbd-manual/desenvolvimento-seguro/intro) | O código gerado tratado como código de terceiros, os *prompts* e as *skills* como código, e a revisão independente dos PRs escritos por agentes |
| [07 · CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro) | Os agentes como identidades na pipeline, e o pipeline e os *guardrails* fora do alcance dos agentes que eles controlam |
| [08 · IaC](/sbd-toe/sbd-manual/iac-infraestrutura/intro) | Os agentes que planeiam e aplicam infraestrutura, e a minimização do contexto que lhes chega |
| [09 · Containers](/sbd-toe/sbd-manual/containers-imagens/intro) | A inferência em infraestrutura própria, os pesos do modelo como activo crítico e o isolamento das cargas de inferência |
| [10 · Testes](/sbd-toe/sbd-manual/testes-seguranca/intro) | A IA no processo de testes, as *eval suites* para agentes e os testes que o agente avaliado não pode enfraquecer |
| [11 · Deploy](/sbd-toe/sbd-manual/deploy-seguro/intro) | Os *gates* de release para sistemas com agentes, o *canary* de modelo e a descida automática da autonomia |
| [12 · Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro) | A telemetria dos agentes, o registo por invocação de ferramenta, o orçamento de consumo e a detecção de acções fora do mandato |

Fora da construção, o [cap. 13](/sbd-toe/sbd-manual/formacao-onboarding/addon/formacao-uso-seguro-ia-tooling) trata a formação em uso seguro de IA, incluindo a literacia que o AI Act pede no art. 4.º às pessoas do ciclo de vida, e o [cap. 14](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-21) a contratação dos fornecedores de modelos.

O Manual pressupõe que a organização tem uma política de uso de IA, como parte da sua governação da segurança da informação e da IA (por exemplo, nos sistemas de gestão da ISO/IEC 27001 e da ISO/IEC 42001), e cobre a parte dessa política que toca o ciclo de vida do software: as ferramentas de IA em que as pessoas do ciclo de vida trabalham com código, especificações, documentos de arquitectura, registos ou dados da aplicação, dentro ou fora do IDE ([Política 16](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#2-âmbito)). O uso geral de IA pela organização fica fora do âmbito do Manual.

A IA usada por atacantes fica fora destes três usos, porque é uma mudança na ameaça, e entra no *threat modeling* como qualquer outra capacidade do atacante ([Cap. 03](/sbd-toe/sbd-manual/threat-modeling/addon/metodologias-e-ferramentas#playbook-agentic)). Uma das suas consequências é encurtar o tempo entre a divulgação de uma vulnerabilidade e a sua exploração. Os prazos de correcção do Manual já tratam um indício de exploração activa como razão para antecipar a correcção ([Política 19 §4.3](/sbd-toe/assets/policies/policy-estrategia-testes#43-slas-de-triagem-e-resolução)), e a sua adequação revê-se com a própria política.

