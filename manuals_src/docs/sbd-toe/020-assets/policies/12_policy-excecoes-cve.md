---
id: policy-excecoes-cve
title: Política de Exceções a CVEs
description: Política organizacional que define os critérios, o processo formal, as alçadas de aprovação, os controlos compensatórios e os prazos de reavaliação aplicáveis a exceções a vulnerabilidades conhecidas (CVEs) em dependências de software, proporcional ao nível de criticidade da aplicação (L1, L2, L3).
tags: [policy, CVE, exceções, VEX, SCA, risco residual, compensação, reavaliação, cap05, L1, L2, L3, governance, supply chain]
grupo: risco
sidebar_position: 12
---

# Política de Exceções a CVEs

## 1. Objetivo {#1-objetivo}

Esta política define os requisitos para a **formalização, aprovação, controlo e reavaliação de exceções a vulnerabilidades conhecidas (CVEs)** detetadas em dependências de software.

A existência de um CVE num componente utilizado não implica necessariamente exploitabilidade imediata - pode tratar-se de uma vulnerabilidade sem vetor de ataque acessível no contexto da aplicação, de um componente que não está exposto, ou de uma situação em que o fix disponível introduz regressões que inviabilizam a atualização imediata. Contudo, a ausência de exploitabilidade direta não dispensa a formalização: exceções não registadas são risco invisível.

O objetivo desta política é garantir que:

- Toda a exceção a um CVE é formalizada, aprovada por alçada adequada e rastreável
- O controlo compensatório que justifica a aceitação é verificável e monitorizado
- Os prazos de reavaliação são definidos por severidade e nível de criticidade da aplicação
- Exceções expiradas ou inválidas são detetadas automaticamente e não persistem silenciosamente

---

## 2. Âmbito {#2-âmbito}

Esta política aplica-se a todas as vulnerabilidades conhecidas (CVEs, GHSA, OSV, ou equivalente) identificadas por ferramentas SCA em dependências de software, incluindo:

- Dependências diretas e transitivas de aplicações
- Componentes presentes em imagens de container
- Módulos e providers em artefactos IaC quando sujeitos a SCA

Não se aplica a vulnerabilidades de código próprio (SAST findings) - essas são cobertas pela Política de Gestão de Exceções de Segurança.

---

## 3. Definição de exceção a CVE {#3-definição-de-exceção-a-cve}

Uma **exceção a CVE** é o registo formal que documenta a decisão de manter um componente com uma vulnerabilidade conhecida em produção durante um período limitado, com base em:

- Análise de impacto que demonstra não-exploitabilidade no contexto específico da aplicação, ou
- Inexistência de fix disponível (upstream ainda não corrigiu), ou
- Fix disponível que introduz regressões inaceitáveis com plano de resolução temporal definido

:::warning
A ausência de exploit público conhecido não é, por si só, justificação suficiente para uma exceção. É necessário demonstrar que o vetor de ataque não está acessível no contexto da aplicação, com evidência técnica verificável.
:::

Uma exceção não é uma dispensa permanente. É uma aceitação temporária de risco residual, com prazo e controlo compensatório.

---

## 4. Tipos de exceção {#4-tipos-de-exceção}

| Tipo | Situação | Requisito adicional |
|---|---|---|
| **Not affected** (declaração VEX) | CVE existe mas o componente vulnerável não é utilizado no caminho de código acessível | Evidência técnica de code path analysis, validada pelo AppSec Engineer e registada em `vex.yaml`; não é uma exceção (ver §6.1) |
| **Fix not available** | Upstream não disponibilizou patch; sem versão alternativa | Plano de monitorização e prazo de reavaliação obrigatório |
| **Fix deferred** | Fix disponível mas a atualização requer trabalho de compatibilidade | Plano de atualização com data e owner definidos |
| **Risk accepted** | CVE exploitável mas risco mitigado por controlo compensatório | Controlo compensatório verificável e documentado |

Os tipos Fix not available, Fix deferred e Risk accepted são exceções e seguem a aprovação e os prazos das secções 5 e 6. O tipo Not affected é uma declaração VEX: não aceita risco, e por isso fica fora do regime de exceção, mas é revisto por evento (§6.1).

---

## 5. Processo formal de exceção {#5-processo-formal-de-exceção}

### 5.1 Etapas obrigatórias {#51-etapas-obrigatórias}

