---
id: intro
title: Capítulo 4 - Arquitetura Segura
description: Fundamentos, objetivos e enquadramento do capítulo dedicado à arquitetura segura no ciclo de vida de software
tags: [introducao, arquitetura, requisitos, segurança]
sidebar_position: 4
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="basilar" title="Capítulo Basilar">

Este capítulo é considerado **basilar** no modelo *Security by Design - Theory of Everything (SbD-ToE)*.
A sua aplicação é **obrigatória** para garantir a coerência, rastreabilidade e eficácia das restantes práticas de segurança.

Os capítulos basilares constituem a **fundação técnica e metodológica** do modelo, a ausência ou aplicação parcial de qualquer um destes compromete a **integridade global** do SbD-ToE, tornando inviável a adoção coerente das práticas operacionais e de governação.

</ChapterTypeCallout>


# Arquitetura Segura

No SbD-ToE, Arquitetura Segura é tratada como um **processo de decisão técnica explícita**, proporcional ao risco da aplicação (L1–L3).  
Decisões arquiteturais materializam a resposta a ameaças identificadas e condicionam requisitos, desenvolvimento, testes e operação, devendo ser validadas, versionadas e suportadas por evidência verificável.

Este capítulo define as práticas para garantir que a arquitetura de uma aplicação **atua como contenção e mitigação do risco estrutural**, através de:

- Delimitação de **zonas de confiança** e respetivas fronteiras
- **Segmentação lógica e física** de componentes e dados
- Controlo e validação de **fluxos interzonais**
- Suporte a **threat modeling, autenticação, controlo de acesso, validação e operações seguras**
- Documentação formal da arquitetura e rastreabilidade das decisões

Cobre diferentes estilos de arquitetura:

- Monólitos modernos e aplicações em 3 camadas
- Microserviços e API-first
- Ambientes híbridos e cloud-native
- Serverless e pipelines como arquitetura

---

## 🧭 Arquitetura segura e componentes não determinísticos {#-arquitetura-segura-e-componentes-não-determinísticos}

A Arquitetura Segura, no contexto do SbD-ToE, **não assume que todos os componentes do sistema sejam determinísticos**. Arquiteturas modernas podem integrar componentes cujo comportamento depende de processos probabilísticos, heurísticos ou inferenciais, introduzindo variabilidade nos resultados e desafios adicionais em termos de segurança, auditoria e controlo.

Estes componentes **não são tratados como exceções**, mas como **elementos arquiteturais de primeira ordem**, devendo ser explicitamente identificados, isolados e governados. A sua presença implica decisões conscientes ao nível da arquitetura, incluindo definição de fronteiras de confiança, mecanismos de supervisão, *fallbacks* operacionais, evidência de decisão e rastreabilidade face a ameaças e requisitos de segurança.

Este enquadramento aplica-se independentemente da tecnologia concreta utilizada. O foco do capítulo mantém-se na **governação arquitetural do risco**, assegurando que decisões não determinísticas permanecem controláveis, auditáveis e proporcionais ao nível de criticidade da aplicação.

