---
id: aplicacao-lifecycle
title: Como Fazer
description: Integração das práticas de requisitos ao longo das fases do ciclo de desenvolvimento
tags: [tipo:aplicacao, ciclo-vida, requisitos, validacao, rastreabilidade, excecoes]
genia: us-format-normalization
---

# Aplicação de Requisitos de Segurança no Ciclo de Vida

Este documento prescreve como aplicar sistematicamente os requisitos definidos no Capítulo 2 ao longo do ciclo de desenvolvimento, garantindo rastreabilidade, proporcionalidade ao risco, validação contínua e disciplina explícita de revisão/versionamento.

Inclui modelos reutilizáveis de *user stories*, ações por papel, artefactos esperados e quadros de aplicação por nível de criticidade (L1–L3).

> **Nota de enquadramento:** L1–L3 classificam o **risco da aplicação** (impacto e exposição).  
> As características do processo (ex.: elevado grau de automação, geração de artefactos, dependência de terceiros) não alteram a classificação; podem, contudo, exigir mais rigor de validação, evidência e controlo operacional.

> **Princípio de governação do requisito:** um requisito de segurança acompanha a evolução da aplicação. Sempre que ocorram mudanças materiais no risco, nos dados tratados, na superfície exposta, na arquitetura ou nas integrações, a equipa deve reavaliar o conjunto de requisitos aplicáveis, registar a decisão de revisão e atualizar a cadeia de rastreabilidade para *Threat Modeling*, validação e exceções, quando existam.

---

## 📅 Quando aplicar os requisitos de segurança {#-quando-aplicar-os-requisitos-de-segurança}

| Fase / Evento                    | Ação esperada                                                                 | Artefacto principal                      |
| -------------------------------- | ----------------------------------------------------------------------------- | ---------------------------------------- |
| Início de projeto                | Seleção proporcional de requisitos com base na criticidade                    | Catálogos, coluna do nível ([aplicação por nível](/sbd-toe/sbd-manual/requisitos-seguranca/addon/matriz-controlos-por-risco)) |
| Grooming / Planeamento           | Transformar requisitos em cartões rastreáveis                                 | Backlog (cards + tags `SEC-...`)         |
| Nova funcionalidade / refactor   | Revalidar requisitos aplicáveis, registar decisão de revisão e atualizar ligações a risco, ameaça e validação | Story/tarefa técnica + registo de revisão |
| Integração ou exposição externa  | Rever requisitos de autenticação, logging, controlo de acesso e APIs, atualizando baseline e tags operacionais quando aplicável | Issue/checklist de integração + baseline atualizada |
| Sprint review / Testes           | Verificar critérios de aceitação de segurança e recolher evidência            | Critérios + testes + evidências          |
| Preparação para go-live / release| Validar requisitos aplicados, exceções aprovadas, cobertura e evidência       | Checklist de release + evidência anexada |

---

## 🔁 Regra de re-trigger e versionamento {#-regra-de-re-trigger-e-versionamento}

O conjunto de requisitos de segurança aplicáveis deve ser revisto explicitamente sempre que exista mudança material em pelo menos um dos seguintes eixos (em L2 e L3 a revisão é obrigatória; em L1 é feita a pedido, Política 07 §10, US-02):

- classificação ou exposição da aplicação;
- arquitetura, fronteiras de confiança ou integrações externas;
- dados tratados, sensibilidade ou obrigações específicas;
- mecanismo técnico de implementação ou validação de um controlo;
- exceções aprovadas que alterem a forma como o requisito é satisfeito ou verificado.

Quando a revisão ocorre, o resultado esperado não é apenas “confirmar verbalmente” a continuidade do requisito. Deve existir pelo menos:

- atualização ou confirmação do baseline de requisitos aplicáveis;
- registo da decisão de revisão e do respetivo *owner*;
- manutenção da ligação ao *Threat Modeling*, quando o requisito decorre de risco ou ameaça específica;
- manutenção da ligação à validação e à evidência esperada;
- atualização de exceções e respetivo prazo de revalidação, quando existam.

---

## 👥 Quem faz o quê {#-quem-faz-o-quê}

| Papel / Função                      | Responsabilidades-chave                                                                 |
| ----------------------------------- | ---------------------------------------------------------------------------------------- |
| Product Owner                  | Assegurar integração no backlog; garantir que requisitos relevantes existem como trabalho rastreável |
| Developer                           | Implementar controlos; aplicar tags; ligar mudanças a `SEC-Lx-*` e/ou ao requisito do catálogo; propor exceções quando necessário |
| QA                                  | Definir critérios de aceitação e validação; garantir cobertura de testes e evidência     |
| Arquitetos de Software / Tech Lead / DevOps / SRE | Rever requisitos em alterações críticas; assegurar coerência técnica e impacto no risco  |
| AppSec Engineer                     | Validar aplicação; aprovar exceções; garantir alinhamento e consistência global          |
| GRC / Compliance (quando aplicável) | Registar exceções e decisões; apoiar auditoria e rastreabilidade organizacional          |

> ✅ A rastreabilidade e a verificabilidade são responsabilidades partilhadas;  
> **a responsabilidade final sobre decisões de risco e exceções deve ser sempre explícita.**

---

## 📝 User Stories e Cartões Reutilizáveis {#-user-stories-e-cartões-reutilizáveis}

### US-01 - Seleção de requisitos por criticidade {#us-01---seleção-de-requisitos-por-criticidade}

**Contexto.**  
A seleção inicial de requisitos deve ser proporcional ao risco da aplicação (L1–L3).

:::userstory
**História.**  
Como **Product Owner**, quero selecionar os requisitos aplicáveis ao projeto, para garantir que a segurança é proporcional ao nível de risco.

**Critérios de aceitação (BDD).**
- **Dado** que a aplicação tem um nível de criticidade atribuído  
  **Quando** a equipa consulta os catálogos pela coluna do nível  
  **Então** os requisitos aplicáveis ao nível definido são marcados no backlog e a evidência da decisão fica registada

**Checklist.**
- [ ] Classificação de criticidade (L1–L3) atribuída  
- [ ] Requisitos seleccionados pela coluna do nível nos catálogos (`SEC-Lx-...`)  
- [ ] Requisitos marcados no backlog  
- [ ] Evidência documentada no repositório do projeto

:::

**Artefactos & evidências.**
- Artefacto: registo dos requisitos seleccionados para o nível da aplicação  
- Evidência: backlog com tags `SEC-Lx-*` e referência ao nível Lx do projeto

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Subconjunto essencial |
| L2 | Sim | Catálogo completo aplicável a L2 |
| L3 | Sim | Catálogo completo aplicável a L3 + reforços |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Início | Kick-off do projeto | Product Owner | Antes do backlog inicial |

---

### US-02 - Revisão por alteração relevante {#us-02---revisão-por-alteração-relevante}

**Contexto.**  
Requisitos aplicáveis devem ser revistos sempre que exista alteração material do contexto técnico, superfície de exposição, dados tratados ou arquitetura.

:::userstory
**História.**  
Como **Arquitetos de Software / Tech Lead** e **Scrum Master / Team Lead**, quero rever requisitos aplicáveis sempre que ocorra uma integração crítica ou mudança relevante, para garantir que os controlos e requisitos selecionados são atualizados, rastreados e validados.

**Critérios de aceitação (BDD).**
- **Dado** que ocorre uma alteração significativa (integração externa, mudança de dados, exposição, arquitetura)
  **Quando** a equipa analisa o impacto técnico e de risco
  **Então** atualiza a seleção de requisitos, cria/atualiza trabalho no backlog com tags `SEC-Lx-*` e, se aplicável, dispara novo Threat Modeling

**Critérios de aceitação (DoD).**
- [ ] Seleção/matriz atualizada e registada (incluindo novos requisitos aplicáveis)
- [ ] Em L2/L3, se a alteração afeta risco: disparo de Threat Modeling registado (`REQ-005`)
- [ ] Cartões no backlog marcados com `SEC-Lx-*` e owner definido
- [ ] Evidência: PR/issue com ligações relevantes (ex.: requisito ↔ alteração ↔ risco)
- [ ] Em L2/L3: notificação a AppSec para validação (em L1, só em alterações críticas)

:::

**Artefactos & evidências.**
- Registo dos requisitos seleccionados atualizado; PR/issue; wiki/diagrama de arquitetura; registo de decisão e notificação

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Não | Revisão a pedido (Política 07 §10) |
| L2 | Sim | Revisão com validação AppSec (Política 07 §10 e §12) |
| L3 | Sim | Revisão com validação AppSec (Política 07 §10 e §12) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Design/Refactor | Alteração de arquitetura, dados ou exposição | Arquitetos de Software + Tech Lead | Antes da release |

