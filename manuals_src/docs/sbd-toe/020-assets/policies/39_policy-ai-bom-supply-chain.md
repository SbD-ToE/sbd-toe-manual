---
id: policy-ai-bom-supply-chain
title: Política de AI BOM e Supply Chain de Modelos
description: Política organizacional que define o tratamento de modelos AI, datasets, MCP servers/tools, prompts embebidos e providers AI como cadeia de fornecimento auditável — geração de AI BOM por build em formato standardizado (CycloneDX 1.6 ml-bom), version pinning, lista de providers aprovados e resposta a incidentes upstream, complementando Política 10 (dependências) e Política 11 (SBOM), proporcional ao nível de criticidade (L1, L2, L3).
tags: [policy, AI, BOM, AI-BOM, supply-chain, CycloneDX, ml-bom, providers, modelos, datasets, MCP, pinning, AML, L1, L2, L3, governance, cap05]
grupo: supply-chain
sidebar_position: 39
---

# Política de AI BOM e Supply Chain de Modelos

## 1. Objetivo {#1-objetivo}

Esta política define como **modelos AI**, **datasets**, **MCP servers/tools** e **prompts embebidos** são tratados como cadeia de fornecimento auditável, com inventário versionado, formato standardizado (preferencialmente CycloneDX 1.6 `ml-bom`), versão fixa por *build*, lista de fornecedores de serviços de IA aprovados, e processo de resposta a incidentes *upstream*.

Operacionaliza os requisitos [`DEP-011`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-011), [`DEP-012`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-012), [`DEP-013`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-013) e [`DEP-014`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-014) do Cap. 05 e complementa a [Política 10 — Dependências](./policy-dependencias) (anexo *Fornecedores de serviços de IA*) e a [Política 11 — SBOM](./policy-sbom) (anexo *AI BOM*). É uma política autónoma porque o ciclo de vida e os riscos destes componentes são suficientemente distintos para justificar tratamento próprio, à semelhança da separação que o NIST faz entre o AI RMF e o CSF.

## 2. Âmbito {#2-âmbito}

Esta política aplica-se a qualquer sistema que use componentes AI em desenvolvimento, *staging* ou produção, incluindo:

- Modelos AI consumidos via fornecedor de serviços de IA externo (Anthropic, OpenAI, Google, Mistral, Cohere) ou *self-hosted* (HuggingFace, vLLM, Ollama)
- Datasets usados para *training*, *fine-tuning* ou avaliação
- MCP servers / *tools* / *plugins* invocados por agentes
- *Prompts* embebidos no produto (system prompts, RAG templates, *skill files*)

Não está no âmbito:
- Modelos AI usados em modo puramente exploratório, fora de qualquer pipeline de release (estes seguem Política 16)
- Bibliotecas tradicionais de *machine learning* sem modelo treinado embebido (caem em Política 10 / Política 11)

## 3. Princípio fundamental: AI é supply chain {#3-princípio-fundamental-ai-é-supply-chain}

O que se aprendeu nos últimos quinze anos sobre a cadeia de fornecimento de software aplica-se às dependências AI, com adaptações: versão *pinned*, hash auditável, fornecedor de serviços de IA aprovado, mecanismo de actualização visível e plano de resposta a incidentes *upstream*. A diferença está nos *attack vectors*, que têm nomes próprios (`AML.T0019` Publish Poisoned Datasets, `AML.T0109` AI Supply Chain Rug Pull, `AML.T0110` AI Agent Tool Poisoning) e na opacidade dos artefactos (não há um `npm audit` para um modelo).

:::warning
Operar em produção com modelo AI referenciado por `latest` (ou range, ou alias dinâmico) é o equivalente a operar com `npm install` sem *lockfile*, com uma superfície de impacto maior e uma janela de detecção menor. Esta prática é proibida em qualquer nível de criticidade.
:::

## 4. AI BOM — formato e conteúdo mínimo {#4-ai-bom--formato-e-conteúdo-mínimo}