A operacionalização deste enquadramento para sistemas com componentes AI/ML — LLMs, modelos preditivos, RAG, agentes autónomos — está definida em [Recomendações Avançadas — §AI/ML](./recomendacoes-avancadas#ai-ml) e no requisito [ARC-014](./addon/catalogo-requisitos-arquitetura#arc-014). Inclui trust boundaries específicas (training-time / inference-time / agentic), controlos arquitectónicos contra prompt injection (LLM01-2025), e isolamento de tool invocations agenticas (`AML.T0086`).

---

## 🧪 Prescrição prática: o quê, quem, como, quando, porquê e para quê {#-2-prescrição-prática-o-quê-quem-como-quando-porquê-e-para-quê}

### 📌 O que deve ser feito {#-o-que-deve-ser-feito}

1. **Definir zonas de confiança** e fronteiras explícitas
2. **Estabelecer padrões de arquitetura** proporcionais ao risco
3. **Documentar decisões de arquitetura** (ex: ADRs, diagramas versionados)
4. **Validar arquitetura antes de go-live** e em alterações significativas
5. **Registar e gerir exceções** quando requisitos não possam ser cumpridos

### ⚙️ Como deve ser feito {#️-como-deve-ser-feito}

- Aplicar técnicas de **Threat Modeling** (ex: DFD, STRIDE)
- Utilizar **modelos de referência reutilizáveis** ([diagramas de referência](./addon/diagramas-referencia))
- Implementar controlos como:
  - API Gateway com autenticação mútua
  - Segmentação de tráfego (ex: ACLs, namespaces, sub-redes)
  - Mecanismos de contenção (rate limiting, circuit breakers)
- Validar arquitetura com base nos critérios da [validação arquitetural](./addon/validacao-arquitetural)

### 📆 Quando aplicar {#-quando-aplicar}

| Momento                              | Ação esperada                                         |
|--------------------------------------|-------------------------------------------------------|
| Início de projeto                    | Definir ZTCs e padrão da arquitetura                    |
| Nova funcionalidade ou serviço       | Rever fronteiras e controlos interzonais              |
| Integração com terceiros             | Analisar implicações de confiança e exposição         |
| Refactoring ou migração tecnológica  | Avaliar risco de exposição adicional                  |
| Pré-produção                         | Validar arquitetura segundo requisitos e padrões      |

### 👥 Quem está envolvido e como {#-quem-está-envolvido-e-como}

| Papel/Função               | Responsabilidades técnicas                                         |
|----------------------------|--------------------------------------------------------------------|
| **Arquitetos de Software** | Definir modelos, diagramas e decisões                               |
| **Developer**              | Implementar e manter os controlos definidos                         |
| **QA**                     | Validar requisitos de arquitetura em testes                          |
| **AppSec Engineer**        | Participar em threat modeling e revisões de arquitetura              |
| **Product Owner**          | Avaliar impacto em prazos e custo                                   |
| **DevOps / SRE**           | Automatizar verificações de controlos de arquitetura                 |

> ✅ Toda exceção da arquitetura deve ser **registada, justificada e validada** com plano compensatório.

### 🎯 Porquê / Para quê {#-porquê--para-quê}

- Reduzir a superfície de ataque e limitar a propagação de falhas.
- Estabelecer uma fundação técnica sólida para todos os restantes controlos de segurança.
- Permitir decisões de design mais informadas, rastreáveis e auditáveis.
- Garantir proporcionalidade dos controlos com base no risco da aplicação.

---

## ⚠️ Caveats ou limitações da prescrição {#️-3-caveats-ou-limitações-da-prescrição}

- Nem todos os controlos podem ser aplicados a todas as arquiteturas - o modelo deve ser adaptado.
- Modelos inconsistentes, incompletos ou desatualizados **geram risco não rastreável**. **Relaciona.** Viola `ARC-010`; materializa `MT-059`.
- Threat modeling sem arquitetura clara **é ineficaz**. **Relaciona.** Viola `ARC-005`; materializa `MT-046`.
- Exceções não documentadas **invalidam a rastreabilidade e o controlo de risco residual**. **Relaciona.** Viola `CLA-007`; materializa `MT-066`.

---

## 💡 Exemplos de aplicação {#-4-exemplos-de-aplicação}

Num sistema L3 com microserviços e exposição a terceiros:

- A arquitetura define 4 zonas de confiança (frontend, backend, admin, terceiros).
- Cada fluxo interzonal está validado com autenticação, controlo de acesso e logging.
- O diagrama versionado é mantido no repositório, validado antes de cada release.
- Foi aprovada uma exceção justificada para uma dependência circular entre dois serviços, mitigada com timeouts e circuit breakers.
- A revisão de arquitetura foi feita com base no checklist da [validação arquitetural](./addon/validacao-arquitetural), com evidência de threat modeling e ADRs.

---

## 🧩 Ligações a outros capítulos {#-ligações-a-outros-capítulos}

| Capítulo                      | Relação técnica e de processo                                       |
|-------------------------------|---------------------------------------------------------------------|
| [Cap. 01 – Classificação da Criticidade Aplicacional](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro) | O nível de risco define a exigência e profundidade da arquitetura     |
| [Cap. 02 – Requisitos de Segurança](/sbd-toe/sbd-manual/requisitos-seguranca/intro) | Define os requisitos aplicacionais; os `ARC-*` são deste capítulo ([catálogo](./addon/catalogo-requisitos-arquitetura)) |
| [Cap. 03 – Threat Modeling](/sbd-toe/sbd-manual/threat-modeling/intro) | Usa a arquitetura como base para modelar ameaças                    |
| [Cap. 06 – Desenvolvimento Seguro](/sbd-toe/sbd-manual/desenvolvimento-seguro/intro) | Aplica controlos definidos pela arquitetura (ex: validações, filtros)|
| [Cap. 09 – Containers e Imagens](/sbd-toe/sbd-manual/containers-imagens/intro) | Define padrões de execução e isolamento coerentes com a arquitetura |

---

## 📜 Políticas Organizacionais Relevantes {#-políticas-organizacionais-relevantes}

| Política | Obrigatória | Aplicação | Conteúdo mínimo |
|----------|-------------|-----------|-----------------|
| [Política de Arquitetura Segura](/sbd-toe/assets/policies/policy-arquitetura-segura) | Sim | Todos os projetos; em L1 na forma simplificada (zonas de confiança, exposição, fronteiras e diagrama versionado) | Definição de princípios, padrões e controlos mínimos de arquitetura |
| [Política de Arquitetura Segura, §9 — Aprovação formal](/sbd-toe/assets/policies/policy-arquitetura-segura#9-aprovação-formal) | Sim (L2–L3) | Projetos L2–L3 (`ARC-003`) | Critérios formais de revisão e aprovação AppSec |
| [Política de CI/CD Seguro](/sbd-toe/assets/policies/policy-cicd-seguro) | Sim em L3; recomendado em L2 | Projetos com CI/CD | Validação automatizada da topologia no pipeline (`ARC-013`) |
| [Política de Rastreabilidade e Auditoria](/sbd-toe/assets/policies/policy-rastreabilidade) | Sim (L2–L3) | GRC, Arquitetura | Rastreabilidade de ADRs, evidências e decisões arquiteturais (`ARC-004`) |
| [Política de Gestão de Exceções de Segurança](/sbd-toe/assets/policies/policy-gestao-excecoes) | Sim, sempre que há exceção | AppSec, Gestão | Exceções técnicas de arquitetura: justificação, prazo e aprovação |

Na versão impressa, as políticas relevantes encontram-se no **anexo de políticas do manual**, incluindo a Política de Arquitetura Segura, a Política de CI/CD Seguro, a Política de Rastreabilidade e Auditoria e a Política de Gestão de Exceções de Segurança.

---

> 🧱 Este capítulo é **basilar** para a aplicação coerente do modelo SbD-ToE. A sua ausência compromete a proporcionalidade dos controlos, a eficácia do threat modeling e a integridade das medidas de segurança em runtime.