**Ligações úteis.**
- 🔗 [Validação e revisão de requisitos](./addon/validacao-requisitos)
- 🔗 [Taxonomia de rastreabilidade](./addon/taxonomia-rastreabilidade)

---

### US-03 - Exceção a requisito, rastreada na matriz de requisitos {#us-03---gestão-de-exceções-com-ttl-e-revalidação-obrigatória}

**Contexto.**  
Nem todos os requisitos são aplicáveis. Exceções devem ser documentadas, justificadas, aprovadas e sujeitas a revalidação, evitando exceções permanentes.

:::userstory
**História.**  
Como **Developer** (proponente), quero registar cada requisito que não consigo aplicar como exceção ligada ao seu ID na matriz de rastreabilidade, para que a matriz mostre sempre o que está cumprido, o que está em exceção e até quando.

**Critérios de aceitação (BDD).**
- **Dado** um requisito obrigatório para o nível que não pode ser aplicado
  **Quando** a exceção é registada
  **Então** a matriz de rastreabilidade mostra o requisito em estado «Exceção», com o ID da exceção e a data de expiração
- **Dado** uma exceção expirada sem re-aprovação
  **Quando** a matriz é gerada
  **Então** o requisito aparece como «Não cumprido», e não como «Exceção»

**Critérios de aceitação (DoD).**
- [ ] Exceção com ID e ligação ao requisito (`SEC-Lx-...` e/ou ID do requisito) registada
- [ ] TTL e alerta conforme a Política 05 §7, com o processo da 14-US-01: prazo máximo por defeito, extensão só com reavaliação
- [ ] Owner designado e destinatários de alertas definidos
- [ ] Aprovação técnica por AppSec documentada; aprovação executiva quando aplicável em L3
- [ ] Alertas automáticos configurados (ex.: 15 dias antes de expiração)
- [ ] Evidência de revalidação, mitigação ou encerramento anexada

:::

**Artefactos & evidências.**
- `excecoes/EXC-YYYY-N.md` (ou ticket GRC); logs de alerta; histórico de decisões e aprovadores

**Exceção neste domínio.**
| Campo | Neste domínio |
|---|---|
| Gatilho | Requisito do catálogo aplicacional (`AUT`, `ACC`, `LOG`, `SES`, `VAL`, `FIL`, `ERR`, `CFG`, `ENC`, `PRI`, `API`, `INT`, `REQ`, `DST`, `IDE`) que o nível exige e não se aplica |
| Mecanismo técnico | Estado «Exceção» na matriz de rastreabilidade, com o ID da exceção e a tag `SEC-Lx-…` do requisito |
| Mitigação compensatória típica | Controlo equivalente noutra camada (ex.: MFA no IdP em vez da aplicação; validação no gateway) |
| Evidência | `excecoes/EXC-YYYY-N.md` ou ticket GRC, ligado a partir da matriz |
| Regras | Alçada (§6), TTL e alerta (§7) e reavaliação (§8) da [Política 05](/sbd-toe/assets/policies/policy-gestao-excecoes); processo em [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco). Critical não é aceitável em L3. |
| Mais restritivo neste domínio | Aprovação técnica por AppSec em todos os níveis, também no L1 Low |

Especificidades: [Gestão de exceções](./addon/gestao-excecoes).

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Processo simplificado, com registo formal (justificação, compensação, aprovador e prazo) |
| L2 | Sim | Processo formal |
| L3 | Sim | Processo formal, com mitigação exigida |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Planeamento/Release | Identificação da exceção | Developer + AppSec Engineer + GRC / Compliance | Antes da release |

**Ligações úteis.**
- 🔗 [Gestão de exceções](./addon/gestao-excecoes)

---

### US-04 - Rastreabilidade de requisitos {#us-04---rastreabilidade-de-requisitos}

**Contexto.**  
Todos os requisitos aplicados devem ser rastreáveis no backlog e auditáveis.

:::userstory
**História.**  
Como **QA**, quero garantir que todos os requisitos aplicados têm rastreabilidade no backlog, para suportar auditoria e verificação.

**Critérios de aceitação (BDD).**
- **Dado** que os requisitos aplicáveis foram selecionados  
  **Quando** o backlog e os PRs são revistos  
  **Então** existe trabalho associado com tags `SEC-Lx-*` e referências rastreáveis às validações/evidências

