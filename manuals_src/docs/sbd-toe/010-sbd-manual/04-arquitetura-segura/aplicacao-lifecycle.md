---
id: aplicacao-lifecycle
title: Como Fazer
description: Integração das práticas de Arquitetura Segura ao longo do ciclo de desenvolvimento
tags: [tipo:aplicacao, ciclo-vida, arquitetura, requisitos, seguranca]
genia: us-format-normalization
---

# Aplicação de Arquitetura Segura no Ciclo de Vida

Este anexo prescreve **como aplicar sistematicamente as práticas de Arquitetura Segura definidas no Capítulo 4** ao longo do ciclo de desenvolvimento, garantindo **rastreabilidade**, **proporcionalidade ao risco (L1–L3)** e integração com requisitos e ameaças.

Inclui **modelos reutilizáveis de user stories**, ações por papel, artefactos esperados e quadros de aplicação por nível de criticidade.

---

## 🧭 Quando aplicar Arquitetura Segura {#-quando-aplicar-arquitetura-segura}

| Fase / Evento | Ação esperada | Quem participa | Artefacto principal |
|---|---|---|---|
| Início de projeto / épico | Definir princípios e baseline inicial | Arquitetos de Software, AppSec Engineer, DevOps/SRE | `principios-arquitetura.md` |
| Design de solução | Produzir ficha de solução com controlos e decisões | Arquitetos de Software, AppSec Engineer | `solution-architecture.md` |
| Grooming / Planeamento | Validar requisitos arquiteturais e planeamento de controlos | Developer, Arquitetos de Software, AppSec Engineer | `design-review.md` |
| Decisão arquitetural relevante | Registar ADR com alternativas, trade-offs e impacto | Arquitetos de Software, AppSec Engineer | `adr/ADR-XXXX.md` |
| Integrações / fronteiras de confiança | Rever trust boundaries, integrações e fluxos de dados (incl. observabilidade) | Arquitetos de Software, AppSec Engineer, Developer | `trust-boundaries.md` |
| Alteração arquitetural significativa | Atualizar baseline e invalidar/atualizar decisões afetadas | Developer, Arquitetos de Software, AppSec Engineer | `architecture-update.md` |
| Exceção arquitetural | Solicitar/avaliar/aprovar exceção com controlos compensatórios e *sunset* | Product Owner, AppSec Engineer, Arquitetos de Software | `excecao-arquitetura.md` |
| Triggers “arquitetura viva” | Reavaliar docs/ADR/TM quando ocorrerem eventos definidos | Arquitetos de Software, DevOps/SRE, AppSec Engineer | `arquitetura-triggers.md` |
| Release / Go-live | Gate arquitetural: verificar controlos e exceções | QA, AppSec Engineer, Arquitetos de Software | `checklist-arquitetura.md` |
| CI/CD pipeline | Validar automaticamente controlos arquiteturais automatizáveis (quando aplicável) | DevOps/SRE, AppSec Engineer | `ci-architecture-report.*` |

---

## 👥 Quem faz o quê {#-quem-faz-o-quê}

| Papel / Função | Responsabilidades-chave |
|---|---|
| Arquitetos de Software | Definir princípios, criar fichas de solução, manter baseline e ADR, rever designs e integrações |
| Developer | Implementar decisões arquiteturais e controlos especificados, sinalizar alterações significativas |
| QA | Garantir que requisitos arquiteturais e controlos estão refletidos em testes e evidência de release |
| AppSec Engineer | Definir/rever controlos, validar decisões e exceções, assegurar ligação a ameaças (Cap. 3) e requisitos (Cap. 2) |
| Product Owner | Priorizar investimento/mitigação, aprovar trade-offs de negócio e exceções com impacto em scope/prazos |
| DevOps/SRE | Integrar validações automatizáveis no pipeline, garantir evidência reprodutível, suportar “arquitetura viva” |

---

## 📝 User Stories reutilizáveis {#-user-stories-reutilizáveis}

> **Nota editorial:** cada user story inclui, de forma consistente, **História**, **BDD**, **Checklist**, **Artefactos & evidências**, **Proporcionalidade (L1–L3)**, **Integração no SDLC** e **Ligações úteis**.

---

### US-01 - Definição de princípios e baseline de arquitetura segura {#us-01---definição-de-princípios-e-baseline-de-arquitetura-segura}

**Contexto.**  
No arranque de um projeto (ou épico significativo), é obrigatório estabelecer **princípios** e uma **baseline inicial**, para orientar decisões e evitar deriva arquitetural.

:::userstory
**História.**  
Como **Arquitetos de Software**, quero definir e versionar princípios de arquitetura segura, para que todas as decisões técnicas sejam consistentes, rastreáveis e proporcionais ao risco.

**Critérios de aceitação (BDD).**
- **Dado** que um projeto inicia ou um épico estrutural é criado  
  **Quando** os princípios e a baseline inicial são documentados  
  **Então** os princípios ficam versionados, aprovados e referenciáveis por release

**Checklist.**
- [ ] `principios-arquitetura.md` criado e versionado
- [ ] Princípios incluem: isolamento, trust boundaries, minimização de exposição, gestão de dependências, observabilidade segura
- [ ] Aprovação registada (AppSec + Arquitetura)
- [ ] Ligação explícita ao nível de risco (L1–L3)
:::

**Artefactos & evidências.**
- `principios-arquitetura.md`
- Registo de aprovação (PR/issue)

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Baseline simplificada: zonas de confiança, exposição externa, fronteiras e diagrama versionado (ARC-001, ARC-002, ARC-008, ARC-010); princípios mínimos |
| L2 | Sim | Princípios completos e baseline formal |
| L3 | Sim | Princípios completos + revisão independente |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Início | Novo projeto / épico estrutural | Arquitetos de Software | Antes do design detalhado |

**Ligações úteis.**
- 🔗 [Cap. 2 - Requisitos de Segurança](/sbd-toe/sbd-manual/requisitos-seguranca/intro)
- 🔗 [Cap. 3 - Threat Modeling](/sbd-toe/sbd-manual/threat-modeling/intro)

---

### US-02 - Ficha de solução com controlos e rastreabilidade arquitetural {#us-02---ficha-de-solução-com-controlos-e-rastreabilidade-arquitetural}

**Contexto.**  
Durante o design, a solução deve ser descrita com **controlos arquiteturais explícitos**, minimização de exposição e ligação a requisitos/ameaças.

:::userstory
**História.**  
Como **Arquitetos de Software**, quero produzir uma ficha de arquitetura com controlos de segurança e rastreabilidade para requisitos arquiteturais, para garantir que a solução é segura e verificável antes da implementação.

**Critérios de aceitação (BDD).**
- **Dado** que o design está em definição  
  **Quando** a solução é documentada  
  **Então** a ficha inclui trust boundaries, exposição externa justificada, controlos arquiteturais e referências a requisitos e ameaças relevantes

**Checklist.**
- [ ] `solution-architecture.md` criado com template aprovado
- [ ] Trust boundaries e fluxos (incl. logs/métricas/telemetria) identificados; a telemetria é definida com a participação de DevOps / SRE (e de SecOps em L2/L3)
- [ ] Eventos de segurança emitidos pela solução referenciados ao catálogo de eventos críticos (Cap. 12, US-02)
- [ ] Exposição externa minimizada e justificada
- [ ] Controlos arquiteturais especificados (isolamento, segmentação, quotas, *timeouts*, *fallbacks*, segregação)
- [ ] Dependências externas identificadas e tratadas como decisões arquiteturais
- [ ] Rastreabilidade registada (requisitos arquiteturais ↔ decisões ↔ ameaças ↔ controlos)
- [ ] Diagrama de arquitetura versionado no repositório, com histórico, acessível às equipas relevantes e revisto pelo menos anualmente ou por release significativo (ARC-010)
- [ ] Aprovação registada (AppSec + Arquitetura)
:::

