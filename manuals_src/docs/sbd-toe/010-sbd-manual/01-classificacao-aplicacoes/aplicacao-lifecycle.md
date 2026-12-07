---
id: aplicacao-lifecycle
title: Como Fazer
description: Aplicação da classificação de criticidade ao longo do ciclo de vida de desenvolvimento
tags: [tipo:aplicacao, ciclo-vida, classificacao, risco, user-stories, genia:us-format-normalization]
---

# Aplicação da Classificação de Criticidade ao Longo do Ciclo de Vida

A correta aplicação da classificação de criticidade (L1–L3) ao longo de todo o ciclo de desenvolvimento é essencial para garantir que os controlos de segurança são sempre proporcionais ao risco real, efetivamente rastreáveis e revistos de acordo com os eventos e alterações relevantes.

Este capítulo detalha, de forma operacional e prescritiva, **quando e como implementar a classificação de criticidade na prática**, descrevendo as ações esperadas por cada papel, os artefactos produzidos, e apresentando exemplos de user stories reutilizáveis - sempre de acordo com o nível de risco da aplicação.

---

## 🧭 Abrangência e quando aplicar {#-abrangência-e-quando-aplicar}

| Fase / Evento                          | Ação esperada                                                   | Documento de apoio                                                                 |
|----------------------------------------|-----------------------------------------------------------------|-------------------------------------------------------------------------------------|
| 🚧 Início de projeto                   | Classificar aplicação segundo modelo E+D+I                      | [Modelo de Classificação](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/modelo-classificacao-eixos) |
| 🔄 Nova release ou integração          | Rever classificação com base em alterações relevantes           | [Ciclo de Vida do Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/ciclo-vida-risco) |
| 🛠️ Mudança nos dados, exposição ou automação/assistência | Reclassificar eixos E/D/I conforme impacto; avaliar risco residual | [Risco Residual](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/risco-residual) |
| 🧪 Revisão de arquitetura              | Aplicar avaliação semiquantitativa e validar controlo aplicado  | [Atributos do Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/atributos-risco) |
| 🚀 Go-live                             | Validar conformidade com os controlos mínimos do nível          | [Controlos Mínimos por Nível de Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/matriz-controlos-por-risco) |
| ⚠️ Ameaça emergente ou nova CVE        | Reavaliar criticidade e cobertura de ameaças                    | [Mapeamento Ameaças por Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/mapeamento-ameacas-risco) |
| 🗓️ Decurso do tempo (cadência formal) | **Revisão periódica time-based** da classificação               | [Ciclo de Vida do Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/ciclo-vida-risco) |

---

## 👥 Quem executa cada ação {#-quem-executa-cada-ação}

| Papel Formal (07-roles) | Responsabilidades em Cap. 01 |
|---|---|
| **Developer** | Propor classificação inicial; registar alterações E/D/I; atualizar documentação em commits |
| **Scrum Master / Team Lead** | Facilitar integração da classificação no backlog; remover bloqueios operacionais |
| **AppSec Engineer** | Validar modelo aplicado; ajustar nível (especialmente em L2/L3); mapear ameaças; parametrizar cadência; aprovar classificações |
| **Arquitetos de Software** | Rever implicações técnicas de risco, cenários de exposição, impacto em arquitetura |
| **Product Owner** | Notificado de alterações de nível (especialmente L1→L3); aprovar impacto de negócio de exceções |
| **GRC/Compliance** | Rastreabilidade normativa; definir TTL/expiração de exceções; consolidar KPIs; auditar decisões |
| **QA** | Validar cumprimento de requisitos por nível antes do go-live; documentar evidências |
| **DevOps / SRE** | Aplicar classificação a artefactos técnicos (pipeline/IaC/imagens) nos capítulos 07/08/09 |
| **Gestão Executiva / CISO** | Aprovar políticas de classificação e aceitação de risco; supervisionar exceções em L3 |
| **Auditores** | Validar aplicação efetiva de classificações; auditar rastreabilidade; produzir achados |

---

## 🛠️ User stories reutilizáveis {#️-user-stories-reutilizáveis}

### US-01 - Classificação inicial da aplicação {#us-01---classificação-inicial-da-aplicação}

**Contexto.**  
A classificação inicial da aplicação é o ponto de entrada para a aplicação proporcional de controlos de segurança (L1–L3). Sem este passo, não é possível garantir rastreabilidade nem proporcionalidade.

:::userstory
**História.**  
Como **Developer / Scrum Master / Team Lead**, quero **classificar a aplicação com base nos eixos Exposição, Dados e Impacto (E+D+I)**, para garantir a aplicação proporcional de controlos de segurança ao longo de todos os capítulos.

**Critérios de aceitação (BDD).**
- **Dado** uma aplicação nova ou em início de projeto  
  **Quando** a equipa aplica o modelo de classificação E+D+I  
  **Então** obtém uma pontuação por eixo e um nível global **L1–L3 definido, validado pela alçada da Política 02 §6.2 e documentado**

**Critérios de aceitação (DoD).**
- [ ] Modelo de classificação E+D+I aplicado à aplicação  
- [ ] Nível de criticidade (L1–L3) definido e **validado pela alçada da Política 02 §6.2** (em L1, Tech Lead ou AppSec Engineer)  
- [ ] Documento de classificação registado e versionado em repositório Git  
- [ ] Ferramentas de automação/assistência (incl. IA) identificadas e refletidas nos eixos E/D/I  
- [ ] Controlos mínimos extraídos da matriz de risco e associados à aplicação  
- [ ] **Em L2/L3: Aprovação formal por AppSec Engineer documentada**  
- [ ] **Product Owner notificado se classificação for L3**  
- [ ] **Se assistida por ferramenta:**
  - [ ] Output de ferramenta (scores E/D/I, raciocínio) anexado
  - [ ] Justificação narrativa humana clara (por quê E=X, D=Y, I=Z)
  - [ ] Validação de cada eixo por especialistas (Developer, Arquitetos)
  - [ ] Aprovação final por AppSec Engineer com registo explícito
  - [ ] Ferramenta, versão, data documentados
  - [ ] Referência: [addon-11: Validação Assistida por Ferramentas](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/validacao-assistida-ferramentas)

:::

**Artefactos & evidências.**
- Ficheiro: `classificacao-aplicacao.yaml` - Localização: Repo `security/`  
- Ficheiro: `matriz-controlos-aplicada.md` - Evidência: Anexo ao PR ou wiki

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Classificação simplificada, apenas eixos principais; aprovação pelo Tech Lead ou equivalente (`CLA-002`; Política 02 §6.2) |
| L2 | Sim | Classificação completa com **validação formal por AppSec Engineer** |
| L3 | Sim | Classificação formal, **validada por AppSec Engineer e aprovada pelo CISO ou equivalente**; GRC/Compliance é consultado quando a aplicação está sujeita a regulação |

**Integração no SDLC.**
| Fase | Trigger | Responsáveis | SLA |
|---|---|---|---|
| Início | Kick-off / Definição de projeto | **Developer + Scrum Master / Team Lead + AppSec Engineer** | Antes da primeira release |
| Arquitetura | Revisão de design inicial | **Developer + Arquitetos de Software + AppSec Engineer** | Antes da aprovação de arquitetura |