| Campo | Descrição | Notas |
|---|---|---|
| `format` | Formato de serialização | Prefere-se CycloneDX v1.6 ou posterior, com os componentes ML-BOM (parte do esquema desde a v1.5). Alternativas: SPDX 3.0 AI extension; formatos proprietários do fornecedor de serviços de IA quando consumíveis pelo *pipeline* de governação |
| `components` | Lista de componentes AI | Cada componente com `type`, `name`, `version` (fixa), `hash`, `provider`, `license`, `provenance` |
| `models` | Subconjunto modelos AI | Inclui `model_id` (ex.: `claude-opus-4-7`), `version` (ex.: `@2026-05-20`), `sha256`, `provider`, `capabilities` |
| `datasets` | Subconjunto datasets | Inclui `dataset_id`, `version`, `source`, `hash`, `curation_process` |
| `mcp_tools` | Subconjunto MCP servers/tools | Inclui `server_id`, `version`, `scopes`, `source`, `audit_log_sink` |
| `prompts` | Subconjunto prompts embebidos | Inclui `prompt_id`, `version` (commit SHA), `owner`, tipo (`system`, `rag` ou `skill`) |
| `providers` | Fornecedores de serviços de IA utilizados | Cada um com `name`, `risk_classification` (L1/L2/L3), `contract_ref` |
| `build_ref` | Referência ao *build* | Ligação ao SBOM principal e ao *release* |

Em L1, quando o sistema tem componentes AI, basta uma lista declarada e versionada no repositório com os modelos, os fornecedores de serviços de IA e os MCP servers, cada um com a versão. Os prompts embebidos, os *hashes*, a curadoria de datasets e a geração por *build* neste formato aplicam-se a partir de L2.

## 5. Version *pinning* — regras operacionais {#5-version-pinning--regras-operacionais}

- **Modelos AI**: versão fixa explícita com hash quando o fornecedor de serviços de IA o exponha — ex.: `claude-opus-4-7@2026-05-20#sha:…`. Ranges semver, *aliases* dinâmicos (`latest`, `stable`, `production`) e referências sem versão são proibidos em qualquer ambiente além de exploratório ([`DEP-013`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-013)).
- **Datasets**: versão imutável, ou snapshot referenciado por hash. Datasets que evoluem continuamente exigem snapshot por *release*.
- **MCP servers/tools**: versão fixa do pacote npm/pip/binary. Tools dinamicamente descobertas em runtime só são aceites em A0-A1 e fora de produção.
- **Prompts**: versão = commit SHA do repositório onde vivem.

Mudança de versão maior em qualquer destes obriga a:
1. Nova *eval suite* (Cap. 10 §C5)
2. *Threat model* revisto (Cap. 03 US-11 para agentes com *tool-use*; US-12 para os restantes modelos)
3. Aprovação por `appsec` (L2) ou `appsec` + `grc` (L3) antes do *cutover*

## 6. Lista de fornecedores de serviços de IA aprovados {#6-lista-de-providers-ai-aprovados}

A organização mantém em VCS uma **lista versionada de fornecedores de serviços de IA aprovados** com, no mínimo:

- `name` · `service` · `model_families`
- `risk_classification` (L1/L2/L3 ou critério próprio)
- `contract_ref` (referência ao contrato vigente; ver Cap. 14)
- Cláusulas críticas declaradas: *data retention*, *training opt-out*, *localização*, *audit rights*, *notification of breaking changes*
- Conformidade declarada: AI Act art. 53.º (e art. 55.º, se o modelo tiver risco sistémico) quando GPAI; RGPD Art. 28 + 44–49 (quando dados pessoais)
- `effective_until`, sem aprovações por tempo indeterminado

Adicionar um fornecedor de serviços de IA exige avaliação técnica (`appsec`), revisão contratual (`grc` + Legal) e aprovação, com a profundidade e a obrigatoriedade do nível de risco (§8): em L1, onde a lista aprovada é recomendada (`DEP-014`), esta avaliação é também recomendada. Remover um fornecedor de serviços de IA da lista exige plano de migração documentado quando o fornecedor de serviços de IA está em uso operacional.