**Artefactos & evidências.**
- `solution-architecture.md`
- `controlos-arquitetura.md` (opcional, se necessário para detalhe)
- Registo de aprovação (PR/issue)

> **Referência:** O catálogo de eventos críticos é definido e aprovado na [US-02 do Cap. 12](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-02---definição-de-eventos-e-métricas-críticas). A ficha de solução continua a ser produzida pelos Arquitetos de Software e aprovada pelo AppSec Engineer (Política 09 §13).

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Ficha simplificada: zonas de confiança, exposição externa justificada, isolamento de domínios sensíveis e controlos nas fronteiras |
| L2 | Sim | Ficha detalhada + rastreabilidade mínima |
| L3 | Sim | Ficha completa + revisão independente + evidência reforçada |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Design | Definição de solução | Arquitetos de Software + AppSec Engineer | Antes da implementação |

**Ligações úteis.**
- 🔗 [Catálogo de requisitos arquiteturais (ARC-*)](./addon/catalogo-requisitos-arquitetura)
- 🔗 [Diagramas/modelos de referência](./addon/diagramas-referencia)

---

### US-03 - Revisão formal do design arquitetural {#us-03---revisão-formal-do-design-arquitetural}

**Contexto.**  
Antes de implementar, o design deve ser revisto quanto a conformidade com princípios, requisitos e mitigação de ameaças.

:::userstory
**História.**  
Como **AppSec Engineer**, quero rever formalmente o design arquitetural, para garantir que os controlos necessários estão especificados e que as decisões são defensáveis e rastreáveis.

**Critérios de aceitação (BDD).**
- **Dado** que existe uma ficha de solução candidata  
  **Quando** a revisão é executada  
  **Então** o design é aprovado, ou é devolvido com ações corretivas rastreáveis

**Checklist.**
- [ ] Revisão registada (checklist + comentários)
- [ ] Desvios e ações corretivas registados em backlog
- [ ] Aprovação ou rejeição documentada e versionada
:::

**Artefactos & evidências.**
- `design-review.md`
- Registo de aprovação/rejeição (PR/issue)

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Não | Opcional: revisão simplificada |
| L2 | Sim | Revisão formal |
| L3 | Sim | Revisão formal + segregação de funções (revisão independente) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Planeamento | Design pronto para implementação | AppSec Engineer | Antes da implementação |

**Ligações úteis.**
- 🔗 [Cap. 3 - Threat Modeling](/sbd-toe/sbd-manual/threat-modeling/intro)

---

### US-04 - Gestão de decisões arquiteturais (ADR) {#us-04---gestão-de-decisões-arquiteturais-adr}

**Contexto.**  
Decisões de arquitetura críticas devem ser documentadas com alternativas e trade-offs, para preservar rastreabilidade e permitir revisão/invalidação.

:::userstory
**História.**  
Como **Arquitetos de Software**, quero registar decisões arquiteturais (ADR) com alternativas e impacto em segurança, para que a baseline seja auditável e evolutiva.

**Critérios de aceitação (BDD).**
- **Dado** que é tomada uma decisão arquitetural relevante  
  **Quando** é criada uma ADR com o template aprovado  
  **Então** ficam registados contexto, alternativas, decisão, trade-offs, impacto e revisão por AppSec

**Checklist.**
- [ ] ADR criada em `adr/ADR-XXXX.md`
- [ ] Alternativas consideradas e trade-offs documentados
- [ ] Impacto em segurança e risco explicitado (incl. L1–L3 quando aplicável)
- [ ] Ligação a requisitos arquiteturais e ameaças relevantes
- [ ] Aprovação registada
:::

**Artefactos & evidências.**
- `adr/ADR-XXXX.md`
- Registo de aprovação (PR/issue)

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Não | Opcional: apenas ADR de alto impacto |
| L2 | Sim | ADR para decisões significativas |
| L3 | Sim | ADR para todas as decisões relevantes + revisão independente |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Design | Decisão arquitetural relevante | Arquitetos de Software | Antes da implementação |

**Ligações úteis.**
- 🔗 [Decisão e evidência arquitetural (addon)](./addon/decisao-evidencia-arquitetural)

---

### US-05 - Revisão de fronteiras de confiança e integrações {#us-05---revisão-de-fronteiras-de-confiança-e-integrações}

**Contexto.**  
Integrações internas e com terceiros exigem revisão explícita de fronteiras de confiança e fluxos de dados (incluindo fluxos implícitos).

:::userstory
**História.**  
Como **Arquitetos de Software + AppSec Engineer**, quero rever trust boundaries e integrações, para validar autenticação, autorização, encriptação, isolamento e exposição de dados.

**Critérios de aceitação (BDD).**
- **Dado** que existe uma integração nova ou alterada  
  **Quando** as trust boundaries e os controlos são avaliados  
  **Então** as decisões, os riscos residuais e os controlos mitigadores ficam documentados, com rastreabilidade

**Checklist.**
- [ ] Inventário de integrações atualizado
- [ ] Trust boundaries e fluxos (incl. logs/métricas/telemetria) documentados; a telemetria é revista com a participação de DevOps / SRE (e de SecOps em L2/L3)
- [ ] Controlos por integração definidos (AuthN/AuthZ/TLS/segregação/minimização)
- [ ] Regras de filtragem de rede que protegem a aplicação (*security groups*, *network policies*, regras de firewall e de WAF) definidas como código, cada uma justificada, com dono e aprovada; criação, alteração e remoção registadas (ARC-006; a firewall da rede da organização fica fora do âmbito)
- [ ] Regras de filtragem revistas anualmente em L1 e L2 e semestralmente em L3, com remoção das obsoletas (ARC-006)
- [ ] Risco residual e exceções (se existirem) formalizados
:::

**Artefactos & evidências.**
- `trust-boundaries.md`
- `integration-review.md`
- ADR (quando aplicável)

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Todas as fronteiras de confiança identificadas, com controlos explícitos em cada uma; revisão aprofundada focada nas integrações críticas |
| L2 | Sim | Âmbito completo |
| L3 | Sim | Âmbito completo + validações reforçadas (conforme risco) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Design / Alteração | Nova integração / alteração | Arquitetos de Software + AppSec Engineer | Antes da implementação |
| Contínuo | Revisão periódica das regras de filtragem de rede | DevOps/SRE + Arquitetos de Software | Anual (L1, L2); semestral (L3) (ARC-006) |

**Ligações úteis.**
- 🔗 [Riscos de processo na arquitetura (addon)](./addon/riscos-processo-arquitetura)

---

### US-06 - Atualização da baseline após alteração arquitetural significativa {#us-06---atualização-da-baseline-após-alteração-arquitetural-significativa}

**Contexto.**  
Alterações arquiteturais significativas invalidam decisões anteriores e exigem atualização da baseline e (quando aplicável) reavaliação de ameaças/requisitos.

:::userstory
**História.**  
Como **Developer**, quero atualizar a baseline arquitetural quando ocorrem alterações significativas, para manter coerência entre o sistema real e a evidência arquitetural aprovada.

**Critérios de aceitação (BDD).**
- **Dado** que ocorre uma alteração arquitetural significativa  
  **Quando** a documentação e as decisões afetadas são atualizadas  
  **Então** a baseline fica consistente, e as revisões necessárias são desencadeadas

