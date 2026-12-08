---
id: aplicacao-lifecycle
title: Como Fazer
description: Integração prática das práticas de governação, exceções e contratação no ciclo de vida SbD-ToE
tags: [tipo:aplicacao, ciclo-vida, governanca, contratacao, excecoes, rastreabilidade]
genia: us-format-normalization
---

# Aplicação de Governança & Contratação no Ciclo de Vida

## 🧭 Quando aplicar {#-quando-aplicar}

| Fase / Evento | Ação esperada | Evidência |
|---------------|--------------|-----------|
| Planeamento | Definir cláusulas contratuais e métricas | Documentos aprovados |
| Governação | Registar exceções, aplicar cláusulas em fornecedores | Registo GRC |
| Validação | Auditorias a fornecedores, revisões de exceções | Relatórios de auditoria |
| Operações | Reporting contínuo de KPIs | Dashboards |
| Auditoria | Revisão organizacional | Relatório consolidado |

---

## 👥 Quem executa cada ação {#-quem-executa-cada-ação}

| Papel | Responsabilidade |
|-------|------------------|
| **Developer** | Registar exceções e cumprir políticas |
| **AppSec Engineer** | Validar exceções, supervisionar rastreabilidade |
| **DevOps / SRE** | Assegurar execução técnica conforme cláusulas |
| **Gestão Executiva** | Aprovar risco residual |
| **Jurídico + Procurement** | Integrar cláusulas de segurança em contratos |
| **GRC / Compliance** | Consolidar métricas e auditar fornecedores |

---

## 📖 User Stories normalizadas {#-user-stories-normalizadas}

### US-01 - Processo formal de exceções com alçadas por nível de risco {#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco}
**Contexto.** Quando não há um processo formal de exceções, os controlos deixam de ser cumpridos sem que ninguém o saiba; quando as alçadas não estão definidas por nível de risco, as decisões ficam inconsistentes e a responsabilidade dispersa.  

:::userstory
**História.**   
Como **Developer** (proponente), quero submeter exceções de segurança num fluxo formal que as encaminha para a alçada da Política 05 §6, pelo nível da aplicação e pela severidade, para assegurar aprovação proporcional ao risco, prazo e reavaliação.  

**Critérios de aceitação (BDD).**  
- **Dado** que um controlo não pode ser cumprido numa aplicação classificada como L1, L2 ou L3  
  **Quando** a exceção é submetida com justificação técnica e compensação  
  **Então** ela é roteada para alçada apropriada, avaliada, e aprovada ou rejeitada  
- **E** a revalidação é automaticamente agendada para a data de expiração, dentro do TTL da Política 05 §7  
- **Dado** uma exceção de severidade Critical numa aplicação L3  
  **Quando** é submetida  
  **Então** é recusada sem encaminhamento: o Critical não é aceitável em L3  

**Checklist.**  
- [ ] Exceção registada em ferramenta GRC com campos obrigatórios: aplicação, risco (L1–L3), controlo em falta, justificação, compensação, owner; em L1 basta a forma simples, numa linha, com o prazo (no máximo 90 dias) e o aprovador da Política 05 §6 (`GOV-005`)  
- [ ] Alçada determinada automaticamente pelo nível e pela severidade, conforme a Política 05 §6; quem pede a exceção não a aprova ([incompatibilidade de papéis](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro))  
- [ ] Aprovação formal recebida (assinatura digital ou registo de timestamp)  
- [ ] Calendário de revalidação criado e owner notificado (15 dias antes da expiração, ou a meio do TTL se este for inferior a 30 dias)  
- [ ] Issue de mitigação criada no backlog de segurança para próxima release  
- [ ] Notificação automática enviada a owner se exceção se aproxima de vencer  
- [ ] Compensação explícita registada e evidência da decisão retida pelo período da política aplicável  

:::

