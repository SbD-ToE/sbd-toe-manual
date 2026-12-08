---
id: policy-dast-fuzzing
title: Política de DAST e Fuzzing
description: Política organizacional que define os requisitos, critérios de execução, gestão de findings e responsabilidades para testes dinâmicos de segurança (DAST) e fuzzing, proporcional ao nível de risco da aplicação.
tags: [policy, dast, fuzzing, testes dinâmicos, segurança, cap10, cap07, L2, L3, findings, pipeline]
grupo: testes
sidebar_position: 1
---

# Política de DAST e Fuzzing

## 1. Objetivo {#1-objetivo}

Esta política define os requisitos mínimos para a execução de **testes dinâmicos de segurança (DAST)** e **fuzzing** em aplicações classificadas como L2 ou L3 no modelo SbD-ToE.

O objetivo é garantir que vulnerabilidades comportamentais e de tratamento de input são detetadas antes da promoção a produção, complementando os mecanismos de análise estática (SAST) com validação em runtime.

DAST e fuzzing são técnicas complementares:

- **DAST** - simula o comportamento de um utilizador ou atacante externo sobre a aplicação em execução, identificando falhas que só se manifestam em runtime;
- **Fuzzing** - injeta inputs malformados, inesperados ou aleatórios em endpoints críticos, revelando falhas de parsing, crashes e comportamentos anómalos não cobertos por testes planeados.

---

## 2. Âmbito e proporcionalidade {#2-âmbito-e-proporcionalidade}

