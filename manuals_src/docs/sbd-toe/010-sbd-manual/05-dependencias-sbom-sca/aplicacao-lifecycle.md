---
id: aplicacao-lifecycle
title: Como Fazer
description: Integração prática das prescrições de gestão de dependências, geração de SBOM e execução de SCA ao longo do ciclo de vida da aplicação
tags: [tipo:aplicacao, ciclo-vida, dependencias, sbom, sca, supply-chain, governance]
genia: us-format-normalization
---

# Aplicação no Ciclo de Vida - Dependências, SBOM e SCA

## 🧭 Quando aplicar {#-quando-aplicar}

As práticas acompanham a aplicação desde o arranque até ao *post‑release*.  
Cada evento é um **trigger** que deve produzir evidências objetivas.

| Fase SDLC / Evento | Ação esperada | Artefacto/Evidência |
|--------------------|---------------|---------------------|
| Início de projeto  | Publicar política e configurar repositórios internos | Documento de política + `repo-config.yaml` |
| Nova dependência   | Rever origem, licença, manutenção e CVEs | Ticket de aprovação + registo |
| Build / CI         | Gerar SBOM e executar SCA com *gates* | `sbom.*` + `sca-report.*` + logs |
| Release            | Rever findings/exceções e decidir *go/no-go* | `releases.md` + `excecoes.yaml` |
| Ciclo regular      | **Bots** abrem PRs de atualização com **avaliação de impacto** | PRs automáticos + testes/logs |
| CVE crítico público| Análise de impacto + *backport/fix* | Issue de resposta + plano de mitigação |

---

## 👥 Quem executa cada ação {#-quem-executa-cada-ação}

A governação é **coletiva** - papéis e responsabilidades consistentes com o intro.md.

| Papel | Responsabilidade |
|------|-------------------|
| **Developer / Lead** | Incluir dependências, triagem inicial, *pinning*, correções |
| **AppSec Engineer** | Políticas, *tuning* de *gates*, gestão de exceções e risco |
| **DevOps / CI/CD** | SBOM, SCA, repositórios internos, bots de atualização e *impact analysis* |
| **QA** | Evidências, testes de regressão, validação de PRs de bots |
| **Product Owner** | Critérios de aceitação da release; o risco residual é aceite pela alçada da Política 03 §7 e o *go/no-go* é aprovado conforme a US-03 do Cap. 11 |
| **GRC / Gestão** | Auditoria, conformidade, retenção de evidências |

---

## 📖 User Stories Reutilizáveis {#-user-stories-reutilizáveis}

Cada US transforma a prescrição em backlog acionável, com **contexto, rationale científico, BDD/checklist, artefactos, proporcionalidade L1–L3 e integração no SDLC**.

---

### US-01 - Gestão de dependências seguras {#us-01---gestão-de-dependências-seguras}

**Contexto.**  
Dependências externas sem validação introduzem risco invisível (componentes abandonados, origem duvidosa, licenças incompatíveis).

:::userstory
**História.**   
Como **Developer**, quero **usar apenas dependências aprovadas**, para **reduzir risco de vulnerabilidades herdadas e conflitos de licença**.

**Critérios de aceitação (BDD).**
- **Dado** que a equipa pretende incluir uma dependência
  **Quando** submete o pedido de aprovação
  **Então** a dependência é validada segundo a política (origem, licença, manutenção, CVEs)

**Checklist.**
- [ ] Dependência aprovada formalmente  
- [ ] Licença validada / compatível  
- [ ] Sem CVEs críticos conhecidos  
- [ ] Proveniência confirmada (repositório interno)

:::

**Artefactos & evidências.**
- `dependencies-approval.md`  
- Ticket de validação no backlog

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado | Aprovação simplificada (Política 10 §3.3) |
| L2 | Sim | Validação formal + licença |
| L3 | Sim | Revisão AppSec + proveniência |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Design/Dev | Inclusão de dependência | Developer + AppSec | Na aprovação da dependência |