**Checklist.**
- [ ] Alteração classificada como “significativa” segundo critérios do capítulo
- [ ] `architecture-update.md` atualizado e versionado
- [ ] ADR impactadas atualizadas (ou invalidadas e substituídas)
- [ ] Revisão AppSec acionada quando aplicável
- [ ] (Se aplicável) revisão de ameaças e requisitos associada
:::

**Artefactos & evidências.**
- `architecture-update.md`
- ADR atualizadas
- Registo de revisão (PR/issue)

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Obrigatório apenas o diagrama de arquitetura atualizado (ARC-010); o resto é recomendado, nas alterações estruturais relevantes |
| L2 | Sim | Todas as alterações significativas |
| L3 | Sim | Todas + revisão independente quando aplicável |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Desenvolvimento | Alteração significativa | Developer + Arquitetos de Software | No mesmo sprint |

**Ligações úteis.**
- 🔗 [Cap. 3 - Threat Modeling](/sbd-toe/sbd-manual/threat-modeling/intro)

---

### US-07 - Validação arquitetural automatizável no CI/CD (quando aplicável) {#us-07---validação-arquitetural-automatizável-no-cicd-quando-aplicável}

**Contexto.**  
Determinados controlos arquiteturais podem ser validados de forma automatizada (ou semi-automatizada). O objetivo é **produzir evidência reprodutível**, não “substituir” revisão humana.

:::userstory
**História.**  
Como **DevOps/SRE + AppSec Engineer**, quero integrar validações automatizáveis de controlos arquiteturais no pipeline, para detetar desconformidades cedo e gerar evidência auditável.

**Critérios de aceitação (BDD).**
- **Dado** que ocorre uma alteração com impacto em arquitetura, configuração ou infraestrutura  
  **Quando** o pipeline executa  
  **Então** são produzidos resultados determinísticos (pass/fail quando aplicável) e artefactos de evidência versionados

**Checklist.**
- [ ] Critérios de quando executar a validação definidos (paths/labels/condições)
- [ ] Verificações automatizáveis implementadas (ex.: políticas, configurações, invariantes arquiteturais, requisitos verificáveis)
- [ ] Evidência produzida como artefacto (`ci-architecture-report.*`)
- [ ] Regras por risco definidas: em L2, gate não bloqueante, com alerta e obrigação de revisão; em L3, gate bloqueante para falhas de severidade elevada e acima
- [ ] SLA de remediação definido e rastreável
:::

**Artefactos & evidências.**
- Configuração de pipeline (`ci-pipeline.*`)
- `ci-architecture-report.*` (relatórios, logs, artefactos)
- Registos de bloqueio e remediação (PR/issue)

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Não | Opcional: alertas e evidência básica |
| L2 | Sim | Evidência formal; gate não bloqueante, com alerta e obrigação de revisão das desconformidades |
| L3 | Sim | Evidência completa; gate bloqueante com regras reforçadas + auditoria centralizada |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI/CD | Alteração com impacto | DevOps/SRE + AppSec Engineer | Em cada build relevante |

**Ligações úteis.**
- 🔗 [Cap. 7 - CI/CD Seguro](/sbd-toe/sbd-manual/cicd-seguro/intro)

---

### US-08 - Avaliação de impacto no negócio e priorização de trade-offs {#us-08---avaliação-de-impacto-no-negócio-e-priorização-de-trade-offs}

**Contexto.**  
Decisões arquiteturais implicam trade-offs com impacto no negócio. A priorização deve ser explícita e rastreável.

:::userstory
**História.**  
Como **Product Owner**, quero avaliar impacto no negócio de requisitos e decisões arquiteturais, para priorizar mitigação e aceitar trade-offs de forma consciente e auditável.

**Critérios de aceitação (BDD).**
- **Dado** que existem requisitos/decisões com impacto em custo/prazo/UX  
  **Quando** o impacto é avaliado e priorizado  
  **Então** a decisão fica documentada e ligada ao backlog e às decisões técnicas

**Checklist.**
- [ ] Impacto avaliado e registado (custo/prazo/risco)
- [ ] Priorização refletida no backlog
- [ ] Trade-off documentado e aprovado quando necessário
:::

**Artefactos & evidências.**
- `impacto-arquitetura.md` (ou registo equivalente)
- Backlog/epics com ligação a ADR/requisitos

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Não | Opcional: apenas impactos críticos |
| L2 | Sim | Avaliação formal |
| L3 | Sim | Avaliação formal + validação executiva quando aplicável |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Planeamento | Requisitos/decisões definidas | Product Owner | Antes da priorização de sprint |

**Ligações úteis.**
- 🔗 [Cap. 1 - Classificação / risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)

---

### US-09 - Sincronização Threat Modeling ↔ Arquitetura {#us-09---sincronização-threat-modeling--arquitetura}

**Contexto.**  
Decisões de arquitetura devem refletir ameaças priorizadas e, em sentido inverso, alterações arquiteturais exigem atualização do modelo de ameaças quando aplicável.

:::userstory
**História.**  
Como **Arquitetos de Software + AppSec Engineer**, quero sincronizar arquitetura e threat modeling, para garantir que controlos arquiteturais cobrem as ameaças priorizadas e que a rastreabilidade permanece válida.

**Critérios de aceitação (BDD).**
- **Dado** que existe decisão ou alteração arquitetural significativa  
  **Quando** se verifica o impacto no modelo de ameaças  
  **Então** os artefactos necessários são atualizados e mantém-se a rastreabilidade decisão ↔ ameaça ↔ controlo ↔ requisito

**Checklist.**
- [ ] Impacto da alteração avaliado
- [ ] Modelo de ameaças atualizado quando aplicável
- [ ] Ficha de solução e ADR alinhadas
- [ ] Evidência de cobertura atualizada
:::

**Artefactos & evidências.**
- `solution-architecture.md`
- Artefacto de threat model (conforme Cap. 3)
- Registo de atualização (PR/issue)

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado | Modelo simplificado quando aplicável (Políticas 08 §11 e 09 §2) |
| L2 | Sim | Modelo completo |
| L3 | Sim | Modelo detalhado + revisão independente quando aplicável |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Design / Alteração | Decisão/alteração significativa | Arquitetos de Software + AppSec Engineer | Antes do release |

**Ligações úteis.**
- 🔗 [Cap. 3 - Threat Modeling](/sbd-toe/sbd-manual/threat-modeling/intro)

---

### US-10 - Gestão de exceções arquiteturais com controlos compensatórios {#us-10---gestão-de-exceções-arquiteturais-com-controlos-compensatórios}

**Contexto.**  
Quando um requisito/controlo arquitetural não pode ser aplicado, é necessária exceção formal com controlos compensatórios, *owner* e *sunset*.

:::userstory
**História.**  
Como **Product Owner + AppSec Engineer**, quero gerir exceções arquiteturais com aprovação e controlos compensatórios, para equilibrar risco e entrega mantendo auditabilidade.

**Critérios de aceitação (BDD).**
- **Dado** que é solicitada uma exceção arquitetural  
  **Quando** o impacto, as compensações e o prazo são avaliados  
  **Então** a exceção é aprovada/rejeitada, com evidência, *owner* e data de revisão (*sunset*)

**Checklist.**
- [ ] Pedido de exceção documentado
- [ ] Impacto e risco residual avaliados
- [ ] Controlos compensatórios definidos e verificáveis
- [ ] *Owner* do risco definido
- [ ] *Sunset* e revisão agendada
- [ ] Aprovação registada e versionada
:::