A obrigatoriedade de cada técnica por nível é a da matriz da [Política 19 §2.1](/sbd-toe/assets/policies/policy-estrategia-testes#21-matriz-de-obrigatoriedade-por-nível), e esta política define como se executam. Nessa matriz, o DAST é recomendado em L1 e obrigatório em staging em L2 e L3, o fuzzing é opcional em L1, recomendado em L2 nos endpoints prioritários e obrigatório em L3, e o IAST é opcional em L1, recomendado em L2 e obrigatório em staging em L3.

Esta política é obrigatória para L2 e L3. Em L1, as práticas aqui descritas são recomendadas.

---

## 3. DAST - Testes Dinâmicos de Segurança {#3-dast---testes-dinâmicos-de-segurança}

### 3.1 Quando executar {#31-quando-executar}

| Evento | Obrigatoriedade |
|---|:---:|
| Promoção de build para staging | Obrigatório |
| Antes de qualquer release para produção | Obrigatório |
| Após alteração de arquitetura ou superfície de exposição | Obrigatório |
| Execução periódica, em staging, sobre a versão que está em produção | Recomendado (trimestral) |

### 3.2 Pré-requisitos de ambiente {#32-pré-requisitos-de-ambiente}

- O ambiente de execução deve ser isolado, e o DAST não deve ser executado em produção;
- Os dados do ambiente de teste devem ser fictícios ou mascarados, e nunca dados reais de utilizadores;
- O ambiente deve ser equivalente a produção em versões, configurações e dependências;
- O ambiente não deve ser partilhado com outros projetos durante a execução do scan.

### 3.3 Configuração obrigatória {#33-configuração-obrigatória}

**Autenticação:**

- [ ] Login flow configurado na ferramenta com sessão autenticada válida
- [ ] Credenciais de teste segregadas, numa conta dedicada e nunca na conta de um utilizador real
- [ ] Credenciais armazenadas como secrets no pipeline, nunca em texto simples nem no repositório
- [ ] Sessão com token de curta duração (TTL adequado à duração do scan)

**Âmbito do scan:**

- [ ] Lista de URLs/endpoints incluídos definida e versionada
- [ ] Lista de exclusões explícita e justificada (ex: endpoints de logout, reset de password, envio de notificações externas, operações destrutivas irreversíveis)
- [ ] Configuração de scope versionada no repositório junto à definição do pipeline

**Integração no pipeline:**

- [ ] Job DAST executado depois do deploy em staging e antes da promoção a produção
- [ ] Relatório correlacionado com commit SHA e release tag
- [ ] Relatório arquivado como artefacto do pipeline com retenção mínima de 30 dias (L1), 90 dias (L2) ou 1 ano (L3)
- [ ] Resultado do DAST rastreável no registo de release

### 3.4 Critérios de bloqueio e resposta {#34-critérios-de-bloqueio-e-resposta}

| Severidade | Ação |
|---|---|
| Critical | Bloqueia automaticamente; escala imediata para AppSec Engineer |
| High | Bloqueia automaticamente; requer correção validada ou exceção formal |
| Medium | Não bloqueia; registo obrigatório na plataforma centralizada; SLA conforme a Política 19 §4.3 (180 / 90 / 45 dias em L1 / L2 / L3) |
| Low / Info | Não bloqueia; registo; revisão trimestral |

:::note Separação entre sinal automático e decisão humana
O pipeline reporta o resultado (sinal automático). A decisão de override ou exceção é sempre humana e documentada, e nunca implícita nem resultado de um timeout. Todo o override é uma exceção e requer aprovação explícita pela alçada da [Política 05 §6](/sbd-toe/assets/policies/policy-gestao-excecoes#6-alçadas-de-aprovação-por-nível-e-severidade), com registo de rationale e prazo de validade máximo.
:::

### 3.5 Artefactos produzidos {#35-artefactos-produzidos}

| Artefacto | Retenção mínima |
|---|---|
| Relatório DAST (HTML/JSON/SARIF) | 30 dias (L1), 90 dias (L2), 1 ano (L3) |
| Evidência de gate (pass/fail) em log de pipeline | 30 dias (L1), 90 dias (L2), 1 ano (L3) |
| Findings abertos na plataforma centralizada | Até fecho ou aceitação formal |
| Registo de exceções | 1 ano (L1), 2 anos (L2), 3 anos (L3) após encerramento (Política 06 §10) |

---

## 4. Fuzzing - Testes de Inputs Inesperados {#4-fuzzing---testes-de-inputs-inesperados}

### 4.1 Quando executar {#41-quando-executar}

| Evento | L1 | L2 | L3 |
|---|:---:|:---:|:---:|
| Por release major | Opcional | Recomendado | Obrigatório |
| Periodicidade regular | Opcional | Recomendado (trimestral) | Obrigatório (trimestral) |
| Após adição de novo endpoint com parsing de input | Opcional | Recomendado | Obrigatório |
| Após alteração de lógica de validação ou deserialização | Opcional | Recomendado | Recomendado |

### 4.2 Seleção de targets {#42-seleção-de-targets}

**Targets prioritários** (obrigatórios em L3; em L2, quando se executa fuzzing, são os primeiros a cobrir):

- Endpoints que recebem input externo não estruturado (formulários, JSON livre, query params)
- APIs com parsing de formatos de dados (JSON, XML, multipart, CSV, binário)
- Endpoints de upload de ficheiros
- Endpoints de pesquisa com parâmetros dinâmicos
- Endpoints com lógica de deserialização ou avaliação de expressões

**Exclusões por defeito** (inclusão requer justificação explícita):

- Endpoints de logout ou invalidação de sessão
- Endpoints com envio de notificações externas (email, SMS, webhooks)
- Endpoints com rate limiting agressivo sem instância de teste dedicada

### 4.3 Configuração obrigatória {#43-configuração-obrigatória}

**Ambiente:**

- [ ] Instância da aplicação isolada para fuzzing, sem ligação a sistemas externos reais
- [ ] Monitorização ativa durante execução: CPU, memória, crashes, logs de erro
- [ ] Mecanismo de deteção de crashes e respostas anómalas configurado

**Targets e perfis:**

- [ ] Lista de targets definida, versionada e aprovada por AppSec
- [ ] Perfis de fuzzing (dicionários, corpora, estratégias) versionados no repositório
- [ ] Corpora de inputs mantidos e atualizados entre execuções

**Resultados:**

- [ ] Anomalias registadas com PoC mínima reproduzível (input exato, endpoint, versão da aplicação)
- [ ] Relatório com casos reproduzíveis arquivado

### 4.4 Critérios de severidade {#44-critérios-de-severidade}

| Resultado | Severidade | Ação |
|---|---|---|
| Crash da aplicação / Out-of-Memory | Critical | Em L3, bloqueia a release; em L2, alerta e triagem obrigatória; escala AppSec |
| Exposição de dados internos ou stack trace | High | Bloqueia release |
| Comportamento anómalo controlado | Medium | Registo e triagem |
| Timeout ou degradação de performance | Low | Registo; análise posterior |

### 4.5 Artefactos produzidos {#45-artefactos-produzidos}

| Artefacto | Retenção mínima |
|---|---|
| Relatório de fuzzing | 30 dias (L1), 90 dias (L2), 1 ano (L3) |
| Corpora de inputs (versionados) | Permanente |
| Casos reproduzíveis (PoC) na plataforma de findings | Até fecho |
| Registo de exceções | 1 ano (L1), 2 anos (L2), 3 anos (L3) após encerramento (Política 06 §10) |

---

## 5. Gestão centralizada de findings {#5-gestão-centralizada-de-findings}

Todos os findings de DAST e fuzzing são consolidados na plataforma centralizada de gestão de segurança, em conjunto com os resultados de SAST, IAST e SCA.

**Metadados obrigatórios por finding:**

| Campo | Descrição |
|---|---|
| Ferramenta de origem | DAST / Fuzzing / SAST / IAST / SCA |
| Severidade | Critical / High / Medium / Low / Info |
| CWE e/ou CVE | Quando aplicável |
| Commit SHA e release tag | Rastreabilidade ao artefacto |
| Estado | Aberto / Em correção / Aceite / Suprimido |
| Owner de remediação | Responsável pela correção |
| SLA de resolução | Conforme tabela da secção 5.1 |

### 5.1 SLAs de resolução {#51-slas-de-resolução}

Conforme a escada única da Política 19 §4.3 (triagem: Critical 24 horas, High 48 horas, em qualquer nível):

| Severidade | L1 | L2 | L3 |
|---|---|---|---|
| Critical | 30 dias | 7 dias | 3 dias |
| High | 90 dias | 30 dias | 15 dias |
| Medium | 180 dias | 90 dias | 45 dias |
| Low | 365 dias | 180 dias | 90 dias |

---

## 6. Framework de decisão para findings (Checklist C1) {#6-framework-de-decisão-para-findings-checklist-c1}

Quando um finding bloqueia o pipeline e a equipa avalia override ou exceção, a decisão deve ser documentada com os seguintes critérios:

- [ ] **Explorabilidade:** o finding é explorável no contexto atual? De que forma?
- [ ] **Mitigações existentes:** existem controlos compensatórios ativos?
- [ ] **Impacto de negócio:** qual o impacto real se o finding for explorado?
- [ ] **Remediação:** quando e como será corrigido?
- [ ] **Decisão:** corrigir, aceitar com prazo ou suprimir (com justificação)
- [ ] **Aprovação:** pela alçada da Política 05 §6, por nível e severidade

:::warning
Em L1 e L2, a decisão de suprimir um finding Critical requer aprovação adicional do responsável de segurança (CISO ou equivalente) e prazo máximo de 7 dias. Em L3 não é aceitável (Política 05 §6).
:::

---

## 7. Exceções a esta política {#7-exceções-a-esta-política}

Toda a exceção a esta política requer:

1. Justificação técnica documentada
2. Aprovação pela alçada da Política 05 §6, por nível e severidade
3. Mitigação compensatória definida e ativa
4. Prazo de validade máximo conforme a Política 05 §7, por nível e severidade (L1 90 dias; L2 60 / 30 dias; L3 30 / 14 dias; Critical 7 dias com plano, não aceitável em L3), renovável com nova aprovação explícita
5. Registo formal no repositório de exceções do projeto

Em L1 e L2, exceções a findings de severidade Critical têm prazo máximo de 7 dias e requerem a aprovação do CISO (em L1, com o AppSec Engineer); em L3 não são aceitáveis.

---

## 8. Responsabilidades {#8-responsabilidades}

| Role | Responsabilidade |
|---|---|
| AppSec Engineer | Definição de scope, aprovação de exceções, triagem de findings High e Critical |
| QA / Testes | Execução de DAST e fuzzing, definição e manutenção de targets e corpora |
| DevOps / SRE | Integração no pipeline, manutenção do ambiente de staging isolado |
| Developer | Correção de findings, participação na triagem e análise de contexto |
| Product Owner | Critérios de aceitação da release (o *go* é aprovado conforme a Política 26 §4.1); participação na aceitação de risco residual pela alçada da Política 03 §7 |

---

## 9. Revisão e auditoria {#9-revisão-e-auditoria}

Esta política deve ser revista anualmente ou após qualquer um dos seguintes eventos:

- Alteração significativa de arquitetura ou superfície de exposição da aplicação
- Incidente de segurança relacionado com inputs ou comportamento em runtime
- Alteração do nível de risco classificado da aplicação
- Alteração regulatória ou normativa relevante

A evidência de execução desta política (relatórios, logs de gate, registos de exceção) deve ser auditável pelas funções de GRC e por auditores externos.

---

## 10. Referências normativas e técnicas {#10-referências-normativas-e-técnicas}

| Referência | Relevância |
|---|---|
| SbD-ToE Cap. 10 - Testes de Segurança | Requisitos de DAST, fuzzing, gestão de findings |
| SbD-ToE Cap. 07 - CI/CD Seguro | Integração de gates de segurança no pipeline |
| SbD-ToE Cap. 02 - Requisitos de Segurança | Rastreabilidade requisito → teste → evidência |
| OWASP Testing Guide (OTG) | Metodologia de testes dinâmicos |
| OWASP Web Security Testing Guide (WSTG) | Cobertura de categorias de vulnerabilidades |
| NIST SP 800-115 | Technical Guide to Information Security Testing |
| CWE Top 25 | Categorização de weaknesses |
| SSDF PW.8 | Test Executable Code to Identify Vulnerabilities and Verify Compliance with Security Requirements |
