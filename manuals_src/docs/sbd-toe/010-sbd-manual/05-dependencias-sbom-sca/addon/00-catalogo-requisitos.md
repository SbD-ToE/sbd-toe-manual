---
id: catalogo-requisitos-dependencias
title: Catálogo de Requisitos de Dependências, SBOM e SCA
description: Catálogo canónico de requisitos de segurança para gestão de dependências de terceiros (DEP-001 a DEP-014), com aplicabilidade por nível de risco e critérios de aceitação para SBOM, SCA, governação de bibliotecas e políticas de actualização.
requirement_class: dominio
tags: [tipo:catalogo, classe:dominio, tema:dependencias, DEP, SBOM, SCA, supply-chain, rastreabilidade, L1, L2, L3, auditoria, CycloneDX, SPDX]
sidebar_position: 0
---

<!--template: sbdtoe-addon -->

# Catálogo de Requisitos de Dependências, SBOM e SCA

## Âmbito: gestão da cadeia de fornecimento de software {#âmbito-gestão-da-cadeia-de-fornecimento-de-software}

Este catálogo cobre **requisitos de segurança aplicáveis à gestão de dependências de terceiros** ao longo do ciclo de vida do software - desde a selecção e aprovação de bibliotecas, passando pela geração de SBOM e scanning de vulnerabilidades, até às políticas de actualização e rastreabilidade de correcções.

A dependência de bibliotecas e componentes de terceiros é uma das principais superfícies de risco na cadeia de fornecimento de software: componentes vulneráveis, abandonados ou maliciosos são vectores estabelecidos de ataque (OWASP A06, Log4Shell, XZ Utils, etc.). Estes requisitos estabelecem os controlos mínimos para que essa dependência seja **conhecida, governada e auditável**.