**Ligações úteis.**  
- [Pilares de governação](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro#pilares-de-governação)

---

### US-02 - SBOM em cada build {#us-02---sbom-em-cada-build}

**Contexto.**  
Sem SBOM atualizado não é possível determinar rapidamente exposição a CVEs e cumprir requisitos de auditoria.

:::userstory
**História.**   
Como **DevOps / SRE**, quero **gerar SBOM em cada build**, para **rastreabilidade completa de componentes**.

**Critérios de aceitação (BDD).**
- **Dado** que um build é acionado
  **Quando** o artefacto é produzido
  **Então** é gerado um SBOM em formato CycloneDX ou SPDX

- **Dado** um SBOM gerado
  **Quando** é associado à release
  **Então** é armazenado e acessível para auditoria

**Checklist.**
- [ ] SBOM no formato CycloneDX ou SPDX  
- [ ] SBOM versionado e associado à release  
- [ ] Acessível para auditoria

:::

**Artefactos & evidências.**
- `sbom.json` / `sbom.xml`

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | SBOM básico |
| L2 | Sim | SBOM completo, assinado (Política 11 §5.1), incluído na release |
| L3 | Sim | SBOM assinado + verificação de integridade |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI | Execução de build | DevOps | Conforme ciclo da US |

**Ligações úteis.**  
- [SBOM - Normas CycloneDX e SPDX](https://www.cyclonedx.org)
- [US-10 - Inventário e SBOM por Build](#us-10---inventário-e-sbom-por-build)

---

### US-03 - SCA automático com *gates* {#us-03---sca-automático-com-gates}

**Contexto.**  
SCA identifica vulnerabilidades conhecidas em dependências (diretas e transitivas) e deve bloquear risco inaceitável.

:::userstory
**História.**   
Como **AppSec Engineer**, quero **executar SCA automático nos pipelines**, para **detetar CVEs antes de produção**.

**Critérios de aceitação (BDD).**
- **Dado** um build
  **Quando** o SBOM é gerado
  **Então** o SCA corre e **bloqueia** findings que excedam o threshold por Lx

**Checklist.**
- [ ] Scanner SCA integrado (ex.: Dependency‑Check/Trivy/Grype)  
- [ ] Findings documentados e triados  
- [ ] Bloqueio automático de CVEs High/Critical (L1 e L2) e Medium+ (L3)

:::

**Artefactos & evidências.**
- `sca-report.html` / JSON
- Logs de pipeline com *gates*

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Bloqueio High/Critical |
| L2 | Sim | Bloqueio High/Critical |
| L3 | Sim | Bloqueio Medium+ |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI | Geração de SBOM | DevOps + AppSec | Durante o build (bloqueio imediato) |

**Ligações úteis.**  
- [Guia de thresholds por L1–L3](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#matriz-de-proporcionalidade-l1l3)

---

### US-04 - Exceções a CVEs formais e temporárias {#us-04---exceções-a-cves-formais-e-temporárias}

**Contexto.**  
Nem todos os findings podem ser resolvidos de imediato; exceções devem ser **formais, justificadas e temporárias**.

:::userstory
**História.**   
Como **AppSec Engineer**, quero **formalizar exceções a CVEs**, para **manter governação e justificar risco residual**.

**Critérios de aceitação (BDD).**
- **Dado** que existe um CVE não resolvido
  **Quando** é solicitada uma exceção
  **Então** a exceção é formalizada em `excecoes.yaml` com justificação técnica e de negócio, aprovador e prazo

- **Dado** uma exceção com prazo definido
  **Quando** passa o prazo
  **Então** é acionada revisão periódica com reavaliação do risco

**Checklist.**
- [ ] `excecoes.yaml` com justificação técnica e de negócio  
- [ ] Aprovador e prazo definidos  
- [ ] Controlo compensatório especificado  
- [ ] Revisão periódica agendada

:::

**Artefactos & evidências.**
- `excecoes.yaml` (versionado)
- Aprovação registada no backlog

**Exceção neste domínio.**
| Campo | Neste domínio |
|---|---|
| Gatilho | CVE numa dependência sem versão corrigida viável, ou sem impacto no contexto de execução (`build-only`, `test-only`) |
| Mecanismo técnico | Entrada em `excecoes.yaml` (ou `/security/excecoes-sca.yaml`) com CVE, componente@versão, contexto e validade; o scanner SCA lê o ficheiro e volta a falhar quando a validade termina |
| Mitigação compensatória típica | Sandboxing, WAF, isolamento de build, desativação da funcionalidade vulnerável |
| Evidência | `excecoes.yaml` versionado, relatório SCA, aprovação no backlog |
| Regras | Alçada (§5.2), TTL (§6.1) e reavaliação (§6.2) da [Política 12](/sbd-toe/assets/policies/policy-excecoes-cve); tectos e alerta da Política 05 §7; processo em [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco). Critical não é aceitável em L3. |
| Mais restritivo neste domínio | Em L3, métricas de risco (a validação executiva já é a alçada da Política 12 §5.2) |

Especificidades: [Exceções e aceitação de risco](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/excecoes-e-aceitacao-risco).

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Registo simples ([Política 05 §5.2](/sbd-toe/assets/policies/policy-gestao-excecoes#52-checklist-por-registo-de-exceção)): CVE e componente, dono, justificação, prazo ≤ 90 dias e aprovador da Política 05 §6; controlo compensatório quando tecnicamente viável |
| L2 | Sim | Revalidação na expiração |
| L3 | Sim | Validação executiva + métricas de risco |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Release | Findings pendentes | AppSec + Product Owner | Conforme prazo definido na exceção |

**Ligações úteis.**  
- [Exceções e Aceitação de Risco em Vulnerabilidades](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/excecoes-e-aceitacao-risco)

---

### US-05 - Validação de release (*go/no-go*) {#us-05---validação-de-release-gono-go}

**Contexto.**  
Cada release é uma decisão de risco que deve ser **explícita e rastreável**. Com apetite AP3 declarado, a decisão de *go/no-go* é a aprovação dos critérios ao abrigo dos quais a pipeline promove; as exceções e o risco residual continuam a ser decididos por pessoas ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)).

:::userstory
**História.**   
Como **Tech Lead**, quero **validar findings e exceções antes do go‑live**, para **tomar decisão informada de *go/no-go***.

**Critérios de aceitação (BDD).**
- **Dado** uma release candidata
  **Quando** os critérios de segurança e o risco residual são verificados
  **Então** a decisão e as condicionantes, se existirem, ficam documentadas

**Checklist.**
- [ ] Lista de findings e estado  
- [ ] Exceções aprovadas e válidas  
- [ ] Decisão *go/no-go* documentada

:::

**Artefactos & evidências.**
- `releases.md` com histórico e justificações

> **Referência:** Quem aprova o *go* da release em cada nível está na [US-03 do Cap. 11](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-03---gates-de-aprovação-no-deploy), conforme a Política 26 §4.1 (em L1, o Tech Lead). Esta história prepara a decisão com os findings e as exceções de dependências.

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Decisão simples, registada pelo aprovador da Política 26 §4.1 |
| L2 | Sim | Revisão formal, com o AppSec Engineer entre os aprovadores (Política 26 §4.1) |
| L3 | Sim | Revisão formal + AppSec Engineer + CISO (ou Security Officer por delegação do CISO) (Política 26 §4.1) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Pré-release | RC pronta | Tech Lead + aprovadores do nível (Política 26 §4.1) | Antes do deploy a produção |

**Ligações úteis.**  
<!-- genia_suggest: Criar addon/10-checklist-release-segura.md com checklist de validação de release por L1-L3 -->
- [Artefactos esperados](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#-artefactos-esperados)

---

### US-06 - Repositórios internos como fonte única {#us-06---repositórios-internos-como-fonte-única}

**Contexto.**  
Sem repositórios internos, dependências podem ser resolvidas de fontes não controladas (*typosquatting*, *confusion*, malícia).

:::userstory
**História.**   
Como **DevOps / SRE**, quero impor o uso de repositórios internos aprovados, para garantir proveniência e consistência.

**Critérios de aceitação (BDD).**
- **Dado** que o *package manager* resolve dependências
  **Quando** a build ocorre
  **Então** só aceita fontes do repositório interno aprovado

**Checklist.**
- [ ] `repo-config.yaml` ativo (proxy/registry interno)  
- [ ] Bloqueio a fontes externas (allowlist)  
- [ ] Logs de acesso monitorizados e retidos

:::

**Artefactos & evidências.**
- `repo-config.yaml`  
- Logs de CI/CD com origem validada

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado | - |
| L2 | Sim | Repositório interno como fonte única |
| L3 | Sim | Repositório interno + assinatura/verificação de pacotes |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Build | Resolução de dependências | DevOps/CI | Imediato (bloqueio em tempo real) |

**Ligações úteis.**  
- SLSA Provenance (conceitos)

---

### US-07 - Proibir bibliotecas copiadas manualmente {#us-07---proibir-bibliotecas-copiadas-manualmente}

**Contexto.**  
JS, PHP, DLLs, JARs copiados diretamente para o repo escapam ao SBOM e ao SCA, criando *shadow dependencies*.

:::userstory
**História.**   
Como **Developer**, quero **usar apenas *package managers*/repositórios internos**, **nunca** copiar bibliotecas para o repo.

**Critérios de aceitação (BDD).**
- **Dado** que o projeto precisa de uma biblioteca externa
  **Quando** ela é adicionada ao projeto
  **Então** é gerida via *package manager* e **não** por cópia manual

**Checklist.**
- [ ] Zero libs copiadas manualmente  
- [ ] Todas via *package manager*  
- [ ] Auditoria periódica confirma ausência

:::

**Artefactos & evidências.**
- `package.json` / `pom.xml` / `composer.json`  
- Logs de build (resolução via repos internos)

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Política documentada |
| L2 | Sim | Auditorias periódicas |
| L3 | Sim | Enforcement automático em CI/CD |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Desenvolvimento | Inclusão de nova lib | Developer + AppSec | Na aprovação da dependência |

**Ligações úteis.**  
<!-- genia_suggest: Criar addon/11-bibliotecas-locais-migracao.md com padrões de migração por stack (npm, maven, composer, etc) -->
- [Governança de Bibliotecas de Terceiros](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/governanca-libs-terceiros)

---

### US-08 - Automação da atualização com avaliação de impacto {#us-08---automação-da-atualização-com-avaliação-de-impacto}

**Contexto.**  
Dependências degradam com o tempo; é necessário atualizar **com segurança e rapidez**.  
Ferramentas modernas avaliam **impacto** (semver, *release notes*, *diffs*, cobertura de testes) e:
- **abrem PRs automáticos** com *auto‑merge* quando a alteração é segura e a política o admite para o nível e o apetite (*patch* ou de segurança sem impacto, testes verdes, *gates* OK; *minor* só com apetite AP2 ou AP3);
- **marcam como requires‑human** quando há impacto (API quebrada) e sempre num *major*, anexando *guidelines* de *refactor*.

Em apetite AP1, o *auto‑merge* segue a [Política 13 §4](/sbd-toe/assets/policies/policy-atualizacao-automatica#4-critérios-de-auto-merge); em AP2 e AP3, *patch* e *minor* seguem o apetite, e o *major*, que é classe sensível, fica sempre em AP1 ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)).

:::userstory
**História.**   
Como **DevOps/Developer**, quero **bots de atualização com avaliação de impacto**, para **receber PRs seguros automaticamente e *handoff* humano quando necessário**.

**Critérios de aceitação (BDD).**
- **Dado** que é publicada nova versão
  **Quando** o bot executa **impact analysis** e classifica a atualização como **no‑impact**
  **Então** é aberto PR com **auto‑merge** condicionado a CI verde e *gates* ok, se a Política 13 §4 o admite para o nível e o apetite
- **Dado** que a atualização é **major**
  **Quando** o bot abre o PR
  **Então** o PR é marcado **requires‑human**, seja qual for o apetite
- **Dado** que a atualização tem **impact**
  **Quando** o bot abre o PR
  **Então** o PR é marcado **requires‑human** com *diff*, *breaking notes*, *refactor hints*, ou mesmo *GenAI com a alteração* adequada

**Checklist.**
- [ ] Bot ativo (Renovate/Dependabot/afins)  
- [ ] **Impact analysis** configurado (semver + testes + changelog)  
- [ ] Critérios de **auto‑merge seguro** por L1–L3  
- [ ] Etiquetas (`no-impact`, `requires-human`) e *routing* para revisores  
- [ ] *Canary/rollout* definido (L3)
- [ ] Em L2/L3: owner nominal do bot declarado, o Tech Lead que mantém a sua configuração (Política 13 §10)
- [ ] Em L2/L3 (recomendado): âmbito de permissões do bot declarado (repositórios e operações permitidas)
- [ ] Em L2/L3 (recomendado): revogação do acesso do bot testada, com registo do teste

:::

**Artefactos & evidências.**
- PRs automáticos com labels e logs  
- Relatórios de testes e *gates* do CI/CD

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado | Bots com *auto‑PR* para *patch/minor*, sem *auto‑merge* (Política 13 §2) |
| L2 | Sim | Bots obrigatórios; *auto‑merge* apenas para actualizações *patch* ou de segurança, com todos os *gates* obrigatórios verdes, registo rastreável e declarado na política; *minor/major* requer revisão humana |
| L3 | Sim | Bots obrigatórios; *impact analysis* + *canary*; sem *auto‑merge*: *patch* e actualizações de segurança com revisão humana (acelerada para CVE, Política 13 §4.1); *minor/major* requer aprovação humana e promoção por estágios |

A tabela aplica-se ao apetite AP1. Com apetite AP2 ou AP3 declarado para as actualizações de dependências, a revisão humana de *patch* e *minor* lê-se pela [Política 13 §4](/sbd-toe/assets/policies/policy-atualizacao-automatica#4-critérios-de-auto-merge), em qualquer nível. O *major* e uma dependência nova são sempre classe sensível, com revisão humana.

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Dev/CI | Nova versão publicada | DevOps + Developer + QA | Automático (PR aberto e processado por bot) |

**Ligações úteis.**  
- [Política de Atualizações Automáticas](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/politica-atualizacoes)
- [Integração CI/CD](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/integracao-ci-cd)

---

### US-09 - Auditoria Periódica de Bibliotecas Copiadas Manualmente {#us-09---auditoria-periódica-de-bibliotecas-copiadas-manualmente}

**Contexto.**  
Bibliotecas copiadas manualmente escapam ao SBOM e ao SCA. É necessária automação periódica para detetar estas dependências ocultas e impor a sua substituição via package manager, ou o bloqueio em CI/CD.

:::userstory
**História.**   
Como **AppSec Engineer**, quero **executar auditoria periódica automatizada** para detetar bibliotecas copiadas manualmente (JS, PHP, DLL, JAR, etc.), para **bloquear a sua utilização em CI/CD e garantir SBOM e SCA completos**.

**Critérios de aceitação (BDD).**
- **Dado** que é executada auditoria periódica (semanal/mensal conforme Lx)
  **Quando** encontradas bibliotecas copiadas não via package manager
  **Então** é criada issue no backlog com prazo de substituição via repositório/package manager

**Checklist.**
- [ ] Scanner automático configurado (ex: busca de padrões de libs copiadas, extensões JS/PHP/DLL/JAR)
- [ ] Frequência de auditoria definida por Lx (L1: mensal, L2: quinzenal, L3: semanal)
- [ ] Resultados versionados no repositório (`.audit-libs.json`)
- [ ] Em L2/L3: bloqueio em CI/CD quando detectadas libs copiadas (Política 10 §5)
- [ ] Zero libs detectadas como meta

:::

**Artefactos & evidências.**
- `.audit-libs.json` / `.audit-libs.yaml` (versionado)
- Logs de auditoria e scanner
- Issues de correção no backlog

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Política documentada; auditoria manual mensal |
| L2 | Sim | Scanner automático quinzenal; bloqueio em CI/CD (Política 10 §5) |
| L3 | Sim | Scanner automático semanal; bloqueio em CI/CD |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Ciclo regular | Auditoria periódica (cronograma) | AppSec Engineer + DevOps | L1: mensal, L2: quinzenal, L3: semanal |
| Build | Detecção em CI/CD (L2–L3) | DevOps (bloqueio) | Imediato (bloqueio em tempo real) |
| Backlog | Libs detectadas | Developer (remediação)

**Ligações úteis.**  
- [US-07 - Proibir bibliotecas copiadas manualmente](#us-07---proibir-bibliotecas-copiadas-manualmente)
<!-- genia_suggest: Criar addon/12-padroes-deteccao-libs.md com padrões regex e ferramentas por stack (npm, Python, Java, PHP, etc) -->
- [Governança de Bibliotecas de Terceiros](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/governanca-libs-terceiros)

---

### US-10 - Inventário e SBOM por Build {#us-10---inventário-e-sbom-por-build}

**Contexto.**  
Cada build deve produzir uma **Software Bill of Materials (SBOM)** rastreável, assinada em L2 e L3, identificando todas as dependências utilizadas (diretas e transitivas).  
Esta SBOM deve poder ser **correlacionada com o artefacto implantado** e servir de base à deteção de desvios (“drift”) entre o que foi construído e o que está efetivamente a executar.

:::userstory
**História.**  
Como **DevOps / SRE**, quero gerar automaticamente um **SBOM por build**, assinado em L2/L3, que se mantenha associado a cada imagem, pacote ou artefacto implantado, permitindo identificar todos os componentes e as suas versões.

**Critérios de aceitação (BDD).**
- **Dado** um pipeline de build  
  **Quando** o artefacto é produzido  
  **Então** é gerado e arquivado um **SBOM CycloneDX ou SPDX** com metadados de commit, versão e hash, assinado em L2/L3.  
  
- **Dado** um SBOM gerado no build  
  **Quando** o serviço é implantado em `stage` ou `prod`  
  **Então** o orquestrador mantém **etiquetas de proveniência** (commit, build-id, imagem) que associam cada instância ao SBOM correto. 

- **Dado** telemetria de runtime, em L2/L3  
  **Quando** é detetado um componente carregado que não existe no SBOM  
  **Então** é aberto **incidente de drift** com correção requerida.  

- **Dado** um sistema com componentes AI em L2/L3  
  **Quando** a versão de modelo registada em produção (OPS-011) difere da versão *pinned* (DEP-013)  
  **Então** é aberto **incidente de drift** com correção requerida.  

- **Dado** um pedido de auditoria ou compliance  
  **Quando** o auditor solicita o inventário de componentes  
  **Então** é possível exportar a SBOM e proveniência por versão.

**Checklist.**
- [ ] SBOM gerado por build (standard SPDX ou CycloneDX).  
- [ ] Armazenamento seguro do SBOM.  
- [ ] Em L2/L3: SBOM assinado (Política 11 §5.1).  
- [ ] Proveniência do deploy: labels por ambiente; em L3, attestations (Política 11 §3.3), recomendadas em L2.  
- [ ] Em L2/L3: comparação runtime vs SBOM e deteção de drift (Política 11 §7).  
- [ ] Em L2/L3: deteção de drift alargada aos componentes do AI BOM, com a versão de modelo registada em produção (OPS-011) comparada com a versão *pinned* (DEP-013) (recomendado em L1).  
- [ ] Exportação de inventário para CMDB ou data-lake de compliance.  
- [ ] Integração com alertas de vulnerabilidade e com Cap. 12 (Monitorização & Operação Segura).

:::

**Artefactos & evidências.**  
`sbom-<build>.json`, `attestation-<build>.json`, `proveniencia-<deploy>.json`, relatórios de drift e logs de build.

> **Nota de IA:** Esta história aplica-se também aos componentes do AI BOM: modelos, datasets, MCP servers/tools e prompts embebidos. Estes componentes escapam ao package manager tradicional e podem mudar de comportamento sem mudar de versão visível; um modelo legítimo pode ser substituído por uma variante maliciosa através de um update (`AML.T0109`). A prática é a mesma do SBOM, em L2 e L3 (em L1 é recomendada; a lista declarada de L1 já dá a versão a comparar): a deteção de drift compara a versão de modelo registada em produção (OPS-011) com a versão pinned (DEP-013), e um incidente upstream num modelo, dataset ou MCP server segue o mesmo processo de triagem das outras dependências (DEP-007), com os SLA da [US-11](#us-11---alertas-sobre-vulnerabilidades-em-componentes-usados) e as ações mínimas por classe de incidente da Política 39 §7. A [US-14](#us-14) remete para esta história.

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | SBOM por build e associação básica por imagem e por ambiente; o SBOM do artefacto implantado em cada ambiente é o inventário de runtime (Política 11 §7). Sem deteção de drift. |
| L2 | Sim | SBOM assinado (Política 11 §5.1); labels por ambiente e deteção de drift básica; attestations recomendadas (obrigatórias em L3, Política 11 §3.3). |
| L3 | Sim | Drift contínuo + bloqueio de execuções não atestadas. |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI | Execução de build | DevOps / SRE | No build (geração automática) |
| Deploy | Implantação em ambiente | DevOps / SRE | Imediato (associação com metadados) |
| Operação | Monitorização contínua | DevOps + AppSec | Contínuo (deteção de drift) |

**Ligações úteis.**
- [SLSA Provenance - Conceitos e Implementação](https://slsa.dev)
- [Inventário e SBOM](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/inventario-sbom)
- [US-11 - Alertas sobre Vulnerabilidades](#us-11---alertas-sobre-vulnerabilidades-em-componentes-usados)

---

### US-11 - Alertas sobre Vulnerabilidades em Componentes Usados {#us-11---alertas-sobre-vulnerabilidades-em-componentes-usados}

**Contexto.**  
Os sistemas devem **detetar automaticamente vulnerabilidades conhecidas (CVEs)** nas dependências utilizadas.  
Além dos alertas durante o build, devem existir **alertas em produção**, correlacionando as versões efetivamente implantadas e os ambientes onde se encontram.  
O sistema deve conhecer **onde corre cada versão** para avaliar impacto real e priorizar correção.

:::userstory
**História.**  
Como **Gestor de Aplicação** e **AppSec**, quero **receber alertas correlacionados por ambiente** quando surgir uma CVE que afete versões em execução, para priorizar a correção e reduzir o MTTR.

**Critérios de aceitação (BDD).**
- **Dado** um inventário por serviço/ambiente com SBOM associado  
  **Quando** é publicada uma CVE que afeta uma versão implantada  
  **Então** é gerado um **alerta único** com componente, versão, serviços/ambientes impactados, *exploitability*, exposição e SLA recomendado.  
- **Dado** um alerta com SLA L2/L3  
  **Quando** passa o tempo de triagem sem ação  
  **Então** é **escalado automaticamente** (Cap. 12) e criado incidente no sistema de ITSM.  
- **Dado** uma exceção de risco aceite (VEX/justificação)  
  **Quando** passa a existir *exploit ativo*  
  **Então** a exceção é reavaliada e o alerta reativado.  
- **Dado** o ciclo de vida de patch management  
  **Quando** a correção é implantada  
  **Então** o alerta é fechado automaticamente e registado como *resolved CVE*.  
- **Dado** um sistema com componentes AI em L2/L3  
  **Quando** é publicado um advisory ou um incidente upstream num modelo, dataset ou MCP server em uso  
  **Então** é gerado alerta e o incidente segue a triagem do DEP-007, com os SLA desta história e as ações mínimas da Política 39 §7.  
- **Dado** uma aplicação em L2/L3 com fontes de informação sobre vulnerabilidades definidas (bases públicas, avisos de fornecedores, CSIRT)  
  **Quando** chega a revisão planeada  
  **Então** as fontes são revistas e a revisão fica registada.  

**Checklist.**
- [ ] Inventário por serviço e ambiente com SBOM associado: em L1, o SBOM do artefacto implantado em cada ambiente; em L2/L3, contínuo e com deteção de drift (Política 11 §7).  
- [ ] Correlação de CVEs e advisories para versões implantadas.  
- [ ] Enriquecimento de risco (exploit disponível, exposição, dados sensíveis).  
- [ ] Integração com Cap. 12 (SIEM/SOAR/alerting) e ITSM (incidentes/tarefas).  
- [ ] Processo de exceções com VEX e reavaliação automática.  
- [ ] KPIs: MTTA/MTTR por severidade e ambiente; % cobertura inventário vs deploys; cumprimento do SLA de mitigação por ciclo (DEP-007).
- [ ] Em L2/L3: alertas também para os componentes do AI BOM (modelos, datasets, MCP servers/tools); um advisory ou incidente upstream segue a triagem do DEP-007, com os SLA desta história e as ações mínimas por classe de incidente da Política 39 §7; a aprovação de modelos e MCP servers continua com o AppSec Engineer (Política 39 §9) (recomendado em L1).
- [ ] Em L2/L3: fontes de informação sobre vulnerabilidades (bases públicas, avisos de fornecedores, CSIRT) definidas e revistas a intervalos planeados, com registo da revisão (DEP-010).

:::

**Artefactos & evidências.**  
`sbom-<build>.json` assinado; `inventario-runtime-<servico>-<ambiente>.json`; feed de CVEs correlacionadas; tickets/incidentes; decisões VEX.

> **Nota de IA:** Esta história aplica-se também aos componentes do AI BOM (modelos, datasets, MCP servers/tools e prompts embebidos), nos termos da nota da [US-10](#us-10---inventário-e-sbom-por-build): um advisory ou incidente upstream num modelo, dataset ou MCP server segue a triagem do DEP-007, com os SLA desta história e as ações mínimas por classe de incidente da Política 39 §7. A [US-14](#us-14) remete para esta história.

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Inventário = SBOM do artefacto implantado por ambiente, com alerta de CVE por feed, sem deteção de drift (Política 11 §7). Alertar apenas *high/critical* implantadas sem compensações. Mitigação: Crítico 30 dias; Alto 90 dias |
| L2 | Sim | Inventário com deteção de drift. Incluir *medium* em serviços expostos; escalonamento automático. Mitigação: Crítico 7 dias; Alto 30 dias |
| L3 | Sim | Inventário contínuo com deteção de drift. *Blockers* com auto-rollback/kill-switch quando aplicável. Mitigação: Crítico 3 dias; Alto 15 dias |

Triagem, igual em todos os níveis: Crítico ≤ 24 h; Alto ≤ 48 h; Médio 5 dias úteis; Baixo 10 dias úteis.

> Estes SLAs são escolha do Manual. Uma vulnerabilidade com indício de exploração ativa num produto com elementos digitais que a organização coloca no mercado sai desta escada: triagem ≤4 h e, se confirmada, trilho do CRA art. 14.º (notificação de alerta precoce ≤24 h à CSIRT designada como coordenadora e à ENISA).

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Publicação CVE | Nova vulnerabilidade pública | Automático (feed) | Detecção automática, na cadência de atualização do feed |
| Triagem | CVE correlacionada com versão implantada | AppSec + SecOps (acionamento do patch) + DevOps | Por severidade, igual em L1–L3: Crítico ≤ 24 h, Alto ≤ 48 h, Médio 5 dias úteis, Baixo 10 dias úteis (Política 19 §4.3) |
| Mitigação | Plano de correção ou exceção | DevOps (execução do patch) + AppSec | Crítico: L1 30d, L2 7d, L3 3d; Alto: L1 90d, L2 30d, L3 15d (Política 19 §4.3) |

**Ligações úteis.**
- [US-02 - SBOM em cada build](#us-02---sbom-em-cada-build)
- [US-10 - Inventário e SBOM por Build](#us-10---inventário-e-sbom-por-build)
- [Cap. 12 - Monitorização & Operação Segura](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle)


---

### US-12 - Validação Automática de Compatibilidade de Licenças {#us-12---validação-automática-de-compatibilidade-de-licenças}

**Contexto.**  
Dependências com licenças incompatíveis (GPL, AGPL, etc.) podem introduzir obrigações legais inesperadas. É necessário **validar automaticamente a compatibilidade** contra lista branca organizacional.

:::userstory
**História.**   
Como **Developer**, quero **validar automaticamente a compatibilidade de licenças** de novas dependências, para **garantir conformidade legal e evitar conflitos**.

**Critérios de aceitação (BDD).**
- **Dado** que é adicionada nova dependência ou componente do AI BOM com licença própria (modelo, dataset)
  **Quando** o build executa
  **Então** validador de licenças avalia compatibilidade contra lista branca organizacional

- **Dado** que uma licença é incompatível
  **Quando** o build tenta resolver a dependência
  **Então** o pipeline bloqueia com mensagem clara em L3, e em L2 quando a licença está proibida pela política (ex.: GPL/AGPL em software distribuído); nos restantes casos de L2 alerta para revisão; em L1 a validação pode ser manual

**Checklist.**
- [ ] Lista branca de licenças aprovadas definida (ex: MIT, Apache 2.0, BSD)
- [ ] Validador automático de licenças integrado no CI/CD
- [ ] Bloqueio para licenças incompatíveis em L3, e para as licenças proibidas pela política em L2
- [ ] Alerta para licenças não reconhecidas (para revisão manual)
- [ ] Documentação do critério de aprovação por licença

:::

**Artefactos & evidências.**
- `licenses-whitelist.yaml` / `.licenseignore` (versionado)
- Logs de CI/CD com validação de licenças
- Issues de remediação (trocar dependência ou requerer exceção formal)

> **Nota de IA:** Esta história aplica-se também aos componentes do AI BOM com licença própria, como modelos e datasets. O AI BOM regista a licença de cada componente (DEP-012), mas o registo não a valida; um modelo ou dataset é uma dependência, e uma licença incompatível traz as mesmas obrigações legais inesperadas que numa biblioteca. A prática é a mesma validação contra a lista branca da organização, com os níveis desta história; em L1, a lista declarada (Política 39 §8) não regista licenças, e a validação aplica-se às licenças conhecidas dos modelos e datasets usados. A [US-14](#us-14) remete para esta história.

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Não | Opcional: validação manual, ad hoc |
| L2 | Sim | Automática com alerta; bloqueio para licenças proibidas pela política (ex.: GPL/AGPL em software distribuído) |
| L3 | Sim | Automática com bloqueio; exceções requerem aprovação formal |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Design/Dev | Inclusão de dependência ou de componente do AI BOM (modelo, dataset) | Developer + AppSec Engineer + Jurídico (se necessário) | Na aprovação da dependência |
| Build | Resolução de dependências | CI/CD (bloqueio/alerta) | Durante o build (imediato) |
| Exceção | Licença incompatível com business case | AppSec Engineer + Jurídico (se necessário) | Antes do go-live |

**Ligações úteis.**  
- [US-01 - Gestão de dependências seguras](#us-01---gestão-de-dependências-seguras)
- [SPDX License List](https://spdx.org/licenses/)

---

### US-13 - Inventário e controlo de dependências emergentes {#us-13---inventário-e-controlo-de-dependências-emergentes}

**Contexto.**  
Em arquiteturas modernas, nem todas as dependências entram por declaração explícita em manifests ou lockfiles. Ferramentas de build, pipelines, code generation, plugins e carregamento em runtime podem introduzir **dependências emergentes** que não são imediatamente visíveis.

:::userstory
**História.**  
Como **Arquitetos de Software + AppSec Engineer**, quero identificar e controlar dependências emergentes (não explicitamente declaradas), para garantir que a composição real do software permanece governada, rastreável e alinhada com os requisitos de segurança.

**Critérios de aceitação (BDD).**
- **Dado** que um SBOM é gerado para a aplicação ou pipeline  
  **Quando** a composição atual é comparada com a baseline conhecida  
  **Então** as dependências novas, inesperadas ou fora da fronteira definida ficam identificadas

**Checklist.**
- [ ] Fronteira de inventário (SBOM boundary) definida e documentada
- [ ] Fontes de dependência identificadas (build tools, plugins, pipelines, runtime fetch)
- [ ] Baseline de dependências aprovada e versionada
- [ ] Deteção de *delta* de dependências implementada
- [ ] Dependências emergentes sujeitas a revisão/aprovação
- [ ] Evidência arquivada por release

:::

**Artefactos & evidências.**
- `sbom-boundary.md`
- `sbom-baseline.json`
- Relatório de *delta* de dependências por build/release

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Não | Opcional: análise manual pontual |
| L2 | Recomendado | Deteção automática de *delta*; o risco principal fica coberto pela aprovação de dependências novas (`DEP-006`) |
| L3 | Sim | *Gate* automático + aprovação formal (`DEP-009`) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI/CD | Build / Release | DevOps + AppSec | Em cada release |

**Ligações úteis.**
- 🔗 [Cap. 04 - Arquitetura Segura](/sbd-toe/sbd-manual/arquitetura-segura/intro)
- 🔗 [Cap. 07 - CI/CD Seguro](/sbd-toe/sbd-manual/cicd-seguro/intro)

---

### US-14 - AI BOM e gestão de *providers* de modelos AI {#us-14}

**Contexto.**
A US-10 cobre SBOM clássico — pacotes via *package manager*, dependências directas e transitivas. Quando o sistema inclui **componentes AI** (modelos, datasets, MCP servers/tools, prompts embebidos), há uma classe de "dependências" que escapa ao *package manager* tradicional: artefactos opacos com versão própria, *providers* externos (fornecedores comerciais de modelos e repositórios públicos de modelos), e mecanismos de actualização que podem mudar comportamento sem mudar versão visível. Esta história operacionaliza os requisitos [`DEP-011`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-011), [`DEP-012`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-012), [`DEP-013`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-013) e [`DEP-014`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-014) para que essas dependências fiquem tão auditáveis como o resto do *stack*.

:::userstory
**História.**
Como **AppSec / DevOps**, quero que cada *release* do sistema gere um **AI BOM em formato standardizado** (preferencialmente CycloneDX 1.6 `ml-bom`) com modelos, datasets, MCP servers/tools e prompts embebidos *pinned* a versões específicas, alinhado com a lista de *providers* aprovados, para garantir rastreabilidade equivalente à do SBOM clássico e detecção rápida de incidentes *upstream* em qualquer das classes.

**Critérios de aceitação (BDD).**
- **Dado** um *build* de sistema com componentes AI, em L2 ou L3
  **Quando** o pipeline gera o SBOM
  **Então** é também gerado o **AI BOM** em formato `ml-bom` (CycloneDX 1.6) ou equivalente, integrado com o SBOM principal
- **Dado** um modelo AI em uso operacional
  **Quando** declarado no AI BOM
  **Então** vem **com versão fixa explícita** (ex.: o identificador do modelo com a versão e o *digest*) — sem `latest`, sem ranges, sem aliases dinâmicos
- **Dado** que um *provider* AI muda versão maior do modelo, em qualquer nível
  **Quando** o *pinning* é actualizado
  **Então** corre nova *eval suite* (Cap. 10 §C5), em L1 uma suite pequena, e o *threat model* é revisto onde existe (Cap. 03 US-11) antes do *cutover* (`DEP-013`)
- **Dado** que um *provider* AI **não** está na lista aprovada, em L2 ou L3
  **Quando** se tenta usar em código de produção
  **Então** o *gate* de CI bloqueia (gates por risco, [07-US-07](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-07---gates-por-risco-separação-sinaldecisão)) ou exige excepção formal, com a alçada e o TTL da [Política 05](/sbd-toe/assets/policies/policy-gestao-excecoes) (§6–§7)

**Checklist.**
- [ ] Em L1: lista declarada e versionada no repositório com os modelos, os *providers* e os MCP servers, cada um com a versão (`DEP-011`)
- [ ] Em L2/L3: AI BOM gerado por *build* em formato standardizado (preferência: CycloneDX 1.6 `ml-bom`)
- [ ] Em L2/L3: modelos, datasets, MCP servers/tools, prompts com versão *pinned* + hash + *provider*
- [ ] Em L2/L3: lista de *providers* AI aprovados versionada em VCS, com classificação de risco (`DEP-014`; recomendada em L1)
- [ ] Em L2/L3: cada *provider* aprovado cumpre os critérios mínimos do DEP-014: zero retention para dados sensíveis quando aplicável; localização do processamento conforme o RGPD (art. 44.º–49.º); auditoria contratualizada; SLA de notificação prévia de mudanças de versão; conformidade declarada com o AI Act art. 53.º (e art. 55.º, se o modelo tiver risco sistémico) quando fornece GPAI
- [ ] Lista de *providers* revista com a cadência da Política 39 §8 (anual em L1, quando a lista existe; semestral em L2; trimestral em L3), com registo da revisão
- [ ] Cláusulas contratuais aplicáveis registadas por *provider* (cross-link Cap. 14, Política 33)
- [ ] Em L2/L3: *gate* de CI que falha se: (a) AI BOM não foi gerado, (b) componente usa `latest`/range, (c) *provider* não está na lista aprovada
- [ ] Processo de triagem `DEP-007` estendido a incidentes em modelos/datasets/MCP/prompts (`AML.T0010`, `AML.T0019`, `AML.T0109`, `AML.T0110`, LLM03-2025)
- [ ] *Eval suite* corrida em cada mudança de versão maior, em todos os níveis (`DEP-013`), e *threat model* revisto onde existe
- [ ] Em L2/L3: AI BOM assinado como o SBOM a que está ligado (Política 11 §5.1) e retido pelos prazos do SBOM por build (Política 11 §8.2)

:::

**Artefactos & evidências.**
- `ai-bom.cdx.json` (CycloneDX 1.6) ou equivalente por *release*, arquivado e ligado ao SBOM principal
- Lista de *providers* aprovados em VCS (`governance/ai-providers.yaml` ou equivalente)
- *Logs* do *gate* CI a confirmar conformidade do AI BOM
- Registo de eval/threat-review por mudança de versão (referencia `eval_run_id` e `threat_model_ref`)
- Histórico de versões pinned por modelo, com data e SHA

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Quando há componentes AI: lista declarada de modelos, *providers* e MCP servers, com versão, em formato livre (`DEP-011`, `DEP-012`); sem prompts embebidos, *hash* nem curadoria de datasets; versão *pinned* explícita para modelos e nova *eval suite*, pequena, em cada mudança de versão maior (DEP-013, Política 39 §8) |
| L2 | Sim | AI BOM em formato standard, assinado e retido como o SBOM; *providers* aprovados; *gate* de CI |
| L3 | Sim | AI BOM standard, assinado e retido como o SBOM, + revisão GRC dos *providers*; cláusulas contratuais detalhadas (data retention, audit rights, localização); cross-link com cross-check AI Act |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Build | Cada *build* | DevOps (gera AI BOM) + AppSec (revê) | Por *build* |
| Aprovação de provider | Adição de novo *provider* AI | AppSec + GRC (+ Legal se necessário) | Antes do uso operacional |
| Mudança de versão | *Bump* de modelo / MCP server / dataset | AppSec + DevOps | Antes do *cutover* — com *eval* e *threat review* concluídos |

**Ligações úteis.**
- 🔗 [`DEP-011..014` — Inventário e supply chain AI](./addon/catalogo-requisitos-dependencias#dep-011)
- 🔗 [US-10 — Deteção de drift dos componentes do AI BOM](#us-10---inventário-e-sbom-por-build)
- 🔗 [US-11 — Alertas e SLA para incidentes upstream nos componentes do AI BOM](#us-11---alertas-sobre-vulnerabilidades-em-componentes-usados)
- 🔗 [US-12 — Validação das licenças de modelos e datasets](#us-12---validação-automática-de-compatibilidade-de-licenças)
- 🔗 [Política 39 — AI BOM e Supply Chain](/sbd-toe/assets/policies/policy-ai-bom-supply-chain)
- 🔗 [Política 10 — Dependências (anexo fornecedores AI)](/sbd-toe/assets/policies/policy-dependencias)
- 🔗 [Política 11 — SBOM (anexo AI BOM)](/sbd-toe/assets/policies/policy-sbom)
- 🔗 [Cap. 14 — Contratação de fornecedores de modelos AI (14-US-21)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-21)
- 🔗 [Cross-check AI Act](/sbd-toe/cross-check-normativo/ai-act/intro)

---

### US-15 - Pinning de versões e integridade por hash {#us-15---pinning-de-versões-e-integridade-por-hash}

Uma dependência sem versão fixa e sem hash verificável pode ser substituída sem aviso na cadeia de fornecimento.  

**Contexto.** `DEP-003` exige *lockfile* versionado, sem referências `latest`/`*`/ranges não limitados, e integridade verificável por hash (`integrity` em npm, `--hash` em pip). A US-01 trata a aprovação e a US-13 o *delta* de inventário; o *pinning* e a verificação de hash são operacionalizados nesta história. Sem versão fixa, o mesmo manifesto resolve artefactos diferentes entre builds; sem hash, um artefacto adulterado *upstream* (typosquatting, *registry* comprometido) passa despercebido.  

:::userstory
**História.**   
Como **Developer/Lead**, quero **fixar todas as dependências a versões exactas e verificar a sua integridade por hash em cada resolução**, para **garantir builds reprodutíveis e bloquear substituição não autorizada de artefactos**.  

**Critérios de aceitação (BDD).**  
- **Dado** um manifesto de dependências  
  **Quando** o build resolve as dependências  
  **Então** existe um *lockfile* versionado em VCS sem `latest`/`*`/ranges não limitados, e o build falha se o *lockfile* estiver ausente ou desactualizado  
- **Dado** um *lockfile* com hashes de integridade  
  **Quando** o *package manager* descarrega um artefacto  
  **Então** o hash descarregado é comparado com o hash *pinned* e a resolução aborta em caso de divergência  

**Checklist.**  
- [ ] *Lockfile* presente e versionado, regenerado de forma determinística  
- [ ] Ausência de `latest`/`*`/ranges não limitados (verificável por *linter* em CI)  
- [ ] Campo de integridade por hash presente e validado na resolução  
- [ ] *Gate* de CI que falha perante *lockfile* ausente/desactualizado ou divergência de hash  

:::

**Artefactos & evidências.** `package-lock.json`/`poetry.lock`/`Gemfile.lock`/`go.sum` (versionado); relatório do *linter* de *pinning*; logs de CI com verificação de hash.  

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | *Lockfile*, sem `latest`/`*`/ranges não limitados, + verificação de hash |
| L2 | Sim | *Lockfile* + verificação de hash |
| L3 | Sim | *Lockfile* + hash + proveniência verificada (*attestation*) e *gate* bloqueante |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Desenvolvimento | Inclusão/alteração de dependência | Developer/Lead | Na alteração do manifesto |
| Build | Resolução de dependências | DevOps/CI | Durante o build (bloqueio imediato) |

**Ligações úteis.** [DEP-003 — Versões fixas e auditáveis](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias)

---

### US-16 - Governação documentada de política de severidade, registries e registo de aprovação {#us-16---governação-documentada-de-política-de-severidade-registries-e-registo-de-aprovação}

Controlos de supply chain só são auditáveis quando a regra que distingue bloquear-de-alertar, a origem permitida e o registo de quem aprovou o quê estão escritos e versionados.  

**Contexto.** Três prescrições do catálogo precisam de uma operacionalização própria. `DEP-002` exige **política de severidade documentada** que distinga findings que bloqueiam dos que apenas alertam (US-03 aplica *gates* mas não exige a política escrita). `DEP-005` exige *allowlist* de *registries* enforced **com fallback para fontes externas controlado e auditado** (US-06 enforça a *allowlist* mas não trata o *fallback*). `DEP-006` exige registo de aprovação rastreável **com versão, hash, responsável e data** (US-01 aprova mas não fixa os campos do registo). Juntam-se nesta história por serem todas artefactos de governação documentada, que tornam auditáveis os *gates* já existentes.  

:::userstory
**História.**   
Como **AppSec Engineer**, quero **manter versionada a política de severidade, a *allowlist* de *registries* com regra de *fallback* auditada e o registo de aprovação com campos obrigatórios**, para **tornar as decisões de supply chain explícitas, rastreáveis e auditáveis**.  

**Critérios de aceitação (BDD).**  
- **Dado** o pipeline de SCA  
  **Quando** um finding é avaliado  
  **Então** a decisão bloquear-vs-alertar segue uma política de severidade documentada e versionada, e não critérios *ad hoc* do scanner  
- **Dado** que o build resolve dependências de uma fonte fora da *allowlist*  
  **Quando** ocorre *fallback* para um *registry* externo  
  **Então** o evento é registado, auditado e sujeito a aprovação conforme a política, ou bloqueado  
- **Dado** a aprovação de uma nova dependência  
  **Quando** é registada  
  **Então** o registo inclui versão, hash, responsável e data, e é rastreável por dependência  

**Checklist.**  
- [ ] Política de severidade documentada e versionada (limiares de bloqueio/alerta por Lx)  
- [ ] *Allowlist* de *registries* enforced com regra de *fallback* explícita e auditada  
- [ ] Registo de aprovação com versão, hash, responsável e data por dependência  
- [ ] Evidência de auditoria dos eventos de *fallback* (logs retidos)  

:::

**Artefactos & evidências.** `severity-policy.yaml`; `repo-config.yaml` com regra de *fallback*; `dependencies-approval.md` com campos versão/hash/responsável/data; logs de *fallback* auditados.  

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Política de severidade mínima documentada; *registries* recomendados; aprovação simples |
| L2 | Sim | Política versionada; *allowlist* enforced + *fallback* auditado; registo com campos obrigatórios |
| L3 | Sim | Como em L2, mais revisão AppSec/GRC do *fallback* e do registo; *fallback* requer aprovação formal por evento |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Início | Publicação/revisão de política | AppSec + GRC | Na adoção e em revisão periódica |
| Build | *Fallback* para *registry* externo | AppSec + DevOps | No evento (registo/auditoria imediatos) |
| Desenvolvimento | Aprovação de nova dependência | AppSec + Developer | Na aprovação da dependência |

**Ligações úteis.** [DEP-002/005/006 — Catálogo de Requisitos](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias) · [Controlo de registos de origem](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/controle-registos-origem)

---

### US-17 - Dependências criptográficas identificadas e CBOM por versão {#us-17}

Para migrar um algoritmo, a equipa tem primeiro de saber onde ele está. O SBOM diz que a biblioteca criptográfica está presente; não diz que algoritmo a aplicação usa, para quê, nem de que serviços externos depende.

**Contexto.** O [`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) pede, em L1, as bibliotecas e os serviços criptográficos identificados, com o desconhecido declarado; em L2 e L3, o inventário por componente mantido com o SBOM como CBOM ([Política 11 §12](/sbd-toe/assets/policies/policy-sbom#12-cbom-inventário-criptográfico)). As ferramentas atuais geram parte desse inventário, com cobertura que varia muito entre linguagens, e não vêem o que só existe em *runtime*. Por isso o CBOM declara a sua fronteira e completa-se à mão onde a ferramenta não chega.

:::userstory
**História.**
Como **DevOps/SRE**, com o **Developer**, quero que cada versão da aplicação tenha as suas dependências criptográficas identificadas e, a partir de L2, um CBOM ligado ao SBOM com a fronteira de descoberta declarada, para que a organização saiba onde está cada algoritmo quando tiver de o trocar.

**Critérios de aceitação (BDD).**
- **Dado** uma aplicação L1
  **Quando** se prepara uma versão
  **Então** existe uma lista das bibliotecas criptográficas (as do SBOM) e dos serviços criptográficos externos de que a aplicação depende, com dono, e o que não se sabe está declarado como desconhecido
- **Dado** uma aplicação L2 ou L3
  **Quando** a versão é construída
  **Então** existe um CBOM ligado ao SBOM da mesma versão, com as superfícies cobertas, a técnica usada em cada uma e o que ficou de fora
- **Dado** uma aplicação L3
  **Quando** o *pipeline* gera o CBOM
  **Então** compara-o com o da versão anterior, a diferença é revista, e só bloqueia o que o `ENC-003` proíbe; um inventário incompleto regista-se sem bloquear
- **Dado** que muda o código criptográfico, uma dependência, a configuração, um serviço externo ou a lista de primitivas
  **Quando** se prepara a versão seguinte
  **Então** o inventário é actualizado

**Checklist.**
- [ ] Bibliotecas e serviços criptográficos identificados, com dono; desconhecidos declarados (L1+)
- [ ] Em L2/L3: CBOM ligado ao SBOM e à versão, em CycloneDX 1.6 ou posterior ou equivalente
- [ ] Em L2/L3: fronteira de descoberta declarada por superfície (código, bibliotecas, configuração, serviços externos, dados guardados, cadeia de fornecimento)
- [ ] Em L2/L3: estado de cada activo (declarado, observado, inferido, desconhecido) e fonte da evidência
- [ ] Nenhum segredo no inventário; acesso restrito como o do SBOM
- [ ] Em L3: CBOM gerado no *pipeline* e diferença revista por versão

:::

**Artefactos & evidências.** Lista de dependências criptográficas (L1); `cbom.cdx.json` ou equivalente por versão, ligado ao SBOM (L2/L3); relatório da diferença entre versões (L3).

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Bibliotecas e serviços criptográficos identificados; CBOM recomendado |
| L2 | Sim | CBOM por versão com fronteira declarada |
| L3 | Sim | CBOM gerado no *pipeline*, comparado entre versões |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Build | Cada versão | DevOps/SRE (gera) + Developer (completa o que a ferramenta não vê) | Por versão |
| Revisão | Mudança de código criptográfico, dependência, configuração, serviço externo ou lista de primitivas | Developer + AppSec Engineer | Na versão seguinte |

**Ligações úteis.** [Política 11 §12 — CBOM](/sbd-toe/assets/policies/policy-sbom#12-cbom-inventário-criptográfico) · [Lista de referência de primitivas](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-referencia-primitivas) · [US-10 — SBOM](#us-10---inventário-e-sbom-por-build)

---

## 🧩 Nota complementar - Inventário contínuo de componentes e alertas em produção {#-nota-complementar---inventário-contínuo-de-componentes-e-alertas-em-produção}

A gestão de dependências não termina no build.  
Deve existir um **inventário contínuo de componentes de 3.ºs** por projeto e ambiente (dev/test/stage/prod), com **alertas automáticos** quando são publicadas vulnerabilidades que afetem versões implantadas.  

Isto complementa o SCA no pipeline ao:  
- Fechar o ciclo *build → deploy → run*;  
- Priorizar pelo risco real (exposição e exploitability);  
- Acionar resposta operacional via Cap. 12 (Monitorização & Operação Segura).

**Prática recomendada.**
1. Gerar SBOM no build e assinar.  
2. Etiquetar por ambiente no registo/orquestrador.  
3. Inventário por deploy: em L1, o SBOM do artefacto implantado em cada ambiente; em L2/L3, descoberta contínua em runtime e comparação com o SBOM (Política 11 §7).  
4. Correlação de CVEs e alertas quando: versão implantada afetada / exploit ativo / caminho crítico.  
5. Abertura automática de incidente/tarefa com SLA proporcional L1–L3.  
6. Evidência: SBOM, inventário, alertas, VEX, histórico de patching.

**Integração com Cap. 12 - Monitorização & Operação Segura.**

As US-10 e US-11 ligam-se de perto ao **Cap. 12 - Monitorização & Operação Segura**, porque a monitorização tem de continuar depois do pipeline de build. Uma aplicação pode ficar muito tempo em produção sem voltar ao pipeline de desenvolvimento, e por isso o SBOM das aplicações em produção deve ser revisto de forma periódica e também pontualmente, quando se justifica. Uma vulnerabilidade nova encontrada numa aplicação em produção é mais grave do que uma encontrada durante o desenvolvimento, sobretudo quando não há alertas nem deteção periódica. O Cap. 12 trata este controlo e define:

- Eventos: criação/fecho de alerta, mudança de exploitability, violação de SLA, drift.  
- Métricas: MTTA, MTTR, ativos afetados, % exceções ativas, *patch latency*.  
- Automação: enriquecimento, priorização, escalonamento, playbooks SOAR.  
- Relato executivo: compliance Cap. 05 + Cap. 12, visão por L1–L3.

---
## 📦 Artefactos esperados {#-artefactos-esperados}

| Artefacto | Evidência |
|-----------|-----------|
| `dependencies-approval.md` | Lista aprovada de dependências |
| `sbom.json` / `sbom.xml` | Inventário por build (CycloneDX/SPDX) |
| `cbom.cdx.json` | Inventário criptográfico por versão, ligado ao SBOM, com fronteira declarada (L2/L3) |
| `attestation-<build>.json` | Proveniência e assinatura do build |
| `inventario-runtime-<servico>-<ambiente>.json` | Inventário de componentes efetivamente implantados |
| `sca-report.html/json` | Vulnerabilidades detetadas e *gates* aplicados |
| `cve-alerts.json` | Alertas correlacionados por ambiente e severidade |
| `vex.yaml` | Exceções justificadas e estado de reavaliação |
| `excecoes.yaml` | Exceções formais aprovadas |
| `releases.md` | Decisões *go/no-go* e histórico de *patching* |
| `repo-config.yaml` | Repositórios internos configurados |
| `.audit-libs.json` / `.audit-libs.yaml` | Resultados de auditoria periódica de libs copiadas |
| `licenses-whitelist.yaml` | Lista branca de licenças aprovadas |
| **PRs de bots** | *Labels* de impacto, logs e testes |
| **Relatórios de drift** | Diferenças entre SBOM e runtime |
| **Tickets ITSM / Incidentes** | Evidência de tratamento de CVE e SLA cumprido |

---

## ⚖️ Matriz de proporcionalidade L1–L3 {#matriz-de-proporcionalidade-l1l3}

| Prática | L1 | L2 | L3 |
|---------|----|----|----|
| SBOM | Básico por build | Completo por release, assinado (Política 11 §5.1) | Assinado + integridade + proveniência |
| Inventário runtime | Obrigatório na forma básica: SBOM do artefacto implantado por ambiente (Política 11 §7) | Obrigatório + deteção de *drift* | Contínuo + deteção de *drift* |
| Inventário criptográfico | Bibliotecas e serviços identificados; CBOM recomendado | CBOM por versão, fronteira declarada | CBOM no *pipeline* + diferença revista |
| SCA | Bloqueio High/Critical | Bloqueio High/Critical | Bloqueio Medium+ + feed CVE ativo |
| Alertas CVE implantadas | Alerta de CVE por feed sobre o inventário, com triagem dentro do SLA por severidade | Automático por ambiente | Automático + correlação e escalonamento |
| Pinning de versões | Obrigatório (*lockfile* + hash) | Obrigatório | Obrigatório + validação de proveniência |
| Exceções / VEX | Registo simples (dono, justificação, prazo ≤ 90 dias, aprovador da Política 05 §6) | Formais + revisão periódica | Formais + revalidação automática |
| Repositório interno | Recomendado | Obrigatório | Obrigatório + assinatura e *provenance attestation* |
| Bibliotecas copiadas | Proibidas (política) | Auditoria periódica + bloqueio CI/CD | Enforcement CI/CD + bloqueio |
| Auditoria de libs copiadas | Política documentada; mensal | Scanner automático; quinzenal + bloqueio CI/CD | Scanner automático; semanal + bloqueio CI/CD |
| Validação de licenças | Manual, ad hoc | Automática com alerta; bloqueio para licenças proibidas pela política | Automática com bloqueio (exceto exceções formais) |
| Bots / automação de patching | Recomendado (configuração mínima, sem *auto-merge*) | Ativos + *auto-merge* só de *patch*/segurança com *gates* verdes, registo rastreável e declarado na política; *minor/major* com revisão humana | Ativos + *impact analysis*, *canary* e rollback; sem *auto-merge* em AP1 (revisão humana acelerada de *patch* e segurança); com apetite AP2/AP3, Política 13 §4 |
| Integração com Cap. 12 | Opcional | Alertas SIEM básicos | Total: SOAR, métricas MTTR/MTTA e escalonamento |

---

## Recomendações finais {#-recomendações-finais}

- **SBOM** deve ser tratado como documento vivo, com assinatura e proveniência verificável por build e por ambiente.  
- **Inventário contínuo** em produção é essencial: deteta *drift* e vulnerabilidades em versões efetivamente implantadas.  
- **SCA automatizado** com *gates* proporcionais ao risco e integração com alertas CVE em runtime.  
- **Repositórios internos** e *attestations* são a base da confiança na supply chain.  
- **Exceções formais e temporárias** (VEX) devem ser reavaliadas automaticamente quando muda o risco ou surge *exploit ativo*.  
- **Eliminar bibliotecas copiadas manualmente** (US-07) com **auditoria periódica automatizada** (US-09) e bloqueio em CI/CD para L2–L3.  
- **Validar compatibilidade de licenças** (US-12) contra lista branca, bloqueando ou alertando conforme criticidade.  
- **Bots com avaliação de impacto** (US-08):  
  - PRs de *patches triviais* → *auto-merge* em L2; em L3 com apetite AP1, revisão humana acelerada antes do merge (`DEP-008`); com apetite declarado, *patch* e *minor* seguem o apetite e *major* fica sempre em AP1;  
  - PRs com impacto → revisão humana, *canary* e promoção por estágios (sobretudo em L3).  
- **Integração com Cap. 12** deve garantir visibilidade total, alertas em tempo real e métricas operacionais de resposta (MTTA/MTTR) por severidade e ambiente.

