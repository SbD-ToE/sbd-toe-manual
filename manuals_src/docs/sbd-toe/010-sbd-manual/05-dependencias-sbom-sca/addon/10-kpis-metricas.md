---
id: kpis-metricas-dependencias
title: KPIs e Métricas - Dependências, SBOM e SCA
sidebar_position: 10
description: Indicadores técnicos e operacionais para avaliação da eficácia dos controlos de gestão de dependências, geração de SBOM e análise de composição de software, com thresholds por nível de risco e mapeamento para dimensões transversais de governação SbD-ToE.
tags: [kpi, metricas, DEP, sbom, sca, dependencias, cve, supply-chain, L1, L2, L3]
---

<!--template: sbdtoe-addon -->

# KPIs e Métricas - Dependências, SBOM e SCA

## Âmbito e propósito {#âmbito-e-propósito}

Os indicadores deste domínio avaliam a **capacidade de uma organização conhecer, controlar e reagir ao risco introduzido pelas dependências de software**. A gestão de dependências é um domínio altamente quantificável: o SBOM é um artefacto estruturado, as CVEs têm pontuações CVSS normalizadas, e os prazos de remediação são rastreáveis com precisão temporal.

A ausência de visibilidade sobre dependências não é uma posição neutra - é a aceitação implícita de risco não quantificado. Estes indicadores transformam esse risco em dados accionáveis.

Os indicadores DEP alimentam as dimensões transversais **T-01 (Cobertura de controlos)**, **T-03 (Velocidade de resolução)** e **T-05 (Cadeia de fornecimento)**.

---

## Denominador e fundação de portfólio {#denominador-e-fundação-de-portfólio}

Os indicadores deste domínio usam como denominador **F-02 - aplicações com classificação de risco formal** (Cap. 01, CLA-K01). As percentagens são interpretáveis apenas em relação ao conjunto de aplicações classificadas ao nível de risco relevante - não ao portfólio total ou a subconjuntos ad-hoc.

Ver `kpis-governanca.md` - secção "Fundação de portfólio" - para o funil de adoptabilidade SbD-ToE e a relação entre denominadores.

---

## Convenções {#convenções}

| Símbolo | Significado |
|---------|-------------|
| ✔ | Threshold obrigatório para este nível |
| - | Não aplicável ou não obrigatório a este nível |
| ↓ | Indicador inverso - valor menor indica melhor desempenho |

Os thresholds são cumulativos: L3 inclui todas as obrigações de L1 e L2.

**Tipos de indicador:**

| Código | Significado |
|--------|-------------|
| Q% | Quantitativo percentual |
| Q# | Quantitativo contagem |
| Qt | Quantitativo temporal (dias) |

---

## Catálogo de indicadores {#catálogo-de-indicadores}

| ID | Indicador | Tipo | L1 | L2 | L3 | Dim. T | Período |
|----|-----------|:----:|:--:|:--:|:--:|:------:|---------|
| DEP-K01 | % aplicações com SBOM gerado automaticamente e actualizado a cada release | Q% | 100% | 100% | 100% | T-01, T-05 | Por release |
| DEP-K02 | % CVEs críticos (CVSS ≥ 9.0) em dependências directas mitigados dentro de SLA | Q% | 100% (SLA: 30d) | 100% (SLA: 7d) | 100% (SLA: 3d) | T-03 | Contínuo |
| DEP-K03 | % CVEs altos (CVSS 7.0–8.9) em dependências directas mitigados dentro de SLA | Q% | 100% (SLA: 90d) | 100% (SLA: 30d) | 100% (SLA: 15d) | T-03 | Mensal |
| DEP-K04 | # dependências directas sem mantedor activo (EOL, abandonadas ≥ 24 meses) em produção | Q# ↓ | ≤ 5 | ≤ 2 | = 0 | T-05 | Trimestral |
| DEP-K05 | % pipelines com SCA automatizado integrado com gate de bloqueio por severidade (crítica e elevada; também média em L3) | Q% | 100% | 100% | 100% | T-01 | Mensal |
| DEP-K06 | % dependências com licença incompatível com política organizacional activas em produção | Q% ↓ | - | = 0% | = 0% | T-05 | Trimestral |
| DEP-K07 | % aplicações L3 com SBOM entregue a stakeholders relevantes (GRC, procurement, cliente) | Q% | - | - | ≥ 80% (meta de adopção, escolha do Manual) | T-05 | Por release major |