Para o mapeamento completo de todos os catálogos de requisitos do SbD-ToE por domínio técnico, prefixo canónico e responsável, consultar [Cap. 02 - Mapeamento de Catálogos](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#mapeamento-de-catalogos).

> **Sobre a curadoria:** Consolidado a partir de OWASP Top 10 (A06 - Vulnerable Components), NIST SSDF (PS.3, PW.4), SLSA Supply Chain Framework, CISA SBOM Guidelines, Executive Order 14028 e boas práticas de gestão de dependências por stack. Deve ser adaptado ao contexto tecnológico e revisto com cada ciclo de actualização de política de segurança.

Para instanciação em projecto e nomenclatura operacional (`SEC-Lx-DEP-CODIGO`), ver [Taxonomia e Rastreabilidade](/sbd-toe/sbd-manual/requisitos-seguranca/addon/taxonomia-rastreabilidade).

---

## Convenções {#convenções}

| Símbolo | Significado |
|---------|-------------|
| ✔ | Requisito obrigatório para este nível |
| rec. | Recomendado para este nível, não obrigatório |
| - | Não aplicável ou não obrigatório a este nível |

Os níveis são cumulativos: L3 inclui todos os requisitos de L1 e L2; L2 inclui todos os de L1.

---

## Catálogo DEP - Dependências, SBOM e SCA {#catálogo-dep---dependências-sbom-e-sca}

Requisitos que garantem que todas as dependências de terceiros são conhecidas, analisadas, governadas e actualizadas de forma proporcional ao risco.

| ID | Nome | L1 | L2 | L3 | Critério de aceitação |
|----|------|:--:|:--:|:--:|----------------------|
| DEP-001 | SBOM gerado por build, em formato standardizado | ✔ | ✔ | ✔ | SBOM presente e acessível para cada build, em formato CycloneDX ou SPDX; inclui dependências directas e transitivas; artefacto versionado e ligado ao build que o gerou. |
| DEP-002 | SCA integrado em pipeline com bloqueio por política de severidade | ✔ | ✔ | ✔ | Scanner SCA activo no CI/CD; política de severidade documentada; CVEs de severidade crítica ou elevada bloqueiam a promoção; relatório de scan disponível por execução. |
| DEP-003 | Versões de dependências fixas e auditáveis | ✔ | ✔ | ✔ | Lockfile presente, versionado e actualizado; ausência de referências sem versão (`*`, `latest`, ranges não limitados); integridade verificável por hash (ex: `integrity` field em npm, `--hash` em pip). |
| DEP-004 | Proibição de dependências introduzidas por cópia manual | ✔ | ✔ | ✔ | Ausência de bibliotecas de terceiros copiadas directamente para o repositório fora do package manager; verificável por scan de estrutura; processo documentado que o proíbe explicitamente. |
| DEP-005 | Registries e repositórios de origem controlados | - | ✔ | ✔ | Lista de registries e repositórios permitidos definida e enforced; downloads de fontes não aprovadas bloqueados em pipeline ou por política de rede; evidência de enforcement activo. |
| DEP-006 | Aprovação formal para introdução de novas dependências | - | ✔ | ✔ | Processo documentado de aprovação de novas bibliotecas com critérios mínimos: actividade de manutenção, licença compatível, ausência de CVEs activos, popularidade verificada; registo de aprovação disponível por dependência. Uma dependência nova é classe sensível: a aprovação é humana em qualquer grau de apetite, e o agente que a propõe não a aprova ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)). |
| DEP-007 | Política de actualização com SLA definido por severidade | ✔ | ✔ | ✔ | SLA de actualização definido por nível de severidade de CVE (conforme a Política 19 §4.3: p. ex. crítico 30 / 7 / 3 dias e elevado 90 / 30 / 15 dias em L1 / L2 / L3; com indício de exploração ativa, o prazo antecipa-se); evidência de cumprimento nos ciclos mais recentes; excepções formalizadas quando aplicável. |
| DEP-008 | Actualização automatizada com análise de impacto | - | ✔ | ✔ | Bot de actualização activo (ex: Dependabot, Renovate); PRs gerados automaticamente com informação de impacto semver, changelogs e testes; intervenção humana obrigatória para breaking changes; integração automática (*auto-merge*) admitida em L2 só para actualizações *patch* ou de segurança, com todos os gates obrigatórios verdes, registo rastreável e declarada na política de actualizações; actualizações *minor* e *major* exigem revisão humana. Em L3, com o apetite por omissão (AP1), não há integração automática: as actualizações *patch* e de segurança têm revisão humana acelerada antes do *merge* ([Política 13 §4.1](/sbd-toe/assets/policies/policy-atualizacao-automatica#41-proporcionalidade-do-auto-merge)). Com apetite AP2 ou AP3 declarado, em L2 ou L3, a revisão humana de *patch* e *minor* lê-se pelo [modelo de apetite](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite) e pela [Política 13 §4](/sbd-toe/assets/policies/policy-atualizacao-automatica#4-critérios-de-auto-merge); o *major* é classe sensível e fica sempre em AP1, com revisão humana. |
| DEP-009 | Detecção de dependências não-intencionais ou emergentes | - | - | ✔ | Processo definido para detectar dependências introduzidas via tooling, geração de código, pipelines ou runtime loading; fronteiras de inventário documentadas; desvios detectados e tratados. |
| DEP-010 | Rastreabilidade SBOM → vulnerabilidade → correcção | - | ✔ | ✔ | Evidência rastreável desde o componente identificado no SBOM até à CVE associada e à acção tomada (PR de correcção, actualização de versão ou excepção formalizada com justificação e data de revisão); fontes de informação sobre vulnerabilidades definidas (bases públicas, avisos de fornecedores, CSIRT) e revistas a intervalos planeados. |
| DEP-011 | Inventário e proveniência de dependências AI/ML | ✔ | ✔ | ✔ | Sistemas com componentes AI/ML têm inventário dedicado de dependências AI: (1) modelos base com versão, hash do artefacto e fonte (model registry, fine-tuning provenance); (2) datasets de treino e fine-tuning com versão, fonte e processo de curadoria; (3) MCP servers e tools expostas a agentes com identificador, versão e scope (`AML.T0110` AI Agent Tool Poisoning); (4) prompts embebidos relevantes para comportamento (system prompts, RAG templates) com versão e owner. O inventário é gerado por build e integrado no SBOM principal (DEP-001); incidentes upstream em modelos, datasets ou MCP servers (LLM03-2025 Supply Chain, `AML.T0010` Supply Chain Compromise) accionam o mesmo processo de triagem de DEP-002/DEP-007. Em L1, quando há componentes AI/ML, basta uma lista declarada, versionada no repositório, dos modelos, fornecedores e MCP servers, com versão; os prompts embebidos, o hash, a curadoria de datasets e a geração por build aplicam-se a partir de L2. |
| DEP-012 | AI BOM gerado por *build* em formato standardizado | ✔ | ✔ | ✔ | O inventário AI/ML (DEP-011) é materializado como **AI BOM** em formato standardizado por *build* — prefere-se CycloneDX 1.6 com extensão `ml-bom` (publicada em 2024) ou equivalente reconhecido (`ML-BOM`, `AIBOM`). O AI BOM é artefacto do *build* (não análise separada), versionado, e ligado ao SBOM principal. Inclui modelos, datasets, MCP servers/tools e prompts embebidos com versão *pinned*, hash, *provider* e licença. Em L1, a lista declarada do DEP-011 faz as vezes de AI BOM, em formato livre; o formato standardizado por build aplica-se a partir de L2. |
| DEP-013 | Versão *pinned* explícita para modelos AI e providers | ✔ | ✔ | ✔ | Modelos AI usados em produção ou em pipeline têm **versão fixa explícita**: o identificador do modelo com a versão e, quando o fornecedor o publica, o *digest*, em vez de um *alias* como `latest`. Ranges semver, *aliases* dinâmicos (`latest`, `stable`) e referências sem versão são **proibidos** em qualquer ambiente que não seja exploratório. Mudança de versão maior do provider exige nova *eval suite* (Cap. 10 §C5) e revisão do *threat model* (Cap. 03 US-11). Mitiga *AI Supply Chain Rug Pull* (`AML.T0109`). |
| DEP-014 | Lista de *providers* AI aprovados com classificação de risco | rec. | ✔ | ✔ | Providers de modelos AI (fornecedores comerciais de modelos, repositórios públicos de modelos e modelos próprios *self-hosted*) usados pela organização estão numa **lista aprovada** com classificação de risco e cláusulas contratuais aplicáveis (cross-link Cap. 14 — contratação de AI providers). Critérios mínimos de aprovação: zero retention para dados sensíveis quando aplicável; localização de processamento conforme RGPD Art. 44–49; auditoria contratualizada; SLA de notificação prévia de mudanças de versão; conformidade declarada com o AI Act art. 53.º (e art. 55.º, se o modelo tiver risco sistémico) se fornecer GPAI. Lista revista periodicamente conforme nível de criticidade. |

---

## Notas explicativas {#notas-explicativas}

- **DEP-001**: O SBOM deve ser gerado como artefacto do próprio processo de build, não como análise separada. Ferramentas de referência: Syft, Trivy, CycloneDX Maven Plugin, OWASP Dependency Track.
- **DEP-002**: A política de severidade deve ser explícita quanto ao que bloqueia vs. o que apenas alerta. O bloqueio em severidade elevada ou crítica aplica-se em todos os níveis; em L3, bloqueia também a severidade média.
- **DEP-004**: Esta proibição estende-se a submódulos Git com código de terceiros, vendor directories sem controlo de versão, e binários de terceiros versionados directamente.
- **DEP-006**: Os critérios de aprovação devem incluir verificação de última actualização do projecto, número de maintainers activos e presença em bases de dados de supply chain incidents (ex: OpenSSF Scorecard, Socket.dev).
- **DEP-008**: A automatização de actualizações deve ser configurada com cautela em ambientes de risco elevado. A integração automática fica limitada a actualizações *patch* ou de segurança que passem todos os gates obrigatórios, fica registada e é declarada na política de actualizações (Política 13); tudo o resto, incluindo actualizações *minor* e *major*, exige revisão humana. Em L3 com apetite AP1, nem as *patch* entram sem revisão: o controlo de mudança justifica um olhar humano, e a revisão acelerada mantém a rapidez das correcções de segurança. Com apetite AP2 ou AP3 declarado, *patch* e *minor* seguem o apetite, e o *major* fica sempre em AP1.
### Nota detalhada — DEP-011 {#dep-011}

Dependências AI/ML não se reduzem a pacotes via package manager — incluem **artefactos opacos** com superfície de ataque distinta. Distingue-se três regimes de consumo de modelo que têm implicações de risco diferentes na cadeia:

- **Modelo base via *provider* externo** (fornecedor comercial de modelos). A organização não tem cópia dos pesos; o risco concentra-se no contrato (Policy 33 §10) e na detecção de mudanças não anunciadas (`AML.T0109` *Supply Chain Rug Pull*).
- **Modelo *self-hosted*** (HuggingFace, vLLM, Ollama, *llama.cpp*) — a organização tem os pesos em infraestrutura própria. Risco diferente: pesos como activo crítico ([Cap. 09 §12 — *Self-hosted inference*](../../containers-imagens/addon/self-hosted-inference)); verificação de hash no *startup*; SCA sobre o *runtime*.
- **Modelo *fine-tuned* internamente** — a organização parte de um modelo base e adapta-o com *dataset* próprio. O artefacto resultante é **simultaneamente** dependência *upstream* (base model) e *artefacto interno*. Implicações: o *fine-tuned* hereda riscos do base (`DEP-013/014` aplicam-se), mas também herda riscos do *fine-tuning dataset* (`AML.T0019` *poisoned datasets*); o *artefacto fine-tuned* tem de entrar no AI BOM ([`DEP-012`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-012)) e ser protegido como activo da organização (Cap. 09 §12). (1) **Modelos**: incluir hash SHA-256 do artefacto, model registry source (HuggingFace, Anthropic, OpenAI), e versão (ex: `claude-sonnet-4-6@sha:…`); ataque típico é AI Supply Chain Rug Pull (`AML.T0109`) — modelo legítimo substituído por variante maliciosa via update. (2) **Datasets**: rastrear fonte, data de obtenção, hash; ataque típico é Publish Poisoned Datasets (`AML.T0019`) — datasets públicos contaminados. (3) **MCP servers e tools**: ataque típico é AI Agent Tool Poisoning (`AML.T0110`) — MCP tool legítimo comprometido para injectar contexto malicioso quando invocado pelo agente. (4) **Embedded prompts**: system prompts e RAG templates são código operacional — alterações exigem PR review como qualquer outra dependência de comportamento. A análise de threat modeling associada vê Cap. 03 §AI/ML; controlos arquitectónicos para isolamento de agentic tool invocation vêm definidos em Cap. 04 [ARC-014](../../arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-014).
### Nota detalhada — DEP-012 {#dep-012}

O AI BOM é a materialização do DEP-011 num **formato standardizado e portável**. Prefere-se CycloneDX 1.6 com a extensão `ml-bom` (publicada em 2024) porque preserva a estrutura do SBOM principal (DEP-001) e adiciona campos específicos para componentes AI (modelos, datasets, considerações). Esquemas alternativos (formato proprietário do provider, `ML-BOM` próprio) são aceitáveis desde que cubram os mesmos campos e sejam consumíveis pelo *pipeline* de governança da organização.
### Nota detalhada — DEP-013 {#dep-013}

A regra "sem `latest`" aplica-se literalmente — ranges *semver* (`^4.x`, `>=4.0`), *aliases* dinâmicos e *channels* que se actualizam silenciosamente são fonte directa do incidente classe `AML.T0109` (AI Supply Chain Rug Pull). A política operacional é simétrica àquela que aplica-se a dependências de código (DEP-003): versão fixa e auditável. A diferença é que com modelos AI, a *mesma versão* pode comportar-se diferentemente conforme *fine-tunes* incrementais que o provider possa aplicar — daí a necessidade de cruzamento com eval suite (Cap. 10 §C5) sempre que a versão muda.
### Nota detalhada — DEP-014 {#dep-014}

Aprovar um provider AI não é apenas uma decisão técnica — envolve cláusulas contratuais que o `grc` / `compliance` valida (data retention, training opt-out, localização, audit rights, AI Act Art. 53/55 quando aplicável). A lista aprovada vive em VCS no repositório de governança da organização, junto com a lista de registries DEP-005. Cross-link operacional: Policy 33 (Contratação Segura) §Anexo AI Providers; Cap. 14 US "Contratação de provedores AI".

---

> Para inventário e geração de SBOM, consultar [Inventário de Dependências e SBOM](./inventario-sbom).
> Para análise de vulnerabilidades e processo de SCA, consultar [Análise SCA](./analise-sca).
> Para governação de bibliotecas de terceiros e processo de aprovação, consultar [Governança de Bibliotecas](./governanca-libs-terceiros).
> Para políticas de actualização e SLAs, consultar [Política de Actualizações](./politica-atualizacoes).
> Para gestão de excepções e aceitação de risco, consultar [Excepções e Aceitação de Risco](./excecoes-e-aceitacao-risco).