**Checklist.**
- [ ] Todos os cartões relevantes têm tag `SEC-Lx-DOMINIO-CODIGO`, com o código do requisito no [plano de validação](./addon/validacao-requisitos#4-plano-de-validação-por-domínio)
- [ ] Referência cruzada com o catálogo de requisitos aplicáveis
- [ ] Em L2/L3: cada requisito derivado de ameaça referencia o ID da ameaça (`THREAT-*`) e o teste que o valida (REQ-006)
- [ ] Relatórios exportáveis (auditoria): obrigatórios em L3, recomendados em L2, opcionais em L1 (Política 07 §10)
- [ ] Evidência de rastreabilidade arquivada

:::

**Artefactos & evidências.**
- Artefacto: board de desenvolvimento  
- Evidência: relatório/export de rastreabilidade e ligações para validações

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Requisitos aplicáveis marcados e rastreáveis no backlog |
| L2 | Sim | Cobertura total dos requisitos selecionados |
| L3 | Sim | Cobertura total + rastreabilidade reforçada |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Grooming | Revisão de backlog | QA | Por sprint |

**Ligações úteis.**
- 🔗 [Taxonomia de rastreabilidade](./addon/taxonomia-rastreabilidade)
- 🔗 [Threat Modeling (Cap. 03)](/sbd-toe/sbd-manual/threat-modeling/intro)

---

### US-05 - Definição de critérios de validação {#us-05---definição-de-critérios-de-validação}

**Contexto.**  
Cada requisito selecionado deve ter critérios de aceitação/validação explícitos e verificáveis.

:::userstory
**História.**  
Como **Product Owner/QA**, quero garantir que cada requisito selecionado no backlog contém critérios de aceitação de segurança claros, para que possam ser validados e testados de forma consistente.

**Critérios de aceitação (BDD).**
- **Dado** que um requisito é selecionado  
  **Quando** é colocado no backlog  
  **Então** recebe critérios de aceitação/validação formais e verificáveis

**Checklist.**
- [ ] Critérios definidos no cartão  
- [ ] Alinhamento com catálogo aplicável
- [ ] Requisitos LOG-* com critério verificável (evento, atributos mínimos, destino)
- [ ] Em L2/L3: critérios dos requisitos LOG-* validados pelo SecOps (recomendado em L1)
- [ ] Validação prevista em testes e/ou revisões
- [ ] Evidência registada e rastreável

:::

**Artefactos & evidências.**
- Artefacto: backlog  
- Evidência: cartões/documentos com critérios e ligações a validações

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Para todos os requisitos selecionados (Política 07 §7 e §10); validação dos critérios LOG-* pelo SecOps recomendada |
| L2 | Sim | Para todos os requisitos selecionados; critérios LOG-* validados pelo SecOps |
| L3 | Sim | Para todos + validação reforçada; critérios LOG-* validados pelo SecOps |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Planeamento | Criação de cartões | Product Owner + QA + SecOps (L2/L3, requisitos LOG-*) | Antes da sprint |

**Ligações úteis.**
- 🔗 [Validação de requisitos](./addon/validacao-requisitos)

---

### US-06 - Validação de cobertura de testes {#us-06---validação-de-cobertura-de-testes}

**Contexto.**  
Requisitos devem ter validação associada para prevenir regressões e garantir eficácia.

:::userstory
**História.**  
Como **QA**, quero garantir que os requisitos aplicáveis têm validação associada, para prevenir ausência de controlo e suportar evidência auditável.

**Critérios de aceitação (BDD).**
- **Dado** que requisitos foram aplicados  
  **Quando** os testes/revisões de validação são executados  
  **Então** produzem evidência documentada e rastreável do resultado

**Checklist.**
- [ ] Testes automáticos ou manuais documentados  
- [ ] Critérios de aceitação definidos  
- [ ] Evidência de execução por sprint/release  
- [ ] Logs/relatórios arquivados em CI/CD quando aplicável

:::

**Artefactos & evidências.**
- Artefacto: planos de teste/validação  
- Evidência: logs, relatórios, screenshots, revisões, resultados

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Validação básica dos requisitos críticos |
| L2 | Sim | Cobertura integral dos requisitos selecionados |
| L3 | Sim | Cobertura integral + revisão independente |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Sprint review | Execução de validações | QA | Por sprint |

**Ligações úteis.**
- 🔗 [Validação de requisitos](./addon/validacao-requisitos)

---

### US-07 - Validação e aprovação final {#us-07---validação-e-aprovação-final}

**Contexto.**  
A Equipa de Segurança deve validar a aplicação dos requisitos e aprovar exceções, controlando formalmente as decisões de risco.

:::userstory
**História.**  
Como **Equipa de Segurança / AppSec**, quero validar a aplicação dos requisitos e aprovar exceções, para garantir que as decisões de risco estão controladas e documentadas.

**Critérios de aceitação (BDD).**
- **Dado** que a release está pronta  
  **Quando** os requisitos aplicados e as exceções são revistos  
  **Então** a release é aprovada ou rejeitada com base no risco e evidência disponível

**Checklist.**
- [ ] Requisitos aplicáveis verificados (evidência disponível)
- [ ] Exceções aprovadas/rejeitadas e registadas
- [ ] Evidência de decisão documentada
- [ ] Feedback registado no backlog/board

:::

**Artefactos & evidências.**
- Artefacto: registo de requisitos e exceções  
- Evidência: decisão registada em PR/issue e/ou ferramenta GRC

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Revisão simplificada, documentada e com responsável identificado |
| L2 | Sim | Revisão formal |
| L3 | Sim | Revisão formal + mitigação exigida |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Release | Aprovação final | AppSec Engineer | Antes do go-live |

**Ligações úteis.**
- 🔗 [Gestão de exceções](./addon/gestao-excecoes)

---

### US-08 - Catálogo de requisitos do projeto (criação e manutenção) {#us-08---catálogo-de-requisitos-do-projeto-criação-e-manutenção}

**Contexto.**  
No arranque do projeto e sempre que existam alterações de âmbito, deve existir um catálogo versionado de requisitos do projeto, derivado da baseline organizacional e filtrado pela criticidade.

:::userstory
**História.**  
Como **AppSec/PO/TL**, quero estabelecer e manter um catálogo de requisitos de segurança do projeto, para assegurar aplicação consistente, versionada e auditável ao longo do SDLC.

**Critérios de aceitação (BDD).**
- **Dado** que a aplicação tem criticidade L1–L3 definida  
  **Quando** o catálogo do projeto é derivado da baseline e filtrado por nível  
  **Então** o catálogo fica versionado, com owner definido e ligação a critérios de validação

**Checklist.**
- [ ] Catálogo de requisitos do projeto criado/atualizado e versionado  
- [ ] Owner e periodicidade de revisão definidos  
- [ ] Mapeamento para critérios de validação e tags de backlog  
- [ ] Localização e link persistentes no repositório

:::

**Artefactos & evidências.**
- Artefacto: `catalogo-requisitos.md` (ou pasta `catalogo/`) + changelog  
- Evidência: MR/PR de criação/atualização e aprovação por AppSec

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Subconjunto essencial pré-aprovado |
| L2 | Sim | Catálogo completo aplicável a L2 |
| L3 | Sim | Catálogo aplicável a L3 + reforços relevantes |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Início | Kick-off / release major | AppSec Engineer + Product Owner + Tech Lead | Antes do backlog inicial / antes da release |

**Ligações úteis.**
- 🔗 [Catálogo de requisitos](./addon/catalogo-requisitos)  
- 🔗 [Critérios de aceitação (catálogo base)](./addon/lista-requisitos-base)

---

### US-09 - Validação por requisito/domínio (REQ-XXX → evidência) {#us-09---validação-por-requisitodomínio-req-xxx--evidência}

**Contexto.**  
Cada requisito ativo deve ter validação e evidência associadas.

:::userstory
**História.**  
Como **QA/AppSec/TL**, quero validar cada requisito do catálogo segundo os critérios definidos, para assegurar evidência objetiva e rastreável do seu cumprimento.

**Critérios de aceitação (BDD).**
- **Dado** um requisito do catálogo com critérios definidos  
  **Quando** a validação associada é executada  
  **Então** o resultado é registado e a evidência fica anexada ao requisito

**Checklist.**
- [ ] Método de validação definido por requisito  
- [ ] Execução registada por sprint/release  
- [ ] Resultado e evidência ligados ao requisito  
- [ ] Revisão e aprovação por AppSec quando aplicável

:::

**Artefactos & evidências.**
- Artefacto: `validacoes/REQ-XXX.md` (ou equivalente)  
- Evidência: logs CI/CD, relatórios (SAST/DAST/IAST), reviews, screenshots

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Cobertura mínima dos requisitos críticos |
| L2 | Sim | Cobertura integral dos requisitos selecionados |
| L3 | Sim | Cobertura integral + revisão independente e gates automáticos |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Testes/Review | Pipelines e checkpoints | QA + AppSec Engineer + Tech Lead | Por sprint e antes de release |

**Ligações úteis.**
- 🔗 [Validação de requisitos](./addon/validacao-requisitos)

---

### US-10 - Gates automáticos em CI/CD para requisitos de segurança {#us-10---gates-automáticos-em-cicd-para-requisitos-de-segurança}

**Contexto.**  
Pipelines devem impor verificações automáticas alinhadas com requisitos aplicáveis, bloqueando merge/release quando falham.

:::userstory
**História.**  
Como **DevOps/SRE** e **Developer**, quero que o pipeline CI/CD execute verificações de segurança e imponha *gates*, para que merges e releases só ocorram quando os requisitos de segurança forem satisfeitos.

**Critérios de aceitação (BDD).**
- **Dado** um PR/MR para a branch principal
  **Quando** o pipeline executa os jobs de segurança
  **Então** o merge é bloqueado se qualquer gate crítico falhar, e os relatórios ficam anexados ao PR

**Critérios de aceitação (DoD).**
- [ ] SAST executado com baseline e limiares configurados
- [ ] SCA executado; vulnerabilidades acima de limiar geram falha ou issue bloqueante
- [ ] DAST em staging quando aplicável (L2/L3 e alterações de exposição)
- [ ] Geração de SBOM (CycloneDX ou SPDX) anexada ao artefacto
- [ ] Em L2/L3: assinatura do artefacto e armazenamento de assinatura/proveniência (DST-003; em L1, assinatura recomendada, Política 17 §4.2)
- [ ] `policy-check` valida tags `SEC-Lx-*` e links ao requisito no PR
- [ ] Sumário do gate ligado ao PR/issue

:::

**Artefactos & evidências.**
- Logs CI, relatórios SAST/SCA/DAST, SBOM (`sbom.cdx.json`), assinatura (`artifact.sig`), relatório de gate

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | SAST e SCA com bloqueio de findings Critical/High; SBOM básico por build (DST-004) |
| L2 | Sim | SAST + SCA obrigatórios; DAST em staging (Política 19 §2.1); limiares configurados; SBOM e assinatura (ou hash) obrigatórios (DST-003, DST-004) |
| L3 | Sim | SAST + SCA + DAST; gates rigorosos; SBOM + assinatura obrigatórios |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Merge/Release | PR/MR targeting main/release | DevOps / SRE + AppSec Engineer | Bloqueio automático até resolução |

**Ligações úteis.**
- 🔗 [Gates de segurança em CI/CD](/sbd-toe/sbd-manual/cicd-seguro/addon/politicas-gates-pipeline)  
- 🔗 [SBOM e proveniência](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro)

---

### US-11 - Geração de SBOM e assinatura de artefactos de build {#us-11---geração-de-sbom-e-assinatura-de-artefactos-de-build}

**Contexto.**  
SBOMs e assinaturas suportam proveniência e auditoria.

:::userstory
**História.**  
Como **Developer** e **DevOps/SRE**, quero que a pipeline gere um SBOM e assine o artefacto final, para que possamos verificar origem, dependências e integridade no deployment.

**Critérios de aceitação (BDD).**
- **Dado** que é construído um artefacto de release
  **Quando** o job de build termina com sucesso
  **Então** é gerado um SBOM e, em L2/L3, o artefacto é assinado (em L1, a assinatura é recomendada); SBOM e assinatura ficam armazenados com metadados de proveniência

**Critérios de aceitação (DoD).**
- [ ] SBOM gerado (CycloneDX/SPDX) e anexado ao build
- [ ] Em L2/L3: artefacto assinado e assinatura armazenada no registo (em L1, recomendado; Política 17 §4.2)
- [ ] Metadados de proveniência (who/when/how) registados
- [ ] Job de verificação de assinatura disponível para deploy
- [ ] Em L2/L3: atualizações distribuídas a utilizadores ou clientes levam assinatura ou hash publicados, que o produto ou quem instala verifica antes da instalação (DST-003)
- [ ] Procedimentos e rotação de chaves documentados em política interna

:::

**Artefactos & evidências.**
- `sbom.cyclonedx.json`, `artifact.sig`, attestations, build metadata

> **Referência:** Especializa o processo de SBOM e proveniência descrito no Cap. 05 para o contexto de requisitos. Os restantes requisitos de distribuição de artefactos aplicam-se nas histórias dos capítulos técnicos: repositórios autenticados e auditados (`DST-001`) na [US-07 do Cap. 09](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-07---governação-de-registries-com-allowlist-e-digest-only), para imagens, e na [US-23 do Cap. 07](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-23), para a custódia de artefactos; aprovação da publicação em *registry* público (`DST-002`) na US-07 do Cap. 09; acesso segregado por papel e ambiente (`DST-005`) na US-23 do Cap. 07 e, para as credenciais de *deploy*, na [US-19 do Cap. 11](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-19---credenciais-de-deploy-isoladas-por-aplicação-e-efémeras); *deploy* só pelo pipeline validado (`DST-006`) na [US-01 do Cap. 11](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-01---deploy-apenas-de-artefactos-assinados) e na [US-03 do Cap. 11](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-03---gates-de-aprovação-no-deploy). A revogação de um artefacto comprometido (`DST-007`) está na [US-20](#us-20---revogação-de-artefacto-comprometido).

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | SBOM básico gerado por build; assinatura do artefacto recomendada (Política 17 §4.2) |
| L2 | Sim | SBOM completo; artefacto e SBOM assinados (Políticas 17 §4.2 e 11 §5.1); assinatura verificada antes da promoção |
| L3 | Sim | SBOM completo e assinado; artefacto assinado; assinatura verificada antes da promoção |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Build | Build de release | Developer + DevOps / SRE | Sempre na pipeline de release |

---

### US-12 - Validação de tags `SEC-Lx-*` e requisitos no pipeline {#us-12---validação-de-tags-sec-lx--e-requisitos-no-pipeline}

**Contexto.**  
Tags e referências devem estar presentes para garantir rastreabilidade.

:::userstory
**História.**  
Como **Developer** e **QA**, quero que o pipeline valide a presença e conformidade de tags `SEC-Lx-*` e referências ao requisito do catálogo, para garantir rastreabilidade e acionamento correto de checks automáticas.

**Critérios de aceitação (BDD).**
- **Dado** um PR com mudança funcional
  **Quando** o job `tag-check` executa
  **Então** o PR falha se não existir pelo menos uma tag válida e uma referência rastreável ao requisito aplicável; o comentário automático explica o que falta

**Critérios de aceitação (DoD).**
- [ ] Job `tag-check` presente e executável
- [ ] Validação de formato conforme taxonomia do capítulo
- [ ] Verificação de referência/ligação ao requisito quando aplicável
- [ ] Comentário automático no PR com instruções quando falhar

:::

**Artefactos & evidências.**
- Logs do `tag-check`, templates de PR, exemplos de PRs conformes

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Não | Validação automática não aplicável (Política 07 §10); as tags `SEC-Lx-*` no backlog continuam obrigatórias (US-04) |
| L2 | Sim | Job `tag-check` configurado no pipeline (Política 07 §6) |
| L3 | Sim | Job `tag-check` configurado no pipeline (Política 07 §6 e §10) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| PR/MR | Criação de PR | Developer + DevOps / SRE | Antes de merge |

---

### US-13 - Política, Formação e Procedimentos Operacionais {#us-13---política-formação-e-procedimentos-operacionais}

**Contexto.**  
Para consistência, a organização deve publicar políticas, responsabilidades e formação.

:::userstory
**História.**  
Como **Gestão Executiva/CISO** e **GRC/Compliance**, quero publicar a política de aplicação de requisitos e providenciar formação, para que as equipas conheçam procedimentos, SLAs e operação dos controlos.

**Critérios de aceitação (BDD).**
- **Dado** que existem práticas de pipeline e gestão de exceções
  **Quando** a política e os guias operacionais são publicados
  **Então** as equipas recebem formação e checklist operacional, e a conformidade é avaliada num período definido (ex.: 3 meses)

**Critérios de aceitação (DoD).**
- [ ] Política publicada e versionada
- [ ] Playbooks operacionais documentados
- [ ] Sessões de formação realizadas e registadas
- [ ] Mecanismo de feedback/FAQ disponível
- [ ] Avaliação/auditoria interna após período definido

:::

**Artefactos & evidências.**
- Política publicada; materiais de formação; registos; checklist de conformidade

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Forma básica: política publicada; formação básica de onboarding e awareness; acesso a recursos formativos (Política 37 §2) |
| L2 | Sim | Formação por perfil e onboarding estruturado; revisão anual dos conteúdos (Política 37 §2 e §7) |
| L3 | Sim | Trilhos completos com exercícios práticos; KPIs de eficácia acompanhados (Política 37 §2) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Governação | Publicação de política/mudança de práticas | CISO + GRC / Compliance | Política e formação em prazo definido |

---

### US-14 - Uso controlado de assistentes automatizados (incluindo IA) no desenvolvimento {#us-14---uso-controlado-de-assistentes-automatizados-incluindo-ia-no-desenvolvimento}

**Contexto.**  
O uso de assistentes automatizados e ferramentas baseadas em IA pode acelerar o desenvolvimento e não altera nem substitui os requisitos de segurança aplicacionais. Todo o output gerado deve ser tratado como código de terceiros e sujeito a governação, validação e rastreabilidade explícitas. A revisão humana, os gates de SAST/SCA, o registo do uso e a verificação de licença estão na 06-US-06 (Cap. 06); esta história trata da ligação aos requisitos.

:::userstory
**História.**  
Como **Developer** e **Tech Lead**, quero que qualquer código, configuração ou teste gerado com recurso a assistentes automatizados (incluindo IA) fique ligado no PR aos requisitos do catálogo aplicáveis, para assegurar que o cumprimento dos requisitos de segurança é verificável.

**Critérios de aceitação (BDD).**
- **Dado** que é utilizado um assistente automatizado para gerar código, configuração ou testes  
  **Quando** o output é integrado no repositório  
  **Então** o PR referencia os requisitos do catálogo e as tags `SEC-Lx-*` aplicáveis, e segue a revisão e os gates da 06-US-06

**Critérios de aceitação (DoD).**
- [ ] Requisitos do catálogo e tags `SEC-Lx-*` referenciados no PR/MR
- [ ] Revisão humana e gates de SAST/SCA conforme a 06-US-06 (Cap. 06)
- [ ] Evidência de validação arquivada (logs de pipeline, relatórios, approvals)

:::

**Artefactos & evidências.**
- PR/MR com referência ao requisito e tags `SEC-Lx-*`
- Logs de CI/CD (SAST, SCA, testes)
- Aprovação de code review
- Relatório de gates de segurança

> **Referência:** A revisão humana, os gates de SAST/SCA, o registo do uso de IA e a verificação de licença estão na [US-06 do Cap. 06](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-06---uso-validado-de-genia), que esta história segue.

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Requisitos e tags `SEC-Lx-*` referenciados no PR; revisão e gates pela 06-US-06 |
| L2 | Sim | Igual a L1 |
| L3 | Sim | Igual a L1 + gate final de segurança por AppSec Engineer antes do go-live |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| PR/MR | Introdução de código/configuração gerada | Developer + Tech Lead | Antes do merge |
| Release | Gate final de segurança | AppSec Engineer | Antes do go-live |

**Ligações úteis.**
- 🔗 [Governação do uso de automatismos](./addon/governanca-automatismos)
- 🔗 [Gates automáticos em CI/CD](/sbd-toe/sbd-manual/cicd-seguro/addon/politicas-gates-pipeline)
- 🔗 [Validação de requisitos](./addon/validacao-requisitos)

---

### US-15 - Classificação e registo do *mandate* de agente AI {#us-15}

**Contexto.**
Quando se passa de assistentes que sugerem para agentes que executam (criar PRs, ler segredos, *deploy*, escrever em sistemas externos), já não basta saber se foi revisto: é preciso saber se foi autorizado a fazer isto, neste contexto e com este alcance. Esta história operacionaliza essa autorização através do modelo de cinco níveis de autonomia (A0–A4) e do *mandate* — documento versionado em VCS que regista quem decidiu, com que autoridade, durante quanto tempo, e com que *kill-switch*.

:::userstory
**História.**
Como **AppSec Engineer** e **Tech Lead**, quero classificar o nível de autonomia (A0–A4) de cada agente AI em uso operacional e registar o respectivo *mandate* versionado em VCS, para que cada agente opere sob autorização explícita, auditável, e proporcional ao risco do contexto.

**Critérios de aceitação (BDD).**
- **Dado** que um agente AI vai operar no projecto em A1 ou superior
  **Quando** é proposta a sua activação operacional
  **Então** existe *mandate* registado em VCS com `agent_id`, `agent_runtime` (com o modelo *pinned*), `autonomy_level`, `scope`, `tools_allowlist`, `environments`, `identity_ref`, `owner`, `approver`, `kill_switch`, `intent_audit_sink`, `review_cadence`, `effective_from` / `effective_until` e `risk_residual` ([Política 38 §4](/sbd-toe/assets/policies/policy-mandates-agentes#4-conteúdo-mínimo-de-um-mandate))
- **Dado** que muda o nível de autonomia, o *scope* ou a `tools_allowlist`
  **Quando** se pretende continuar a operar
  **Então** é executado novo ciclo Proposta → Aprovação; *amendments* informais são proibidos

**Critérios de aceitação (DoD).**
- [ ] *Mandate* presente em VCS, validado contra esquema mínimo (campos obrigatórios) e referenciado por `mandate_ref` em audit
- [ ] `autonomy_level` classificado de acordo com [níveis A0–A4](./addon/governanca-automatismos#niveis-autonomia) e justificado por escrito
- [ ] *Approver* adequado ao nível (A1: Tech Lead; A2: Tech Lead + AppSec Engineer; A3: Tech Lead + AppSec Engineer + GRC / Compliance; A4: `CISO` em assinatura formal)
- [ ] *Identity* efémera configurada (sem reuso de credenciais humanas)
- [ ] *Kill-switch* exercitado em sandbox/staging com cronómetro registado antes da activação
- [ ] `effective_until` definido — sem *mandates* sem janela de validade
- [ ] *Mandate* indexado no registo organizacional de *mandates* activos

:::

**Artefactos & evidências.**
- Ficheiro de *mandate* em VCS (Markdown ou YAML) com histórico de versões
- Registo de aprovação (commit assinado + identificação do *approver*)
- *Log* do exercício do *kill-switch* (entrada inicial + cadência)
- Inventário organizacional de *mandates* activos
- Audit *trail* com `mandate_ref` em cada *tool invocation*

> **Referência:** A revisão trimestral de L3 é a do registo organizacional de *mandates* ([Política 38 §6](/sbd-toe/assets/policies/policy-mandates-agentes)), que revê o conjunto dos *mandates* ativos. A revisão de cada *mandate* segue a `review_cadence` que ele declara (Política 38 §5.6), conforme o nível de autonomia, e está na [US-16 do Cap. 04](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-16).

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Com agentes A1+: *mandate* na forma curta da [Política 38 §4](/sbd-toe/assets/policies/policy-mandates-agentes#4-conteúdo-mínimo-de-um-mandate) (`REQ-AGN-001`), aprovado pelo Tech Lead; A2+ só fora de produção, salvo apetite AP2 ou AP3 declarado com a preparação; A4 não permitido |
| L2 | Sim | Com agentes A1+: *mandate* completo, aprovado por nível de autonomia (Política 38 §5.3); *kill-switch* exercitado trimestralmente em A3 |
| L3 | Sim | Com agentes A1+: *mandate* completo, aprovado por nível de autonomia (Política 38 §5.3), e revisão trimestral do registo organizacional de *mandates* (Política 38 §6); A4 exige assinatura formal do `CISO` |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Activação | Pedido para operar agente em A1+ | *Owner* + AppSec Engineer | Antes do primeiro *tool call* |
| Revisão periódica | `review_cadence` do *mandate* | *Owner* + AppSec Engineer | Conforme cadência declarada |
| Revisão por alteração | Alteração material do *mandate* (*scope*, *tools_allowlist* ou *autonomy_level*) | *Owner* + AppSec Engineer | Antes de a alteração entrar em vigor, com novo ciclo Proposta → Aprovação (Política 38 §5.5) |
| Revogação | *Off-policy action*, *credential exposure*, falha de *kill-switch* | *Owner* + AppSec Engineer | Imediata via *kill-switch* |

**Ligações úteis.**
- 🔗 [Níveis de autonomia A0–A4](./addon/governanca-automatismos#niveis-autonomia)
- 🔗 [Catálogo `REQ-AGN-*`](./addon/governanca-automatismos#req-agn)
- 🔗 [Política 38 — Mandates de Agentes AI](/sbd-toe/assets/policies/policy-mandates-agentes)
- 🔗 [Política 16 — Uso de Ferramentas de Apoio (secção 11)](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio)

---

### US-16 - Classificação do tipo de controlo na matriz de rastreabilidade {#us-16---classificação-do-tipo-de-controlo-na-matriz-de-rastreabilidade}

**Contexto.** Cada requisito rastreado deve declarar a natureza do controlo — Preventivo, Detetivo ou Corretivo. A matriz de rastreabilidade liga risco → requisito → controlo → validação → evidência, mas sem classificar o **tipo de controlo** a cobertura fica cega ao equilíbrio defensivo: uma aplicação pode acumular controlos preventivos e não ter qualquer capacidade de deteção ou correção. Tornar o tipo explícito permite auditar esse equilíbrio por linha da matriz.  

:::userstory
**História.**   
Como **Arquitetos de Software / DevOps / SRE**, quero classificar cada controlo da matriz de rastreabilidade como Preventivo, Detetivo ou Corretivo, para garantir cobertura defensiva equilibrada e auditável por requisito.  

**Critérios de aceitação (BDD).**  
- **Dado** uma linha da matriz que liga risco a requisito  
  **Quando** o controlo associado é registado  
  **Então** o campo `Tipo de Controlo` assume um de `Preventivo`/`Detetivo`/`Corretivo` e fica preenchido em todas as linhas ativas  

**Checklist.**  
- [ ] Coluna `Tipo de Controlo` presente e preenchida em todas as linhas da matriz  
- [ ] Valor restrito ao vocabulário `Preventivo`/`Detetivo`/`Corretivo`  
- [ ] Revisão de equilíbrio defensivo registada (ausência de deteção/correção sinalizada)  
- [ ] Em L3: controlos detetivos com sinal (evento ou alerta) e responsável de resposta identificados  

:::

**Artefactos & evidências.** Matriz de rastreabilidade versionada com a coluna `Tipo de Controlo` preenchida; nota de revisão de equilíbrio defensivo.  

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Tipo declarado nos controlos críticos |
| L2 | Sim | Tipo declarado em todos os requisitos selecionados; SecOps participa na classificação dos controlos detetivos |
| L3 | Sim | Tipo declarado e revisão formal do equilíbrio entre preventivos, detetivos e corretivos por release; cada controlo detetivo com sinal e responsável de resposta |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Design/Grooming | Registo do controlo na matriz | Arquitetos de Software / DevOps / SRE + SecOps (L2/L3) | Antes da validação do requisito |

> **Referência:** O sinal de um controlo detetivo é um evento do catálogo de eventos críticos ou um alerta do Cap. 12 ([12-US-02](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-02---definição-de-eventos-e-métricas-críticas), [12-US-03](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-03---alertas-com-slas-definidos)); cada alerta tem runbook com escalonamento (Política 31 §4), e quem responde é o SecOps (Política 30 §10).

**Ligações úteis.** [Modelo de rastreabilidade entre riscos, requisitos e controlos](./addon/rastreabilidade-controlo)

---

### US-17 - Incorporação de restrições legais, normativas e contratuais {#us-17---incorporação-de-restrições-legais-normativas-e-contratuais}

**Contexto.** A seleção de requisitos deve absorver as obrigações legais, normativas e contratuais aplicáveis ao contexto. A proporcionalidade ao risco determina o essencial, mas não captura obrigações externas: legislação (ex.: proteção de dados), normas setoriais e cláusulas contratuais com clientes ou terceiros podem impor requisitos adicionais ou critérios de aceitação mais estritos. Sem um passo explícito de incorporação, estas obrigações ficam por mapear até serem descobertas tardiamente em auditoria.  

:::userstory
**História.**   
Como **GRC/Compliance** e **Arquitetura**, quero incorporar as restrições legais, normativas e contratuais aplicáveis na seleção de requisitos, para garantir que o catálogo do projeto reflete obrigações externas e não apenas o risco técnico.  

**Critérios de aceitação (BDD).**  
- **Dado** que o projeto tem obrigações legais, normativas ou contratuais identificadas  
  **Quando** o catálogo de requisitos do projeto é estabelecido ou revisto  
  **Então** cada obrigação aplicável está mapeada a um requisito (ou exceção registada) e ligada à sua fonte normativa  

**Checklist.**  
- [ ] Levantamento das obrigações legais/normativas/contratuais aplicáveis documentado  
- [ ] Cada obrigação mapeada a um requisito do catálogo ou a uma exceção formal  
- [ ] Fonte normativa referenciada e owner de conformidade definido  

:::

**Artefactos & evidências.** Registo de obrigações aplicáveis com mapeamento requisito↔fonte; catálogo de requisitos do projeto atualizado; aprovação GRC.  

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Obrigações legais essenciais identificadas |
| L2 | Sim | Levantamento documentado e mapeado |
| L3 | Sim | Levantamento formal, com validação GRC e revisão quando muda o contexto contratual |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Início/Revisão | Kick-off ou nova obrigação legal/contratual | GRC / Compliance + Arquitetos de Software | Antes de fechar o catálogo do projeto |

**Ligações úteis.** [Catálogo de requisitos](./addon/catalogo-requisitos)

---

### US-18 - Intent declaration por tool-call destrutivo de agente AI {#us-18---intent-declaration-por-tool-call-destrutivo-de-agente-ai}

**Contexto.** Antes de cada ação destrutiva ou com efeito externo, o agente AI declara intenção auditável. O *mandate* (US-15) autoriza o agente e configura o *intent_audit_sink*, mas não impõe verificação por ação: falta um Definition of Done que confirme, por *tool-call* destrutivo (apagar, escrever em sistema externo, rotacionar segredos, *commit/push*, *deploy*), que o agente A2+ declara **o que vai fazer e porquê** antes de o fazer, e que o gate audita *intent* vs. ação real a posteriori. Sem este controlo por ação, a autorização global não se traduz em rasto verificável de cada operação de risco. Operacionaliza `REQ-AGN-004`.  

:::userstory
**História.**   
Como **AppSec Engineer** e **Tech Lead**, quero que cada agente AI A2+ declare a intenção como *audit event* antes de cada *tool-call* destrutivo, para garantir que cada ação de risco é precedida de declaração auditável e reconciliável com a ação efetiva.  

**Critérios de aceitação (BDD).**  
- **Dado** um agente AI A2+ a operar sob *mandate* ativo  
  **Quando** vai invocar um *tool-call* destrutivo ou com efeito externo  
  **Então** emite um *audit event* estruturado (o quê + porquê + `mandate_ref`) antes da execução, e o gate reconcilia *intent* declarado vs. ação real a posteriori  

**Checklist.**  
- [ ] *Intent audit event* emitido antes de cada *tool-call* destrutivo (apagar/escrever externo/rotacionar segredos/commit-push/deploy)  
- [ ] Evento estruturado contém ação pretendida, justificação e `mandate_ref`  
- [ ] Reconciliação *intent* vs. ação real executada e divergências sinalizadas  

:::

**Artefactos & evidências.** *Audit trail* com *intent events* por *tool-call*; relatório de reconciliação *intent* vs. ação real; ligação ao *mandate_ref* do agente.  

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado | A2+ só fora de produção; obrigatório quando um agente A2+ age em produção com apetite AP2 ou AP3 ([invariante 3](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-invariantes)) |
| L2 | Sim | *Intent declaration* em A2+ |
| L3 | Sim | *Intent declaration* em A2+, com reconciliação auditada por release |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Runtime | *Tool-call* destrutivo de agente A2+ | Owner + AppSec Engineer | Antes de cada execução; reconciliação a posteriori |

> **Referência:** Num agente, a autorização de uma ação irreversível segue o nível de autonomia do *mandate*, e não os níveis L1–L3 da [11-US-16](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-16---separação-entre-ação-automática-e-autorização-irreversível): por ação destrutiva em A2, pós-facto e dentro do *scope* acordado em A3, e pelo *mandate* em A4 ([níveis A0–A4](./addon/governanca-automatismos#niveis-autonomia)). O princípio de separar a ação automática da autorização humana registada é o mesmo da 11-US-16, da [07-US-18](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-18---não-repúdio-e-ownership-de-promoções-ações-irreversíveis) e da [12-US-18](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-18---governação-de-automação-soar-e-kill-switch-de-alertas). O nível de autonomia rege as ações do agente dentro do *mandate*; não substitui as aprovações de release e de deploy em produção das Políticas 26 §4.1 e 25 §4: um agente não aprova o *go* nem o *deploy* em produção.

**Ligações úteis.** [Catálogo `REQ-AGN-*` (REQ-AGN-004)](./addon/governanca-automatismos#req-agn)

---

### US-19 - Recolha e thresholds dos indicadores RQS {#us-19---recolha-e-thresholds-dos-indicadores-rqs}

**Contexto.** Os indicadores RQS de cobertura, rastreabilidade e validação são recolhidos e comparados aos thresholds do nível. O catálogo RQS define indicadores que medem não a declaração mas a evidência de aplicação efetiva dos requisitos. Sem um passo explícito de recolha e comparação aos thresholds por nível, o risco de conformidade declarativa mantém-se: uma aplicação pode listar requisitos aplicados sem que estejam validados. Operacionalizar a recolha torna a maturidade RQS visível e acionável.  

:::userstory
**História.**   
Como **GRC/Compliance** e **AppSec**, quero recolher os indicadores RQS e compará-los aos thresholds do nível de risco, para tornar visível a cobertura, rastreabilidade e validação efetiva dos requisitos e acionar lacunas não governadas.  

**Critérios de aceitação (BDD).**  
- **Dado** uma aplicação com requisitos mapeados e nível de risco definido  
  **Quando** o ciclo de recolha RQS é executado (por release/semestral conforme indicador)  
  **Então** cada indicador RQS é calculado, comparado ao threshold do nível e os desvios (incl. RQS-K06 = 0) são registados e acionados  

**Checklist.**  
- [ ] Indicadores RQS-K01..K06 calculados na periodicidade definida  
- [ ] Comparação ao threshold do nível (L1/L2/L3) registada  
- [ ] Lacunas não governadas (RQS-K06) tratadas com SLA de finding crítico  

:::

**Artefactos & evidências.** Relatório RQS por aplicação com valores vs. thresholds; registo de desvios e plano de remediação; evidência de tratamento de RQS-K06.  

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | `RQS-K01`, `RQS-K02` e `RQS-K06` nos thresholds de L1 |
| L2 | Sim | `RQS-K01` a `RQS-K06` nos thresholds de L2 |
| L3 | Sim | `RQS-K01` a `RQS-K06` nos thresholds de L3, com revisão formal dos desvios |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Governança/Release | Ciclo de recolha (por release/semestral) | GRC / Compliance + AppSec Engineer | Conforme período do indicador |

**Ligações úteis.** [KPIs e métricas — indicadores RQS](./addon/kpis-metricas-requisitos)

---

### US-20 - Revogação de artefacto comprometido {#us-20---revogação-de-artefacto-comprometido}

**Contexto.** Uma versão comprometida que continua disponível continua a ser instalada. O `DST-007` é obrigatório desde L1: as versões comprometidas de um artefacto são removidas prontamente, e os utilizadores e dependentes são notificados. A assinatura e o SBOM (US-11) dizem de onde vem um artefacto; não o retiram de circulação quando se descobre que está comprometido. Sem um procedimento, a versão continua no repositório, quem a consome não sabe, e a remoção fica sem registo.  

:::userstory
**História.**   
Como **DevOps / SRE** e **AppSec Engineer**, quero remover prontamente a versão comprometida de um artefacto e notificar os utilizadores e dependentes, para que deixe de ser instalada e quem a usa saiba que a tem de substituir.  

**Critérios de aceitação (BDD).**  
- **Dado** uma versão de artefacto publicada que se confirma estar comprometida  
  **Quando** a revogação é executada  
  **Então** a versão é removida do repositório, ou tornada inacessível, e a remoção fica registada  
- **Dado** uma versão revogada  
  **Quando** se identificam os utilizadores e os dependentes que a consomem  
  **Então** são notificados, e a notificação fica registada  

**Critérios de aceitação (DoD).**  
- [ ] Procedimento de revogação definido: quem confirma o comprometimento, quem remove e quem notifica  
- [ ] Versão comprometida removida do repositório de artefactos, ou tornada inacessível, logo após a confirmação (DST-007)  
- [ ] Utilizadores e dependentes da versão identificados e notificados  
- [ ] Registo da revogação (versão, motivo, data, responsável) e evidência da notificação arquivados  

:::

**Artefactos & evidências.** Registo de revogação; evidência da notificação a utilizadores e dependentes; histórico do repositório de artefactos com a remoção.  

> **Referência:** Para imagens base, a revogação de uma *Golden Base Image* segue a [Política 24 §8](/sbd-toe/assets/policies/policy-golden-base-images) e a [US-15 do Cap. 09](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-15---aprovação-depreciação-e-revogação-de-golden-base-images-catálogo-organizacional). Quando o comprometimento resulta de um incidente, a resposta segue o Cap. 12. Quando é o mecanismo de assinatura que deixa de ser seguro, todas as versões assinadas com ele ficam em causa, e a resposta é a da [Política 32 §5.1](/sbd-toe/assets/policies/policy-irp#51-mecanismo-criptográfico-comprometido).

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | `DST-007` |
| L2 | Sim | `DST-007` |
| L3 | Sim | `DST-007` |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Incidente | Versão de artefacto publicada confirmada como comprometida | DevOps / SRE + AppSec Engineer | Remoção logo após a confirmação; notificação a seguir à remoção |

**Ligações úteis.** [Lista de requisitos base — distribuição (`DST-*`)](./addon/lista-requisitos-base) · [Validação de requisitos](./addon/validacao-requisitos)

---

### US-21 - Ambiente de desenvolvimento governado {#us-21---ambiente-de-desenvolvimento-governado}

**Contexto.** O ambiente onde o código é escrito também faz parte da cadeia de fornecimento. Os requisitos `IDE-*` tratam o ambiente de desenvolvimento: ferramentas e IDEs aprovadas (`IDE-001`), atualizadas (`IDE-002`), extensões de fontes confiáveis (`IDE-004`) e, a partir de L2, permissões de extensões controladas (`IDE-005`) e ambientes locais sob controlo (`IDE-006`). A revisão do código gerado por ferramentas (`IDE-003`) é a da US-14. Uma extensão de origem desconhecida ou um IDE desatualizado corre com o acesso do developer ao código e às credenciais. Os servidores MCP locais e as *skills* instaladas num assistente de código contam como extensões: dão ao agente instruções e ferramentas e trazem muitas vezes código que corre com as permissões de quem os instalou ([Política 16 §5.1](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#51-servidores-mcp-e-skills-no-posto-do-programador)). A lista de ferramentas aprovadas abrange também as ferramentas de IA usadas fora do IDE, como os assistentes de conversa, quando se trabalha nelas com código, especificações, arquitectura, registos ou dados da aplicação.  

:::userstory
**História.**   
Como **Tech Lead**, com o **AppSec Engineer**, quero que a equipa use só IDEs, ferramentas e extensões aprovadas, atualizadas e de fontes verificadas, para que o ambiente de desenvolvimento não seja uma porta de entrada no código e nas credenciais do projeto.  

**Critérios de aceitação (BDD).**  
- **Dado** um membro novo na equipa ou um projeto novo  
  **Quando** o ambiente de desenvolvimento é configurado  
  **Então** usa só IDEs, ferramentas e extensões da lista aprovada, de fontes verificadas e atualizadas  
- **Dado** um pedido para usar uma ferramenta, IDE ou extensão fora da lista  
  **Quando** é avaliado  
  **Então** só entra em uso depois de aprovado e registado na lista  
- **Dado** um servidor MCP ou uma *skill* de terceiros a instalar no posto do programador  
  **Quando** é avaliado  
  **Então** vem de uma fonte aceite, é revisto antes de instalar, com os *scripts* que traz, e fica com versão fixada  
- **Dado** uma extensão a instalar, em L2/L3  
  **Quando** é avaliada  
  **Então** as permissões são revistas, só as necessárias são concedidas e a execução é *sandboxed*  

**Critérios de aceitação (DoD).**  
- [ ] Lista de ferramentas e IDEs aprovadas publicada e mantida pela organização, com a aprovação de cada uma registada (IDE-001); a lista das ferramentas de apoio ao desenvolvimento é definida pelo AppSec Engineer (Política 16 §10)  
- [ ] IDEs e ferramentas em uso atualizadas, com histórico de atualizações disponível (IDE-002)  
- [ ] Só extensões e plugins de fontes reconhecidas e verificadas, com logs de instalação (IDE-004)  
- [ ] Servidores MCP e *skills* de terceiros revistos antes de instalar, incluindo os *scripts*, e com versão fixada (IDE-004; Política 16 §5.1)  
- [ ] Em L1, os itens das ferramentas aprovadas e das extensões não abrangem os assistentes de IA generativa: usar só os aprovados é recomendado em L1 e obrigatório em L2/L3 (Política 16 §4)  
- [ ] Em L2/L3: permissões das extensões revistas, só as necessárias concedidas, com execução *sandboxed* (IDE-005)  
- [ ] Em L2/L3: uso de ambientes locais controlado, com logs de rede ou de *proxy* quando aplicável (IDE-006)  

:::

**Artefactos & evidências.** Lista de ferramentas, IDEs e extensões aprovadas, com o registo de aprovação; histórico de atualizações; logs de instalação de extensões; em L2/L3, revisão de permissões das extensões e política de uso de ambientes locais, com os logs de rede ou de *proxy*.  

> **Referência:** Para os assistentes de IA generativa, a aprovação de uma ferramenta nova segue a avaliação da [Política 16 §5](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio), e a revisão do output é a da [US-14](#us-14---uso-controlado-de-assistentes-automatizados-incluindo-ia-no-desenvolvimento).

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | `IDE-001`, `IDE-002` e `IDE-004`; a lista de assistentes de IA generativa aprovados é recomendada (Política 16 §4) |
| L2 | Sim | `IDE-001`, `IDE-002`, `IDE-004`, `IDE-005` e `IDE-006`, incluindo os assistentes de IA generativa |
| L3 | Sim | `IDE-001`, `IDE-002`, `IDE-004`, `IDE-005` e `IDE-006`, incluindo os assistentes de IA generativa |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Planeamento | Início do projeto ou entrada de um membro na equipa | Tech Lead + AppSec Engineer | Antes do início do desenvolvimento |
| Desenvolvimento | Pedido de ferramenta, IDE ou extensão fora da lista | AppSec Engineer | Antes do primeiro uso no projeto |

**Ligações úteis.** [Lista de requisitos base — ambiente de desenvolvimento (`IDE-*`)](./addon/lista-requisitos-base) · [Política 16 — Uso de Ferramentas de Apoio](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio)


---

### US-22 - Avaliação da exposição criptográfica {#us-22}

**Contexto.** Uma parte do que a aplicação cifra ou assina hoje tem de continuar protegida durante muitos anos. Quem interceptar agora tráfego cifrado com troca de chaves clássica pode guardá-lo e decifrá-lo mais tarde, quando a computação quântica o permitir. O [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) aplica-se em qualquer nível, por condição de facto: quando a aplicação usa troca de chaves ou assinaturas de chave pública vulneráveis a computação quântica para proteger informação que tem de valer para lá do horizonte de planeamento da organização (por omissão, o fim de 2030). Quando a condição se verifica, o requisito pede uma avaliação registada e um plano, sem alterar o nível da aplicação. O tempo durante o qual a protecção tem de valer não é o prazo de retenção: dados apagados ao fim de um ano podem continuar sensíveis durante décadas na cópia de quem os interceptou ([modelo explicativo](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-referencia-primitivas#exposição-temporal-e-horizonte-de-planeamento)).

:::userstory
**História.**
Como **AppSec Engineer**, com o **Software Architect**, quero avaliar, com a informação da própria aplicação, se a criptografia que ela usa protege informação para lá do horizonte de planeamento e, se proteger, registar a avaliação e um plano de transição com dono e prazo, para que a migração comece a tempo.

**Critérios de aceitação (BDD).**
- **Dado** a classificação da aplicação ou a sua revisão
  **Quando** se avalia a criptografia
  **Então** fica registado que dados ou assinaturas a aplicação protege, durante quanto tempo têm de valer e com que mecanismos, e se a condição do `ENC-010` se verifica
- **Dado** que a condição se verifica
  **Quando** a avaliação é concluída
  **Então** há um registo com as funções afectadas, o prazo de protecção, o tempo estimado de migração, as dependências externas e os seus donos, e a decisão (migrar, atenuar ou aceitar pela Política 05), e um plano com dono e prazo
- **Dado** que muda a informação tratada ou a criptografia usada
  **Quando** a alteração é aprovada
  **Então** a avaliação é repetida
- **Dado** uma aplicação que usa RSA ou curvas elípticas
  **Quando** a informação protegida não tem de valer para lá do horizonte
  **Então** o nível da aplicação não muda e o `ENC-010` não se aplica; fica só a constatação

**Checklist.**
- [ ] Horizonte de planeamento conhecido (o da organização ou, se não o declarou, o fim de 2030)
- [ ] Constatação registada, com a informação da aplicação, sobre se a condição se verifica
- [ ] Quando se verifica: registo da avaliação e plano de transição com dono e prazo
- [ ] Plano revisto com a revisão da lista de primitivas (`ENC-003`)
- [ ] Dependências externas envolvidas com o seu dono identificado (ver [Cap. 05 US-17](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-17))

:::

**Artefactos & evidências.** Registo da avaliação de exposição (ou da constatação de que a condição não se verifica); plano de transição com dono, prazo e data da última revisão; ligação ao inventário criptográfico.

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Avaliação e plano quando a condição do `ENC-010` se verifica; constatação simples quando não se verifica |
| L2 | Sim | Como em L1, com as dependências do CBOM |
| L3 | Sim | Como em L2, e o plano liga-se ao teste de troca de algoritmo ([Cap. 04 US-19](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-19)) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Classificação inicial | Classificação da aplicação | AppSec Engineer + Software Architect | Antes do design |
| Revisão periódica | Revisão da lista de primitivas ou mudança da informação tratada ou da criptografia | AppSec Engineer | Na revisão ou antes da alteração entrar em produção |

**Ligações úteis.** [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) · [Lista de referência de primitivas](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-referencia-primitivas) · [Política 05 — Excepções](/sbd-toe/assets/policies/policy-gestao-excecoes)

---

### US-23 - Especificação de segurança para implementação por agente {#us-23}

**Contexto.** Um agente implementa o que lhe pedem e às vezes mais do que isso. O que lhe pedem tem de estar escrito de forma que o resultado se possa verificar contra o pedido. Quando a implementação é entregue a um agente, a especificação é o que o agente lê e aquilo contra que o seu trabalho é verificado. Em AP3 é também o último ponto em que uma pessoa lê o que vai ser feito antes de chegar a produção, e por isso a revisão da especificação ocupa o lugar que a revisão de código tem em AP1 ([anexo de automatismos, «Apetite»](./addon/governanca-automatismos#apetite-preparacao)). A forma fica com a equipa, porque ainda não há um formato comum para especificações dirigidas a agentes; o conteúdo mínimo e a ligação à alteração são exigidos. A especificação é informação para o agente e não lhe dá autoridade: o agente não a alarga, e mudar os critérios de aceitação, a classe da alteração ou o apetite de uma especificação já aprovada é uma alteração de critérios, que fica em AP1. O texto que chega de fora, num ticket aberto por um cliente ou gerado por outro sistema, trata-se como dado e não como instrução: o agente implementa a versão aprovada da especificação, e não os comentários que chegam depois ([modelo de ameaças da fábrica](/sbd-toe/sbd-manual/threat-modeling/addon/metodologias-e-ferramentas#fabrica)).

:::userstory
**História.**
Como **Product Owner**, com o **Tech Lead**, quero que cada alteração entregue a um agente parta de uma especificação versionada, com os requisitos de segurança aplicáveis e critérios de aceitação verificáveis, para que o trabalho do agente seja verificado contra algo que uma pessoa aprovou.

**Critérios de aceitação (BDD).**
- **Dado** uma alteração a entregar a um agente
  **Quando** a especificação é escrita
  **Então** identifica os requisitos aplicáveis pelo identificador do catálogo, os casos de abuso relevantes ([Cap. 03, US-13](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-13---derivação-de-abusemisuse-cases-para-o-backlog)), a classe da alteração e o apetite que se lhe aplica, os critérios de aceitação e o que fica fora do âmbito
- **Dado** que a especificação é escrita com a ajuda de um assistente de IA
  **Quando** se escolhem os requisitos de segurança
  **Então** os requisitos vêm do catálogo do Manual para o nível da aplicação e o papel de quem escreve, e o assistente não inventa requisitos nem identificadores
- **Dado** uma especificação aprovada
  **Quando** o agente abre o PR
  **Então** o PR liga à versão da especificação que implementa
- **Dado** uma aplicação com apetite AP3 para a classe da alteração
  **Quando** a especificação está pronta
  **Então** uma pessoa que não a pediu revê-a antes da implementação e confirma que os requisitos aplicáveis estão completos, que os casos de abuso estão lá e que a classe e o apetite estão certos (`REQ-002`)
- **Dado** uma especificação já aprovada
  **Quando** alguém, pessoa ou agente, muda os critérios de aceitação, a classe da alteração ou o apetite
  **Então** a mudança é tratada como alteração de critérios e vai a uma pessoa, em AP1

**Checklist.**
- [ ] Especificação versionada, com histórico, no repositório ou no gestor de *backlog* (`REQ-004`)
- [ ] Requisitos aplicáveis por identificador, retirados do catálogo para o nível da aplicação (`REQ-001`)
- [ ] Casos de abuso, classe da alteração e apetite indicados
- [ ] Critérios de aceitação verificáveis, cada um com a forma de o provar
- [ ] PR ligado à versão da especificação
- [ ] Em AP3: revisão da especificação por uma pessoa, registada antes da implementação

:::

**Artefactos & evidências.** Especificação versionada, com o histórico e a ligação aos PRs que a implementam; em AP3, o registo da revisão da especificação, com o revisor e a data; registo das alterações de critérios e de quem as aprovou.

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Em AP1, a especificação dada ao agente identifica os requisitos aplicáveis pelo identificador (`REQ-001`); o resto da especificação é recomendado. Em AP2, especificação versionada e ligada ao PR; em AP3, também revista por uma pessoa antes da implementação |
| L2 | Sim | Como em L1, com os requisitos ligados às ameaças e aos testes (`REQ-006`) e nova análise de ameaças quando a especificação muda requisitos (`REQ-005`) |
| L3 | Sim | Como em L2 |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Planeamento | História entregue a um agente para implementação | Product Owner | Antes de a implementação começar |
| Revisão | Especificação pronta, em AP3 | Tech Lead | Antes de a implementação começar |

**Ligações úteis.** [Requisitos `REQ-*`](./addon/lista-requisitos-base#req) · [Anexo de automatismos, preparação do apetite](./addon/governanca-automatismos#apetite-preparacao) · [Um sprint com agentes (playbook)](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-sprint-com-agentes)

---

## ⚖️ Aplicação proporcional por nível de risco (L1–L2–L3) {#️-aplicação-proporcional-por-nível-de-risco-l1l2l3}

| Prática                    | L1 (baixo risco)               | L2 (médio risco)                          | L3 (alto risco)                                      |
| -------------------------- | ------------------------------ | ----------------------------------------- | ---------------------------------------------------- |
| Catálogo de requisitos     | Subconjunto essencial          | Catálogo completo aplicável a L2          | Catálogo completo aplicável a L3 + reforços relevantes |
| Rastreabilidade (tags)     | Obrigatória nos requisitos aplicáveis | Obrigatória nos requisitos aplicáveis e nos cartões de segurança | Obrigatória em cartões técnicos e funcionais          |
| Exceções                   | Simplificado, com registo formal | Documentadas e aprovadas                  | Formalizadas com TTL curto e mitigação                |
| Validação de requisitos    | Revisão/validação básica        | Testes associados e evidência             | Testes + evidência + revisão independente             |
| Reavaliação por alterações | A pedido                        | A cada alteração crítica                   | Sempre que há mudança de exposição/arquitetura/controlo |
| SBOM e assinatura de artefactos (US-11) | SBOM básico; assinatura recomendada | SBOM completo; artefacto e SBOM assinados | SBOM completo e assinado; artefacto assinado |
| Validação automática de tags (US-12) | Não aplicável | Obrigatória | Obrigatória |
| Política e formação (US-13) | Formação básica de onboarding e awareness | Formação por perfil e onboarding estruturado | Trilhos completos com exercícios práticos |
| Revogação de artefacto comprometido (US-20) | Obrigatória | Obrigatória | Obrigatória |
| Avaliação da exposição criptográfica (US-22) | Obrigatória quando a condição do `ENC-010` se verifica | Idem | Idem, ligada ao teste de troca de algoritmo |
| Especificação para implementação por agente (US-23) | Em AP1, requisitos aplicáveis identificados pelo identificador (`REQ-001`), o resto recomendado; versionada e ligada ao PR em AP2; também revista por uma pessoa em AP3 | Idem + rastreabilidade a ameaças e testes | Idem |
| Ambiente de desenvolvimento governado (US-21) | Ferramentas aprovadas, atualizadas e extensões de fontes verificadas, incluindo servidores MCP e *skills*; assistentes de IA generativa aprovados recomendados | L1 + permissões de extensões e ambientes locais controlados; assistentes de IA generativa aprovados | Como L2 |

---

## 📄 Templates e artefactos esperados {#-templates-e-artefactos-esperados}

| Artefacto                       | Formato sugerido           | Onde guardar / referenciar            |
| ------------------------------- | -------------------------- | ------------------------------------- |
| Matriz de requisitos por risco  | Markdown / tabela          | `docs/` ou Wiki de produto            |
| Cartões com tags `SEC-*`        | Board / GitHub / Jira      | Backlog da equipa                     |
| Catálogo de requisitos do projeto | Markdown / ficheiros       | `docs/req/` (ou equivalente)          |
| Justificação de exceções        | Markdown / issue template  | `excecoes/` ou ferramenta GRC         |
| Relatórios de rastreabilidade   | Export de board / CSV      | Arquivo de auditoria                  |
| Planos de teste e evidências    | YAML / Markdown / CI logs  | Repositório QA e/ou CI/CD             |