**Artefactos & evidências.**
- `excecao-arquitetura.md`
- Registo de aprovação (PR/issue)
- Evidência de compensações (tests/configs)

**Exceção neste domínio.**
| Campo | Neste domínio |
|---|---|
| Gatilho | Requisito `ARC-001`…`ARC-015` que a arquitetura não cumpre (migração faseada, componente herdado, decisão de negócio) |
| Mecanismo técnico | ADR com a decisão, as condições de reversão e o ID da exceção; a exceção aparece na matriz de rastreabilidade de arquitetura |
| Mitigação compensatória típica | Segmentação, controlos noutra camada, monitorização reforçada do fluxo afetado |
| Evidência | `excecao-arquitetura.md`, ADR, testes ou configurações que provam a compensação |
| Regras | Alçada (§6), TTL e alerta (§7) e reavaliação (§8) da [Política 05](/sbd-toe/assets/policies/policy-gestao-excecoes); processo em [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco). Critical não é aceitável em L3. |

Especificidades: [Exceções de arquitetura](/sbd-toe/sbd-manual/arquitetura-segura/addon/excecoes).

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Processo simplificado |
| L2 | Sim | Processo formal |
| L3 | Sim | Governação reforçada + auditoria |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Design / Release | Impossibilidade de cumprir controlo | Product Owner + AppSec Engineer (pedido e avaliação); aprovação pela alçada da Política 05 §6 | Antes do go-live |

**Ligações úteis.**
- 🔗 [Exceções de arquitetura](/sbd-toe/sbd-manual/arquitetura-segura/addon/excecoes)
- 🔗 [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco)

---

### US-11 - Triggers de “arquitetura viva” e disciplina de revisão {#us-11---triggers-de-arquitetura-viva-e-disciplina-de-revisão}

**Contexto.**  
A arquitetura deve ser tratada como baseline viva. Existem eventos que obrigam a revisão e sincronização de evidência.

:::userstory
**História.**  
Como **Arquitetos de Software + DevOps/SRE**, quero manter uma lista de triggers que despoletam revisão de arquitetura, para garantir que a baseline, ADR e evidências permanecem válidas ao longo do tempo.

**Critérios de aceitação (BDD).**
- **Dado** que ocorre um trigger definido (ex.: nova integração, alteração de dados sensíveis, mudança de fronteira de confiança, mudança estrutural de infraestrutura/pipeline)  
  **Quando** a revisão associada é executada  
  **Então** a baseline, as ADR afetadas e a evidência necessária são atualizadas, com registo verificável

**Checklist.**
- [ ] `arquitetura-triggers.md` publicado e versionado
- [ ] Triggers definidos com ações mínimas por trigger
- [ ] Execução do trigger gera evidência (PR/issue/ata)
- [ ] Rastreabilidade mantida (decisão ↔ evidência)
:::

**Artefactos & evidências.**
- `arquitetura-triggers.md`
- Registos de execução (PR/issue)
- ADR/baseline atualizadas quando aplicável

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado | Subconjunto mínimo de triggers; o diagrama mantém-se atualizado nas alterações estruturais (ARC-010, US-06) |
| L2 | Sim | Conjunto completo |
| L3 | Sim | Conjunto completo + deteção/alertas quando viável |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Contínuo | Trigger arquitetural | Arquitetos de Software + DevOps/SRE | Dentro do sprint corrente (ou SLA definido) |

**Ligações úteis.**
- 🔗 [Validação arquitetural](./addon/validacao-arquitetural)
- 🔗 [`ARC-009` e `ARC-010` no catálogo](./addon/catalogo-requisitos-arquitetura)

---

### US-12 - Gate arquitetural antes do Go-live {#us-12---gate-arquitetural-antes-do-go-live}

**Contexto.**  
Antes de produção, deve existir um **gate arquitetural** que confirme: controlos implementados, decisões válidas e exceções tratadas.

:::userstory
**História.**  
Como **QA + AppSec Engineer + Arquitetos de Software**, quero executar um gate arquitetural antes do go-live, para garantir que a arquitetura implementada corresponde à baseline aprovada e que controlos/exceções estão verificados.

**Critérios de aceitação (BDD).**
- **Dado** que a aplicação está pronta para release  
  **Quando** se executa a checklist de validação arquitetural  
  **Então** a conformidade é confirmada, ou o go-live é bloqueado com desvios rastreáveis

**Checklist.**
- [ ] `checklist-arquitetura.md` preenchido e versionado
- [ ] Controlos críticos verificados com evidência
- [ ] Exceções confirmadas com compensações e *sunset*
- [ ] Desvios registados e aceites formalmente quando aplicável
- [ ] Aprovação final registada
:::

**Artefactos & evidências.**
- `checklist-arquitetura.md`
- Evidência de verificação (tests/configs/logs)
- Registo de aprovação (PR/issue)

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Não | Opcional: checklist simplificada |
| L2 | Sim | Checklist formal |
| L3 | Sim | Checklist completa + revisão independente quando aplicável |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Release / Go-live | Preparação de release | QA + AppSec + Arquitetura | Antes da entrada em produção |

**Ligações úteis.**
- 🔗 [Critérios e evidência arquitetural (addon)](./addon/decisao-evidencia-arquitetural)

---

### US-13 - Catálogo de padrões de arquitetura segura (reutilização governada) {#us-13---catálogo-de-padrões-de-arquitetura-segura-reutilização-governada}

**Contexto.**  
Padrões aprovados reduzem variação e risco de omissão. A reutilização deve ser governada e versionada.

:::userstory
**História.**  
Como **Arquitetos de Software**, quero manter um catálogo versionado de padrões de arquitetura segura, para que novos projetos reutilizem designs aprovados com requisitos, ameaças mitigadas e checklist de implementação.

**Critérios de aceitação (BDD).**
- **Dado** que um novo projeto inicia  
  **Quando** se seleciona um padrão do catálogo  
  **Então** o padrão fornece baseline, requisitos aplicáveis, ameaças cobertas e checklist verificável

**Checklist.**
- [ ] Catálogo publicado e versionado
- [ ] Padrões têm: diagrama, decisões chave, requisitos aplicáveis, ameaças mitigadas, checklist
- [ ] Aprovação formal (Arquitetura + AppSec)
- [ ] Histórico de alterações (changelog)
:::

**Artefactos & evidências.**
- `modelos-referencia.md`
- `padroes-checklist.md` (se necessário)
- Registos de aprovação

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Não | Opcional: catálogo reduzido |
| L2 | Sim | Catálogo formal com padrões principais |
| L3 | Sim | Catálogo completo e evolução contínua |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Design | Novo projeto / alteração estrutural | Arquitetos de Software + AppSec Engineer | Antes da ficha de solução |