**Ligações úteis.**
- [Modelo de Classificação](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/modelo-classificacao-eixos)  
- [Controlos Mínimos por Nível de Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/matriz-controlos-por-risco)  
- [Papéis e Responsabilidades](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-02 - Aplicação da matriz de controlo {#us-02---aplicação-da-matriz-de-controlo}

**Contexto.**  
A matriz de controlo define quais os requisitos de segurança aplicáveis em função do nível de risco. Sem mapeamento explícito, há risco de sobreproteção ou underprotection.

:::userstory
**História.**  
Como **Developer / Scrum Master / Team Lead**, quero **aplicar a matriz de controlos e mapear cada requisito para o do Capítulo 02**, para garantir que apenas os requisitos necessários são exigidos e rastreáveis.

**Critérios de aceitação (BDD).**
- **Dado** uma aplicação já classificada (L1, L2 ou L3)  
  **Quando** a equipa consulta os controlos mínimos do nível nos catálogos  
  **Então** são extraídos apenas os requisitos correspondentes ao nível atribuído, **cada um mapeado para o requisito específico do Cap. 02**

**Critérios de aceitação (DoD).**
- [ ] Matriz consultada para o nível da aplicação  
- [ ] Requisitos transformados em cartões/histórias de backlog  
- [ ] **Cada requisito mapeado explicitamente para o ID de catálogo do requisito** (ex.: `LOG-001` do Cap. 02, `ARC-003` do Cap. 04)  
- [ ] Tabela de rastreamento: `controlo | L1/L2/L3 | requisito | responsável`  
- [ ] Exceções documentadas, aprovadas por AppSec Engineer com justificação técnica  
- [ ] **AppSec Engineer valida mapeamento antes de entrada em backlog**  

:::

**Artefactos & evidências.**
- Ficheiro: `matriz-controlos-aplicada.md` com rastreamento ao requisito do Cap. 02  
- Localização: Backlog / Wiki / Repositório de documentação

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Aplicar controlos mínimos |
| L2 | Sim | Controlos completos com rastreamento obrigatório |
| L3 | Sim | Controlos completos + reforçados + validação por AppSec |

**Integração no SDLC.**
| Fase | Trigger | Responsáveis | SLA |
|---|---|---|---|
| Planeamento | Após classificação | **Developer + Scrum Master / Team Lead + AppSec Engineer** | Antes de implementação |

**Ligações úteis.**
- [Controlos Mínimos por Nível de Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/matriz-controlos-por-risco)  
- [Capítulo 02 - Requisitos de Segurança](/sbd-toe/sbd-manual/requisitos-seguranca/intro)  
- [Papéis e Responsabilidades](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-03 - Revisão por alteração relevante (event-based) {#us-03---revisão-por-alteração-relevante-event-based}

**Contexto.**  
A classificação deve ser revista quando existirem alterações significativas de arquitetura, dados ou exposição. Sem revisão, mudanças lentas podem gerar desalinhamento entre nível e controlos.

:::userstory
**História.**  
Como **AppSec Engineer**, quero **rever a classificação de criticidade sempre que houver alterações relevantes**, para garantir adequação contínua dos controlos ao contexto técnico real.

**Critérios de aceitação (BDD).**
- **Dado** que ocorreu uma alteração significativa (ex: nova API, novo dado sensível, mudança de exposição)  
  **Quando** a classificação é revista  
  **Então** fica documentado se o nível foi mantido ou alterado, com justificação técnica clara

**Critérios de aceitação (DoD).**
- [ ] Lista de critérios de reclassificação publicada e versionada, cada critério com o seu trigger: os triggers obrigatórios da Política 04 §4.1 (incluindo incidente de segurança relevante e alteração regulatória) e a mudança de modelo de ameaça (CLA-004)  
- [ ] Trigger de revisão identificado e documentado  
- [ ] Documento de classificação atualizado ou revalidado  
- [ ] Justificação técnica registada (ex: "E aumentou de 1→2 por exposição a API pública")  
- [ ] **Se nível alterou: dispara revisão de matriz (US-02) e mapeamento de ameaças (US-06)**  
- [ ] **Product Owner notificado se houver impacto de negócio** (especialmente em escalação L1→L3)  
- [ ] GRC/Compliance registra alteração em auditable trail  
- [ ] **Se assistida por ferramenta detetor:**
  - [ ] Ferramenta & método de deteção documentados
  - [ ] Trigger técnico validado (falso positivo excluído)
  - [ ] Contexto de negócio confirmado (alteração realmente relevante)
  - [ ] Impacto em E/D/I explicado
  - [ ] Se nível alterou: trilho de escalação documentado
  - [ ] Referência: [addon-11: Validação Assistida por Ferramentas](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/validacao-assistida-ferramentas)
- [ ] Em L3, verificação de triggers registada em cada planeamento de iteração  

:::

**Artefactos & evidências.**
- Ficheiro: `classificacao-revisao.md` ou entrada em issue tracker  
- Conteúdo: `data | trigger | nível_anterior | nível_novo | justificação | responsável`  
- Evidência: commit rastreável com assinatura, issue comentada, ou registo em GRC

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Por alteração relevante |
| L2 | Sim | — |
| L3 | Sim | Triggers verificados no planeamento de cada iteração (Política 04 §7) |

**Integração no SDLC.**
| Fase | Trigger | Responsáveis | SLA |
|---|---|---|---|
| Contínuo | Mudança arquitetura, dados ou exposição | **AppSec Engineer + Developer + GRC/Compliance + Product Owner** | Início ≤ 5 dias úteis após o trigger; conclusão ≤ 30 dias (Política 04) |
| Planeamento | Planeamento de cada iteração (Sprint Planning, em Scrum), em L3: confirmar se ocorreu algum trigger na iteração anterior | **Developer + AppSec Engineer** | Antes de fechar o planeamento; trigger encontrado abre a revisão (Política 04 §7) |

**Ligações úteis.**
- [Ciclo de Vida do Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/ciclo-vida-risco)  
- [Papéis e Responsabilidades](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-04 - Análise de risco residual {#us-04---análise-de-risco-residual}

**Contexto.**  
Mesmo após aplicação da matriz, podem permanecer riscos residuais que devem ser documentados, quantificados e aprovados formalmente. Sem análise residual, exceções ficam sem justificação técnica clara.

:::userstory
**História.**  
Como **GRC/Compliance**, quero **registar o risco residual após aplicar os controlos definidos**, para fundamentar decisões de aceitação, mitigação ou transferência de risco.

**Critérios de aceitação (BDD).**
- **Dado** que alguns controlos não são aplicáveis ou foram excecionados  
  **Quando** as justificações técnicas são documentadas e o risco residual é avaliado  
  **Então** a análise é registada de forma auditável, com **aprovação pela alçada da Política 03 §7**

**Critérios de aceitação (DoD).**
- [ ] Controlos não aplicados identificados explicitamente  
- [ ] Justificação técnica detalhada registada (ex: "Requisito X não aplicável porque Y")  
- [ ] **Risco residual avaliado contra limiares L1–L3** (ex: L2 máximo = risco médio)  
- [ ] **Controlo compensatório definido e verificável** para o risco residual  
- [ ] **Aprovação formal pela alçada da Política 03 §7** (por nível e severidade) documentada  
- [ ] **Em L3: aprovação adicional por Gestão Executiva/CISO** (mais restritivo do que a política)  
- [ ] Entrada em ferramenta GRC com audit trail  

:::

**Artefactos & evidências.**
- Ficheiro: `risco-residual.md` ou entrada em ferramenta GRC  
- Conteúdo: `id | controlo_não_aplicado | justificação | risco_residual | aprovadores | data`  
- Evidência: assinatura digital, email de aprovação, ou registo versionado

> **Referência:** A aceitação de risco residual segue a alçada e a expiração da [Política 03](/sbd-toe/assets/policies/policy-aceitacao-risco) (§7–§8), com o TTL e o alerta da Política 05 §7; processo em [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco). As exceções a controlos seguem a [Política 05](/sbd-toe/assets/policies/policy-gestao-excecoes).

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Registo simplificado, sempre que haja controlo não aplicado ou risco residual a aceitar |
| L2 | Sim | — |
| L3 | Sim | — |

**Integração no SDLC.**
| Fase | Trigger | Responsáveis | SLA |
|---|---|---|---|
| Validação | Após mapeamento de matrix; pré-release | **GRC/Compliance + AppSec Engineer + Developer** | 5 dias úteis |

**Ligações úteis.**
- [Risco Residual](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/risco-residual)  
- [Critérios Aceitação Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco)  
- [Papéis e Responsabilidades](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-05 - Validação antes do go-live {#us-05---validação-antes-do-go-live}

**Contexto.**  
Antes de entrar em produção é necessário validar se todos os requisitos aplicáveis foram cumpridos. Esta etapa impede deployes com cobertura de segurança incompleta.

:::userstory
**História.**  
Como **QA**, quero **validar que os requisitos aplicáveis por nível de risco estão cumpridos antes da entrada em produção**, para garantir conformidade com a classificação atribuída.

**Critérios de aceitação (BDD).**
- **Dado** que a aplicação está pronta para go-live  
  **Quando** a checklist de controlos aplicáveis (extraída de US-02) é revista  
  **Então** confirma-se que **as evidências estão documentadas, testadas e aprovadas por AppSec Engineer**

**Critérios de aceitação (DoD).**
- [ ] Checklist de controlos revista completa (baseada em matriz aplicada)  
- [ ] Evidências documentadas (testes, relatórios, scans, revisões)  
- [ ] **Aprovação formal de AppSec Engineer registada**  
- [ ] **Em L3: aprovação adicional por Gestão Executiva ou CISO**  
- [ ] Nenhuma exceção não-aprovada pendente  
- [ ] Rastreamento: cada controlo ↔ evidência documentado  

:::

**Artefactos & evidências.**
- Ficheiro: `checklist-go-live.md` ou entrada em pipeline CI/CD  
- Conteúdo: `controlo | L1/L2/L3 | evidência | aprovação_AppSec | status_go_live`  
- Evidência: log de aprovação em pipeline, assinatura em documento, ou registo em GRC

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Checklist simplificada; aprovação registada antes da produção |
| L2 | Sim | — |
| L3 | Sim | Formal, com assinatura |

**Integração no SDLC.**
| Fase | Trigger | Responsáveis | SLA |
|---|---|---|---|
| Pré-release | Aplicação pronta para go-live | **QA + AppSec Engineer + Gestão Executiva (L3)** | 2 dias úteis antes de deploy |

**Ligações úteis.**
- [Controlos Mínimos por Nível de Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/matriz-controlos-por-risco)  
- [Papéis e Responsabilidades](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-06 - Mapeamento de ameaças por nível de risco {#us-06---mapeamento-de-ameaças-por-nível-de-risco}


**Contexto.**  
Cada nível de criticidade deve ser confrontado com ameaças conhecidas (STRIDE, MITRE ATT&CK) para validar que a cobertura de controlos é adequada. Sem mapeamento, seleção de controlos fica ad-hoc.

:::userstory
**História.**  
Como **AppSec Engineer**, quero **verificar se as ameaças esperadas para o nível de criticidade estão cobertas por controlos aplicados ou exceções rastreáveis**, para garantir que a seleção de controlos é fundamentada em ameaças reais.

**Critérios de aceitação (BDD).**
- **Dado** que a aplicação tem nível de criticidade definido (L1/L2/L3)  
  **Quando** se consulta o mapeamento de ameaças apropriado (STRIDE, MITRE ATT&CK)  
  **Então** verifica-se que **todas as ameaças críticas têm cobertura por controlo ou exceção documentada**

**Critérios de aceitação (DoD).**
- [ ] Ameaças identificadas por nível (ex: STRIDE para L1, MITRE ATT&CK para L2/L3)  
- [ ] **Mapeamento ameaça ↔ controlo documentado** (ex: Spoofing → MFA, Tampering → TLS)  
- [ ] Cobertura validada por controlo aplicado ou exceção aprovada  
- [ ] **Arquitetos envolvidos para validação de contexto técnico**  
- [ ] Resultados registados e rastreáveis  
- [ ] **Se ameaça crítica não coberta: dispara US-04 (risco residual) ou mitigação obrigatória**  
- [ ] **Se assistido por ferramenta de mapeamento:**
  - [ ] Ferramenta & versão documentados
  - [ ] Ameaças genéricas não-contextuais filtradas?
  - [ ] Ameaças específicas de domínio adicionadas (validação especialistas)?
  - [ ] Priorização (crítica vs. minor) correcta?
  - [ ] Ameaças críticas não cobertas dispararam US-04 (risco residual)?
  - [ ] Validação por Arquitetos + especialistas de domínio concluída
  - [ ] Referência: [addon-11: Validação Assistida por Ferramentas](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/validacao-assistida-ferramentas)

:::

**Artefactos & evidências.**
- Ficheiro: `ameacas-mapeamento.md` com tabela: `ameaca | categoria | controlo_aplicado | cobertura_sim_nao | exceção`  
- Localização: Repo documentação de segurança  
- Evidência: rastreamento em Jira/backlog, validação por AppSec + Arquitetos

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Não | Opcional: STRIDE básico |
| L2 | Sim | STRIDE completo |
| L3 | Sim | STRIDE e MITRE ATT&CK |

**Integração no SDLC.**
| Fase | Trigger | Responsáveis | SLA |
|---|---|---|---|
| Design | Após arquitetura definida | **AppSec Engineer + Arquitetos + Developer** | Antes de dev começar |
| Validação | Pré-release (L2/L3) | **AppSec Engineer** | 1 semana antes de release |

**Ligações úteis.**
- [Mapeamento de Ameaças por Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/mapeamento-ameacas-risco)  
- [Capítulo 03 - Threat Modeling](/sbd-toe/sbd-manual/threat-modeling/intro)  
- [Papéis e Responsabilidades](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-07 - Revisão Periódica Time-Based da Classificação (Cadência Obrigatória) {#us-07---revisão-periódica-time-based-da-classificação-cadência-obrigatória}

**Contexto.**  
Para além dos triggers por alteração, a classificação deve ter **cadência periódica fixa**. Sem calendário, mudanças lentas (ex: crescimento de dados críticos) ficam não-detetadas.

:::userstory
**História.**  
Como **AppSec Engineer**, quero **rever a classificação com cadência fixa (L1 anual, L2 semestral, L3 trimestral)**, para garantir que o nível de criticidade e os controlos continuam adequados ao contexto actual.

**Critérios de aceitação (BDD).**
- **Dado** que existe uma classificação ativa com data de próxima revisão definida  
  **Quando** a data de revisão chega  
  **Então** os eixos E/D/I são reavaliados, a decisão (manter/alterar) fica documentada e **a próxima revisão é agendada**

**Critérios de aceitação (DoD).**
- [ ] Calendário de revisões definido por nível (L1=12m, L2=6m, L3=3m)  
- [ ] Ata ou issue de revisão criada, datada e documentada com evidência técnica  
- [ ] Justificação: "Alterado" (com novo nível e drivers) ou "Mantém-se" (com observações)  
- [ ] Próxima data de revisão agendada e alertas configurados (em ferramenta GRC se possível)  
- [ ] **Se nível alterado: dispara US-02 (matriz) e US-06 (ameaças)**  
- [ ] **Product Owner notificado se houver impacto de negócio** (especialmente L1→L3)  
- [ ] **GRC/Compliance registra em audit trail**  
- [ ] **Se assistida por ferramenta de análise:**
  - [ ] Ferramenta forneceu re-scoring de E/D/I?
  - [ ] Comparação: score anterior vs. score novo documentada
  - [ ] Se discordância (máquina vs. AppSec): trilho de resolução registado
  - [ ] Validação temporal: revisão de dados, dependências, impacto esperado para próximos 12m
  - [ ] Referência: [addon-11: Validação Assistida por Ferramentas](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/validacao-assistida-ferramentas)
:::

**Artefactos & evidências.**
- Ficheiro: `classificacao-revisoes.md` ou entrada em ferramenta GRC  
- Tabela: `data_revisao | nível_anterior | nível_novo | justificação | próxima_data | responsável`  
- Evidência: issue rastreável datada, commit versionado, ou registo auditable

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Revisão a cada 12 meses |
| L2 | Sim | Revisão a cada 6 meses |
| L3 | Sim | Revisão a cada 3 meses |

> A verificação por iteração em L3 está na [US-03](#us-03---revisão-por-alteração-relevante-event-based) (Política 04 §7).

**Integração no SDLC.**
| Fase | Trigger | Responsáveis | SLA |
|---|---|---|---|
| Operações + Governação | Calendário time-based + Eventos críticos | **AppSec Engineer + GRC/Compliance + Product Owner** | Conclusão em 5 dias úteis da data de revisão |

**Ligações úteis.**
- [Ciclo de Vida do Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/ciclo-vida-risco)  
- [Critérios Aceitação Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco)  
- [Papéis e Responsabilidades](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-08 - Aceitação de risco residual proporcional à classificação {#us-08---aceitação-de-risco-com-ttl-e-revalidação-obrigatória}

**Contexto.**  
Quando o nível de risco residual é aceitável mas com **Time-To-Live (TTL) limitado**, o risco pode expirar. Sem revalidação automática, excepções "dormem" indefinidamente.

São cinco conceitos distintos:
- **Aceitação de risco:** decisão de conviver com um risco residual avaliado (US-04), com owner, TTL e revalidação.
- **Exceção a controlo:** desvio a um requisito ou controlo que o nível exige, com a alçada e o TTL da [Política 05](/sbd-toe/assets/policies/policy-gestao-excecoes#7-prazos-máximos-de-validade-ttl).
- **Não aplicabilidade:** o requisito não se aplica porque o componente ou o fluxo não existe; regista-se a justificação, sem TTL, e revê-se quando a aplicação muda.
- **Expiração:** no fim do TTL, a aceitação ou a exceção deixa de valer sem re-aprovação explícita.
- **Revisão:** reavaliação na expiração (alerta 15 dias antes) ou quando o contexto muda.

O TTL é obrigatório em todos os níveis, com os prazos da Política 05 §7 (a master). Em L1, o registo é simplificado, mas existe sempre.

:::userstory
**História.**  
Como **GRC/Compliance**, quero que cada aceitação de risco residual respeite o limiar do nível da aplicação e caduque quando o TTL termina ou a classificação muda, para que nenhuma aceitação sobreviva à classificação que a justificou.

**Critérios de aceitação (BDD).**
- **Dado** um risco residual avaliado na US-04  
  **Quando** a severidade do risco residual excede o máximo aceitável no nível da aplicação (Política 03 §5)  
  **Então** a aceitação é recusada e o risco volta a mitigação, ou segue como exceção a controlo pela 14-US-01
- **Dado** uma aceitação de risco ativa  
  **Quando** a aplicação é reclassificada (US-03, US-07) ou o TTL termina  
  **Então** a aceitação é reavaliada e, sem re-aprovação explícita, deixa de valer

**Critérios de aceitação (DoD).**
- [ ] Owner da aceitação designado e contactível  
- [ ] Severidade residual e máximo aceitável do nível registados lado a lado (escala da Política 03 §5; ver [Critérios para Aceitação de Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco))  
- [ ] Alçada e expiração conforme a [Política 03](/sbd-toe/assets/policies/policy-aceitacao-risco) §7–§8; TTL e alerta conforme a Política 05 §7 (processo na 14-US-01)  
- [ ] Reclassificação da aplicação dispara a reavaliação de todas as aceitações ativas  
- [ ] Critérios de encerramento claros (ex: "após implementação mitigação X" ou "até data Y")  
- [ ] Registo rastreável em ferramenta GRC ou repositório (com data e decisor)  
- [ ] **Re-aprovação explícita exigida para prorrogação** (mesmo critério de aprovação original)  
- [ ] Aceitação expirada sem reavaliação documentada registada como risco não gerido e escalada para AppSec (Política 03 §8)  
- [ ] **Em L3: aprovação adicional por Gestão Executiva/CISO antes de renovação** (mais restritivo do que a política)  
- [ ] **Se biz impact relevante: Product Owner notificado e de acordo**  

:::

**Artefactos & evidências.**
- Ficheiro: `aceitacoes-risco.md` ou entrada em ferramenta GRC/JIRA  
- Tabela: `excepção_id | L1/L2/L3 | data_aceitação | TTL | data_expiração | owner | critério_encerramento | status`  
- Evidência: aprovação datada, alerta de expiração, re-aprovação documentada ou registo de encerramento

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Registo simplificado; severidade residual até High, com justificação e compensação (Política 03 §5); revalidação na expiração ou na reclassificação |
| L2 | Sim | Medium sem escalada; High pela alçada da Política 03 §7; revalidação na expiração ou na reclassificação |
| L3 | Sim | Medium e High pela alçada da Política 03 §7; Critical não é aceitável; renovação aprovada pela Gestão Executiva/CISO |

**Integração no SDLC.**
| Fase | Trigger | Responsáveis | SLA |
|---|---|---|---|
| Governação + Segurança | Decisão de aceitar risco; alerta 15d antes expiração | **GRC/Compliance (cria, registra) + AppSec Engineer (revalida, aprova) + Gestão Executiva/CISO (aprova L3) + Product Owner (notificado se impacto negócio)** | Criação: 2 dias úteis; Re-aprovação: 5 dias úteis antes da expiração |
| Sprint review | Revisão de fim de iteração (Sprint Review, em Scrum) com riscos aceites ativos que tenham findings associados | **AppSec Engineer + Product Owner** | Estado revisto em cada iteração, em todos os níveis (Política 03 §9) |

**Ligações úteis.**
- [Critérios Aceitação Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco)  
- [Análise de Risco Residual](#us-04---análise-de-risco-residual)
- [Papéis e Responsabilidades](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-09 - Classificação de Artefactos Técnicos (Pipeline, IaC, Imagens) {#us-09---classificação-de-artefactos-técnicos-pipeline-iac-imagens}

**Contexto.**  
A classificação da aplicação não é suficiente; **artefactos de entrega** (Dockerfile, scripts CI/CD, IaC, imagens) herdam a criticidade e exigem controlos específicos descritos nos capítulos 07 (CI/CD Seguro), 08 (IaC), 09 (Containers).

:::userstory
**História.**  
Como **DevOps/SRE**, quero classificar **artefactos técnicos da aplicação** (Dockerfile, pipeline, IaC, imagens) com a mesma criticidade, para garantir que controlos de segurança acompanham a integridade da entrega.

**Critérios de aceitação (BDD).**
- **Dado** que uma aplicação tem uma classificação L1/L2/L3  
  **Quando** são criados ou revistos artefactos de entrega (Dockerfile, script CI/CD, manifesto IaC, imagem)  
  **Então** aplicam-se os **controlos dos capítulos 07/08/09 equivalentes ao nível**  
- E fica documentada a **rastreabilidade: aplicação → artefacto → capítulo 07/08/09 → requisito**

**Critérios de aceitação (DoD).**
- [ ] Artefactos técnicos identificados (Dockerfile, pipeline/GitHub Actions/GitLab CI, Terraform/Helm, imagem registada)  
- [ ] **Classificação do artefacto registada = classificação da aplicação** (ex: L3 app → L3 Dockerfile, L3 pipeline)  
- [ ] **Controlos cap. 07 (CI/CD) aplicados se pipeline** (secrets manager, assinatura, scanning, audit log)  
- [ ] **Controlos cap. 08 (IaC) aplicados se infraestrutura-as-code** (versionamento, revisão rigorosa, scanning, tags)  
- [ ] **Controlos cap. 09 (Containers) aplicados se imagem Docker** (base image segura, scanning vulnerabilidades, runtime policy, registry autenticação)  
- [ ] **Tabela de rastreamento: artefacto | nível | capítulo | requisito | responsável | status**  
- [ ] **Arquitetos valida alinhamento entre controlos do artefacto e necessidades da aplicação**  
- [ ] **AppSec Engineer aprova antes do deploy**  

:::

**Artefactos & evidências.**
- Ficheiro: `artefactos-tecnicos.md` ou tabela em repositório  
- Tabela: `artefacto | nível | tipo (Dockerfile/pipeline/IaC) | capítulo | requisito | status | owner`  
- Evidência: commit com tags de classificação, issue rastreável, scan report, approval email

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Controlos base por artefacto (tabela seguinte) |
| L2 | Sim | Controlos de L2 por artefacto, incluindo assinatura ou hash verificável (`CIC-007`, `CNT-007`) |
| L3 | Sim | Controlos reforçados por artefacto |

**Controlos por tipo de artefacto.**
| Artefacto | Cap. Aplicável | L1 | L2 | L3 |
|---|---|---|---|---|
| Dockerfile | 09 | Base segura | Full hardening + scanning | Base segura auditada, scanning automático, registry private |
| Pipeline (GH/GL/Jenkins) | 07 | Secrets em variables protegidas, audit log, SAST + SCA | Secrets em KV, audit log, SAST + SCA, artefactos assinados ou com hash verificável e proveniência (`CIC-007`) | Secrets em KV, audit log, SAST + SCA + DAST, assinatura de artefactos e imagens, 2FA |
| IaC (Terraform/Helm) | 08 | Versionamento + validação automática (lint, análise de segurança) | Versionamento + validação automática + review | Versionamento + validação automática + review rigorosa + compliance scanning |
| Imagem registada | 09 | Versão explícita + scan vulnerabilidades | Versão explícita + scan vulnerabilidades + assinatura verificada antes do deploy (`CNT-007`) | Scan + assinatura (`CNT-007`) + runtime policy |

**Integração no SDLC.**
| Fase | Trigger | Responsáveis | SLA |
|---|---|---|---|
| Construção + Entrega | Criação/atualização de artefacto | **DevOps/SRE (proprietário, implementa controlos) + Arquitetos (valida alinhamento) + AppSec Engineer (aprova)** | Approval antes de deploy: 2 dias úteis |

**Ligações úteis.**
- [Cap. 07 - CI/CD Seguro](/sbd-toe/sbd-manual/cicd-seguro/intro)  
- [Cap. 08 - IaC e Infraestrutura](/sbd-toe/sbd-manual/iac-infraestrutura/intro)  
- [Cap. 09 - Containers e Imagens](/sbd-toe/sbd-manual/containers-imagens/intro)  
- [Papéis e Responsabilidades](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-10 - KPIs, Métricas e Reporting de Classificação e Conformidade {#us-10---kpis-métricas-e-reporting-de-classificação-e-conformidade}

**Contexto.**  
Sem indicadores e visibilidade executiva, não há governança efetiva nem feedback loop para melhoria contínua. É necessário consolidar métricas operacionais e de conformidade sobre o ciclo de classificação.

:::userstory
**História.**  
Como **GRC/Compliance**, quero consolidar **KPIs periódicos, na cadência do nível (Política 35 §5)**, sobre a classificação, exceções e ciclos de revisão, para demonstrar maturidade de governação à **Gestão Executiva/CISO** e à **Auditoria**.

**Critérios de aceitação (BDD).**
- **Dado** que existem classificações, exceções, revisões e artefactos registados  
  **Quando** os dados são consolidados no fim de cada período de reporte  
  **Então** é gerado um relatório com **KPIs por nível, tendências, alertas de conformidade e recomendações**  
- E o relatório é distribuído à **Gestão Executiva/CISO e aos Auditores Internos**

**Critérios de aceitação (DoD).**
- [ ] **Indicadores do capítulo**: `CLA-K01` a `CLA-K06` medidos por nível, com as metas do [catálogo de indicadores](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/kpis-metricas-classificacao#catálogo-de-indicadores)  
- [ ] **Série temporal (trend)**: evolução dos indicadores `CLA-K*` nos últimos 6 meses  
- [ ] **Alertas automáticos**: notificação quando as exceções expiradas sem reavaliação passam de 10% (Política 35 §6) ou quando um indicador fica abaixo da meta do nível  
- [ ] **Fonte única de dados**: Ferramenta GRC, repositório, ou dashboard integrado (com rastreabilidade a aplicação original)  
- [ ] **Reporte** assinado por **GRC/Compliance**, distribuído a **Gestão Executiva/CISO + Auditores** na cadência do nível (Política 35 §5: Gestão Executiva/CISO anual em L1, semestral em L2 e trimestral em L3; Auditoria anual em L1 e L2 e semestral em L3)  
- [ ] **Recomendações actionáveis**: Top 3 causas de atraso ou não-conformidade + plano de ação  

:::

**Artefactos & evidências.**
- Ficheiro: `kpi-classificacao-YYYY-MM.md` ou entrada em ferramenta BI/dashboard  
- Tabela: `data | KPI | valor | meta | % conformidade | tendência | alertas`  
- Evidência: reporte PDF/markdown datado, distribuição de email, apresentação a Gestão Executiva, registo de auditoria

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Forma básica: KPIs mínimos de conformidade; relatório anual para a Gestão Executiva/CISO e para a Auditoria (Política 35 §2 e §5) |
| L2 | Sim | Conjunto de KPIs definido; relatório mensal para Tech Lead/AppSec e semestral para a Gestão Executiva/CISO; dashboard recomendado (Política 35 §2 e §5) |
| L3 | Sim | KPIs completos; dashboard contínuo e alertas automáticos; relatório trimestral para a Gestão Executiva/CISO e semestral para a Auditoria (Política 35 §2 e §5) |

**Reporte por audiência.**
| Audiência | Frequência | KPIs mínimos | Formato |
|---|---|---|---|
| **Operações/AppSec** | Semanal (opcional) | % classified, exceções próximas de expirar, atrasos revisão | Dashboard interno |
| **Product Owners** | Mensal | % classified (por negócio/squad), lead time, exceções de app |  Email com resumo ou Slack |
| **Gestão Executiva/CISO** | Anual (L1), semestral (L2), trimestral (L3) (Política 35 §5) | `CLA-K01` a `CLA-K06`; alertas críticos; recomendações | PDF formal com gráficos |
| **Auditores Internos** | Anual (L1, L2), semestral (L3) (Política 35 §5) + ad-hoc | Série completa dos `CLA-K*`; conformidade a regulamentos; draft policies; lista de exceções | PDF + acesso a repositório versionado |

**Integração no SDLC.**
| Fase | Trigger | Responsáveis | SLA |
|---|---|---|---|
| Governação + Reporting | Fim de período (mensal/trimestral) | **GRC/Compliance (coleta dados, consolida, redige) + AppSec Engineer (valida métricas técnicas) + Gestão Executiva/CISO (aprova distribuição)** | Reporte: 10 dias úteis após fim do período; Distribuição: 1 dia após aprovação |

**Ligações úteis.**
- [Critérios Aceitação Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco)  
- [Mapeamento de Ameaças](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/mapeamento-ameacas-risco)  
- [Papéis e Responsabilidades](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)  
- [Política 06 - Rastreabilidade e Auditoria](/sbd-toe/assets/policies/policy-rastreabilidade)

---

### US-11 - Políticas Organizacionais Formais (Classificação, Risco, Revisão Periódica, Rastreabilidade) {#us-11---políticas-organizacionais-formais-classificação-risco-revisão-periódica-rastreabilidade}

**Contexto.**  
As user stories US-01 a US-15 definem o **como operacionalizar** a classificação. As políticas organizacionais definem o **por quê** (mandato), **quem aprova**, **qual o critério** e **como auditar**. Sem políticas, não há governança formal nem conformidade a regulamentos (NIS2, DORA).

:::userstory
**História.**  
Como **Gestão Executiva/CISO**, quero que existam **4 políticas organizacionais formais aprovadas** (Classificação de Risco, Aceitação de Risco, Revisão Periódica, Rastreabilidade/Auditoria), para assegurar que **todas as equipas operam sob os mesmos critérios** e que o manual é **cumprido uniformemente e auditado**.

**Critérios de aceitação (BDD).**
- **Dado** que a organização necessita de **conformidade formal** a regulamentos (NIS2, DORA, ISO 27001)  
  **Quando** as 4 políticas organizacionais são publicadas, assinadas pela **Gestão Executiva**  
- E a formação obrigatória é documentada com **attestation** de compreensão  
  **Então** **Auditores podem validar conformidade** e **todas as decisões de classificação/risco têm fundamento normativo**

**Critérios de aceitação (DoD).**
- [ ] **[Política 02 - Classificação de Risco](/sbd-toe/assets/policies/policy-classificacao-risco)**: Modelo E+D+I, critérios L1/L2/L3, responsabilidades por nível, frequência de revisão (obrigatória em todos os níveis)  
- [ ] **[Política 03 - Aceitação de Risco Residual](/sbd-toe/assets/policies/policy-aceitacao-risco)**: Critérios de aceitabilidade, TTL por nível, aprovadores, exceções + revalidação obrigatória antes da expiração  
- [ ] **[Política 04 - Revisão Periódica de Risco](/sbd-toe/assets/policies/policy-revisao-periodica-risco)**: Cadência time-based (12m/6m/3m), owners, escalonamento de decisões, triggers para revisão de matriz e ameaças  
- [ ] **[Política 06 - Rastreabilidade e Auditoria](/sbd-toe/assets/policies/policy-rastreabilidade)**: Registo centralizado de classificações, exceções, revisões; versionamento; pista de auditoria; retenção de dados; acesso restrito  
- [ ] **Cada política contém**: objetivo, âmbito, responsáveis, critérios decisão, processo aprovação, frequência revisão, ligação a capítulos do manual  
- [ ] **Assinatura formal** por **Gestão Executiva/CISO** e **GRC/Compliance** datada  
- [ ] **Publicação acessível** em Wiki interna, repositório de políticas, ou portal de compliance  
- [ ] **Treinamento obrigatório** para **todas as equipas** (Dev, AppSec, GRC, Gestão, Auditores) com **attestation de participação + quiz de compreensão**  
- [ ] **Revisão anual** por **GRC/Compliance + Auditores Internos** com registo de qualquer alteração  
- [ ] **Evidência de conformidade**: Checklist de cada aplicação validando aderência às 4 políticas (L1/L2/L3)  

:::

**Artefactos & evidências.**
- Documentos: as Políticas 02, 03, 04 e 06 adotadas pela organização (a partir dos modelos do Manual ou de equivalentes internos)  
- Local: Wiki institucional, Repositório `docs/policies/` ou servidor de compliance  
- Evidência: PDF assinado, data/versão, distribuição de email, registo de treinamento (nome+data+assinatura), quiz scores, auditoria anual  

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | As quatro políticas, na forma simplificada (tabela seguinte) |
| L2 | Sim | As quatro políticas, na forma completa |
| L3 | Sim | As quatro políticas, com aprovações formais e re-aprovação pela Gestão |

**Aplicação das políticas por nível.**
| Nível | Classificação | Aceitação | Revisão Periódica | Rastreabilidade |
|---|---|---|---|---|
| L1 | Obrigatório (simplificado) | Obrigatório (simplificado) | Obrigatório (anual) | Obrigatório (inventário) |
| L2 | Obrigatório (completo) | Obrigatório + TTL | Obrigatório (semestral) | Obrigatório + audit trail |
| L3 | Obrigatório (formal com aprovações) | Obrigatório + TTL + re-aprovação Gestão | Obrigatório (trimestral) | Obrigatório + rastreamento granular |

**Integração no SDLC.**
| Fase | Trigger | Responsáveis | SLA |
|---|---|---|---|
| Governação + Conformidade | Kick-off (criação políticas), anualmente (revisão) | **Gestão Executiva/CISO (assina, aprova) + GRC/Compliance (redige, distribui, treina) + AppSec Engineer (input técnico) + Auditores Internos (valida conformidade) + Todas as equipas (treino + attestation)** | Redação: 30 dias; Assinatura: 5 dias; Distribuição: 1 dia; Treinamento inicial: 10 dias; Revisão anual: 15 dias |

**Ligações úteis.**
- [Intro Cap. 01 - Modelo E+D+I e Ciclos](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)  
- [Criterios Aceitação Risco (addon 03)](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco)  
- [Ciclo de Vida do Risco (addon 02)](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/ciclo-vida-risco)  
- [NIS2 / DORA / ISO 27001 (Cap. 002)](/sbd-toe/cross-check-normativo/intro)  
- [Papéis e Responsabilidades](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-12 - Reforço de controlos por atributos do risco {#us-12---reforço-de-controlos-por-atributos-do-risco}

**Contexto.** A classificação L1–L3 é uma projeção simplificada (E/D/I); certos atributos internos do risco exigem controlos do nível imediatamente superior, independentemente do nível atribuído. Uma aplicação L1 ou L2 com baixa detetabilidade, baixa evidenciabilidade, comportamento não-determinístico ou delegação/execução automática com impacto real fica subprotegida se os controlos seguirem apenas o nível nominal. A execução automática não desencadeia o reforço quando a aplicação declarou apetite AP2 ou AP3 com a preparação exigida ([matriz, regra de reforço](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/matriz-controlos-por-risco#️-regra-de-reforço-obrigatório-de-controlos); [«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)).  

:::userstory
**História.**   
Como **AppSec Engineer**, quero **avaliar os atributos do risco (detetabilidade, evidenciabilidade, reprodutibilidade, delegação/execução automática) e escalar os controlos para o nível imediatamente superior quando indicado**, para garantir proporcionalidade real e não meramente nominal dos controlos.  

**Critérios de aceitação (BDD).**  
- **Dado** uma aplicação classificada L1 ou L2 cujos atributos do risco indiquem baixa detetabilidade, baixa evidenciabilidade, não-determinismo ou execução automática com impacto real  
  **Quando** os atributos do risco são avaliados face aos controlos mínimos do nível  
  **Então** aplicam-se os controlos equivalentes ao nível imediatamente superior e regista-se o racional do reforço de forma rastreável  

**Critérios de aceitação (DoD).**  
- [ ] Atributos do risco avaliados explicitamente para a aplicação (detetabilidade, evidenciabilidade, reprodutibilidade, delegação/execução automática)  
- [ ] Decisão de reforço (sim/não) documentada com racional técnico por atributo desencadeador  
- [ ] Quando reforço aplicado: controlos do nível superior associados à aplicação e rastreáveis ao pipeline/backlog  
- [ ] Reforço aplicado independentemente da presença explícita de IA (regra tecnologicamente neutra)  
- [ ] Execução automática coberta pelo apetite declarado e pela sua preparação verificada não conta como atributo desencadeador; preparação em falha conta  

:::

**Artefactos & evidências.** Registo de avaliação de atributos do risco anexo à classificação (`classificacao-aplicacao.yaml` ou ata); tabela `atributo | valor | desencadeia reforço? | controlos do nível superior aplicados`.  

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Avaliação obrigatória; reforço para os controlos de L2 quando um atributo o desencadeia |
| L2 | Sim | Avaliação obrigatória; reforço para os controlos de L3 quando um atributo o desencadeia |
| L3 | Sim | Já no nível mais alto; os atributos exigem controlos mais fortes a montante e evidência reforçada |

**Integração no SDLC.**  
| Fase | Trigger | Responsáveis | SLA |
|------|---------|-------------|-----|
| Classificação / Design | Após classificação inicial ou quando se introduz automação/assistência com impacto nos atributos | AppSec Engineer + Arquitetos de Software | Antes da aprovação de arquitetura |

**Ligações úteis.**
- [Controlos Mínimos por Nível de Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/matriz-controlos-por-risco)
- [Atributos do Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/atributos-risco)

---

### US-13 - Interdições de aceitação de risco em automação e apoio à decisão {#us-13---interdições-de-aceitação-de-risco-em-automação-e-apoio-à-decisão}

**Contexto.** Há situações em que a aceitação de risco (e de risco residual) é categoricamente proibida, independentemente da urgência, custo ou nível da aplicação. Sem um gate explícito de interdição, decisões/ações automatizadas com impacto real podem ser aceites sem revisão humana efetiva, ou com resultados não reproduzíveis, contornando os critérios formais de aceitação. A revisão humana efectiva é a revisão do acto ou, com apetite AP2 ou AP3 declarado, a revisão dos critérios e da amostra com a preparação verificada ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-registo)).  

:::userstory
**História.**   
Como **GRC/Compliance**, quero **bloquear qualquer aceitação de risco que recaia numa das situações interditas de automação/apoio à decisão**, para garantir que nenhum risco com impacto real é aceite sem revisão humana efetiva, reprodutibilidade e evidência.  

**Critérios de aceitação (BDD).**  
- **Dado** um pedido de aceitação de risco (ou de risco residual) que envolva automação ou apoio à decisão  
  **Quando** se verificam as condições de interdição  
  **Então** a aceitação é recusada se: ação automatizada com impacto real sem revisão humana efetiva; resultados não reprodutíveis/não validáveis de forma independente; ausência de evidência do funcionamento dos controlos; impacto legal/regulatório/reputacional significativo; ou aplicação L3 dependente exclusivamente de confiança implícita no mecanismo automatizado  

**Critérios de aceitação (DoD).**  
- [ ] Lista de condições de interdição verificada para cada decisão de aceitação que envolva automação/IA  
- [ ] Aceitação recusada (e registada como recusada) quando qualquer condição interdita se verifica  
- [ ] Evidência do funcionamento correto dos controlos exigida antes de qualquer aceitação válida  
- [ ] Em L3: confirmado que a decisão não depende exclusivamente de confiança implícita em automação/tooling não-determinístico  
- [ ] As interdições aplicam-se antes da alçada (Política 03 §7, ou Política 05 §6 numa exceção a controlo): uma aceitação interdita não se aprova a nenhum nível  

:::

**Artefactos & evidências.** Registo da decisão de aceitação/recusa com a checklist de interdições preenchida; entrada em ferramenta GRC com racional e aprovadores.  

> **Nota de IA:** Esta história aplica-se também a decisões e ações apoiadas em IA. O uso de IA não invalida por si só a aceitação de risco, mas condiciona-a quando reduz a detetabilidade de erros, diminui a evidenciabilidade das decisões, introduz não determinismo relevante ou executa ações com impacto real sem validação humana obrigatória. A prática é a mesma interdição desta história, com os mesmos níveis.

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Interdições aplicadas; aceitação com registo simplificado só fora das condições interditas |
| L2 | Sim | Interdições aplicadas; aceitação com validação formal e registo |
| L3 | Sim | Interdições aplicadas; recusa automática se a aceitação depender de mecanismo não determinístico ou não tiver revisão humana |

**Integração no SDLC.**  
| Fase | Trigger | Responsáveis | SLA |
|------|---------|-------------|-----|
| Validação / Aceitação de risco | Pedido de aceitação de risco ou risco residual envolvendo automação/IA | GRC/Compliance + AppSec Engineer | Antes do registo da aceitação |

**Ligações úteis.**
- [Critérios para Aceitação de Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco)
- [Análise de Risco Residual](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/risco-residual)

---

### US-14 - Adoção de modelo de classificação alternativo (DRP/BIA) mapeado para E/D/I {#us-14---adoção-de-modelo-de-classificação-alternativo-drpbia-mapeado-para-edi}

**Contexto.** A organização pode reutilizar uma classificação de impacto já existente (DRP/BIA ou outro método formal) desde que mapeie os seus resultados para o contexto de desenvolvimento aplicacional. Reutilizar uma classificação DRP/BIA sem mapeamento confirmado por análise de segurança pode importar uma criticidade desalinhada da exposição e da natureza dos dados da aplicação.  

:::userstory
**História.**   
Como **GRC/Compliance**, quero **adotar a classificação DRP/BIA existente como input e mapeá-la para o nível de risco L1–L3, confirmando o resultado por análise de segurança**, para evitar duplicação de esforço sem perder rigor na criticidade aplicacional.  

**Critérios de aceitação (BDD).**  
- **Dado** que existe uma classificação DRP/BIA atualizada para a aplicação  
  **Quando** é importada e mapeada (Crítico→Elevado, Importante/Médio→Médio, Não essencial/Baixo→Baixo)  
  **Então** o nível L1–L3 resultante é confirmado por análise de segurança considerando exposição e natureza dos dados, e divergências são registadas com ambos os racionais  

**Critérios de aceitação (DoD).**  
- [ ] Classificação DRP/BIA verificada como atualizada e correspondente ao âmbito da aplicação atual  
- [ ] Mapeamento DRP/BIA → L1–L3 aplicado e confirmado por análise de segurança (exposição + dados)  
- [ ] Aplicações multi-módulo classificadas por componente quando aplicável, não só globalmente  
- [ ] Divergência DRP vs. segurança registada com ambos os racionais e discutida com as equipas envolvidas  
- [ ] Classificação de impacto anexada/referenciada (link cruzado) no registo de risco versionado  

:::

**Artefactos & evidências.** Registo de risco com importação/ligação cruzada à ficha DRP/BIA; tabela `componente | classe DRP/BIA | nível L1–L3 | confirmação segurança | divergência/racional`.  

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Mapeamento directo admissível; confirmação leve |
| L2 | Sim | Mapeamento confirmado por análise de segurança e registado |
| L3 | Sim | Confirmação formal por segurança; classificação por componente quando a aplicação tem vários módulos |

**Integração no SDLC.**  
| Fase | Trigger | Responsáveis | SLA |
|------|---------|-------------|-----|
| Classificação inicial | Existência de DRP/BIA aplicável à aplicação | GRC/Compliance + AppSec Engineer | Antes da primeira release |

**Ligações úteis.**
- [Adoção de DRP/BIA](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/adopcao-drp-bia)
- [Modelo de Classificação por Eixos](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/modelo-classificacao-eixos)

---

### US-15 - Produção e manutenção do inventário central com autoridade de aprovação proporcional {#us-15---produção-e-manutenção-do-inventário-central-com-autoridade-de-aprovação-proporcional}

**Contexto.** O inventário central/GRC (CLA-008) é o artefacto de evidência primário em auditoria; tem de ser produzido e mantido atualizado, com a autoridade de aprovação proporcional ao nível (CLA-002) registada por aplicação. As US existentes consomem o inventário central mas nenhuma o produz; sem registo atualizado de nível, owner, data de revisão e autoridade aprovadora, a evidência de conformidade não é defensável em auditoria.  

:::userstory
**História.**   
Como **GRC/Compliance**, quero **manter um inventário central (ou GRC) atualizado com nível de classificação, data de última revisão, owner de segurança, estado de conformidade e autoridade de aprovação proporcional ao nível**, para que a evidência de classificação esteja acessível para auditoria sem preparação manual.  

**Critérios de aceitação (BDD).**  
- **Dado** que uma aplicação é classificada, reclassificada ou muda de responsável  
  **Quando** o inventário central é atualizado  
  **Então** cada aplicação consta com nível atual, data de última revisão, owner, estado de conformidade e autoridade aprovadora (L1 Tech Lead ou equivalente, L2 AppSec Engineer, L3 validação por AppSec Engineer e aprovação pelo CISO ou equivalente; `CLA-002`, Política 02 §6.2), acessível para auditoria sem preparação manual  

**Critérios de aceitação (DoD).**  
- [ ] Inventário central ou GRC existe e regista todas as aplicações com nível, data de revisão, owner e estado de conformidade  
- [ ] Aprovação registada pela autoridade proporcional ao nível (`CLA-002`, Política 02 §6.2): L1 Tech Lead ou equivalente, L2 AppSec Engineer, L3 validação por AppSec Engineer e aprovação pelo CISO ou equivalente — datada e atribuída ao responsável  
- [ ] Inventário atualizado após cada alteração de classificação ou transferência de responsabilidade  
- [ ] Inventário acessível para auditoria sem preparação manual  

:::

**Artefactos & evidências.** Inventário central/GRC; registo por aplicação `id | nível | data revisão | owner | estado conformidade | autoridade aprovadora | data aprovação`.  

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Entrada no inventário; aprovação pelo Tech Lead ou equivalente |
| L2 | Sim | Inventário com audit trail; aprovação pelo AppSec Engineer |
| L3 | Sim | Inventário com rastreamento granular; validação pelo AppSec Engineer e aprovação pelo CISO ou equivalente |

**Integração no SDLC.**  
| Fase | Trigger | Responsáveis | SLA |
|------|---------|-------------|-----|
| Governação | Classificação inicial, reclassificação ou transferência de responsabilidade | GRC/Compliance (mantém) + Tech Lead ou equivalente (aprova em L1) + AppSec Engineer (aprova em L2 e L3) + Gestão Executiva / CISO (aprova em L3; Política 02 §6.2) | Atualização ≤ 5 dias úteis após o evento |

**Ligações úteis.**
- [Catálogo de Requisitos de Classificação](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/catalogo-requisitos-classificacao)
- [Checklist de Revisão](/sbd-toe/sbd-manual/classificacao-aplicacoes/canon/checklist-revisao)

---

## 🚧 Cascata de Gates de Validação (US-05 em Contexto) {#-cascata-de-gates-de-validação-us-05-em-contexto}

A validação antes do go-live é implementada através de uma **cascata de gates sequenciais**, cada um verificando dimensões específicas de segurança em capítulos distintos. A falha em qualquer gate bloqueia promoção a produção.

```mermaid
flowchart TB
  R["Aplicação pronta para release<br/>Trigger: pipeline de promoção a staging/produção"] --> G1["Gate 1 · Requisitos & Risco (Cap 01)"]
  G1 --> G2["Gate 2 · Requisitos de Segurança (Cap 02)"]
  G2 --> G3["Gate 3 · Dependências & SBOM (Cap 05)"]
  G3 --> G4["Gate 4 · Artefactos CI/CD (Cap 07)"]
  G4 --> G5["Gate 5 · Infraestrutura & Containers (Cap 08/09)"]
  G5 --> G6["Gate 6 · Deploy & Monitorização (Cap 11/12)"]
  G6 --> OK["✅ Deploy em produção autorizado<br/>Timestamp de aprovação registado em audit trail central (Cap 14)"]
```

| Gate | Responsável | Valida | Bloqueia se |
|---|---|---|---|
| Gate 1 · Requisitos & Risco (Cap 01) | QA + AppSec Engineer | ✓ Classificação de risco atribuída (L1/L2/L3)<br/>✓ Matriz de controlos aplicáveis extraída<br/>✓ Ameaças esperadas mapeadas (STRIDE, MITRE ATT&CK) em L2/L3; opcional em L1 (US-06)<br/>✓ Nenhuma exceção de risco residual não-aprovada pendente | Risco residual > threshold aprovado ou exceções pendentes |
| Gate 2 · Requisitos de Segurança (Cap 02) | AppSec Engineer | ✓ Requisitos funcionalidade + segurança completos<br/>✓ Gestão de exceções: todas as exceções têm aprovação + SLA<br/>✓ Rastreamento requisito ↔ teste ↔ evidência completo | Requisitos incompletos ou exceções sem aprovação |
| Gate 3 · Dependências & SBOM (Cap 05) | DevOps + AppSec Engineer | ✓ SBOM completo em CycloneDX/SPDX (todas as dependências listadas)<br/>✓ Scan de vulnerabilidades: nenhum finding acima do limiar do nível sem mitigação ou exceção (Política 17 §4.1)<br/>✓ CVEs com risco > threshold têm mitigação/exceção documentada<br/>✓ Dependências verificadas em repositórios de reputação | Finding acima do limiar do nível sem mitigação ou exceção, ou SBOM incompleto |
| Gate 4 · Artefactos CI/CD (Cap 07) | DevOps + AppSec Engineer | ✓ Pipeline CI/CD: versionado, auditado, secrets em manager<br/>✓ Assinatura & proveniência de artefactos (in-toto, Cosign)<br/>✓ Testes de segurança integrados (SAST, dependency scanning, SBOM)<br/>✓ Logs de auditoria de cada deploy recolhidos e retidos | Pipeline não-auditado ou artefactos não-assinados |
| Gate 5 · Infraestrutura & Containers (Cap 08/09) | DevOps + Arquitetos | ✓ IaC versionado, aprovado, testado (Terraform, Helm, CloudFormation)<br/>✓ Imagens container: base segura, SBOM, scanning, assinadas<br/>✓ Policies de runtime (OPA/Kyverno) ativas e bloqueantes em L2/L3<br/>✓ Network policies e RBAC configurados | Imagem não-assinada ou policies não-ativas |
| Gate 6 · Deploy & Monitorização (Cap 11/12) | DevOps + AppSec Engineer + SRE | ✓ Apenas artefactos assinados são promovidos<br/>✓ Ambiente staging validado (testes + aprovações concluídas)<br/>✓ Monitorização + alertas ativados pré-deploy (logs, métricas, eventos)<br/>✓ Playbook de incidentes documentado e testado<br/>✓ Aprovação formal registada (assinatura, timestamp, audit trail) | Monitorização não-ativa ou aprovação não-documentada |

**Características Críticas da Cascata:**
- **Sequencial:** Cada gate é pré-requisito para o próximo (falha em gate N bloqueia gate N+1)
- **Distribuído:** Cada gate é propriedade de capítulo específico, mas supervisionado por AppSec centralizado (Cap 14)
- **Auditável:** Todas as decisões e aprovações são registadas com timestamp e responsável
- **Proporcional:** os limiares e a formalização de cada gate crescem com o nível (Política 17 §4). Em L1 bloqueiam os gates que a política manda bloquear nesse nível; a assinatura de artefactos e imagens é recomendada em L1 e obrigatória a partir de L2
- **Rastreável:** Gate 6 (Cap 11/12) alimenta matriz de rastreamento em Cap 14 para evidência de conformidade

---

## 📑 Artefactos esperados (por fase) {#-artefactos-esperados-por-fase}

| Fase         | Artefacto                          | Quem produz         | Onde fica                  | Evidência mínima                              |
|--------------|------------------------------------|---------------------|----------------------------|-----------------------------------------------|
| Início       | `classificacao-aplicacao.yaml`     | Developer / Scrum Master / Team Lead     | Repo `security/`           | Commit + revisão AppSec Engineer |
| Planeamento  | `matriz-controlos.md`              | Developer / Scrum Master / Team Lead     | Backlog / wiki             | requisitos referenciados (Cap. 02); aprovado AppSec |
| Revisão      | `classificacao-revisao.md`         | AppSec Engineer      | Repo `docs/`               | Issue/ata datada; decisão justificada |
| Release      | `checklist-go-live.md`             | QA                  | Pipeline CI/CD             | Aprovação formal AppSec Engineer + Gestão (L3) |
| Operação     | `risco-residual.md`                | GRC/Compliance    | Ferramenta GRC / repo      | Owner + TTL + critérios encerramento; aprovação |
| Periódico    | `classificacao-revisao-anual.md` (L1), `semestral.md` (L2), `trimestral.md` (L3) | AppSec Engineer + GRC/Compliance | Repo docs / GRC | Data revisão, justificação manter/alterar, próxima data |
| Aceitação    | `aceitacoes-risco.md` com TTL      | GRC/Compliance    | Ferramenta GRC / repo      | TTL definido, owner, critério encerramento, alertas |
| Artefactos   | `artefactos-tecnicos.md`           | DevOps/SRE + Arquitetos | Repo `platform/docs` | Classificação por artefacto, rastreamento REQ, aprovação AppSec |
| Contínuo     | `kpi-classificacao-YYYY-MM.md`    | GRC/Compliance    | Dashboard / Repositório de reporting | KPI 1-7, série temporal, alertas, recomendações |
| Governação   | `politicas-organizacionais.md` (4 políticas) | GRC/Compliance + AppSec | Docs / Wiki / Política | Aprovação Gestão Executiva, treinamento + attestation, auditoria |

> **Formato canónico de evidência** (sugestão): `id`, `data`, `eixos` (E/D/I), `nível`, `decisão`, `owner`, `ligações` (issues/PRs), `aprovadores`, `expiração` (se aplicável).

---

## 📊 Matriz de proporcionalidade L1–L3 {#-matriz-de-proporcionalidade-l1l3}

| Prática / Story                                 | L1 | L2 | L3 | Observações |
|-------------------------------------------------|----|----|----|-------------|
| US-01 - Classificação inicial                    | ✔  | ✔  | ✔  | Validação AppSec obrigatória em L2/L3 |
| US-02 - Aplicação da matriz (c/ requisitos do Cap. 02)        | ✔  | ✔  | ✔  | Rastreabilidade REQ para Cap. 02 |
| US-03 - Revisão por alteração relevante          | ✔  | ✔  | ✔  | Event-based, cascata a US-02/US-06; em L3, verificação de triggers no planeamento de cada iteração (Política 04 §7) |
| US-04 - Risco residual                           | ✔ (registo simplificado) | ✔ | ✔  | Alçada da Política 03 §7; Gestão Executiva/CISO também em L3 |
| US-05 - Validação go-live                        | ✔ | ✔ | ✔  | Aprovação AppSec + Gestão em L3 |
| US-06 - Mapeamento de ameaças                    | (opcional) | ✔ | ✔  | Validação Arquitetos; escala de risco crítico |
| **US-07 - Revisão periódica time-based**        | ✔  | ✔  | ✔  | Cadência: 12m / 6m / 3m (obrigatória em todos os níveis) |
| **US-08 - Aceitação com TTL**                    | ✔ (registo simplificado) | ✔ | ✔  | Alçada e expiração da Política 03 §7–§8; TTL da Política 05 §7; re-aprovação obrigatória |
| US-09 - Classificação de artefactos técnicos    | ✔ | ✔ | ✔  | Aplica controlos Cap. 07/08/09; Arquitetos valida |
| **US-10 - KPIs e Reporting**                    | ✔ (básico) | ✔ | ✔  | Cadência por nível da Política 35 §5 (gestão: anual, semestral, trimestral) |
| **US-11 - Políticas Organizacionais Formais**   | ✔ (simplificado) | ✔ | ✔  | 4 políticas obrigatórias (simplificadas em L1); treinamento + auditoria |
| US-12 - Reforço de controlos por atributos do risco | ✔ | ✔ | ✔ | Avaliação obrigatória; reforço para o nível imediatamente superior quando um atributo o desencadeia |
| US-13 - Interdições de aceitação de risco em automação | ✔ | ✔ | ✔ | Interdições verificadas antes da alçada; em L3, recusa se a decisão depende só de confiança no mecanismo automatizado |
| US-14 - Adoção de classificação DRP/BIA | ✔ (se adotada) | ✔ (se adotada) | ✔ (se adotada) | Aplica-se quando a organização reutiliza uma classificação DRP/BIA; confirmação por análise de segurança, formal em L3 |
| US-15 - Inventário central com aprovação proporcional | ✔ | ✔ | ✔ | `CLA-008`; aprovação por nível do `CLA-002` |

---

## 📝 Recomendações operacionais {#-recomendações-operacionais}

- Integrar a classificação de risco desde o **kick-off** do projeto.  
- Reavaliar a classificação **por alteração** e **por calendário** (time-based).  
- Manter a documentação **versionada e rastreável** em repositório controlado.  
- Mapear requisitos diretamente para **os requisitos do Cap. 02** no backlog.  
- Exigir **TTL/expiração** em todas as aceitações de risco.  
- Validar proporcionalidade no go-live e documentar evidências.  
- Consolidar **KPIs** organizacionais para *compliance* e melhoria contínua.  
- Alinhar práticas com as **políticas organizacionais** de classificação, exceções e revisão periódica.
