---
id: recomendacoes-avancadas
title: Recomendações Avançadas para Segurança de CI/CD
description: Práticas de maturidade elevada para proteção de pipelines, com foco em governação, ataque simulado e Zero Trust
tags: [avançado, cicd, pipelines, devsecops, zero trust, deteção, simulação]
sidebar_position: 30
---

# Recomendações Avançadas para Segurança de CI/CD

Este ficheiro complementa os controlos principais definidos neste capítulo com práticas avançadas, voltadas para organizações com maior maturidade, ambientes regulados ou necessidades críticas de rastreabilidade, auditabilidade e resistência a ataques sofisticados.

> Estas recomendações acrescentam-se aos controlos obrigatórios por nível de risco e não delegam decisões operacionais em mecanismos automáticos. Reforçam a deteção, a validação e a governação, mantendo a decisão humana explícita, a evidência empírica e o não-repúdio.

---

## 🔁 Integração contínua de findings no ciclo de desenvolvimento {#-integração-contínua-de-findings-no-ciclo-de-desenvolvimento}

- Criação automática de issues para findings de segurança críticos ou bloqueantes, no sistema de tracking da equipa;
- Ligação direta entre findings do pipeline e os itens de backlog das equipas de produto;
- Tags e labels nos findings para facilitar triagem e ownership (ex: `team:frontend`, `risk:L3`);
- Feedback em tempo real pelos canais de comunicação da equipa ou por bots de CI/CD.

> **Nota de governação:**  
> A criação automática de findings acelera a resposta; a triagem e a decisão sobre aceitação, exceção ou bloqueio continuam humanas.

---

## 🧪 Simulação de ataques e validação adversarial de pipelines {#-simulação-de-ataques-e-validação-adversarial-de-pipelines}

- **Testes de bypass intencionais**: tentar forçar deploy com falha de SAST, sem proveniência ou com findings ignorados;
- **Avaliação de permissões de runners**: executar ações com escalada de privilégios simulada;
- **Execuções simuladas com tokens revogados, ambientes bloqueados ou artefactos alterados**;
- **Ataques de man-in-the-pipeline** em ambientes de staging (verificação de reação).

Além dos controlos técnicos, estas práticas validam a reação organizacional, a clareza de responsabilidades, a eficácia de alertas e bloqueios e a qualidade da evidência produzida durante incidentes simulados.

---

## 🔒 Aplicação de princípios de Zero Trust no pipeline {#-aplicação-de-princípios-de-zero-trust-no-pipeline}

- **Confiança nula entre repositórios, runners, artefactos e ambientes** - cada elemento deve ser autenticado, validado e isolado;
- Todos os comandos do pipeline devem partir do princípio que o runner pode ser malicioso, e vice-versa;
- Integração com serviços de autorização externa (ex: Rego/OPA, ZTA gateways).

> **Princípio canónico:**  
> Zero Trust no CI/CD significa automatizar a verificação contínua, mantendo as decisões críticas fora do controlo implícito de mecanismos automáticos.

---

## 📦 Controlo de componentes externos utilizados no pipeline {#-controlo-de-componentes-externos-utilizados-no-pipeline}

- Restrições a actions ou scripts de terceiros:  
  - Permitir apenas actions internas ou com origem validada;
  - Uso obrigatório de `@sha` (digest) ou `@version` pinning;
- Validação da integridade dos ficheiros remotos antes de execução;
- Auditoria dos artefactos usados em ferramentas de scanner (ex: atualizações de bancos de CVE, linters).

Estas práticas tratam os componentes externos como dependências de supply chain, sujeitas a aprovação explícita, rastreabilidade e revisão periódica.

---

## 🕵️ Monitorização e deteção de anomalias nos pipelines {#️-monitorização-e-deteção-de-anomalias-nos-pipelines}

- Análise de comportamento anómalo em pipelines CI/CD (ex: tempo de execução irregular, novo step adicionado, novo domínio externo contactado);
- Logging centralizado com alertas para eventos como:
  - Execução fora do horário habitual;
  - Modificações em ficheiros de pipeline sem pull request aprovado;
  - Runners a executar jobs fora do seu âmbito definido.

> Para além da deteção, estas capacidades devem produzir evidência preservável, com retenção adequada e correlação entre evento, pipeline, artefacto e decisão tomada.

---

## 📑 Governação contínua e validação cruzada {#-governação-contínua-e-validação-cruzada}

- Integração com catálogo organizacional de aplicações e classificação de risco;
- Verificações periódicas de que:
  - As aplicações L3 mantêm os controlos obrigatórios ativos;
  - As exceções estão a ser revistas;
  - Os templates YAML e workflows estão atualizados e assinados;
- Versionamento formal das políticas de segurança aplicadas em pipelines.

A governação contínua impede que a automação degrade o controlo e deteta os desvios antes de se tornarem estruturais.

---

## 🧭 Riscos de processo reforçados por estas práticas {#-riscos-de-processo-reforçados-por-estas-práticas}

Para além dos riscos técnicos, estas recomendações avançadas mitigam riscos de processo, como:

- Não-determinismo do pipeline e perda de reprodutibilidade;
- Bypass implícito de gates por outputs ou recomendações;
- Diluição de responsabilidade em promoções e exceções;
- Evidência plausível sem execução empírica subjacente;
- Falta de deteção precoce de desvios operacionais.

---

## 📉 Riscos adicionais mitigados {#-riscos-adicionais-mitigados}

- Execução de código externo malicioso sem controlo (OSC&R: CI0001, CI0011);
- Bypass intencionais com impacto operacional (OSC&R: CI0002, CI0014);
- Uso não rastreado de actions/scripts desatualizados ou inseguros;
- Falhas de deteção por ausência de feedback loop (OSC&R: SC0006, CI0016).

---