**Ligações úteis.**
- 🔗 [Diagramas/modelos](./addon/diagramas-referencia)
- 🔗 Padrão [Ponto de troca criptográfico](./recomendacoes-avancadas#ponto-de-troca-criptografico): candidato natural ao catálogo, com diagrama, requisitos aplicáveis, anti-padrões e verificação

---

### US-14 - Revisão formal de arquitetura para L3 (governação reforçada) {#us-14---revisão-formal-de-arquitetura-para-l3-governação-reforçada}

**Contexto.**  
Aplicações L3 exigem validação formal reforçada (incluindo segregação de funções e decisão auditável).

:::userstory
**História.**  
Como **Gestão Executiva/CISO + Arquitetos de Software**, quero estabelecer um processo formal de aprovação de arquitetura para L3, para garantir que riscos estruturais são identificados, mitigados e aceites de forma auditável antes do go-live.

**Critérios de aceitação (BDD).**
- **Dado** que uma aplicação L3 está pronta para aprovação  
  **Quando** é submetida a revisão formal reforçada  
  **Então** existe parecer registado (aprovar, aprovar com exceções, rejeitar) com ações e prazos

**Checklist.**
- [ ] Processo e participantes definidos (responsabilidades explícitas)
- [ ] Documentação submetida (baseline, ADR, integrações, exceções, evidência)
- [ ] Revisão concluída com parecer formal
- [ ] Desvios geram plano de remediação ou exceção com compensações
- [ ] Decisão arquivada e referenciável por release
:::

**Artefactos & evidências.**
- `governance-checklist-l3.md` (ou equivalente)
- Parecer formal registado
- Plano de remediação / exceções aprovadas

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Não | - |
| L2 | Recomendado | Revisão *peer* reforçada |
| L3 | Sim | Processo formal e auditável |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Release / Go-live | Release L3 | Gestão/CISO + Revisores definidos | SLA interno (ex.: ≥ 2 semanas antes) |

**Ligações úteis.**
- 🔗 [Cap. 14 - Governação](/sbd-toe/sbd-manual/governanca-contratacao/intro)

---

### US-15 - Identificação e governação de componentes não determinísticos {#us-15---identificação-e-governação-de-componentes-não-determinísticos}

**Contexto.**  
Arquiteturas modernas podem incluir componentes cujo comportamento **não é estritamente determinístico** (ex.: motores de decisão probabilísticos, scoring heurístico, modelos estatísticos ou componentes de inferência). Estes componentes introduzem desafios específicos em termos de segurança, auditoria, explicabilidade e controlo operacional, que devem ser explicitamente tratados ao nível da arquitetura.

:::userstory
**História.**  
Como **Arquitetos de Software + AppSec Engineer**, quero identificar e governar componentes arquiteturais não determinísticos, documentando o seu impacto em segurança, auditoria e controlo, para garantir que a arquitetura permanece rastreável, governável e proporcional ao risco.

**Critérios de aceitação (BDD).**
- **Dado** que a solução inclui um componente cujo comportamento não é totalmente determinístico  
  **Quando** a arquitetura é desenhada ou revista  
  **Então** o componente é explicitamente identificado e classificado  
- **E** o impacto em segurança, auditoria e controlo é documentado  
- **E** são definidos controlos arquiteturais adequados (isolamento, supervisão, *fallback*, logging)  
- **E** existe rastreabilidade entre o componente, ameaças relevantes e requisitos de arquitectura aplicáveis

**Checklist.**
- [ ] Componentes não determinísticos identificados na ficha de arquitetura
- [ ] Tipo de não determinismo classificado (ex.: probabilístico, heurístico, inferencial)
- [ ] Impacto analisado em:
  - [ ] Segurança (abuso, *bypass*, comportamento inesperado)
  - [ ] Auditoria e explicabilidade
  - [ ] Controlo operacional e mecanismos de *fallback*
- [ ] Fronteiras de confiança e isolamento revistos (quando aplicável)
- [ ] Logging e evidência definidos para decisões relevantes
- [ ] Rastreabilidade documentada (componente ↔ ameaça ↔ controlo ↔ requisito de arquitectura)
- [ ] Evidência arquivada em repositório de arquitetura
:::

**Artefactos & evidências.**
- Atualização da `solution-architecture.md`
- Documentação de decisão/evidência arquitetural (ex.: `decision-evidence.md`)
- Atualização do modelo de ameaças (quando aplicável)

> **Nota de IA:** Esta história aplica-se também a componentes de IA: modelos preditivos, RAG e LLMs em interface. Nestes componentes a superfície de ataque é o próprio modelo e os seus dados: prompt injection direta e indireta (LLM01-2025), training data poisoning, model theft e ausência de proveniência de modelos e datasets. A prática é a mesma identificação e governação desta história, com os mesmos níveis; a 04-US-18 especializa-a para a IA não-agentic e a 04-US-16 para agentes que executam ações.

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Não | Opcional: identificação simples e nota de impacto |
| L2 | Sim | Identificação formal e controlos definidos |
| L3 | Sim | Governação completa, isolamento explícito e validação independente |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Design / Revisão | Introdução ou alteração de componente não determinístico | Arquitetos de Software + AppSec Engineer | Antes da aprovação do design |

**Ligações úteis.**
- 🔗 [Cap. 3 - Threat Modeling](/sbd-toe/sbd-manual/threat-modeling/intro)
- 🔗 [Catálogo de requisitos de arquitetura (`ARC-014`)](./addon/catalogo-requisitos-arquitetura#arc-014)

---

### US-16 - Revisão de arquitectura para agente AI em A2+ {#us-16}

**Contexto.**
A US-15 cobre *componentes não determinísticos* em geral (modelos preditivos, RAG, LLMs em interface). Quando o componente é um **agente autónomo** que executa acções com efeito real em sistemas externos via *tool-use* — e opera em nível A2 ou superior — exige-se uma camada adicional de validação arquitectónica: confirmar que a arquitectura cumpre [`ARC-015`](./addon/catalogo-requisitos-arquitetura#arc-015) antes da activação, para que falhas estruturais não fiquem apenas detectadas no incidente.

:::userstory
**História.**
Como **Arquitetos de Software** e **AppSec Engineer**, quero validar que a arquitectura do sistema cumpre integralmente [`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015) (identidade dedicada, *least privilege* per-tool, *intent declaration*, aprovação humana *out-of-band*, *kill-switch* exercitado, audit completo por *tool invocation*) **antes** de aprovar a operação de um agente AI em A2 ou superior, para evitar que problemas estruturais sejam descobertos só quando já tiveram efeito em produção.

**Critérios de aceitação (BDD).**
- **Dado** que um agente AI vai operar em A2+
  **Quando** se executa a revisão de arquitectura prévia à activação do *mandate*
  **Então** existe checklist [`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015) preenchida, com evidência de cada item, ligada ao `mandate_ref`
- **Dado** que um item da checklist falha
  **Quando** a revisão é concluída
  **Então** o agente **não** opera no nível pedido; opera-se em nível inferior até o item estar resolvido (descida é sempre legítima; subida exige nova revisão)
- **Dado** que o *kill-switch* nunca foi exercitado nesta arquitectura
  **Quando** se pretende activar A3 ou A4
  **Então** o exercício é executado em sandbox/staging com cronómetro e *log* arquivado antes da activação

**Checklist.**
- [ ] **Identidade dedicada** — agente tem *workload identity* efémera (OIDC) por ambiente; sem reuso de credenciais humanas; TTL ≤ 1h
- [ ] **Scope mínimo per-tool** — cada *tool* na *allowlist* com argumentos limitados ao necessário; etiquetada `read`/`write`/`destructive`/`external`
- [ ] **Intent declaration** — mecanismo ([`REQ-AGN-004`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) emite *intent event* estruturado antes de cada *tool call* destrutivo, com schema mínimo: `agent_id`, `mandate_ref`, `tool`, `args`, `intent`, `expected_outcome`, `risk_self_assessment`
- [ ] **Aprovação out-of-band** — canal independente do canal do agente (aprovação numa ferramenta de mensagens com 2FA, revisão no repositório, webhook assinado, notificação *push*); ataques de *prompt injection* no canal principal não conseguem aprovar; em A3 e A4, a aprovação por acção é substituída como na [Política 16 §11.2](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#112-regras-operacionais-para-a2)
- [ ] **Kill-switch operacional** — revogação de credenciais + terminação de *runtime* + isolamento de *namespace* + alerta on-call; exercitado em sandbox/staging com cadência registada (trimestral A3; mensal A4)
- [ ] **Audit completo per-tool** — *event* estruturado com `timestamp`, `agent_id`, `session_id`, `mandate_ref`, `autonomy_level`, `tool`, `tool_version`, `args` (PII e segredos redactados), `intent_event_ref`, `outcome`, `external_effect`; integrado com observabilidade do Cap. 12
- [ ] *Threat model* do agente (US-11 do Cap. 03) referenciado e *mitigations* mapeadas a este checklist

:::

**Artefactos & evidências.**
- `arc-015-review.md` — checklist preenchida com referência a `mandate_ref` e `threat_model_ref`
- *Log* de exercício de *kill-switch* (data inicial + cadência registada)
- Diagrama de arquitectura agentic versionado (DFD com cinco participantes — humano · cliente · modelo · *tool runtime* · sistema externo — e quatro fronteiras)
- Configuração da *workload identity* (referência IaC) e evidência de TTL ≤ 1h
- Exemplo redactado de *intent event* + *tool invocation audit event* (uma sessão real)

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado | Em L1, um agente A2+ não opera em produção, salvo apetite AP2 ou AP3 declarado com a preparação; nesse caso a revisão é obrigatória, e o *kill-switch* também ([invariante 3](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-invariantes)). Revisão simplificada; checklist [`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015) essencial; *kill-switch* exercitado anualmente, recomendado fora de produção. A4 não é permitido em L1 |
| L2 | Sim | Para agentes A2+: checklist [`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015) completa; *kill-switch* exercitado trimestralmente (A3) |
| L3 | Sim | Para agentes A2+: checklist [`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015) completa; A3/A4 com revisão independente do AppSec Engineer; A4 com assinatura formal do `CISO` no *mandate*; *kill-switch* exercitado mensalmente (A4) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Design / Revisão | Activação de agente em A2+ | Arquitetos de Software + AppSec Engineer | Antes da activação do *mandate* |
| Subida de nível | Promoção A2→A3 ou A3→A4 | AppSec Engineer (+ GRC / Compliance em A3; + CISO em A4) | Antes da nova activação |
| Revisão periódica | `review_cadence` do *mandate* | AppSec Engineer | Conforme cadência (anual A2; semestral A3; trimestral A4) |

> **Referência:** Num agente, a autorização de uma ação irreversível segue o nível de autonomia do *mandate*, e não os níveis L1–L3 da [11-US-16](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-16---separação-entre-ação-automática-e-autorização-irreversível): por ação destrutiva em A2, pós-facto e dentro do *scope* acordado em A3, e pelo *mandate* em A4 ([níveis A0–A4](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#niveis-autonomia)). O princípio de separar a ação automática da autorização humana registada é o mesmo da 11-US-16, da [07-US-18](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-18---não-repúdio-e-ownership-de-promoções-ações-irreversíveis) e da [12-US-18](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-18---governação-de-automação-soar-e-kill-switch-de-alertas). O nível de autonomia rege as ações do agente dentro do *mandate*; não substitui as aprovações de release e de deploy em produção das Políticas 26 §4.1 e 25 §4: um agente não aprova o *go* nem o *deploy* em produção.

**Ligações úteis.**
- 🔗 [`ARC-015` — agente como *principal* isolado](./addon/catalogo-requisitos-arquitetura#arc-015)
- 🔗 [Padrões arquitectónicos para agentes (recomendações avançadas)](./recomendacoes-avancadas#agentes-principals)
- 🔗 [Catálogo `REQ-AGN-*` (Cap. 02)](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)
- 🔗 [Playbook agentic de Threat Modeling (Cap. 03)](/sbd-toe/sbd-manual/threat-modeling/addon/metodologias-e-ferramentas#playbook-agentic)
- 🔗 [Política 38 — Mandates de Agentes AI](/sbd-toe/assets/policies/policy-mandates-agentes)

---

### US-17 - Segmentação de ambientes e validação de topologia como código (L3) {#us-17---segmentação-de-ambientes-e-validação-de-topologia-como-código-l3}

Em L3 a separação entre `dev`, `staging` e `prod` deixa de ser convenção e passa a ser invariante verificável no pipeline.  

**Contexto.** A `ARC-011` exige segregação de rede, permissões e identidade entre ambientes; a `ARC-013` exige que a topologia seja validada automaticamente em CI/CD, com bloqueio de promoção em falha. Sem operacionalização, a segmentação fica como intenção em diagrama — sem garantia de que o estado real dos ambientes a respeita, nem deteção de *drift* quando alguém reutiliza credenciais ou abre *peering* indevido entre `staging` e `prod`. A US-07 cobre validação automatizável genérica; esta US prescreve a verificação específica da segmentação e da topologia como código para aplicações de risco elevado.  

:::userstory
**História.**   
Como **DevOps/SRE** e **AppSec Engineer**, quero validar automaticamente, em CI/CD, a segregação de rede, permissões e identidade entre `dev`/`staging`/`prod` e a conformidade da topologia com o baseline aprovado, para que uma promoção que viole a segmentação seja bloqueada antes de chegar a produção.  

**Critérios de aceitação (BDD).**  
- **Dado** que uma aplicação L3 possui ambientes `dev`, `staging` e `prod`  
  **Quando** o pipeline executa a validação de topologia  
  **Então** é produzido um output verificável que confirma segregação de rede, permissões e identidade entre ambientes (sem credenciais *cross-env*), com logs de execução arquivados  
- **Dado** que uma alteração introduz *peering*, partilha de identidade ou exposição entre ambientes não previstos no baseline  
  **Quando** a validação corre na promoção  
  **Então** a promoção é bloqueada e o desvio é registado para remediação ou exceção formal  

**Checklist.**  
- [ ] Segregação de rede entre `dev`/`staging`/`prod` evidenciada (VLANs, *namespaces*, *peering policies*)  
- [ ] Segregação de identidade e permissões evidenciada (IAM/*service accounts* distintas, sem credenciais *cross-env*)  
- [ ] Job de CI valida topologia como código (ex.: diagramas-como-código, Cartography, verificação `checkov`/Terraform) com logs disponíveis  
- [ ] Falha de validação bloqueia a promoção; desvio gera registo de remediação ou exceção aprovada  

:::

**Artefactos & evidências.** Configuração do job de validação de topologia (`ci-pipeline.*`); `ci-architecture-report.*` com output de segregação e topologia; evidência IaC de segregação de rede/identidade; registo de bloqueio/remediação (PR/issue).  

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Não | - |
| L2 | Recomendado | Segregação documentada de ambientes |
| L3 | Sim | Segregação de rede/permissões/identidade verificável + validação de topologia como código em CI/CD com bloqueio de promoção (`ARC-011`, `ARC-013`) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| CI/CD | Promoção entre ambientes (L3) | DevOps/SRE + AppSec Engineer | Em cada promoção; bloqueio imediato em falha |

**Ligações úteis.** [Catálogo de requisitos arquiteturais (ARC-011, ARC-013)](./addon/catalogo-requisitos-arquitetura) · [Cap. 7 - CI/CD Seguro](/sbd-toe/sbd-manual/cicd-seguro/intro)

---

### US-18 - Padrões arquitetónicos para sistemas AI/ML não-agentic {#us-18---padrões-arquitetónicos-para-sistemas-aiml-não-agentic}

Sistemas que integram LLMs, modelos preditivos ou RAG sem *tool-use* exigem trust boundaries e controlos próprios, distintos do caso agentic.  

**Contexto.** A US-15 trata componentes não determinísticos em geral e a US-16 cobre o agente autónomo com *tool-use* (`ARC-015`). Falta operacionalizar a `ARC-014` para o caso **não-agentic** — LLMs em interface conversacional, modelos preditivos e RAG que produzem *output* mas não executam ações em sistemas externos. Aqui a superfície de ataque é o próprio modelo e os seus dados: prompt injection direta e indireta (LLM01-2025, `AML.T0051.001`), *training data poisoning* (`AML.T0020`), *model theft* (ML05-2023) e ausência de proveniência de modelos/datasets (LLM03-2025). A arquitetura tem de marcar as trust boundaries de *training-time* e *inference-time* explicitamente e tratar a IA como participante distinto no DFD, não como biblioteca opaca.  

:::userstory
**História.**   
Como **Arquitetos de Software** e **AppSec Engineer**, quero aplicar padrões arquitetónicos dedicados a sistemas AI/ML não-agentic, com trust boundaries explícitas, controlos anti-prompt-injection e proveniência de modelos/datasets, para que o risco específico de IA fique contido e auditável ao nível da arquitetura.  

**Critérios de aceitação (BDD).**  
- **Dado** que a solução integra um componente AI/ML que produz *output* sem invocar *tools* (LLM conversacional, modelo preditivo, RAG)  
  **Quando** a arquitetura é desenhada ou revista  
  **Então** o DFD marca as trust boundaries de *training-time* e *inference-time*, com a IA como participante distinto, e os controlos de fronteira ficam documentados  
- **Dado** que existe entrada de utilizador ou conteúdo externo no contexto do modelo  
  **Quando** se especificam os controlos arquitetónicos  
  **Então** há *input sanitization* e *output filtering* contra prompt injection direta e indireta, *rate limiting* e isolamento das chamadas ao modelo  
- **Dado** que o sistema usa modelos e datasets  
  **Quando** a proveniência é registada  
  **Então** origem e versão de modelos e datasets ficam documentadas, com consideração explícita de *model theft* e *training data poisoning*  

**Checklist.**  
- [ ] Trust boundaries *training-time* e *inference-time* marcadas no DFD, com a IA como participante distinto  
- [ ] Controlos anti-prompt-injection (input/output) para injeção direta e indireta (LLM01-2025, `AML.T0051.001`)  
- [ ] *Rate limiting* e isolamento das chamadas ao modelo de inferência  
- [ ] Proveniência de modelos e datasets documentada (`AML.T0010`, LLM03-2025); cenários de *model theft* (ML05-2023) e *data poisoning* (`AML.T0020`) considerados  
- [ ] Em L2/L3: supervisão humana mínima, proporcional à autonomia: quem supervisiona pode ignorar ou anular o *output*, parar o componente em estado seguro ou passar a um *fallback* sem IA, e recebe sinais de anomalia (degradação, *drift*, respostas fora do esperado) (ARC-014)  
- [ ] Em L2/L3, se o sistema gera ou manipula imagem, vídeo ou áudio realistas: filtros e classificadores de segurança de conteúdo na entrada e na saída, que bloqueiam a geração de imagens íntimas não consentidas de pessoas identificáveis e de material de abuso sexual de crianças; a utilização indevida detetada é bloqueada, registada e corrigida (ARC-014)  

:::

**Artefactos & evidências.** Atualização da `solution-architecture.md` com trust boundaries AI/ML; DFD versionado com a IA como participante distinto; registo de proveniência de modelos/datasets; ligação ao modelo de ameaças AI/ML (Cap. 3).  

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Não | Opcional: identificação simples do componente AI/ML e nota de impacto |
| L2 | Sim | Trust boundaries, controlos anti-prompt-injection e proveniência documentados (`ARC-014`) |
| L3 | Sim | Como em L2, mais isolamento reforçado das chamadas ao modelo e revisão independente da arquitetura AI/ML |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Design / Revisão | Introdução ou alteração de componente AI/ML não-agentic | Arquitetos de Software + AppSec Engineer | Antes da aprovação do design |

**Ligações úteis.** [`ARC-014` — padrões arquitetónicos AI/ML](./addon/catalogo-requisitos-arquitetura#arc-014) · [Recomendações Avançadas — §AI/ML](./recomendacoes-avancadas#ai-ml) · [Cap. 3 - Metodologias AI/ML](/sbd-toe/sbd-manual/threat-modeling/addon/metodologias-e-ferramentas#ai-ml)


---

### US-19 - Troca delimitada de mecanismos criptográficos {#us-19}

Um algoritmo que hoje é seguro vai um dia deixar de o ser, e a pergunta de arquitectura é quanto custa trocá-lo: se basta uma alteração num sítio ou se é preciso procurá-lo por todo o código.

**Contexto.** O [`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) pede, em L2 e L3, o ponto de troca de cada função criptográfica material identificado num ADR (`ARC-004`) e, em L3, a troca de algoritmo como alteração delimitada, demonstrada por teste. Passar para uma troca de chaves ou uma assinatura pós-quântica muda os tamanhos das chaves, das assinaturas e dos certificados, e às vezes o protocolo, por isso um desenho que presume tamanhos fixos (colunas, cabeçalhos, *frames*, campos de *token*) torna a troca cara.

:::userstory
**História.**
Como **Arquitetos de Software**, com o **Developer**, quero que cada função criptográfica material tenha um ponto de troca identificado e, em L3, que a troca de algoritmo seja demonstrada por teste, incluindo as interfaces e os dados guardados que dependem dele, para que trocar um mecanismo seja uma alteração delimitada.

**Critérios de aceitação (BDD).**
- **Dado** uma aplicação L2 ou L3
  **Quando** se desenha ou altera uma função criptográfica material
  **Então** o ADR identifica o ponto de troca (configuração ou um único ponto do código) e as dependências que a troca afecta
- **Dado** uma aplicação L3
  **Quando** se executa o teste de troca
  **Então** o algoritmo é substituído pelo ponto de troca, as interfaces e os dados guardados continuam a funcionar (ou o plano de migração de dados é accionado) e o resultado fica registado
- **Dado** um formato de dados, *token* ou mensagem que guarda material criptográfico
  **Quando** é desenhado
  **Então** não presume um tamanho fixo de chave, assinatura ou certificado, e identifica o mecanismo usado (formato versionado, `ENC-002` em L3)

**Checklist.**
- [ ] Em L2/L3: ponto de troca de cada função criptográfica material em ADR
- [ ] Em L2/L3: dependências da troca identificadas (interfaces, dados guardados, serviços externos)
- [ ] Sem presunções de tamanho fixo em formatos, colunas e mensagens novos ou revistos
- [ ] Em L3: teste de troca executado e registado
- [ ] Sem recuo silencioso para um mecanismo mais fraco quando o novo falha

:::

**Artefactos & evidências.** ADR com o ponto de troca; resultado do teste de troca (L3); formatos de dados com identificador de mecanismo (L3).

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado | Evitar presunções de tamanho fixo |
| L2 | Sim | Ponto de troca identificado em ADR |
| L3 | Sim | Troca demonstrada por teste; formatos versionados |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Design / Revisão | Introdução ou alteração de função criptográfica material | Arquitetos de Software + AppSec Engineer | Antes da aprovação do design |
| Validação | Preparação de release com alteração criptográfica, ou revisão anual da lista de primitivas (L3) | Developer + AppSec Engineer | Antes da promoção |

**Ligações úteis.** [Padrão: Ponto de troca criptográfico](./recomendacoes-avancadas#ponto-de-troca-criptografico) · [`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) · [Lista de referência de primitivas](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-referencia-primitivas) · [Cap. 02 US-22 — exposição criptográfica](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-22)

---

### US-20 - Fontes de conhecimento e memória de um agente {#us-20}

Tudo o que entra no contexto de um modelo pode mudar o que ele faz, venha do utilizador, de um documento recuperado ou da memória que o próprio agente guardou na semana anterior.

**Contexto.** Um componente de IA do produto recebe, além do pedido, conteúdo de índices vectoriais, de grafos de conhecimento, da memória que guarda entre sessões, de *skills* e das respostas das ferramentas que invoca. O Manual trata todas estas fontes com uma só fronteira de confiança e os mesmos controlos ([fontes de conhecimento do agente](./recomendacoes-avancadas#rag-patterns)). A memória entre sessões tem uma particularidade: é escrita pelo próprio agente, muitas vezes a partir de conteúdo não confiável, e volta a entrar no contexto noutras sessões e às vezes para outros utilizadores. Por isso, quando existe, é tratada como um armazém de dados do sistema (`ARC-014`), e o seu envenenamento entra no *threat model* (`AML.T0080`; [Cap. 03, US-11](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-11)).

:::userstory
**História.**
Como **Arquitetos de Software**, com o **AppSec Engineer**, quero que todas as fontes de conhecimento de um agente ou de um componente de IA entrem no contexto pela mesma fronteira de confiança, e que a memória entre sessões seja governada como um armazém de dados, para que nenhuma fonte dê a conteúdo de terceiros a autoridade de uma instrução.

**Critérios de aceitação (BDD).**
- **Dado** um sistema com um componente de IA que recupera conteúdo ou invoca ferramentas
  **Quando** a arquitectura é revista
  **Então** cada fonte de conhecimento está identificada, com a sua origem, quem escreve nela e quem a lê, e o seu conteúdo entra no contexto separado das instruções e tratado como não confiável
- **Dado** um agente que guarda memória entre sessões
  **Quando** a arquitectura é revista
  **Então** está definido quem pode escrever na memória e o quê, cada entrada guarda a sua origem, o acesso está isolado por utilizador, por tarefa e por cliente, e a retenção e o apagamento estão definidos, com os dados pessoais tratados como no resto da aplicação
- **Dado** um sistema que serve vários clientes
  **Quando** o agente recupera conteúdo ou lê a memória
  **Então** só obtém o que pertence a quem fez o pedido
- **Dado** uma fonte de conhecimento nova, por exemplo um grafo de conhecimento ou a memória
  **Quando** entra em uso
  **Então** o *threat model* é revisto e a *eval suite* ganha casos com conteúdo envenenado para esse tipo de fonte

**Checklist.**
- [ ] Fontes de conhecimento identificadas, com origem, escrita e leitura
- [ ] Conteúdo das fontes separado das instruções no contexto
- [ ] Autorização aplicada no ponto de recuperação
- [ ] Memória entre sessões, quando existe: escrita controlada e com origem, isolamento, retenção e apagamento (`ARC-014`)
- [ ] Casos envenenados por tipo de fonte na *eval suite*

:::

**Artefactos & evidências.** Diagrama ou ficha de solução com as fontes de conhecimento e a fronteira de confiança; regras de escrita, isolamento e retenção da memória; casos da *eval suite* por tipo de fonte; *threat model* revisto.

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado | - |
| L2 | Sim | Quando o sistema tem componentes de IA que recuperam conteúdo ou guardam memória entre sessões (`ARC-014`) |
| L3 | Sim | Como em L2 |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Design | Componente de IA novo, ou fonte de conhecimento nova | Arquitetos de Software | Antes da implementação |
| Alteração | Mudança numa fonte de conhecimento ou na memória do agente | AppSec Engineer | Antes de entrar em produção |

**Ligações úteis.** [Fontes de conhecimento do agente](./recomendacoes-avancadas#rag-patterns) · [`ARC-014`](./addon/catalogo-requisitos-arquitetura#arc-014) · [Cap. 10, *eval suites*](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#c5-eval-suites)

---

## 📑 Artefactos esperados {#-artefactos-esperados}

| Artefacto | Origem / US | Evidência associada |
|---|---|---|
| `principios-arquitetura.md` | US-01 | Commit + aprovação |
| `solution-architecture.md` | US-02 | PR/issue + aprovação |
| `design-review.md` | US-03 | Registo de revisão + backlog |
| `adr/ADR-XXXX.md` | US-04 | ADR + aprovação |
| `trust-boundaries.md` | US-05 | Inventário + controlos |
| `integration-review.md` | US-05 | Revisão por integração |
| `architecture-update.md` | US-06 | Atualização + revisão |
| `ci-architecture-report.*` | US-07 | Artefactos do pipeline |
| `impacto-arquitetura.md` | US-08 | Registo + backlog |
| `excecao-arquitetura.md` | US-10 | Exceção + *sunset* + compensações |
| `arquitetura-triggers.md` | US-11 | Lista + evidências de execução |
| `checklist-arquitetura.md` | US-12 | Gate + aprovações |
| `modelos-referencia.md` | US-13 | Catálogo + changelog |
| `governance-checklist-l3.md` | US-14 | Parecer formal |
| `solution-architecture.md` (componentes não determinísticos) + `decision-evidence.md` | US-15 | Identificação, controlos e decisão |
| `arc-015-review.md` | US-16 | Checklist `ARC-015` + log do exercício de *kill-switch* |
| `ci-architecture-report.*` (segregação e topologia) | US-17 | Output do job + registo de bloqueio/remediação |
| `solution-architecture.md` (trust boundaries AI/ML) | US-18 | DFD versionado + proveniência de modelos/datasets |
| ADR com o ponto de troca criptográfico | US-19 | Resultado do teste de troca (L3) |
| Ficha de solução com fontes de conhecimento e memória | US-20 | Regras de memória + casos da *eval suite* |

---

## ⚖️ Matriz de proporcionalidade (L1–L3) {#️-matriz-de-proporcionalidade-l1l3}

| Nível | Aplicação de práticas de Arquitetura Segura |
|---|---|
| L1 | Zonas de confiança, exposição externa justificada, isolamento de domínios sensíveis e controlos nas fronteiras (ficha simplificada); diagramas versionados; princípios mínimos; decisões (ADR) apenas para alto impacto; gate simplificado quando aplicável; triggers mínimos recomendados, com o diagrama sempre atualizado (ARC-010); fontes de conhecimento e memória dos agentes recomendadas (US-20) |
| L2 | Princípios completos; ficha detalhada; revisão formal; ADR para decisões significativas; exceções formais; validações automatizáveis quando aplicável, em gate não bloqueante com alerta e obrigação de revisão; sincronização com threat modeling; ponto de troca de cada função criptográfica material em ADR; fontes de conhecimento dos agentes numa fronteira de confiança única, e memória entre sessões governada como armazém de dados (US-20) |
| L3 | Cobertura integral; segregação de funções; evidência reforçada; governação formal; gates bloqueantes; revisão independente quando aplicável; disciplina de “arquitetura viva”; troca de algoritmo demonstrada por teste; fontes de conhecimento e memória dos agentes como em L2 (US-20) |

---

## 📌 Recomendações finais {#-recomendações-finais}

- Centralizar artefactos em repositório versionado e referenciável por release (baseline, ADR, integrações, exceções).
- Tratar **dependências externas** e **fluxos implícitos** (observabilidade) como parte da arquitetura, com decisão e evidência.
- Integrar validações automatizáveis no pipeline **como geração de evidência**, não como substituto de revisão humana.
- Usar *sunset* e revisão periódica para exceções arquiteturais, evitando dívida estrutural permanente.