| Etapa | Responsável | Artefacto |
|---|---|---|
| Identificação do finding | Scanner SCA (automatizado) | CVE + componente + severidade |
| Análise de impacto e exploitabilidade | Developer + AppSec Engineer | Justificação técnica documentada |
| Definição de controlo compensatório | AppSec Engineer / Arquiteto | Evidência do controlo alternativo |
| Aprovação formal | Alçada conforme secção 5.2 | Registo em `excecoes.yaml` ou `vex.yaml` |
| Agendamento de reavaliação | AppSec Engineer | Calendário de revisão com alertas |

### 5.2 Alçadas de aprovação {#52-alçadas-de-aprovação}

As alçadas de aprovação de exceções a CVE são as da [Política 05 §6](/sbd-toe/assets/policies/policy-gestao-excecoes#6-alçadas-de-aprovação-por-nível-e-severidade), com a severidade do CVE como severidade do risco introduzido. Em L3, uma exceção a um CVE Critical não é aceitável (§6.1).

### 5.3 Conteúdo mínimo do registo de exceção {#53-conteúdo-mínimo-do-registo-de-exceção}

Cada exceção deve ser registada em `excecoes.yaml` (ou equivalente, ex: `vex.yaml` em formato VEX) com os seguintes campos:

- [ ] Identificador CVE (ex: `CVE-2024-XXXXX`) ou GHSA equivalente
- [ ] Componente afetado, versão e ecossistema
- [ ] Tipo de exceção (conforme secção 4)
- [ ] Justificação técnica (exploitabilidade no contexto da aplicação)
- [ ] Controlo compensatório aplicado (se tipo "Risk accepted")
- [ ] Aprovador e data de aprovação
- [ ] Data de expiração da exceção
- [ ] Referência ao finding SCA que originou a exceção

---

## 6. Prazos máximos e reavaliação {#6-prazos-máximos-e-reavaliação}

**Triagem.** Cada CVE que afete um componente implantado é triado (afetado / não afetado / decisão) em ≤ 24 h se for Critical e em ≤ 48 h se for High, em qualquer nível; com indício de exploração ativa (por exemplo, presença no KEV), em ≤ 4 h. Se o componente integrar um produto com elementos digitais que a organização coloca no mercado, a exploração ativa confirmada ativa o trilho do CRA, art. 14.º (Política 32 §6). Estes prazos são escolha do Manual.

### 6.1 TTL por severidade e tipo {#61-ttl-por-severidade-e-tipo}

| Severidade CVE | Tipo | L1 | L2 | L3 |
|---|---|---|---|---|
| Critical | Fix deferred / Risk accepted | 7 dias (plano de remediação obrigatório) | 7 dias (CISO + plano de remediação) | Não aceitável |
| High | Fix deferred / Risk accepted | 90 dias | 30 dias | 14 dias |
| Medium | Qualquer | 90 dias | 60 dias | 30 dias |
| Low | Qualquer | 90 dias | 60 dias | 30 dias |
| Fix not available | Qualquer | Tecto da severidade (acima) | Tecto da severidade (acima) | Tecto da severidade (acima) |

Os tectos seguem a Política 05 §7, que é a master dos prazos de validade de exceções.

As declarações "Not affected" não são exceções e não têm TTL de exceção. São revistas por evento: sempre que o componente é atualizado e quando é publicada nova informação sobre o CVE que altere o contexto de exploitabilidade.

### 6.2 Reavaliação {#62-reavaliação}

Antes da expiração de cada exceção, deve ser realizada uma reavaliação que determine:

- **Mantém-se**: a situação não mudou; controlo compensatório continua eficaz; nova data de expiração é definida (requer nova aprovação da mesma alçada)
- **Resolve-se**: o fix foi aplicado; a exceção é encerrada
- **Escala**: a situação agravou (ex: exploit público publicado); a exceção é reclassificada e a alçada de aprovação sobe

:::warning
Uma exceção expirada sem reavaliação documentada é tratada como não-conformidade. O pipeline deve detetar exceções expiradas em `excecoes.yaml` e bloquear o build em L2/L3 até que a reavaliação seja concluída.
:::

---

## 7. Controlos compensatórios {#7-controlos-compensatórios}

Quando o tipo de exceção é "Risk accepted", deve ser definido e verificado um controlo compensatório que reduza a probabilidade ou o impacto de exploração. Exemplos de controlos compensatórios aceites:

| Controlo | Descrição |
|---|---|
| WAF / filtering | Filtragem de payloads associados ao vector de exploração na camada de rede ou aplicação |
| Isolamento de rede | Componente vulnerável sem acesso externo direto; tráfego controlado por firewall ou service mesh |
| Desativação de feature | Funcionalidade vulnerável desativada na configuração da aplicação |
| Runtime protection | RASP ou eBPF-based monitoring com deteção de tentativas de exploração |
| Acesso restrito | Componente acessível apenas por utilizadores autenticados e autorizados, com MFA ativo |

Os controlos compensatórios devem ser verificáveis - a sua eficácia deve poder ser demonstrada em auditoria.

---

## 8. Integração no pipeline {#8-integração-no-pipeline}

O pipeline CI/CD deve verificar o estado das exceções ativas em cada build:

| Gate | L1 | L2 | L3 |
|---|---|---|---|
| Bloquear build se CVE Critical/High sem exceção aprovada | Sim | Sim | Sim |
| Bloquear build se CVE Medium sem exceção aprovada | Não | Não | Sim |
| Bloquear build se exceção expirada sem reavaliação | Não | Sim | Sim |
| Alertar 15 dias antes da expiração (ou a meio do TTL, se inferior a 30 dias — Política 05 §7) | Obrigatório | Obrigatório | Obrigatório |
| Gerar relatório de exceções ativas por build | Recomendado | Obrigatório | Obrigatório |

---

## 9. Artefactos {#9-artefactos}

| Artefacto | Descrição | Retenção |
|---|---|---|
| `excecoes.yaml` / `vex.yaml` | Registo de exceções ativas com aprovações e prazos | Enquanto a exceção estiver ativa + 1 ano (L1), 2 anos (L2), 3 anos (L3) |
| `sca-report.*` | Relatório SCA com findings e estado de exceções | 30 dias (L1), 90 dias (L2), 1 ano (L3) |
| Histórico de reavaliações | Registos de reavaliações anteriores com decisões | 1 ano (L1), 2 anos (L2), 3 anos (L3) após encerramento da exceção |

---

## 10. Responsabilidades {#10-responsabilidades}

| Role | Responsabilidade |
|---|---|
| Developer | Identificar e comunicar CVEs sem fix imediato; propor justificação e tipo de exceção |
| AppSec Engineer | Analisar impacto e exploitabilidade; validar controlos compensatórios; aprovar/rejeitar exceções; gerir calendário de reavaliação |
| Tech Lead | Definir plano de atualização para "Fix deferred"; garantir reavaliação dentro do prazo |
| CISO | Aprovar exceções conforme a Política 05 §6 (Critical em L1, com AppSec Engineer, e em L2; em L3 não são aceitáveis); ser notificado de exceções expiradas sem resolução |
| DevOps / SRE | Configurar gate de exceções no pipeline; integrar alertas de expiração |
| GRC / Compliance | Auditar registo de exceções; verificar conformidade com prazos; reportar exceções persistentes |

---

## 11. Revisão e auditoria desta política {#11-revisão-e-auditoria-desta-política}

Esta política deve ser **revista anualmente** ou após qualquer um dos seguintes eventos:

- Incidente com origem em CVE com exceção ativa (independentemente de expiração)
- Alteração regulatória que imponha prazos mais restritivos
- Alteração das ferramentas SCA que afete a forma de gestão de exceções (ex: suporte a VEX)

---

## 12. Referências normativas e técnicas {#12-referências-normativas-e-técnicas}

| Referência | Relevância |
|---|---|
| SbD-ToE Cap. 05 - Dependências, SBOM e SCA | Processo SCA, gates, exceções formais |
| SbD-ToE Cap. 14 - Governança e Contratação | Alçadas de exceção por nível de risco |
| Política de Dependências (`10_policy-dependencias.md`) | SCA gates e bloqueios por severidade |
| Política de SBOM (`11_policy-sbom.md`) | Inventário de componentes e correlação CVE-runtime |
| Política de Gestão de Exceções (`05_policy-gestao-excecoes.md`) | Framework transversal de exceções de segurança |
| CycloneDX VEX | Formato de declaração de exploitabilidade |
| CVSS v3.1 / v4.0 | Sistema de pontuação de severidade de vulnerabilidades |
| EPSS (Exploit Prediction Scoring System) | Complemento ao CVSS para avaliação de probabilidade de exploração |
| NIST NVD | Base de dados de referência para CVEs |
| OSV (Open Source Vulnerabilities) | Base de dados alternativa para vulnerabilidades em OSS |
| SSDF RV.2 | Assess, prioritize, and remediate vulnerabilities |