Os indicadores que medem um requisito obrigatório no nível têm alvo de 100 %, isto é, nenhum desvio sem excepção formal: `DEP-K01` (`DEP-001`), `DEP-K02` e `DEP-K03` (`DEP-007`) e `DEP-K05` (`DEP-002`). Um alvo mais baixo leria-se como dispensa de parte da obrigação. Os valores abaixo de 100 % ficam para práticas recomendadas e são metas de adopção.

---

## Definições complementares {#definições-complementares}

**DEP-K02/K03 - SLA de mitigação:** o SLA conta a partir da data de publicação da CVE em NVD/OSV, ou da data de detecção pelo scanner SCA, consoante o que for mais tardio. Mitigação válida inclui: actualização da dependência, remoção da dependência, ou excepção formal documentada com compensação (que suspende o contador mas não fecha o indicador).

**DEP-K04 - Dependência abandonada:** o Manual usa dois limiares, que medem coisas diferentes. Doze meses sem manutenção é um sinal a avaliar na aprovação da dependência ([Política 10](/sbd-toe/assets/policies/policy-dependencias)). Para este indicador, uma dependência é considerada abandonada, sem mantedor activo, quando o repositório não tem commits relevantes há ≥ 24 meses E não existe versão de suporte de longo prazo activa. Dependências com fork interno activo são excluídas desta contagem se o fork tiver política de patch documentada.

**DEP-K05 - Gate de bloqueio:** o SCA apenas conta para este indicador se bloquear o pipeline em caso de CVE de severidade crítica ou elevada (e média em L3) sem excepção formal, como exige o `DEP-002`. SCA em modo report-only não satisfaz este critério.

**DEP-K06 - Licença incompatível:** definida pela política de licenciamento organizacional. Na ausência de política formal, usa-se como referência a incompatibilidade com licenças copyleft forte (GPL v3, AGPL) em contexto de software proprietário, ou licenças sem aprovação OSI em contexto open-source.

---

## Recolha e instrumentação {#recolha-e-instrumentação}

| Indicador | Fonte primária | Ferramentas de referência | Automação |
|-----------|---------------|--------------------------|-----------|
| DEP-K01 | Pipeline de build; registo de releases | Syft, CycloneDX, SPDX tools | Sim |
| DEP-K02/K03 | Scanner SCA + NVD/OSV feed | Grype, Trivy, Snyk, Dependabot | Sim |
| DEP-K04 | Scanner SCA + repos.github.com / deps.dev | OSS Insight, deps.dev API | Parcial |
| DEP-K05 | Configuração de pipeline (YAML audit) | Inspeção de pipeline + resultados SCA | Parcial |
| DEP-K06 | Scanner de licenças SCA | FOSSA, LicenseFinder, Snyk License | Sim |
| DEP-K07 | Registo de entregas GRC / contrato | Manual ou integração GRC | Não |

---

## Thresholds de SLA por nível - resumo {#thresholds-de-sla-por-nível---resumo}

| Severidade (CVSS) | L1 | L2 | L3 |
|-------------------|:--:|:--:|:--:|
| Crítico (≥ 9.0) | 30 dias | 7 dias | 3 dias |
| Alto (7.0–8.9) | 90 dias | 30 dias | 15 dias |
| Médio (4.0–6.9) | 180 dias | 90 dias | 45 dias |
| Baixo (&lt; 4.0) | 365 dias | 180 dias | 90 dias |

Estes thresholds são os da escada única da [Política 19 §4.3](/sbd-toe/assets/policies/policy-estrategia-testes#43-slas-de-triagem-e-resolução), escolha do Manual. A NIS2 e o DORA pedem processos de tratamento e correção sem fixar dias; prevalece o prazo mais exigente que a lei, os supervisores, o sector ou os contratos fixem.

---

## Referências cruzadas {#referências-cruzadas}

| Documento | Relação |
|-----------|---------|
| [`00-catalogo-requisitos.md`](./catalogo-requisitos-dependencias) | Requisitos DEP-001..014 que fundamentam os indicadores |
| [`08-rastreabilidade-vulnerabilidades.md`](./rastreabilidade-vulnerabilidades) | Modelo de rastreabilidade CVE → aplicação → resolução |
| [`09-excecoes-e-aceitacao-risco.md`](./excecoes-e-aceitacao-risco) | CVEs sem resolução dentro de SLA requerem excepção formal |
| Cap. 14 `kpis-governanca.md` | Dimensões transversais T-01, T-03, T-05 |
