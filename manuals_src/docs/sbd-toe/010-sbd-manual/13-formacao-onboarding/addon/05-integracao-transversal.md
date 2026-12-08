---
id: integracao-transversal
title: Integração da Formação com os Capítulos Técnicos
description: Estratégias para associar a formação contínua aos restantes capítulos do SbD-ToE.
tags: [formacao, integracao, capitulos, cultura, aprendizagem continua]
---


# Integração Transversal com os Capítulos Técnicos

## Objetivo {#-objetivo}

Esta página descreve como integrar a formação contínua e aplicada nas atividades práticas de cada capítulo técnico do Manual, para que a aprendizagem aconteça dentro dos rituais, das decisões e dos processos do ciclo de desenvolvimento, e não ao lado deles. A formação mantém-se quando é ativa, rotativa, prática e visível.

> Integrar a formação nos outros domínios do SbD-ToE serve para capacitar as pessoas a usar corretamente os mecanismos automatizados; a responsabilidade continua a ser delas.

---

## 🧬 Princípios da aprendizagem transversal {#-princípios-da-aprendizagem-transversal}

- Cada prática de segurança deve poder ser ensinada e replicada.
- O conhecimento deve circular através da rotação de papéis e de liderança.
- A aprendizagem deve estar ligada a rituais reais (ex: sprint, release, incidente).
- A retenção deve ser medida pela aplicação prática.

---

## 📘 Exemplos de integração por capítulo {#-exemplos-de-integração-por-capítulo}

### 1. Classificação da Criticidade Aplicacional {#1-gestão-de-risco}

- Workshops periódicos com as equipas sobre classificação e impacto
- Sessões de partilha entre equipas sobre decisões de risco (ex: exceções, racional)
- Formação prática com exercícios de mapeamento de risco por aplicação

---

### 2. Requisitos de Segurança {#2-requisitos-de-segurança}

- Labs com histórias de user stories mal escritas
- Revisão cruzada mensal de requisitos entre equipas
- Sessão prática: escrever e rever 3 requisitos reais

---

### 3. Threat Modeling {#3-threat-modeling}

- Rotação da liderança das sessões entre devs, QA e Champions
- Sessões práticas com base em features reais
- Revisão de modelos antigos após bugs ou incidentes

---

### 4. Arquitetura Segura {#4-arquitetura-segura}

- Revisão coletiva de decisões de arquitetura (mensal ou por épico)
- Oficinas comparativas entre abordagens (ex: API vs eventos)
- Repositório de arquiteturas "antes/depois" com anotações

---

### 5. Controlo de Dependências {#5-controlo-de-dependências}

- Labs com cenários reais de dependências vulneráveis
- PR Clinics com foco em SBOM, SCA, lockfiles e pinning
- Rotação na responsabilidade de triagem e decisão de updates

---

### 6. Desenvolvimento Seguro {#6-desenvolvimento-seguro}

- Revisões de PR públicas e educativas
- Sessões entre pares sobre antipadrões recorrentes
- Uso de PRs históricos como base para formação e discussão

---

### 7. CI/CD Seguro {#7-cicd-seguro}

- Simulações de pipeline comprometido
- Rotação de ownership em stages críticos (ex: secrets, deploy)
- Oficinas para construir stages com validadores de segurança

---

### 8. IaC Seguro {#8-iac-seguro}

- Labs com código Terraform real e ferramentas como Checkov ou TFSec
- Refactors colaborativos de IaC inseguro
- Rotatividade na revisão de alterações de infraestrutura

---

### 9. Containers e Imagens {#9-containers-e-imagens}

- Oficinas de hardening de Dockerfiles reais
- Análise rotativa de vulnerabilidades com ferramentas como Trivy
- Demonstrações práticas sobre melhorias de segurança em imagens reais

---

### 10. Testes de Segurança {#10-testes-de-segurança}

- Atividades gamificadas com fuzzing e exploração de APIs
- Revisão coletiva de coverage SAST/DAST
- Participação rotativa no tuning de scanners

---

### 11. Deploy Seguro {#11-deploy-seguro}

- Simulações de rollout com falhas induzidas (ex: feature flag errada)
- Shadowing entre equipas durante deploys críticos
- Oficinas sobre validação de configurações em produção

---

### 12. Monitorização {#12-monitorização}

- Análise de alertas reais e falsos positivos
- Mini war rooms com deteções via logs ou dashboards
- Análises rotativas e partilha de lições aprendidas

---

### 13. Formação e Onboarding {#13-formação-e-onboarding}

- Uso recorrente de PR Clinics, CTFs, shadowing entre pares
- Champions como facilitadores da integração prática
- Co-aprendizagem em sprint planning ou onboarding técnico

---

### 14. Governança e Contratação {#14-governança-e-contratação}

- Sessões formativas para contratantes e fornecedores
- Revisão de cláusulas contratuais com base em incidentes passados
- Estudos de caso de falhas contratuais como parte da formação interna

---

## ✅ Boas práticas {#-boas-práticas}

- Planear uma ação de aprendizagem por sprint ou release
- Promover a rotatividade e a co-liderança entre funções
- Usar materiais leves e reutilizáveis (ex: 1 slide, ficheiro draw.io, PR comentado)
- Ligar a formação a eventos reais (bugs, incidentes, releases)
- Registar as ações em backlog ou num repositório interno

---

## 📎 Referências cruzadas {#-referências-cruzadas}

| Documento                         | Relevância                                         |
|-----------------------------------|----------------------------------------------------|
| [Catálogo de Formação por Perfil Técnico](/sbd-toe/sbd-manual/formacao-onboarding/addon/catalogo-formativo) | Base dos conteúdos por capítulo e função |
| [Técnicas Formativas Adaptadas à Realidade Técnica](/sbd-toe/sbd-manual/formacao-onboarding/addon/tecnicas-formativas) | Técnicas práticas para aplicar transversalmente |
| [Programa de Security Champions](/sbd-toe/sbd-manual/formacao-onboarding/addon/programa-champions) | Champions como facilitadores locais |
| [Aplicação no ciclo de vida](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle) | Aplicação prática no ciclo de vida de desenvolvimento |
| [Indicadores e Métricas de Formação em Segurança](/sbd-toe/sbd-manual/formacao-onboarding/addon/indicadores-metricas) | Medição da eficácia das ações formativas integradas |