## 7. Resposta a incidentes *upstream* {#7-resposta-a-incidentes-upstream}

Os *runbooks* de IR que se usam para CVE em dependências aplicam-se também a incidentes na supply chain AI, com adaptações por classe:

| Classe de incidente | Exemplos | Acção mínima |
|---|---|---|
| **Modelo comprometido / *rug pull*** (`AML.T0109`) | O fornecedor de serviços de IA, depois de o modelo ter ganho adopção, distribui uma versão maliciosa (`AML.T0109`). Uma alteração não anunciada do modelo que degrade a segurança trata-se da mesma forma, embora não seja um *rug pull* | Rollback para versão *pinned* anterior; revisão de outputs do período afectado; comunicação ao *owner* dos sistemas afectados |
| **Dataset envenenado** (`AML.T0019`) | Dataset público contaminado por *training-time poisoning* | Re-treinar / re-fine-tune sem o dataset afectado; *eval* completa antes de novo *cutover* |
| **MCP server / tool comprometido** (`AML.T0110`) | Tool legítima injecta contexto malicioso quando invocada | Remover *tool* da `tools_allowlist` dos *mandates* afectados (Política 38); revisão do *audit trail* de *tool invocations* (Cap. 12 OPS-012) do período suspeito; *kill-switch* dos agentes que a usaram |
| ***Provider*** *outage / breaking change* | O fornecedor de serviços de IA deprecia versão sem aviso; SLA violado | Activar *fallback* declarado na arquitectura (Cap. 04 §AI/ML); avaliar mudança de fornecedor de serviços de IA via excepção formal (Política 05) |

## 8. Proporcionalidade por nível de criticidade {#8-proporcionalidade-por-nível-de-criticidade}

| Requisito | L1 | L2 | L3 |
|---|---|---|---|
| Inventário AI declarado: modelos, fornecedores e MCP servers, com versão (DEP-011) | Obrigatório | Obrigatório | Obrigatório |
| AI BOM gerado por *build* em formato standardizado, com prompts embebidos, *hash* e curadoria de datasets (DEP-012) | Obrigatório (lista declarada, DEP-011) | Obrigatório | Obrigatório |
| Versão *pinned* explícita (DEP-013) | Obrigatório | Obrigatório | Obrigatório |
| Lista de fornecedores de serviços de IA aprovados (DEP-014) | Recomendado | Obrigatório | Obrigatório + revisão GRC |
| Cláusulas contratuais detalhadas | Recomendado | Obrigatório | Obrigatório + revisão Legal |
| *Eval suite* obrigatória em mudança de versão maior | Obrigatório (pode ser pequena; DEP-013) | Obrigatório | Obrigatório |
| Revisão periódica da lista de fornecedores de serviços de IA | Anual | Semestral | Trimestral |

## 9. Responsabilidades {#9-responsabilidades}

| Role | Responsabilidade |
|---|---|
| **AppSec Engineer** | Definir esquema do AI BOM; aprovar inclusão de modelos/datasets/MCP servers; avaliação técnica de novos fornecedores de serviços de IA |
| **DevOps / SRE** | Configurar geração de AI BOM no *pipeline*; manter *gate* CI que valida *pinning*; arquivar BOMs por release |
| **GRC / Compliance / Legal** | Avaliar cláusulas contratuais; aprovar adição de fornecedores de serviços de IA L2/L3; conformidade regulatória (AI Act, RGPD) |
| **Tech Lead / Software Architect** | Identificar quais componentes AI são *load-bearing* no sistema; declarar dependências AI no design |
| **Auditores** | Verificar conformidade da lista de fornecedores de serviços de IA com cláusulas contratuais reais; rastrear incidentes *upstream* nas BOMs publicadas |

## 10. Anti-padrões {#10-anti-padrões}