**Artefactos & evidências.** Registo exceções versionado, Decisão formalizada com alçada, Calendário de revalidação, Issue no backlog, Notificações automáticas  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Registo formal na forma simples: uma linha com dono, prazo ≤ 90 dias e aprovador da Política 05 §6 (`GOV-005`) |
| L2    | Sim | Registo formal completo |
| L3    | Sim | Registo formal completo |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Governação | Sempre que há desvio | Developer (submissão) + AppSec Engineer (avaliação) + aprovador da alçada da Política 05 §6 | Aprovação em 5 dias (L1–L2), 3 dias (L3) (escolha do Manual); alerta de revalidação 15 dias antes do vencimento, ou a meio do TTL se este for inferior a 30 dias |
| Sprint review | Revisão de fim de iteração (Sprint Review, em Scrum), em L3: estado das exceções ativas da aplicação | AppSec Engineer + Product Owner | Estado revisto em cada iteração (Política 05 §9); a reavaliação periódica é a da [US-07](#us-07---ciclo-contínuo-de-revisão-e-reavaliação-de-exceções) |

**Exceções por domínio.**

As exceções a controlos seguem a Política 05; a aceitação de risco residual (Caps. 01 e 03) segue a Política 03, e as exceções a CVE (Cap. 05) a Política 12.

| Capítulo | Gatilho do domínio | História | Especificidades |
|---|---|---|---|
| 01 Classificação | Aceitação de risco residual ligada à classificação da aplicação | [01-US-08](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle#us-08---aceitação-de-risco-com-ttl-e-revalidação-obrigatória); interdições em [01-US-13](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle#us-13---interdições-de-aceitação-de-risco-em-automação-e-apoio-à-decisão) | [Critérios de aceitação de risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco) |
| 02 Requisitos | Requisito obrigatório para o nível que não se aplica | [02-US-03](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-03---gestão-de-exceções-com-ttl-e-revalidação-obrigatória) | [Gestão de exceções](/sbd-toe/sbd-manual/requisitos-seguranca/addon/gestao-excecoes) |
| 03 Threat modeling | Ameaça identificada que fica sem mitigação (risco aceite) | [03-US-04](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-04---justificação-formal-de-risco-aceite) | — (segue a 01-US-08) |
| 04 Arquitetura | Controlo ARC que a arquitetura não cumpre (ADR) | [04-US-10](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-10---gestão-de-exceções-arquiteturais-com-controlos-compensatórios) | [Exceções de arquitetura](/sbd-toe/sbd-manual/arquitetura-segura/addon/excecoes) |
| 05 Dependências | CVE numa dependência sem correção viável | [05-US-04](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-04---exceções-a-cves-formais-e-temporárias) | [Exceções e aceitação de risco](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/excecoes-e-aceitacao-risco) |
| 06 Desenvolvimento | Finding SAST, linter ou revisão de código que fica no código | [06-US-05](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-05---gestão-de-exceções-técnicas) | [Exceções e justificações](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/excecoes-e-justificacoes) |
| 07 CI/CD | Bypass de um gate ou de uma política de pipeline | [07-US-10](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-10---gestão-de-exceções-bypass-controlado) | [Exceções e visibilidade](/sbd-toe/sbd-manual/cicd-seguro/addon/controle-excecoes-visibilidade) |
| 08 IaC | Regra de policy-as-code violada por um módulo ou recurso | [08-US-14](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-14---exceções-formais-em-iac) | [Exceções em IaC](/sbd-toe/sbd-manual/iac-infraestrutura/addon/gestao-excecoes) |
| 09 Containers | Finding ou política de admission que bloqueia uma imagem | [09-US-17](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-17---exceções-temporárias-a-findingspolicies-com-ttl-compensações-e-revalidação) | [Exceções em containers](/sbd-toe/sbd-manual/containers-imagens/addon/excecoes-containers) |
| 10 Testes | Finding de teste que segue para release; override de um gate | [10-US-07](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-07---critérios-de-release-e-aceitação-de-risco) (release); regra de decisão em [10-US-16](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-16---separação-formal-entre-sinal-automático-e-decisão-de-bloqueiooverride) | — |
| 11 Deploy | Gate de deploy não cumprido; deploy de emergência (*break glass*) | [11-US-03](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-03---gates-de-aprovação-no-deploy) | [Exceções em deploy](/sbd-toe/sbd-manual/deploy-seguro/addon/excecoes-deploy) |
| 12 Operações | Supressão de alerta; retenção de logs abaixo do mínimo | [12-US-14](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-14---não-logging-de-secrets-e-gestão-de-exceções-operacionais) | [Exceções em operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/excecoes-operacoes) |
| 13 Formação | Acesso antes de concluir o onboarding obrigatório | — (a checklist da 13-US-01 já pede exceções documentadas com aprovação AppSec/Gestão) | — |
| 14 Governação | Processo transversal e ciclo de reavaliação | 14-US-01 (esta) e [14-US-07](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-07---ciclo-contínuo-de-revisão-e-reavaliação-de-exceções) | [Processo canónico](/sbd-toe/sbd-manual/governanca-contratacao/addon/processo-excecoes) |

---

### US-02 - Cláusulas contratuais de segurança {#us-02---cláusulas-contratuais-de-segurança}
**Contexto.** Um fornecedor sem cláusulas de segurança no contrato pode comprometer toda a cadeia de fornecimento sem que a organização tenha forma de o exigir ou verificar.  

:::userstory
**História.**   
Como **Jurídico + Procurement**, quero **incluir cláusulas SbD-ToE em contratos**, para **garantir conformidade de fornecedores**.  

**Critérios de aceitação (BDD).**  
- **Dado** contrato novo ou renovação de contrato  
  **Quando** cláusulas são aplicadas ou revistas  
  **Então** fornecedor compromete-se a cumprir práticas de segurança  

**Checklist.**  
- [ ] Cláusulas publicadas em modelo contratual  
- [ ] Contratos validados juridicamente  
- [ ] Monitorização de conformidade  
- [ ] Cláusulas revistas em cada renovação de contrato (GOV-006)  
- [ ] Registo das cláusulas aplicadas por contrato ativo, proporcionais ao nível (GOV-006)  
- [ ] Recomendado em L2 e L3: fornecedores de SaaS e de API com cláusula de notificação prévia de alterações materiais e de descontinuação (Política 33 §4.2)  

:::

**Artefactos & evidências.** Contratos, cláusulas  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Cláusulas mínimas |
| L2    | Sim | Cláusulas completas; notificação prévia de alterações recomendada (SaaS e API) |
| L3    | Sim | Cláusulas completas + auditorias; notificação prévia de alterações recomendada (SaaS e API) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Planeamento | Contrato novo | Jurídico + Procurement | Conforme ciclo da US |
| Planeamento | Renovação de contrato | Jurídico + Procurement | Cláusulas revistas antes da renovação |

---

### US-03 - Validação contínua de fornecedores {#us-03---validação-contínua-de-fornecedores}
**Contexto.** Um fornecedor comprometido propaga o risco para as aplicações e os dados a que tem acesso.  

:::userstory
**História.**   
Como **GRC / Compliance**, quero **validar fornecedores de forma contínua**, para **assegurar conformidade e segurança contratual**.  

**Critérios de aceitação (BDD).**  
- **Dado** fornecedor ativo  
  **Quando** auditoria ocorre  
  **Então** relatório documenta conformidade  

**Checklist.**  
- [ ] Auditoria anual (L2), semestral (L3) e por evento crítico (GOV-010); em L1, reavaliação obrigatória nos gatilhos da Política 33 §6.2 e auditoria anual recomendada  
- [ ] Relatório publicado  
- [ ] Findings registados  

:::

**Artefactos & evidências.** Relatórios de auditoria  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim (por evento) | Reavaliação nos gatilhos da [Política 33 §6.2](/sbd-toe/assets/policies/policy-contratacao-segura#62-reavaliação-periódica); auditoria anual recomendada |
| L2    | Sim | Auditoria anual (`GOV-010`) |
| L3    | Sim | Auditoria semestral (`GOV-010`) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Validação | Auditoria de fornecedor ativo | GRC / Compliance | Auditoria anual (L2), semestral (L3) e por evento crítico |

---

### US-04 - Rastreabilidade organizacional {#us-04---rastreabilidade-organizacional}
**Contexto.** A gestão só tem visibilidade sobre o estado de segurança das aplicações se as decisões e a sua evidência forem rastreáveis.  

:::userstory
**História.**   
Como **AppSec Engineer**, quero **agregar práticas de segurança por projeto em dashboard organizacional**, para **dar visibilidade e medir adoção**.  

**Critérios de aceitação (BDD).**  
- **Dado** projetos ativos  
  **Quando** métricas são recolhidas  
  **Então** dashboard mostra estado global  

**Checklist.**  
- [ ] Dashboard configurado  
- [ ] Métricas por capítulo recolhidas  
- [ ] Relatórios entregues à direção  

:::

**Artefactos & evidências.** Dashboard, relatórios  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Recomendado | Registo básico (`GOV-008` aplica-se a partir de L2) |
| L2    | Sim | Relatórios; dashboard recomendado (Política 34 §6) |
| L3    | Sim | Relatórios e dashboard |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Operação | Recolha de métricas de projetos ativos | AppSec Engineer + GRC / Compliance | Conforme ciclo da US |

---

### US-05 - KPIs de governação {#us-05---kpis-de-governação}
**Contexto.** A melhoria do programa de governação só se demonstra com métricas definidas e recolhidas de forma regular.  

:::userstory
**História.**   
Como **Gestão Executiva**, quero **definir e monitorizar KPIs de governação**, para **avaliar eficácia do programa SbD-ToE**.  

**Critérios de aceitação (BDD).**  
- **Dado** o ciclo de reporte da Política 35 §5: anual (L1), semestral (L2), trimestral (L3)  
  **Quando** KPIs são medidos  
  **Então** relatório é partilhado com direção  

**Checklist.**  
- [ ] KPIs definidos (ex.: exceções, fornecedores auditados)  
- [ ] Métricas recolhidas  
- [ ] Relatório partilhado  

:::

**Artefactos & evidências.** Relatórios KPIs  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Básico: KPIs mínimos de conformidade e reporte anual (Política 35 §2) |
| L2    | Sim | KPIs completos |
| L3    | Sim | KPIs completos |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Auditoria | Ciclo de reporte de KPIs | Gestão Executiva + GRC / Compliance | Conforme a Política 35 §5: anual (L1), semestral (L2), trimestral (L3) |

---

### US-06 - Execução de fluxo formal de validação de fornecedores {#us-06---execução-de-fluxo-formal-de-validação-de-fornecedores}
**Contexto.** Um fornecedor que não foi validado introduz na cadeia de fornecimento um risco que não está registado nem rastreado.  

:::userstory
**História.**   
Como **Procurement Officer**, quero **executar o fluxo formal de validação de fornecedores (questionário → análise AppSec → aprovação)**, para **garantir que novos fornecedores cumprem requisitos mínimos antes do onboarding**.  

**Critérios de aceitação (BDD).**  
- **Dado** um novo fornecedor com acesso a dados, código ou pipelines  
  **Quando** o fluxo de validação é iniciado  
  **Então** questionário é enviado, analisado por AppSec, e aprovação/exceção é registada  

**Checklist.**  
- [ ] Checklist de validação preenchido (questionário, cláusulas, evidência)  
- [ ] Análise técnica por AppSec Engineer documentada  
- [ ] Decisão formalizada (Aprovação / Rejeição / Exceção) registada em GRC  
- [ ] Owner de Fornecedor designado e notificado  
- [ ] Em L3: aprovação condicionada a SBOM (software desenvolvido), CBOM ou declaração criptográfica do que fornece (e, se sustenta uma função abrangida pelo `ENC-010`, o seu plano de migração), SLA de notificação de incidentes e cláusula de direito formal de auditoria (GOV-007; Política 33 §3.1, §4.1 e §4.2)  

:::

**Artefactos & evidências.** Formulário de questionário, Relatório de análise AppSec, Registo GRC  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Questionário ou checklist |
| L2    | Sim | Questionário ou checklist + análise AppSec |
| L3    | Sim | Como L2 + SBOM, CBOM ou declaração criptográfica, SLA de notificação de incidentes e direito formal de auditoria |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Planeamento | Novo fornecedor com acesso a dados, código ou pipelines; início do fluxo de validação | AppSec Engineer + Procurement Officer | 2 semanas (L1 e L2), 1 semana (L3) (escolha do Manual) |

**Ligações úteis.**  
- [Modelo de Validação de Fornecedores](./addon/modelo-validacao-fornecedores)
- [Exemplos Práticos](./addon/exemplos-aplicacao-governanca)

---

### US-07 - Ciclo contínuo de revisão e reavaliação de exceções {#us-07---ciclo-contínuo-de-revisão-e-reavaliação-de-exceções}
**Contexto.** Uma exceção que ninguém acompanha deixa de ser temporária e torna-se um risco permanente por mitigar.  

:::userstory
**História.**   
Como **AppSec Engineer**, quero reavaliar as exceções quando um evento muda o seu pressuposto e rever periodicamente o conjunto das exceções ativas de cada aplicação, para que nenhuma exceção sobreviva ao contexto que a justificou.  

**Critérios de aceitação (BDD).**  
- **Dado** uma exceção ativa  
  **Quando** ocorre um incidente ligado ao controlo, uma alteração de arquitetura ou de classificação, ou a release de go-live  
  **Então** é reavaliada antes do prazo e mantida, encerrada ou escalada  
- **Dado** uma exceção ativa  
  **Quando** chega a data de expiração (TTL da Política 05 §7)  
  **Então** é reavaliada e encerrada, renovada com nova aprovação ou escalada (Política 05 §8), e o relatório vai ao owner de segurança  

**Checklist.**  
- [ ] Datas de expiração registadas pelos TTL da Política 05 §7 (cada renovação é a reavaliação periódica da exceção)  
- [ ] Registo de exceção atualizado com nova data de revisão  
- [ ] Reavaliação documentada (mantém-se, prolonga-se, encerra-se)  
- [ ] Owner de Segurança notificado e decisão aprovada  
- [ ] Exceção expirada sem reavaliação registada como incumprimento ativo e escalada para AppSec (Política 05 §8)  
- [ ] Em L3, estado das exceções revisto na sprint review (Política 05 §9)  

:::

**Artefactos & evidências.** Tabela de exceções com prazos, Relatório de reavaliação, Notificação a owner  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Reavaliação por evento e na expiração, na forma simples (`GOV-005`) |
| L2    | Sim | Reavaliação em cada renovação (Política 05 §7–§8); exceções renovadas várias vezes revistas na revisão de classificação (Política 04) |
| L3    | Sim | Como em L2, e o estado das exceções revisto em cada iteração (Política 05 §9) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Operação | Expiração (TTL da Política 05 §7), Incidente crítico, Mudança arquitetura | AppSec Engineer + GRC / Compliance | Reavaliação em 5 dias úteis |
| Validação | Renovação da exceção (Política 05 §7), Incidente crítico, Mudança arquitetura | AppSec Engineer + GRC / Compliance | Reavaliação em 5 dias úteis |

**Ligações úteis.**  
- [Validação Continuada](./addon/validacao-continuada)

---

### US-08 - Repositório de conformidade por aplicação (controlo sistemático) {#us-08---repositório-de-conformidade-por-aplicação-controlo-sistemático}
**Contexto.** Sem um repositório centralizado, os auditores e a gestão não conseguem ver o estado de segurança das aplicações.  

:::userstory
**História.**   
Como **AppSec Engineer + Scrum Master / Team Lead**, quero **manter um repositório estruturado de conformidade para cada aplicação**, para **consolidar estado de todas as práticas SbD-ToE e facilitar auditorias internas e externas**.  

**Critérios de aceitação (BDD).**  
- **Dado** uma aplicação classificada como L1, L2 ou L3  
  **Quando** o repositório é criado ou atualizado  
  **Então** reflete estado de todos os capítulos (2–13) em checklist estruturado  

**Checklist.**  
- [ ] Repositório criado (ficheiro YAML, MD versionado ou dashboard GRC)  
- [ ] Checklist por capítulo (02–13) incluído com estado binário (Sim/Não/Exceção)  
- [ ] Evidência de validação ligada (links a relatórios, testes, scans, auditorias)  
- [ ] Histórico de alterações mantido e auditável  
- [ ] Classificação da aplicação (nível e data da última classificação) e Tech Lead responsável registados ([Política 34 §3.1](/sbd-toe/assets/policies/policy-rastreabilidade-organizacional#31-formato-e-conteúdo-mínimo))  
- [ ] Em L2/L3: ligação ao owner de segurança ([US-09](#us-09---designação-formal-de-owners-de-segurança-por-aplicação)), às exceções ativas ([US-01](#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco)) e aos fornecedores validados ([US-06](#us-06---execução-de-fluxo-formal-de-validação-de-fornecedores)) (GOV-008; Política 34 §3.1)  
- [ ] Atualizado por release relevante, evento crítico ou mudança de risco (alteração de nível de criticidade, arquitetura ou owner; Política 34 §3.2)  

:::

**Artefactos & evidências.** Ficheiro de conformidade (YAML/MD), Links a relatórios de validação, Histórico de versões  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Recomendado | Registo básico (`GOV-008` aplica-se a partir de L2) |
| L2    | Sim | Repositório por aplicação |
| L3    | Sim | Repositório por aplicação |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Planeamento | Criação ou atualização do repositório; release relevante, evento crítico ou mudança de risco | AppSec Engineer + Scrum Master / Team Lead + GRC / Compliance | Atualização por release ou 5 dias após evento crítico |
| Governação | Criação ou atualização do repositório; release relevante, evento crítico ou mudança de risco | AppSec Engineer + Scrum Master / Team Lead + GRC / Compliance | Atualização por release ou 5 dias após evento crítico |
| Validação | Criação ou atualização do repositório; release relevante, evento crítico ou mudança de risco | AppSec Engineer + Scrum Master / Team Lead + GRC / Compliance | Atualização por release ou 5 dias após evento crítico |

**Ligações úteis.**  
- [Controlo Sistemático das Práticas SbD-ToE](./addon/controlos-praticas-sbd)
- [Rastreabilidade Organizacional](./addon/rastreabilidade-organizacional)

---

### US-09 - Designação formal de owners de segurança por aplicação {#us-09---designação-formal-de-owners-de-segurança-por-aplicação}
**Contexto.** Quando nenhuma pessoa responde pela segurança de uma aplicação, as exceções e as validações ficam por acompanhar.  

:::userstory
**História.**   
Como **Gestão Executiva**, quero **designar formalmente um owner de segurança (por exemplo, o Security Champion) por cada aplicação**, para **garantir responsabilização clara, continuidade de decisões de segurança e comunicação de risco**.  

**Critérios de aceitação (BDD).**  
- **Dado** uma aplicação classificada como L1, L2 ou L3  
  **Quando** o owner de segurança é designado  
  **Então** ele é responsável pela submissão de exceções, validações, comunicação de risco e cumprimento de políticas  

**Checklist.**  
- [ ] Owner de segurança designado por escrito (e-mail oficial, documento, HR system)  
- [ ] Responsabilidades documentadas (exceções, validação, comunicação, rastreabilidade)  
- [ ] Formação em SbD-ToE completada (Cap. 13 - Formação e Onboarding): obrigatória em L2/L3, recomendada em L1  
- [ ] Registo centralizado mantido (Git, Confluence, SharePoint)  
- [ ] Notificação formal ao owner anterior (se houver rotação)  

:::

**Artefactos & evidências.** Documento de designação, Comprovativo de formação, Registo centralizado de owners  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Owner designado (pode ser o Tech Lead) |
| L2    | Sim | Owner designado |
| L3    | Sim | Owner designado |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Planeamento | Aplicação L1–L3; arranque do projeto ou rotação de owner | Gestão Executiva + Security Champion + AppSec Engineer | Designação no arranque do projeto ou mudança de owner |

**Ligações úteis.**  
- [Modelo de Governação](./addon/modelo-governancao)
- [Formação e Onboarding (Cap. 13)](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle)  

---

### US-10 - Validação periódica de aplicações (ciclo de conformidade) {#us-10---validação-periódica-de-aplicações-ciclo-de-conformidade}
**Contexto.** Sem validações recorrentes, os desvios só são detetados numa auditoria ou num incidente.  

:::userstory
**História.**   
Como **AppSec Engineer + GRC / Compliance**, quero **executar validações periódicas de conformidade com SbD-ToE em cada aplicação**, para **assegurar que requisitos continuam aplicados e eficazes, detetar desvios cedo, e manter evidência atualizada**.  

**Critérios de aceitação (BDD).**  
- **Dado** um calendário de revisões definido por criticidade (L3 trimestral, L2 semestral; em L1, revisão por evento da Política 34 §5.1 e anual recomendada)  
  **Quando** ciclo de revisão chega  
  **Então** aplicação é reavaliada, evidência recolhida, e status atualizado no repositório  

**Checklist.**  
- [ ] Calendário de revisões definido e comunicado ao Scrum Master / Team Lead  
- [ ] Checklist de validação por capítulo executado  
- [ ] Evidência recolhida (testes, scans, revisões, auditorias externas)  
- [ ] Relatório de conformidade gerado com status claro  
- [ ] Findings e desvios registados em sistema de tracking (Jira, etc.)  
- [ ] Plano de ação criado para não-conformidades críticas  

:::

**Artefactos & evidências.** Relatório de validação por ciclo, Checklist preenchido, Plano de ação para findings, Histórico de ciclos  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim (por evento) | Revisão nos gatilhos da [Política 34 §5.1](/sbd-toe/assets/policies/policy-rastreabilidade-organizacional#51-cadência-de-validação); ciclo anual recomendado (`GOV-010` só em L2/L3) |
| L2    | Sim | Semestral (`GOV-010`) |
| L3    | Sim | Trimestral (`GOV-010`) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Validação | Calendário cíclico, Release relevante, Incidente crítico | AppSec Engineer + GRC / Compliance + Scrum Master / Team Lead | Ciclo completado em 2 semanas desde trigger |
| Auditoria | Calendário cíclico, Release relevante, Incidente crítico | AppSec Engineer + GRC / Compliance + Scrum Master / Team Lead | Ciclo completado em 2 semanas desde trigger |

**Ligações úteis.**  
- [Validação Continuada](./addon/validacao-continuada)
- [Controlo Sistemático das Práticas](./addon/controlos-praticas-sbd)

---

### US-11 - Consolidação de KPIs de governação e maturidade {#us-11---consolidação-de-kpis-de-governação-e-maturidade}
**Contexto.** As decisões executivas sobre a eficácia do SbD-ToE precisam de métricas consolidadas que as fundamentem.  

:::userstory
**História.**   
Como **CISO + Gestão Executiva**, quero **consolidar e reportar KPIs de governação (exceções, fornecedores auditados, conformidade por capítulo, maturidade)**, para **avaliar objetivamente a maturidade de segurança da organização e tomar decisões estratégicas**.  

**Critérios de aceitação (BDD).**  
- **Dado** dados de conformidade e exceções por aplicação  
  **Quando** ciclo de reporting chega (trimestral/semestral)  
  **Então** KPIs são calculados, visualizados e reportados à direção  

**Checklist.**  
- [ ] KPIs definidos (ex: % aplicações com rastreabilidade, % exceções resolvidas, % fornecedores auditados, nível maturidade SAMM/SSDF), incluindo pelo menos: exceções ativas por domínio, % aplicações com owner atribuído, % contratos com cláusulas de segurança (GOV-011)  
- [ ] Targets dos KPIs aprovados pelo CISO / Gestão Executiva ([Política 35 §9](/sbd-toe/assets/policies/policy-kpis-governacao#9-responsabilidades)); desvios face aos thresholds geram ação corretiva, de imediato nos thresholds de intervenção da Política 35 §6 (GOV-011)  
- [ ] Dashboard configurado com métricas por capítulo e por aplicação  
- [ ] Dados agregados de todos os projetos, equipas e fornecedores  
- [ ] Relatório consolidado entregue à Gestão Executiva, CISO e GRC  
- [ ] Tendências identificadas e recomendações incluídas  
- [ ] Histórico mantido para análise evolutiva  
- [ ] Em L3: avaliação de maturidade (OWASP SAMM, NIST SSDF ou equivalente) pelo menos anual, documentada e comparada com a anterior, com plano de evolução com metas, owners e prazos, apresentada à Gestão Executiva (GOV-012; [Política 35 §7](/sbd-toe/assets/policies/policy-kpis-governacao#7-avaliação-de-maturidade))  

:::

**Artefactos & evidências.** Dashboard de KPIs, Relatório consolidado trimestral/semestral, Histórico de tendências, Análise executiva, Registo de ações corretivas por desvio, Avaliação anual de maturidade e plano de evolução (L3)  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Básico: KPIs mínimos de conformidade e reporte anual (Política 35 §2) |
| L2    | Sim | KPIs consolidados |
| L3    | Sim | KPIs consolidados + avaliação de maturidade anual (`GOV-012`) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Auditoria | Conforme a Política 35: anual (L1), semestral (L2), trimestral (L3) | GRC / Compliance + AppSec Engineer + CISO | Relatório publicado 5 dias após fim do período |
| Operação | Conforme a Política 35: anual (L1), semestral (L2), trimestral (L3) | GRC / Compliance + AppSec Engineer + CISO | Relatório publicado 5 dias após fim do período |
| Auditoria | Avaliação de maturidade, em L3 | GRC / Compliance + AppSec Engineer + CISO | Pelo menos anual; resultado no relatório anual à Gestão Executiva (Política 35 §7) |

**Ligações úteis.**  
- [Governação e Maturidade](./addon/governancao-maturidade)
- [Rastreabilidade Organizacional](./addon/rastreabilidade-organizacional)

---

### US-12 - Formalização de modelo de governação por nível de risco {#us-12---formalização-de-modelo-de-governação-por-nível-de-risco}
**Contexto.** Sem um modelo formal documentado, as decisões de segurança ficam dispersas entre a AppSec, a gestão e o jurídico, e a falta de critérios explícitos de aprovação por nível gera decisões inconsistentes e risco que não fica rastreado.

:::userstory
**História.**   
Como **CISO + AppSec Engineer**, quero **formalizar e documentar o modelo de governação com níveis de alçada explícitos, papéis e responsabilidades claras**, para **garantir que decisões de segurança são tomadas com autoridade apropriada, consistência, e rastreabilidade completa**.

**Critérios de aceitação (BDD).**  
- **Dado** que a organização adota SbD-ToE  
  **Quando** um novo modelo de governação é definido ou revisto  
  **Então** ele é documentado com alçadas por L1–L3, aprovado por direção, e comunicado a todos os stakeholders  

**Checklist.**  
- [ ] Documento formal de "Política de Governação de Segurança SbD-ToE" aprovado por direção  
- [ ] Níveis de alçada definidos por nível (L1–L3) e por severidade, conforme a [Política 05 §6](/sbd-toe/assets/policies/policy-gestao-excecoes#6-alçadas-de-aprovação-por-nível-e-severidade) (exceções) e a [Política 03 §7](/sbd-toe/assets/policies/policy-aceitacao-risco#7-alçadas-de-aprovação) (aceitação de risco)  
- [ ] Papéis e responsabilidades mapeados por função (Dev, AppSec, Gestão, Jurídico, GRC, CISO)  
- [ ] Template de registo de decisão criado (Jira / SharePoint / Git) com campos obrigatórios  
- [ ] Fluxo de escalação documentado com SLAs por nível  
- [ ] Formação executada para todos os approvers (Cap. 13 - trilho formativo do perfil, Política 37 §4)  
- [ ] Comunicação oficial publicada em canais corporativos  

:::

**Artefactos & evidências.** Documento de Política, Template de Decisão, Repositório de decisões registadas, Comprovativo de formação dos approvers, Email de comunicação  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Modelo aprovado pela direção, com as alçadas das Políticas 05 §6 e 03 §7 |
| L2    | Sim | Modelo aprovado pela direção |
| L3    | Sim | Modelo aprovado pela direção |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Planeamento | Arranque SbD-ToE, revisão anual, mudança organizacional | CISO + AppSec Engineer + GRC / Compliance + Jurídico | Publicação em 2 semanas |
| Governação | Arranque SbD-ToE, revisão anual, mudança organizacional | CISO + AppSec Engineer + GRC / Compliance + Jurídico | Publicação em 2 semanas |

**Ligações úteis.**  
- [Modelo de Governação](./addon/modelo-governancao)
- [Exemplos de Decisão](./addon/exemplos-aplicacao-governanca)
- [Formação de Governação (Cap. 13)](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle)  

---

### US-13 - Controlo sistemático e periódico por capítulo SbD-ToE {#us-13---controlo-sistemático-e-periódico-por-capítulo-sbd-toe}
**Contexto.** Sem um checklist centralizado, o estado de conformidade de uma aplicação com os Caps. 2 a 13 não é visível: os desvios só aparecem numa auditoria ou num incidente crítico, e a gestão não acompanha o progresso.

:::userstory
**História.**   
Como **AppSec Engineer + Scrum Master / Team Lead**, quero **manter um checklist centralizado, versionado e auditável de conformidade com todos os capítulos SbD-ToE (2–13), com verificação periódica por release ou evento crítico**, para **consolidar estado real de todas as práticas e facilitar auditorias, decisão de risco, e demonstração de conformidade normativa**.

**Critérios de aceitação (BDD).**  
- **Dado** uma aplicação classificada como L1, L2 ou L3  
  **Quando** um ciclo de validação é acionado (por release, trimestral L3, semestral L2, ou evento crítico)  
  **Então** checklist é preenchido com estado, evidência é ligada, e relatório é gerado  

**Checklist.**  
- [ ] Ficheiro de checklist versionado criado em repositório (YAML, MD ou dashboard GRC) com estrutura: Capítulo | Prática | Status (Sim/Não/Exceção/N/A) | Evidência (link/referência) | Owner | Data de validação  
- [ ] Integração com sistema de controlo de versões (Git) ou GRC com histórico auditável  
- [ ] Triggers definidos e automatizados: release relevante, evento crítico (incidente, CVE), ciclo programado (L3 trimestral, L2 semestral; em L1, por evento, com ciclo anual recomendado)  
- [ ] Histórico mantido com alterações datadas e responsáveis (trilha de auditoria)  
- [ ] Relatório consolidado gerado por ciclo com % conformidade, achados críticos, e plano de acção  
- [ ] Artefactos de evidência ligados ou referenciados no checklist (links a testes, scans, relatórios, auditorias)  
- [ ] Notificação automática enviada a Scrum Master / Team Lead e AppSec Engineer quando ciclo é acionado  

:::

**Artefactos & evidências.** Ficheiro de checklist versionado (YAML/MD), Git history ou dashboard GRC, Relatórios por ciclo, Links a artefactos de validação, Plano de acção para não-conformidades, Histórico de versões  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim (por evento) | Checklist básico, atualizado nos gatilhos da [Política 34 §5.1](/sbd-toe/assets/policies/policy-rastreabilidade-organizacional#51-cadência-de-validação) (`GOV-010` aplica-se a partir de L2) |
| L2    | Sim | Checklist completo, semestral |
| L3    | Sim | Checklist completo, trimestral |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Planeamento | Release relevante, evento crítico, ciclo programado (trimestral/semestral/anual) | AppSec Engineer (validação) + Scrum Master / Team Lead (preenchimento) + GRC / Compliance (consolidação) | Atualização em 5 dias úteis após trigger |
| Governação | Release relevante, evento crítico, ciclo programado (trimestral/semestral/anual) | AppSec Engineer (validação) + Scrum Master / Team Lead (preenchimento) + GRC / Compliance (consolidação) | Atualização em 5 dias úteis após trigger |
| Validação | Release relevante, evento crítico, ciclo programado (trimestral/semestral/anual) | AppSec Engineer (validação) + Scrum Master / Team Lead (preenchimento) + GRC / Compliance (consolidação) | Atualização em 5 dias úteis após trigger |
| Auditoria | Release relevante, evento crítico, ciclo programado (trimestral/semestral/anual) | AppSec Engineer (validação) + Scrum Master / Team Lead (preenchimento) + GRC / Compliance (consolidação) | Atualização em 5 dias úteis após trigger |

**Ligações úteis.**  
- [Controlo Sistemático das Práticas SbD-ToE](./addon/controlos-praticas-sbd)
- [Rastreabilidade Organizacional](./addon/rastreabilidade-organizacional)
- [Validação Periódica](./addon/validacao-continuada)

---

### US-14 - Reavaliação contínua e rotação de fornecedores pós-onboarding {#us-14---reavaliação-contínua-e-rotação-de-fornecedores-pós-onboarding}
**Contexto.** Os fornecedores são validados no onboarding, mas, sem revisão periódica, os desvios que surgem depois (CVEs novos por mitigar, SLA não cumprido, mudanças de propriedade, evolução do risco) passam despercebidos, o risco residual acumula-se e os contratos expiram sem que a validação seja renovada.

:::userstory
**História.**   
Como **Procurement Officer + AppSec Engineer**, quero **reavaliar e reaprovar fornecedores periodicamente (anual em L2, semestral em L3 e por evento crítico; em L1, anual recomendado e por evento crítico), com validação técnica atualizada, análise de compliance SLA, e escalonamento para decisão de penalização ou substituição se necessário**, para **assegurar que continuam a cumprir requisitos e SLA, que risco é mitigado, e que decisões de continuidade são baseadas em evidência**.

**Critérios de aceitação (BDD).**  
- **Dado** um fornecedor ativo com contrato vigente  
  **Quando** chega data de revisão agendada (calendário) ou evento crítico ocorre (incidente, CVE crítico, mudança SLA)  
  **Então** fornecedor é reavaliado com questionário atualizado, evidência técnica validada (SBOM e, em L3, CBOM ou declaração criptográfica; SLA compliance; mudanças) e decisão é formalizada  

**Checklist.**  
- [ ] Calendário de revisão de fornecedores definido e comunicado (anual em L2, semestral em L3, e por evento crítico; em L1, anual recomendado)  
- [ ] Questionário atualizado com perguntas de segurança e SLA enviado ao fornecedor  
- [ ] Análise técnica documentada (AppSec): SBOM validado, CVEs analisados, SLA compliance verificado, mudanças organizacionais/técnicas identificadas  
- [ ] Decisão formalizada e registada em GRC: Aprovado / Exceção criada / Penalização proposta / Rescisão iniciada  
- [ ] Owner notificado formalmente por email com decisão e próxima data de revisão  
- [ ] Plano de mitigação criado se gaps identificados (prazo, responsável AppSec, validação esperada)  
- [ ] Registo atualizado no repositório de fornecedores com data, decisor, e histórico  

:::

**Artefactos & evidências.** Calendário de revisão, Questionário atualizado + respostas, Análise técnica documentada, Decisão registada em GRC, Comunicação formal ao fornecedor, Plano de mitigação se aplicável, Histórico de decisões  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim (por evento) | Reavaliação nos gatilhos da [Política 33 §6.2](/sbd-toe/assets/policies/policy-contratacao-segura#62-reavaliação-periódica); ciclo anual recomendado |
| L2    | Sim | Anual + evento crítico (`GOV-010`) |
| L3    | Sim | Semestral + evento crítico (`GOV-010`) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Validação | Calendário programado (anual/semestral), Incidente crítico, CVE crítico não mitigado, Mudança de contrato/propriedade/SLA | AppSec Engineer (análise técnica) + Procurement Officer (coordenação) + GRC / Compliance (decisão e registo) | Reavaliação completada em 2 semanas desde trigger |
| Operação | Calendário programado (anual/semestral), Incidente crítico, CVE crítico não mitigado, Mudança de contrato/propriedade/SLA | AppSec Engineer (análise técnica) + Procurement Officer (coordenação) + GRC / Compliance (decisão e registo) | Reavaliação completada em 2 semanas desde trigger |

**Ligações úteis.**  
- [Modelo de Validação de Fornecedores](./addon/modelo-validacao-fornecedores)
- [Validação Continuada](./addon/validacao-continuada)
- [Exemplos de Aplicação](./addon/exemplos-aplicacao-governanca)

---

### US-15 - Preparação Técnica e Validação de Contractors pré-Acesso {#us-15---preparação-técnica-e-validação-de-contractors-pré-acesso}
**Contexto.** Um contractor que recebe acesso sem conhecer as políticas de segurança, as ferramentas obrigatórias e os procedimentos corre o risco de cometer erros involuntários, como expor credenciais, aceder a dados sem autorização ou seguir práticas inseguras.

:::userstory
**História.**   
Como **Security Champion + RH / PeopleOps**, quero **executar processo estruturado de preparação técnica de contractors (triagem, formação obrigatória, teste de compreensão, ambiente sandbox) antes de ganhem acesso a sistemas**, para **garantir que estão preparados, compreenderam políticas fundamentais, e podem trabalhar seguramente**.

**Critérios de aceitação (BDD).**  
- **Dado** um novo contractor aprovado por Procurement (US-06) e contrato assinado  
  **Quando** chega data de início do projeto  
  **Então** trilho de preparação é acionado: formação obrigatória, quiz, sandbox setup, confirmação de NDA  

**Checklist.**  
- [ ] Checklist de preparação preenchido (triagem de skills, nível de segurança esperado, formação requerida definida)  
- [ ] Trilho de formação baseado em perfil (Dev, DevOps, QA, etc.) iniciado em LMS ou plataforma de treino  
- [ ] Em L2/L3: quiz de compreensão de políticas de segurança completado (score mínimo 80%; [Política 33 §5.1](/sbd-toe/assets/policies/policy-contratacao-segura#51-processo-de-onboarding))  
- [ ] Em L2/L3: acesso a ambiente sandbox fornecido para prática (ex.: repositório Git privado, aplicação demo, ferramentas de segurança) (`GOV-013`); pode ser um sandbox de prática partilhado, sem ser um por contractor  
- [ ] NDA e confidentiality agreement assinados digitalmente com timestamp  
- [ ] Checklist de onboarding técnico preenchido e validado pela equipa (Security Champion + Tech Lead)  
- [ ] Acesso real a sistemas concedido apenas após todos os passos de aprovação  
- [ ] Registo de "ready for access" documentado em GRC com data, validador, e referência a todas as validações  

:::

**Artefactos & evidências.** Checklist de preparação preenchido, LMS enrollment confirmado, Quiz score validado, Sandbox access credentials, Acordos assinados digitalmente, Checklist de onboarding, Registo GRC de "ready for access"

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Recomendado | Preparação básica (`GOV-013` recomendado em L1) |
| L2    | Sim | Preparação completa + quiz validado |
| L3    | Sim | Preparação completa + quiz validado |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Planeamento | Contrato assinado, data de início do projeto | RH / PeopleOps (coordenação) + AppSec Engineer (validação) + Tech Lead (sandbox setup) | Conclusão em 2–3 dias úteis antes de data de início (escolha do Manual); Notificação: Contractor informado via email sobre trilho |

**Ligações úteis.**  
- [Cap. 13 - Formação e Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle)  
- [Validação de Fornecedores - US-06](#us-06---execução-de-fluxo-formal-de-validação-de-fornecedores)  
- [Template de Validação de Contractors](/sbd-toe/sbd-manual/governanca-contratacao/addon/template-validacao-contractors)
- [Guia de Preparação Sandbox](/sbd-toe/sbd-manual/formacao-onboarding/addon/guia-preparacao-sandbox)  
- Grounding canónico: [`GOV-013`](./addon/catalogo-requisitos-governanca)  

---

### US-16 - Trilho de Formação Obrigatória pré-Acesso (Contractors) {#us-16---trilho-de-formação-obrigatória-pré-acesso-contractors}
**Contexto.** Um contractor não deve começar a trabalhar sem ter concluído a formação de segurança obrigatória. Esta história liga o Cap. 13 (Formação) ao Cap. 14 (Governação): quem aprova, com que SLA e como fica registado.

:::userstory
**História.**   
Como **CISO + Training Manager**, quero **definir e executar trilho de formação obrigatória por perfil de contractor, com SLA explícito de conclusão antes de acesso técnico**, para **garantir consciência de segurança mínima, conformidade regulatória (DORA, NIS2), e rastreabilidade de preparação**.

**Critérios de aceitação (BDD).**  
- **Dado** um contractor novo contratado  
  **Quando** trilho de formação é atribuído em LMS  
  **Então** deve completar os cursos obrigatórios do nível, passar o quiz (score mínimo 80%, em L2/L3) e ter registo consolidado antes de acesso real  

**Checklist.**  
- [ ] Trilho de formação definido por perfil (Developer, DevOps, QA, Arquitetura, etc.) com duração estimada  
- [ ] Cursos obrigatórios listados e mapeados a capítulos SbD-ToE:  
    - **[O1] Security Awareness Geral** (2h) → Cap. 00 + 02 + 14  
    - **[O2] SbD-ToE Overview** (1h) → Cap. 01–03 (risco, requisitos, threat modeling)  
    - **[O3] Secure Coding & SAST** (2h) → Cap. 06 (se developer)  
    - **[O4] CI/CD Security & Artefacts** (1h) → Cap. 07 (se DevOps)  
    - **[O5] Incident Response Basics** (1h) → Cap. 12  
    - **[O6] Supply Chain & Dependências** (1h) → Cap. 05 (se envolvido com builds)  
- [ ] Em L2/L3: quiz de avaliação por curso (score mínimo 80%) completado ([Política 33 §5.1](/sbd-toe/assets/policies/policy-contratacao-segura#51-processo-de-onboarding))  
- [ ] Registo centralizado atualizado (LMS ou Confluence) com datas, scores, validador  
- [ ] Termo de responsabilidade e confidencialidade assinado antes do acesso, em todos os níveis ([Política 33 §5.1](/sbd-toe/assets/policies/policy-contratacao-segura#51-processo-de-onboarding))  
- [ ] SLA de conclusão comunicado ao contractor: o prazo de sign-off da [US-15](#us-15---preparação-técnica-e-validação-de-contractors-pré-acesso)  
- [ ] Notificação automática enviada se SLA em risco (ex.: 2 dias antes da deadline)  
- [ ] Em L2/L3: sign-off de "formação completa" fornecido ao AppSec Engineer (libera acesso técnico); em L1, o acesso técnico depende do termo assinado ([Política 33 §5.2](/sbd-toe/assets/policies/policy-contratacao-segura#52-bloqueio-de-acesso))  
- [ ] Histórico mantido conforme a [Política 33](/sbd-toe/assets/policies/policy-contratacao-segura#8-registo-e-rastreabilidade) (duração do contrato + 1 ano)  

:::

**Artefactos & evidências.** Trilho de formação definido por perfil, LMS enrollment, Quiz completion records, Sign-off de conclusão, SLA compliance checklist, Notificações enviadas

> **Referência:** Os níveis do trilho, do quiz e do termo seguem a [Política 33 §5.1](/sbd-toe/assets/policies/policy-contratacao-segura#51-processo-de-onboarding): trilho recomendado em L1, quiz de 80% obrigatório em L2 e L3, termo em todos os níveis. O [`GOV-013`](./addon/catalogo-requisitos-governanca) fixa o *sign-off* antes do acesso e o registo rastreável.

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Recomendado | Trilho proporcional ao perfil de acesso; o termo de responsabilidade e confidencialidade é obrigatório |
| L2    | Sim | Trilho completo + score mínimo de 80 % |
| L3    | Sim | Trilho completo + score mínimo de 80 % |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Planeamento | Contractor aprovado (fim US-06/US-15) | AppSec Engineer (validação de conclusão) + Training Manager (coordenação do trilho; rastreabilidade RH) | Em L2/L3, formação completa antes de acesso real; em L1, termo assinado antes do acesso; Notificação: Semanais se em risco, daily se `<`3 dias |
| Governação | Contractor aprovado (fim US-06/US-15) | AppSec Engineer (validação de conclusão) + Training Manager (coordenação do trilho; rastreabilidade RH) | Em L2/L3, formação completa antes de acesso real; em L1, termo assinado antes do acesso; Notificação: Semanais se em risco, daily se `<`3 dias |

**Ligações úteis.**  
- [Cap. 13 - Formação e Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle)  
- [Designação de Owners de Segurança - US-09](#us-09---designação-formal-de-owners-de-segurança-por-aplicação)  
- [Preparação Técnica - US-15](#us-15---preparação-técnica-e-validação-de-contractors-pré-acesso)  
- Grounding canónico: [`GOV-013`](./addon/catalogo-requisitos-governanca)  

---

### US-17 - Offboarding Seguro de Contractors e Rescisão de Fornecedores {#us-17---offboarding-seguro-de-contractors-e-rescisão-de-fornecedores}
**Contexto.** Quando um contractor termina o projeto ou o contrato sem um processo formal, o acesso pode manter-se ativo e os ativos (código, credenciais, documentos) podem não ser recuperados, com risco de fuga de informação, acesso residual e violação de confidencialidade.

:::userstory
**História.**   
Como **Security Champion + RH / PeopleOps + DevOps / SRE**, quero **executar processo formal e automático de offboarding seguro quando contractor termina ou fornecedor é rescindido**, para **garantir que acesso é revogado completamente, ativos recuperados, confidencialidade mantida, e conformidade legal assegurada**.

**Critérios de aceitação (BDD).**  
- **Dado** um contractor cuja data de termo é conhecida (ou fornecedor rescindido com aviso)  
  **Quando** data de offboarding chega  
  **Então** acesso é revogado, ativos recuperados, e conclusão documentada  

**Checklist.**  
- [ ] Checklist de offboarding preparado 2 semanas antes (DevOps / SRE, RH / PeopleOps, AppSec Engineer, Tech Lead)  
- [ ] Notificação formal enviada ao contractor/fornecedor com data exata de desativação  
- [ ] Acesso a sistemas revogado (no próprio dia da data de termo; ≤ 2 h em saída não planeada; de imediato por causa de segurança):  
    - Contas de utilizador desativadas em Git, Jira, CI/CD  
    - SSH keys e API tokens removidos  
    - VPN, cloud IAM access revogado  
    - MFA removido  
    - Emails corporativos desativados (se aplicável)  
- [ ] Ativos recuperados:  
    - Código/repositórios transferidos ou archived (se contractor desenvolveu)  
    - Documentação entregue e versionada  
    - Laptop/hardware retornado, wiped, e certificação de limpeza  
    - Secrets (API keys, passwords) rotacionados  
- [ ] Last backup de trabalho do contractor realizado (ex.: clone de repos privados)  
- [ ] Sign-off formal de "offboarding completo" registado em GRC com timestamp  
- [ ] Retirada de acessos também para membros de equipa internos que saem da organização, nos prazos da [Política 33 §7.2](/sbd-toe/assets/policies/policy-contratacao-segura#72-prazos-de-offboarding) (GOV-017)  
- [ ] Reminder legal enviado ao contractor: Confidentiality obligations continuam pós-término (duração, consequências)  
- [ ] Relatório de offboarding arquivado por 5 anos ([Política 33](/sbd-toe/assets/policies/policy-contratacao-segura#8-registo-e-rastreabilidade))  

:::

**Artefactos & evidências.** Checklist de offboarding preenchido, Confirmação de desativação de acesso, Backup certificate, Ativos recuperados (inventory), Sign-off GRC, Legal notice, Relatório arquivado

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Básico, com os prazos da Política 33 §7.2 |
| L2    | Sim | Completo |
| L3    | Sim | Completo + audit trail |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Operação | Data de término conhecida (programado), Rescisão imediata (unscheduled) | DevOps / SRE (acesso técnico) + AppSec Engineer (validação) + RH / PeopleOps (coordenação da timeline; checkpoints) | Revogação de acessos no próprio dia do termo; ≤ 2 h em saída não planeada; imediata quando a saída é por causa de segurança ([Política 33 §7.2](/sbd-toe/assets/policies/policy-contratacao-segura#72-prazos-de-offboarding)); Notificação: HR envia aviso 2 semanas antes |
| Validação | Data de término conhecida (programado), Rescisão imediata (unscheduled) | DevOps / SRE (acesso técnico) + AppSec Engineer (validação) + RH / PeopleOps (coordenação da timeline; checkpoints) | Revogação de acessos no próprio dia do termo; ≤ 2 h em saída não planeada; imediata quando a saída é por causa de segurança ([Política 33 §7.2](/sbd-toe/assets/policies/policy-contratacao-segura#72-prazos-de-offboarding)); Notificação: HR envia aviso 2 semanas antes |

**Ligações úteis.**  
- [Reavaliação de Fornecedores - US-14](#us-14---reavaliação-contínua-e-rotação-de-fornecedores-pós-onboarding)  
- [Preparação Técnica - US-15](#us-15---preparação-técnica-e-validação-de-contractors-pré-acesso)  
- [Checklist de Offboarding](/sbd-toe/sbd-manual/governanca-contratacao/addon/checklist-offboarding)  

---

### US-18 - Monitorização Contínua de Conformidade de Fornecedores (Alertas e Escalação) {#us-18---monitorização-contínua-de-conformidade-de-fornecedores-alertas-e-escalação}
**Contexto.** Os fornecedores são avaliados periodicamente (US-14), mas o risco que surge entre ciclos (CVEs, incidentes críticos, mudanças de SLA, violações de dados) só é detetado se for monitorizado de forma contínua.

:::userstory
**História.**   
Como **AppSec Engineer + Operações (Ops)**, quero **monitorizar continuamente conformidade de fornecedores críticos (incidentes, CVEs, SLA, mudanças organizacionais) e escalar automaticamente se gaps surgem**, para **reduzir risco residual entre ciclos de avaliação formal e detetar eventos críticos em tempo real**.

**Critérios de aceitação (BDD).**  
- **Dado** um fornecedor crítico (L2–L3) com contrato vigente  
  **Quando** incidente, CVE crítico, SLA breach, ou mudança organizacional é reportado  
  **Então** alerta automático é gerado e escalado para AppSec e Procurement  

**Checklist.**  
- [ ] Integração com feed de incidentes do fornecedor (status page, email alerts, API)  
- [ ] Monitorização contínua de CVEs em stack técnico do fornecedor (via SBOM/SCA tool)  
- [ ] Alerta automático acionado se (valores indicativos, escolha do Manual):  
    - CVE crítico em dependência do fornecedor não mitigado em 72h (L3) ou 7 dias (L2)  
    - Incidente de segurança reportado pelo fornecedor  
    - SLA não cumprido (ex.: uptime `<`99.5% para L3, `<`99% para L2)  
    - Mudança de propriedade, localização, ou subcontratação  
- [ ] Escalação automática com prioridade:  
    - **P1 (CVE crítico explorado, incidente grave):** imediato → AppSec Engineer + Procurement Officer + CISO  
    - **P2 (CVE crítico sem exploração conhecida, incidente significativo):** ≤ 1h → AppSec Engineer + Procurement Officer  
    - **P3 (CVE high, incidente moderado):** ≤ 4h → AppSec Engineer  
    - **Trilho regulatório (qualquer severidade):** GRC/Compliance + EPD/DPO ≤ 1h após a confirmação ([Política 32 §4.1](/sbd-toe/assets/policies/policy-irp#41-triagem-t0----15-minutos-de-detecção))  
- [ ] Trigger automático de revisão especial fora-de-ciclo (US-14) se gap crítico  
- [ ] Registo de alerta, escalonamento, e ação documentado em GRC (audit trail)  
- [ ] Dashboard em tempo real com status de fornecedores críticos e alertas ativas (visível a board)  

:::

**Artefactos & evidências.** Feed de incidentes configurado, CVE monitoring ativo, Alertas documentados com timestamps, Escalation records, Dashboard, GRC audit trail

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Não | — |
| L2    | Recomendado | Monitorização contínua recomendada |
| L3    | Sim | Monitorização contínua com alertas e escalação |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Operação | Incidente, CVE crítico, SLA breach, mudança contratual | AppSec Engineer (setup inicial) + Operações (Ops) (operação 24x7) | Triagem ≤ 15 min após o alerta; escalonamento por severidade (P1 imediato; P2 ≤ 1h); GRC/Compliance + EPD/DPO ≤ 1h se houver trilho regulatório |

**Ligações úteis.**  
- [Reavaliação de Fornecedores - US-14](#us-14---reavaliação-contínua-e-rotação-de-fornecedores-pós-onboarding)  
- [Monitorização - Cap. 12](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle)  
- [Dependências e SCA - Cap. 05](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle)  

---

### US-19 - Revisão Periódica de Acesso: Contractors, Identidades Internas e Contas Privilegiadas (Least Privilege) {#us-19---revisão-trimestral-de-acesso-de-contractors-least-privilege}
**Contexto.** Contractors e colaboradores ganham acesso inicial, mas permissões acumulam ao longo do tempo ("acesso creep"). Uma conta de administração comprometida vale mais do que muitas contas de utilizador. Sem revisão periódica por tipo de identidade, o princípio do menor privilégio deixa de se cumprir.

:::userstory
**História.**   
Como **Security Champion + DevOps / SRE + Tech Lead**, quero **revisar periodicamente, na cadência de cada tipo de identidade, o acesso de contractors em ativo, das identidades internas e das contas privilegiadas e de administração dos sistemas de suporte, validando que têm apenas acesso necessário ao projeto**, para **manter principle of least privilege, reduzir risco de acesso excessivo, e remover acesso obsoleto**.

**Critérios de aceitação (BDD).**  
- **Dado** identidades ativas com acesso a sistemas (repos, CI/CD, databases, cloud IAM, VPN): contractors, identidades internas e contas privilegiadas e de administração  
  **Quando** chega o ciclo de revisão do tipo de identidade (contractors: semestral em L1, trimestral em L2/L3; identidades internas: anual em L1, semestral em L2, trimestral em L3; contas privilegiadas e de administração: trimestral em todos os níveis)  
  **Então** acesso é validado com Tech Lead, e acesso excessivo é removido no mesmo dia  
- **Dado** uma conta privilegiada ou de administração dos sistemas de suporte (produção, cloud, CI/CD, bases de dados, consolas de administração)  
  **Quando** é revista  
  **Então** confirma-se que é dedicada e individual, separada da conta de uso corrente, com autenticação multifator e registo das ações  

**Checklist.**  
- [ ] Lista de identidades ativas extraída de sistemas (Git orgs, Jira, VPN, Cloud IAM, databases), por tipo: contractors, identidades internas, contas privilegiadas e de administração  
- [ ] Calendário por tipo de identidade: contractors semestral (L1) e trimestral (L2/L3); identidades internas anual (L1), semestral (L2) e trimestral (L3); contas privilegiadas e de administração trimestral em todos os níveis (GOV-014)  
- [ ] Por cada identidade:  
    - Acesso listado em detalhe (repositórios, CI/CD pipelines, databases, cloud resources, etc.)  
    - Tech Lead valida cada acesso: **Necessário para projeto atual?** (Sim/Não/Modificar)  
    - Se **Não necessário:** acesso removido no mesmo dia  
    - Se **Modificar:** novo scope configurado, antigo revogado  
    - Se **Sim:** mantém-se com confirmação datada  
- [ ] Contas privilegiadas e de administração dos sistemas de suporte dedicadas e individuais, separadas das de uso corrente, com autenticação multifator e registo das ações (GOV-016)  
- [ ] Em L2/L3: acesso privilegiado concedido por necessidade e limitado no tempo (*just-in-time*); acesso de emergência (*break-glass*) registado e revisto; consolas de administração restritas a quem administra (GOV-016)  
- [ ] Em L3: gestão de acessos privilegiados automatizada (PAM) e registo das sessões privilegiadas (GOV-016)  
- [ ] Ligações de prestadores autorizadas e limitadas no tempo (GOV-016)  
- [ ] Checklist de revisão preenchido e assinado digitalmente por Tech Lead + Security Champion  
- [ ] Notificação enviada a cada titular informando resultado da revisão  
- [ ] Se acesso removido: notificação clara indicando motivo e data de conclusão  
- [ ] Registo de mudanças documentado em audit trail (Git logs, IAM change log, etc.)  
- [ ] Relatório consolidado (% de acesso mantido, % removido) entregue ao AppSec Engineer  

:::

**Artefactos & evidências.** Lista de identidades e acesso por tipo, Checklist assinado, Notificações enviadas, Git/IAM logs de mudanças, Registo de acessos privilegiados e de *break-glass*, Relatório consolidado, Sign-off

> **Referência:** O `GOV-016` cobre as contas privilegiadas e de administração dos sistemas que suportam a aplicação; o que a própria aplicação impõe aos seus administradores é do [Cap. 02](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle) (`ACC-004`, `AUT-001`). As cadências das identidades internas e das contas privilegiadas são escolha do Manual (`GOV-014`).

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Contractors semestral; internas anual; privilegiadas trimestral (contas dedicadas, MFA, registo das ações) |
| L2    | Sim | Contractors e privilegiadas trimestral; internas semestral; + *just-in-time* e *break-glass* registado |
| L3    | Sim | Todas trimestral; + PAM e registo das sessões privilegiadas |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Validação | Calendário por tipo de identidade (contractors: semestral L1, trimestral L2/L3; internas: anual L1, semestral L2, trimestral L3; privilegiadas: trimestral), Mudança de projeto, Incidente | Security Champion (coordenação) + Tech Lead (validação de necessidade) + DevOps / SRE (mudanças técnicas) | Revisão iniciada e completada em **1 semana** |

**Ligações úteis.**  
- [Preparação Técnica - US-15](#us-15---preparação-técnica-e-validação-de-contractors-pré-acesso)  
- [Offboarding - US-17](#us-17---offboarding-seguro-de-contractors-e-rescisão-de-fornecedores)  
- [Requisitos de Autenticação e Acesso - Cap. 02](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle)  
- Grounding canónico: [`GOV-014`, `GOV-016`](./addon/catalogo-requisitos-governanca)  

---

### US-20 - Feedback Pós-Projeto e Rating de Contractors {#us-20---feedback-pós-projeto-e-rating-de-contractors}
**Contexto.** Quando um contractor termina o projeto sem avaliação do seu desempenho de segurança, a organização fica sem dados para decidir sobre uma nova contratação ou uma referência.

:::userstory
**História.**   
Como **Security Champion + Tech Lead**, quero **recolher feedback estruturado pós-projeto de contractors sobre compreensão de segurança, incidentes, e recomendações**, para **informar decisão de re-hire, melhorar programa de preparação, e criar base de dados de avaliação**.

**Critérios de aceitação (BDD).**  
- **Dado** um contractor cujo projeto termina  
  **Quando** offboarding é iniciado (US-17)  
  **Então** feedback form é enviado para Tech Lead + AppSec Engineer preencherem  

**Checklist.**  
- [ ] Feedback form criado com perguntas estruturadas:  
    - **Segurança:** Compreensão de políticas (escala 1–5), Best practices aplicadas (Sim/Não), Incidentes durante projeto (Sim/Não + desc)  
    - **Performance:** Qualidade de código (1–5), Teste (1–5), Documentação (1–5)  
    - **Conformidade:** Contractor seguiu procedimentos obrigatórios (Sim/Não), Violações (Sim/Não + desc)  
    - **Recomendações:** Áreas de melhoria em formação/preparação, Rating de segurança geral (1–5 stars)  
    - **Decisão:** Re-hire recomendado? (Sim/Não/Talvez + justificação)  
- [ ] Feedback recolhido de Tech Lead + AppSec Engineer + Security Champion (consenso)  
- [ ] Resultado registado em sistema centralizado (HR, Procurement, GRC) com data e reviewers  
- [ ] Rating (positivo/neutro/negativo) armazenado como referência para futuras contratações  
- [ ] Se múltiplos contractors de mesmo fornecedor: insights agregados para revisão de fornecedor (US-14)  
- [ ] Resultados consolidados publicados em relatório trimestral de programa de contractors  

:::

**Artefactos & evidências.** Feedback form preenchido, Ratings registados (sistema HR/GRC), Agregação por fornecedor, Relatório trimestral, Histórico de avaliações

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Não | Opcional |
| L2    | Recomendado | Feedback recomendado |
| L3    | Sim | Feedback e rating registados |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Operação | Offboarding iniciado (US-17) | Security Champion (coordenação) + Tech Lead + AppSec Engineer (preenchimento) | Feedback completado em **3 dias úteis** após fim do contrato |

**Ligações úteis.**  
- [Offboarding - US-17](#us-17---offboarding-seguro-de-contractors-e-rescisão-de-fornecedores)  
- [Reavaliação de Fornecedores - US-14](#us-14---reavaliação-contínua-e-rotação-de-fornecedores-pós-onboarding)  
- [Designação de Owners - US-09](#us-09---designação-formal-de-owners-de-segurança-por-aplicação)  

---

### US-21 - Contratação de fornecedores de modelos AI {#us-21}

**Contexto.**
A US-14 cobre reavaliação contínua de fornecedores em geral. Quando se trata de um **fornecedor de modelos AI** (Anthropic, OpenAI, Google, Mistral, Cohere, HuggingFace, providers próprios *self-hosted*), surgem cláusulas que os contratos tradicionais não cobriam: *data retention*, *training opt-out*, localização de processamento (RGPD), audit rights sobre logs de inferência, SLA de notificação de mudanças de versão, conformidade declarada com AI Act Art. 53/55 quando o fornecedor fornece GPAI. Esta US operacionaliza esses requisitos contratuais antes de o fornecedor entrar na lista aprovada (cross-link [`DEP-014`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-014)).

:::userstory
**História.**
Como **GRC / Compliance + Procurement** com apoio de **Jurídico**, quero que cada contrato com fornecedor de modelos AI inclua cláusulas mínimas que cubram tratamento de dados, localização, *audit rights*, notificação de mudanças e conformidade regulatória aplicável, para que o uso operacional do fornecedor seja sustentável jurídica e tecnicamente.

**Critérios de aceitação (BDD).**
- **Dado** que se pretende adoptar um novo fornecedor AI para uso operacional
  **Quando** se iniciam as diligências contratuais
  **Então** a *due diligence* (cross-link Política 33 §3) é estendida com os critérios específicos AI: data retention, training opt-out, localização (RGPD Art. 44–49), audit rights, SLA de notificação, AI Act Art. 53/55 quando GPAI
- **Dado** que o contrato é finalizado
  **Quando** o fornecedor é adicionado à lista aprovada ([`DEP-014`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-014))
  **Então** o `contract_ref` referencia o contrato vigente e regista cláusulas críticas
- **Dado** que o fornecedor altera modelo de dados (e.g. nova política de training) ou versão maior do modelo
  **Quando** é notificado conforme SLA contratual
  **Então** corre revisão (`appsec` + `grc`) antes do *cutover*; sem notificação adequada, dispara revisão proactiva

**Checklist.**
- [ ] Cláusulas universais da [US-02](#us-02---cláusulas-contratuais-de-segurança) (Política 33 §4.1) aplicadas em todos os níveis: o fornecedor de modelos é um fornecedor
- [ ] *Data retention*: declarada (preferência zero retention para dados sensíveis); compatível com a classificação de dados que o sistema envia
- [ ] *Training opt-out*: contratualizado quando aplicável; declarado quando "opt-out por defeito"
- [ ] **Localização de processamento**: documentada; conforme RGPD Art. 44–49 quando há dados pessoais; cláusulas para *international transfers* quando aplicável
- [ ] **Audit rights**: acesso contratualizado a logs de inferência ou equivalente quando exigido (típico em L3)
- [ ] **SLA de notificação prévia** de mudanças que alterem comportamento (versão maior do modelo, política de dados, descontinuação)
- [ ] **SLA de disponibilidade** declarado; *fallback* arquitectónico em caso de *outage* (cross-link Cap. 04 §AI/ML)
- [ ] **Conformidade declarada com o AI Act art. 53.º (e art. 55.º, se o modelo tiver risco sistémico)** quando o fornecedor fornece GPAI
- [ ] **Conformidade declarada com o RGPD, art. 28.º** (subcontratantes) quando há dados pessoais
- [ ] Fornecedor incluído na lista aprovada ([`DEP-014`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-014)) com `risk_classification`
- [ ] Cláusulas críticas registadas na ficha do fornecedor; revisão calendarizada

:::

**🧾 Artefactos & evidências.**
- Contrato assinado com cláusulas explícitas (referenciado em `contract_ref` da lista aprovada)
- Ficha do fornecedor no repositório de governança (`governance/ai-providers/<provider>.md`) com cláusulas críticas
- Registo de notificações recebidas do fornecedor + acções tomadas
- Revisão periódica documentada conforme nível de risco

**⚖️ Proporcionalidade L1–L3.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Recomendado (cláusulas próprias de IA; Política 33 §10.7, Política 39 §8, DEP-014) | Localização + zero retention para dados sensíveis; as cláusulas universais da [US-02](#us-02---cláusulas-contratuais-de-segurança) (Política 33 §4.1) já são obrigatórias |
| L2 | Sim | Cláusulas detalhadas: retention, opt-out, localização, SLA; audit rights recomendados ([Política 33 §10.7](/sbd-toe/assets/policies/policy-contratacao-segura#107-operacionalização)) |
| L3 | Sim | Cláusulas detalhadas + audit rights operacionais + AI Act art. 53.º (e art. 55.º, se o modelo tiver risco sistémico) quando GPAI; revisão Legal obrigatória |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Pré-onboarding | Adopção de novo fornecedor AI | GRC / Compliance + Procurement + Jurídico | Antes do uso operacional |
| Operação | Notificação de mudança pelo fornecedor | AppSec Engineer + GRC / Compliance | Conforme SLA contratual; pré-*cutover* |
| Revisão periódica | Cadência por nível de risco | GRC / Compliance | L1 anual / L2 semestral / L3 trimestral; é a revisão das cláusulas do fornecedor, distinta da reavaliação geral de fornecedores (Política 33 §10.7) |
| Descontinuação | Provider removido da lista | GRC / Compliance + DevOps / SRE | Plano de migração antes da remoção operacional |

**Ligações úteis.**
- 🔗 [`DEP-014` — Lista de providers AI aprovados](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-014)
- 🔗 [US-14 do Cap. 05 — AI BOM](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle)
- 🔗 [Política 33 — Contratação Segura (anexo AI providers)](/sbd-toe/assets/policies/policy-contratacao-segura)
- 🔗 [Política 39 — AI BOM e Supply Chain](/sbd-toe/assets/policies/policy-ai-bom-supply-chain)
- 🔗 [Cross-check AI Act](/sbd-toe/cross-check-normativo/ai-act/intro)
- 🔗 [Cross-check RGPD](/sbd-toe/cross-check-normativo/gdpr/intro)

---

### US-22 - Aprovação formal e auditoria periódica das políticas organizacionais {#us-22}

Uma política não aprovada pela direção não tem autoridade; uma política não auditada perde aderência ao longo do tempo.  

**Contexto.** O capítulo prescreve um conjunto de políticas organizacionais relevantes (gestão de exceções, contratação segura, rastreabilidade organizacional, auditoria de fornecedores, KPIs de governação — ver intro §Políticas Organizacionais Relevantes) e o checklist canónico exige que estas estejam *formalmente aprovadas e auditadas*. A US-12 formaliza a política do **modelo de governação**, mas o restante corpo de políticas fica sem uma user story que operacionalize o seu ciclo de aprovação pela direção e de auditoria periódica. Sem este ciclo, as políticas existem como documento mas não como controlo vivo: ninguém confirma que continuam aprovadas, atualizadas e cumpridas.  

:::userstory
**História.**   
Como **GRC / Compliance** com apoio de **CISO + Gestão Executiva**, quero **manter cada política organizacional do capítulo num ciclo formal de aprovação pela direção e de auditoria periódica de aderência**, para **garantir que o corpo de políticas tem autoridade, está atualizado e é efetivamente cumprido e auditável**.  

**Critérios de aceitação (BDD).**  
- **Dado** uma política organizacional relevante (exceções, contratação segura, rastreabilidade, auditoria de fornecedores, KPIs de governação)  
  **Quando** é criada ou revista  
  **Então** é submetida a aprovação formal da direção, com versão, data e aprovador registados antes de entrar em vigor  
- **Dado** uma política em vigor  
  **Quando** chega o ciclo de auditoria definido (no máximo anual)  
  **Então** é auditada a aderência prática, registam-se desvios e gera-se ação corretiva com owner e prazo  

**Checklist.**  
- [ ] Inventário das políticas organizacionais relevantes do capítulo mantido e versionado, com estado (Obrigatória/Recomendado), owner e data da última aprovação  
- [ ] Cada política tem aprovação formal da direção registada (versão, data, aprovador) antes de entrar em vigor; revisão pelo menos anual ou após mudança organizacional significativa  
- [ ] Auditoria periódica de aderência executada por ciclo definido, com desvios registados e ações corretivas (owner + prazo) acompanhadas até fecho  

:::

**Artefactos & evidências.** Inventário versionado de políticas com estado e owner; registo de aprovação formal pela direção (versão/data/aprovador); relatório de auditoria de aderência por ciclo; plano de ações corretivas para desvios.  

**Proporcionalidade L1–L3.**  
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Políticas obrigatórias aprovadas; auditoria informal anual |
| L2    | Sim | Conjunto completo aprovado; auditoria formal anual com registo de desvios |
| L3    | Sim | Conjunto completo aprovado; auditoria formal ≤ anual + revisão por mudança organizacional; ações corretivas rastreadas até fecho |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Planeamento | Criação ou revisão de política | GRC / Compliance + CISO + Gestão Executiva (aprovação) | Aprovação antes da entrada em vigor |
| Auditoria | Ciclo periódico (≤ anual) ou mudança organizacional | GRC / Compliance + AppSec Engineer | Auditoria concluída no ciclo; ações corretivas com prazo definido |

**Ligações úteis.**  
- [Checklist de Revisão Periódica — Governança e Contratação](/sbd-toe/sbd-manual/governanca-contratacao/canon/checklist-revisao)
- [Modelo formal de governação — US-12](#us-12---formalização-de-modelo-de-governação-por-nível-de-risco)
- [Processo Canónico de Gestão de Exceções](./addon/processo-excecoes)
- [Política de Gestão de Exceções de Segurança](/sbd-toe/assets/policies/policy-gestao-excecoes)
- [Política de Contratação Segura](/sbd-toe/assets/policies/policy-contratacao-segura)
- [Política de Rastreabilidade Organizacional](/sbd-toe/assets/policies/policy-rastreabilidade-organizacional)
- [Política de KPIs de Governação de Segurança](/sbd-toe/assets/policies/policy-kpis-governacao)

---

### US-23 - Divulgação coordenada de vulnerabilidades {#us-23---divulgação-coordenada-de-vulnerabilidades}

As vulnerabilidades que chegam de fora não passam pelos scanners internos: sem um canal conhecido e prazos de resposta, perdem-se ou tornam-se públicas antes da correção.

**Contexto.** O `GOV-015` (obrigatório desde L1) exige uma política de divulgação coordenada de vulnerabilidades publicada, com o âmbito dos sistemas abrangidos e um canal de receção de relatos externos (p. ex. `security.txt` segundo o RFC 9116, ou endereço dedicado); a receção é acusada e a avaliação inicial é feita em prazos definidos (escolha do Manual: acusação em 5 dias úteis, avaliação inicial em 15 dias). Os relatos confirmados são tratados como findings, os utilizadores afetados são informados da correção ou da mitigação e a divulgação é coordenada com o autor do relato. A política não obriga a recompensas (*bug bounty*).

:::userstory
**História.**
Como **AppSec Engineer**, com o **GRC / Compliance**, quero publicar um canal de receção de vulnerabilidades e tratar cada relato externo com prazos definidos, para que nenhum relato se perca nem se torne público antes da correção, e os utilizadores afetados sejam informados da correção ou da mitigação.

**Critérios de aceitação (BDD).**
- **Dado** uma aplicação a caminho do go-live
  **Quando** a release é preparada
  **Então** a política de divulgação coordenada e o canal de receção estão publicados, com o âmbito dos sistemas abrangidos
- **Dado** um relato externo recebido
  **Quando** decorrem os prazos definidos
  **Então** a receção é acusada em 5 dias úteis e a avaliação inicial é feita em 15 dias
- **Dado** um relato confirmado
  **Quando** é registado
  **Então** é tratado como finding, com os SLA da Política 19 §4.3, e a divulgação é coordenada com o autor do relato
- **Dado** uma vulnerabilidade relatada que está a ser ativamente explorada
  **Quando** é confirmada
  **Então** o GRC / Compliance decide o trilho de notificação regulatória da Política 32 §6

**Checklist.**
- [ ] Política de divulgação coordenada publicada, com o âmbito dos sistemas abrangidos
- [ ] Canal de receção publicado (`security.txt` segundo o RFC 9116, ou endereço dedicado)
- [ ] Receção acusada em 5 dias úteis e avaliação inicial em 15 dias
- [ ] Relatos confirmados tratados como findings, com os SLA da Política 19 §4.3
- [ ] Utilizadores afetados informados da correção ou da mitigação
- [ ] Divulgação coordenada com o autor do relato
- [ ] Vulnerabilidade ativamente explorada encaminhada ao GRC / Compliance para o trilho da Política 32 §6

:::

**Artefactos & evidências.** Política de divulgação coordenada publicada; `security.txt` ou endereço dedicado; registo de relatos com datas de receção, acusação e avaliação inicial; findings ligados aos relatos confirmados; comunicação aos utilizadores afetados; decisão do GRC / Compliance sobre a notificação regulatória, quando aplicável.

> **Referência:** Os prazos de acusação e de avaliação inicial são escolha do Manual (`GOV-015`); um regime aplicável pode fixar outros. A gestão dos findings segue o Cap. 10 (`TST-003`) e a notificação regulatória a [Política 32 §6](/sbd-toe/assets/policies/policy-irp#6-notificação-regulatória).

**Proporcionalidade L1–L3.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Política publicada e canal de receção (`GOV-015`) |
| L2    | Sim | Idem |
| L3    | Sim | Idem |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Release | Preparação do go-live | AppSec Engineer + GRC / Compliance | Canal e política publicados antes do go-live |
| Operação | Relato externo recebido | AppSec Engineer | Acusação em 5 dias úteis; avaliação inicial em 15 dias; correção pelos SLA da Política 19 §4.3 |
| Operação | Vulnerabilidade relatada ativamente explorada | GRC / Compliance | Conforme a Política 32 §6 |

**Ligações úteis.**
- [Catálogo de Requisitos de Governação (GOV-015)](/sbd-toe/sbd-manual/governanca-contratacao/addon/catalogo-requisitos-governanca)
- [Política de Estratégia de Testes (§4.3)](/sbd-toe/assets/policies/policy-estrategia-testes#43-slas-de-triagem-e-resolução)


---

### US-24 - Dependências criptográficas de fornecedores e serviços externos {#us-24}

Parte da criptografia de que uma aplicação depende está fora do seu código, no serviço de gestão de chaves, no fornecedor de identidade, na autoridade de certificação ou no software de um fornecedor. A aplicação não gere essas infraestruturas, mas depende delas e tem de saber quem responde por elas.

**Contexto.** O [`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) pede os serviços criptográficos externos identificados desde L1. O [`GOV-007`](/sbd-toe/sbd-manual/governanca-contratacao/addon/catalogo-requisitos-governanca#catálogo-gov---governação-e-contratação) pede, em L3, o CBOM ou uma declaração criptográfica do fornecedor e, quando ele sustenta uma função abrangida pelo `ENC-010`, o seu plano de migração. A política criptográfica da organização, a sua PKI e os seus HSM ficam fora do âmbito do Manual: a aplicação identifica a dependência, a interface e o dono, e entrega essa informação ao programa de migração da organização.

:::userstory
**História.**
Como **Procurement Officer**, com o **AppSec Engineer**, quero obter dos fornecedores e serviços externos a informação criptográfica de que a aplicação depende e, em L3, o CBOM ou uma declaração criptográfica e o plano de migração quando aplicável, para que as dependências fora do controlo da equipa tenham dono e não travem a transição.

**Critérios de aceitação (BDD).**
- **Dado** um serviço criptográfico externo de que a aplicação depende
  **Quando** é identificado
  **Então** fica registado com a interface usada e o dono
- **Dado** a validação de um fornecedor numa aplicação L3
  **Quando** decorre o onboarding ou a reavaliação
  **Então** o fornecedor entrega o CBOM ou uma declaração criptográfica do que fornece e, quando sustenta uma função abrangida pelo `ENC-010`, o seu plano de migração
- **Dado** uma declaração do fornecedor
  **Quando** é avaliada
  **Então** distingue-se o que é declarado do que foi verificado, e a decisão fica registada
- **Dado** a compra de equipamentos ou componentes de vida longa com raiz de confiança em hardware, numa aplicação L3
  **Quando** o fornecedor é avaliado
  **Então** declara como se troca o mecanismo da raiz de confiança (por exemplo, raiz dupla ou assinatura de *firmware* baseada em *hash*), e a resposta entra na decisão de compra

**Checklist.**
- [ ] Serviços criptográficos externos com interface e dono identificados (L1+)
- [ ] Em L3: CBOM ou declaração criptográfica do fornecedor
- [ ] Em L3: plano de migração do fornecedor quando sustenta uma função do `ENC-010`
- [ ] Em L3: declaração de como se troca o mecanismo da raiz de confiança, na compra de equipamentos ou componentes de vida longa
- [ ] Declarado e verificado distinguidos no registo de validação
- [ ] Informação entregue ao programa de migração da organização, quando existe

:::

**Artefactos & evidências.** Registo das dependências criptográficas externas com dono; CBOM ou declaração criptográfica do fornecedor (L3); plano de migração do fornecedor (L3, quando aplicável).

**Proporcionalidade L1–L3.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim | Dependências externas identificadas com dono |
| L2    | Sim | Idem, no CBOM |
| L3    | Sim | Idem + CBOM ou declaração criptográfica do fornecedor e plano de migração quando aplicável; troca da raiz de confiança declarada nos equipamentos de vida longa |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Pré-onboarding | Contratação ou renovação de fornecedor com função criptográfica | Procurement Officer + AppSec Engineer | Antes do onboarding |
| Revisão periódica | Reavaliação do fornecedor ou revisão do plano do `ENC-010` | AppSec Engineer | Na reavaliação |

**Ligações úteis.** [US-06 — Validação de fornecedores](#us-06---execução-de-fluxo-formal-de-validação-de-fornecedores) · [Política 33 — Contratação Segura](/sbd-toe/assets/policies/policy-contratacao-segura) · [Política 11 §12 — CBOM](/sbd-toe/assets/policies/policy-sbom#12-cbom-inventário-criptográfico)

---

## 📊 Matriz de Rastreabilidade Global {#-matriz-de-rastreabilidade-global}

A tabela seguinte consolida as práticas de rastreabilidade aplicadas em cada capítulo, mostrando o ponto focal para auditoria e governação:

| Capítulo | US | Contexto | Artefacto principal | Responsável |
|----------|----|---------|--------------------|-------------|
| **Cap 02** | US-04 | Requisitos com tags `SEC-Lx-*` | Backlog com rastreabilidade | QA / Product Owner |
| **Cap 07** | US-09 | Logs e correlação commit-build-release | Relatórios CI/CD + audit trail | DevOps / SRE |
| **Cap 08** | US-05 | Módulos versionados e rastreáveis | Histórico de módulos IaC | DevOps / SRE |
| **Cap 09** | US-06 | SBOM com proveniência por imagem | `sbom.json` + metadados | DevOps / SRE |
| **Cap 11** | US-05 | Rastreabilidade ponta-a-ponta (build → deploy → runtime) | Attestations + logs de deploy | DevOps / SRE |
| **Cap 12** | US-09 | Eventos de segurança correlacionados | Eventos + logs SIEM | Operações (Ops) / AppSec Engineer |
| **Cap 14** | US-04 | Dashboard organizacional de métricas | Dashboard + relatórios trimestrais | AppSec Engineer + GRC / Compliance |

**Notas:**
- Cada capítulo tem **um ponto focal de rastreabilidade** que se integra na matriz organizacional
- **Cap 14 - US-04** agrega dados de todos os capítulos para visibilidade executiva
- Todos os artefactos devem ser **versionados** e **auditáveis** conforme nível L1–L3
- **SLA mínimo:** o da [Política 35 §5](/sbd-toe/assets/policies/policy-kpis-governacao#5-cadência-de-recolha-e-reporte): relatório para CISO / Gestão Executiva anual (L1), semestral (L2) e trimestral (L3); dashboard mensal (L2) e contínuo (L3)

---

## 📦 Artefactos esperados {#-artefactos-esperados}

| Artefacto | Evidência |
|-----------|-----------|
| Registo de exceções com alçadas | Ferramenta GRC versionada, decisões auditáveis |
| Contratos com cláusulas | Documentos validados juridicamente |
| Relatórios de fornecedores | Auditorias e findings, análise técnica |
| Dashboard organizacional | Métricas por projeto e aplicação |
| Relatórios KPIs | Consolidação trimestral/semestral |
| Formulário de validação de fornecedores | Questionário preenchido, Análise AppSec, GRC registo |
| Tabela de exceções com calendário de revalidação | Rastreabilidade com datas de vencimento |
| Repositório de conformidade por app | Ficheiro YAML/MD versionado, Histórico auditável |
| Documento de designação de owners | Registo centralizado com formação validada |
| Relatórios de validação periódica | Checklist + Plano de acção, histórico ciclos |
| Dashboard de KPIs e maturidade | Métricas por capítulo, Tendências históricas |
| Política de Governação SbD-ToE | Documento aprovado, Níveis de alçada, Template de decisão |
| Checklist de conformidade centralizado | Ficheiro versionado por app (YAML/MD), Git history |
| Calendário de reavaliação de fornecedores | Planeamento trimestral/semestral/anual, Notificações automáticas |
| Política de divulgação coordenada e canal de receção | `security.txt` ou endereço dedicado, registo de relatos com prazos |

---

## ⚖️ Matriz de proporcionalidade L1–L3 {#️-matriz-de-proporcionalidade-l1l3}

| Prática | L1 | L2 | L3 |
|---------|----|----|----|
| Exceções formais com alçadas | Obrigatório (registo formal na forma simples; alçada da Política 05 §6) | Obrigatório | Obrigatório |
| Cláusulas contratuais | Obrigatório (cláusulas mínimas) | Obrigatório; notificação prévia de alterações recomendada (SaaS e API) | Obrigatório + auditorias; notificação prévia de alterações recomendada (SaaS e API) |
| Validação contínua de fornecedores | Obrigatório por evento (Política 33 §6.2); anual recomendado | Obrigatório (anual) | Obrigatório (semestral) |
| Dependências criptográficas de fornecedores (US-24) | Identificadas, com dono | Idem, no CBOM | Idem + CBOM ou declaração criptográfica e plano de migração quando aplicável; troca da raiz de confiança declarada nos equipamentos de vida longa |
| Rastreabilidade organizacional | Recomendado (registo básico) | Relatórios obrigatórios; dashboard recomendado | Obrigatório |
| KPIs de governação | Obrigatório (básico: KPIs mínimos de conformidade e reporte anual, Política 35 §2) | Obrigatório | Obrigatório |
| Fluxo formal de validação fornecedores | Obrigatório (questionário ou checklist) | Obrigatório | Obrigatório + SBOM, CBOM ou declaração criptográfica, SLA de notificação de incidentes e direito formal de auditoria |
| Revisão contínua de exceções | Obrigatório (por evento e na expiração, na forma simples) | Obrigatório (em cada renovação, Política 05 §8) | Obrigatório (em cada renovação + em cada iteração, Política 05 §9) |
| Repositório de conformidade por app | Recomendado (registo básico) | Obrigatório | Obrigatório |
| Designação formal de owners de segurança | Obrigatório | Obrigatório | Obrigatório |
| Validação periódica de conformidade | Obrigatório por evento (Política 34 §5.1); anual recomendado | Obrigatório (semestral) | Obrigatório (trimestral) |
| KPIs de maturidade e reporte executivo | Obrigatório (básico: KPIs mínimos de conformidade e reporte anual, Política 35 §2) | Obrigatório | Obrigatório |
| Modelo formal de governação | Obrigatório (modelo aprovado pela direção, com as alçadas das Políticas 05 §6 e 03 §7) | Obrigatório | Obrigatório |
| Checklist centralizado por capítulo | Recomendado (básico, atualizado por evento) | Obrigatório | Obrigatório |
| Reavaliação de fornecedores pós-onboarding | Obrigatório por evento (Política 33 §6.2); anual recomendado | Anual / evento crítico | Semestral / evento crítico |
| Preparação técnica de contractors | Recomendado (básico) | Obrigatório + quiz validado | Obrigatório + quiz validado |
| Trilho de formação pré-acesso | Recomendado (proporcional ao perfil de acesso) + termo de responsabilidade e confidencialidade obrigatório | Obrigatório + 80% score | Obrigatório + 80% score |
| Offboarding seguro | Básico (prazos da Política 33 §7.2 em todos os níveis) | Obrigatório | Obrigatório + audit trail |
| Monitorização contínua de fornecedores | Não | Recomendado | Obrigatório |
| Revisão periódica de acesso (contractors, internas, privilegiadas) | Contractors semestral; internas anual; privilegiadas trimestral | Contractors e privilegiadas trimestral; internas semestral | Trimestral |
| Feedback pós-projeto | Opcional | Recomendado | Obrigatório |
| Divulgação coordenada de vulnerabilidades | Obrigatório | Obrigatório | Obrigatório |
| Contratação de fornecedores de modelos AI (US-21) | Recomendado (cláusulas próprias de IA); cláusulas universais da US-02 obrigatórias | Cláusulas detalhadas; audit rights recomendados | Cláusulas detalhadas + audit rights operacionais + AI Act quando GPAI; revisão Legal |
| Aprovação e auditoria das políticas organizacionais (US-22) | Políticas obrigatórias aprovadas; auditoria informal anual | Conjunto completo aprovado; auditoria formal anual | Conjunto completo; auditoria formal ≤ anual + revisão por mudança organizacional |

---

## Recomendações finais {#-recomendações-finais}

- As exceções seguem a US-01, com alçadas por nível, e a US-07, que garante a rastreabilidade contínua e a revalidação automática.  
- O modelo formal de governação (US-12) fixa os critérios, as alçadas por L1–L3 e a formação obrigatória de quem aprova (Cap. 13).  
- Os fornecedores entram no modelo pela integração contratual (US-02), pela validação inicial (US-06), pela reavaliação periódica (US-14) e pela monitorização contínua (US-18).  
- Os contractors têm um ciclo de vida próprio: preparação técnica (US-15), formação obrigatória (US-16), revisão de acesso (US-19) e offboarding (US-17).  
- A designação de owners (US-09) dá continuidade às decisões de segurança.  
- O repositório de conformidade (US-08) e o checklist por capítulo (US-13) consolidam o estado das práticas por aplicação, capítulo e ciclo.  
- As validações periódicas (US-10, US-13, US-14, US-19) detetam os desvios cedo.  
- Os KPIs de governação (US-05, US-11) e a rastreabilidade organizacional (US-04) dão à gestão a evidência para decidir.  
- A preparação e o feedback sobre contractors (US-15, US-16, US-20) alimentam a decisão sobre futuras contratações.