- ❌ `model: latest` em qualquer ambiente não-exploratório, o que viola o DEP-013 e abre a porta a `AML.T0109`.
- ❌ AI BOM em formato proprietário ilegível para o *pipeline* de governação, o que faz perder a portabilidade que dá valor ao BOM.
- ❌ Fornecedor de serviços de IA em uso sem entrada na lista aprovada: é *shadow AI* e trata-se como incidente operacional.
- ❌ Mudança de versão maior sem nova *eval* nem *threat review*, o que faz perder a evidência que sustentava o nível de autonomia declarado.
- ❌ Dataset "público" usado sem snapshot, exposto ao ataque típico `AML.T0019` (dataset alterado entre o uso e a auditoria).
- ❌ Lista de fornecedores de serviços de IA que cresce mas nunca encolhe, em que os fornecedores descontinuados se acumulam como compromissos contratuais sem uso.

## 11. Gestão de excepções {#11-gestão-de-excepções}

Excepções a esta política seguem o processo formal do Cap. 14 e da [Política 05 — Gestão de Excepções](./policy-gestao-excecoes):

- Uso de versão não-*pinned* num ambiente não-exploratório exige excepção com TTL ≤ 30 dias.
- Uso de fornecedor de serviços de IA fora da lista aprovada exige excepção com TTL ≤ 14 dias e aprovação `appsec` + `grc`.
- Excepções recorrentes (>2 sobre o mesmo fornecedor de serviços de IA em 12 meses) obrigam à inclusão formal do fornecedor de serviços de IA na lista ou à sua substituição.

## 12. Revisão e auditoria desta política {#12-revisão-e-auditoria-desta-política}

Esta política deve ser revista semestralmente, dada a rápida evolução do ecossistema de modelos e fornecedores de serviços de IA, ou após qualquer um dos seguintes eventos:

- Incidente em supply chain AI (qualquer classe da secção 7)
- Publicação de nova versão da especificação CycloneDX `ml-bom` ou SPDX AI
- Alteração regulatória aplicável (AI Act, NIS2, DORA) com impacto em supply chain AI
- Mudança nas cláusulas contratuais de fornecedor de serviços de IA em uso operacional

## 13. Referências normativas e técnicas {#13-referências-normativas-e-técnicas}

| Referência | Relevância |
|---|---|
| SbD-ToE Cap. 05 (`DEP-011..014`) | Requisitos de inventário AI + AI BOM + pinning + fornecedores de serviços de IA |
| SbD-ToE Cap. 05 — US-14 (AI BOM) | Operacionalização |
| SbD-ToE Cap. 03 §AI/ML | Threat library aplicável a supply chain AI (`AML.T0010`, `AML.T0019`, `AML.T0109`, `AML.T0110`) |
| SbD-ToE Cap. 04 ([`ARC-014`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-014)) | Patterns arquitectónicos AI/ML (origem dos componentes inventariados) |
| SbD-ToE Cap. 14 — Contratação de AI providers | Cláusulas contratuais detalhadas |
| Política 10 — Dependências (anexo fornecedores de serviços de IA) | Acoplamento operacional |
| Política 11 — SBOM (anexo AI BOM) | Coerência de formato |
| Política 33 — Contratação Segura (anexo fornecedores de serviços de IA) | Cláusulas contratuais |
| Política 38 — Mandates de Agentes AI | *Tools* AI consumidas pelos agentes |
| CycloneDX v1.6 ou posterior, com ML-BOM (introduzido na v1.5, 2023) | Formato preferido |
| SPDX 3.0 AI Profile | Formato alternativo |
| MITRE ATLAS | Catálogo de tactics/techniques adversariais para AI supply chain |
| OWASP Top 10 for LLM Applications (2025) — LLM03 Supply Chain | Vector dedicado |
| OWASP MCP Top 10 (2025) | Aplicável quando MCP servers/tools entram no AI BOM como dependência — *tool poisoning* tem catálogo dedicado |
| NIST AI RMF 1.0 — MAP-4.x (third-party AI) | Mapping de risco de terceiros |
| NIST SP 800-218A | SSDF Profile for GenAI |
| EU AI Act (Reg. (UE) 2024/1689) — art. 53.º (GPAI; art. 55.º se o modelo tiver risco sistémico), Art. 25 (responsabilidades ao longo da cadeia de valor da IA) | Quando aplicável |
