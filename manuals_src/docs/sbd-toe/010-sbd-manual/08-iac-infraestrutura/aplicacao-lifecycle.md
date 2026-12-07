---
id: aplicacao-lifecycle
title: Como Fazer
description: Integração prática das práticas de segurança IaC no SDLC, com proporcionalidade por risco, user stories reutilizáveis e evidência auditável
tags: [tipo:aplicacao, ciclo-vida, iac, infraestrutura, seguranca, pipelines]
genia: us-format-normalization
---

# Aplicação no Ciclo de Vida - Infraestrutura como Código (IaC)

Este documento operacionaliza as práticas prescritas para **Infraestrutura como Código (IaC)**.  
Enquanto o `intro.md` define o “quê” e o “porquê”, aqui mostramos o “como”: em que fases do ciclo de vida cada requisito se aplica, quem é responsável por executá-lo, como traduzi-lo em user stories reutilizáveis e quais as evidências que asseguram rastreabilidade e auditabilidade.  
A intenção é clara: transformar prescrições em **ações verificáveis**, com proporcionalidade por risco e rastreabilidade completa.

:::caution Nota Operacional - IaC como processo automatizado e assistido
A execução de IaC ocorre tipicamente em pipelines automatizados e, cada vez mais, com **apoio de mecanismos de geração/sugestão de código e configuração** (templates, normalizadores, geradores, assistentes, etc.).  
Para manter controlo efetivo e auditável, aplicam-se invariantes operacionais:

- **Sugestão não é decisão**: apenas mudanças aprovadas podem chegar a `apply` (gates formais e SoD quando aplicável).
- **Plausibilidade não é evidência**: a única verdade é o `plan` efetivo (e os artefactos gerados), não a “intenção” descrita no PR.
- **Determinismo é obrigatório**: versões, providers, módulos, políticas e ambiente de execução devem permitir reprodução do `plan`.
- **Minimização de contexto**: planos, logs, diffs e integrações externas não devem expor segredos nem topologia sensível.
- **Baseline segura deve permanecer íntegra**: mudanças em módulos, providers, políticas ou templates devem reabrir a revisão da postura de hardening antes do próximo `apply`.

As user stories abaixo operacionalizam estes princípios de forma verificável e proporcional ao risco (L1–L3).
:::

---

## 🧭 Quando aplicar {#-quando-aplicar}

A segurança em IaC deve ser aplicada **desde o planeamento até à operação**, garantindo que qualquer alteração em infraestrutura é controlada, auditável e reversível.

| Momento *trigger* | Objetivo de segurança | Papéis principais |
|------------------|-----------------------|------------------|
| Criação de módulo IaC | Garantir origem confiável e *pinning* | DevOps / SRE, AppSec Engineer |
| Execução de `plan` | Validar alterações e simulações seguras | DevOps / SRE, AppSec Engineer |
| Execução de `apply` | Executar apenas alterações aprovadas e assinadas | DevOps / SRE, GRC / Compliance |
| Auditorias de *drift* | Detetar divergências entre IaC e ambiente real | DevOps / SRE, AppSec Engineer |
| Atualização de módulos | Rever proveniência e *attestations* | AppSec Engineer, Auditores Internos |
| Alteração de policy/provider/template | Revalidar baseline, regras de enforcement e impacto no hardening | DevOps / SRE, AppSec Engineer |
| Revisão de exceções | Reavaliar riscos e prazos de compensação | GRC / Compliance, AppSec Engineer |

---

## 🔁 Regra de integridade do baseline {#-regra-de-integridade-do-baseline}

Em IaC, o objeto a proteger não é apenas o recurso final em cloud ou on-prem. O objeto a proteger é também o **baseline versionado** que define como esse recurso nasce, é validado e pode ser alterado. Por isso, devem ser tratados como eventos de revisão obrigatória:

- alteração de módulos, templates ou providers;
- alteração de políticas bloqueantes ou critérios de `plan` / `apply`;
- mudança de ambiente-alvo, segregação ou naming com impacto operacional;
- novas exceções que reduzam hardening, validação ou enforcement;
- resultados de *drift detection* que revelem divergência entre baseline e estado real.

Quando um destes eventos ocorre, a equipa deve pelo menos:

- confirmar que o baseline aprovado continua seguro para o contexto atual;
- rever se as validações automáticas e gates continuam a bloquear *unsafe overrides*;
- registar a decisão de revisão e o respetivo *owner*;
- manter a rastreabilidade entre módulo/template, `plan`, evidência de validação e exceções aplicáveis.

---

## 👥 Quem executa cada ação {#-quem-executa-cada-ação}

| Ação operacional | Responsável | Apoio | Evidência/Artefactos |
|-------------------|--------------|--------|----------------------|
| Versionar módulos e backends remotos | DevOps / SRE | AppSec Engineer | `backend.tf`, `state.tf`, logs de locking |
| Validar formato e sintaxe de IaC | Developer | Quality Assurance | Relatórios de validação automática |
| Aplicar validação de política nos *pipelines* (regras dos scanners; políticas próprias em L3) | AppSec Engineer | DevOps / SRE | Relatórios de validação de política |
| Garantir a integridade dos *plans* (hash em L2; assinatura e *attestations* em L3) | DevOps / SRE | AppSec Engineer | Assinaturas digitais e `attestation.json` |
| Detetar e corrigir *drift* | DevOps / SRE | AppSec Engineer | Relatórios de `plan -refresh-only` |
| Gerir exceções e revisões | GRC / Compliance | AppSec Engineer | `excecoes-iac.json`, logs de aprovação |

---

## 🧾 User Stories normalizadas {#-user-stories-normalizadas}

Cada prática é expressa como **user story reutilizável**, com critérios verificáveis, artefactos concretos e proporcionalidade por nível de risco (L1–L3).

---

### US-01 - Backend remoto, locking e rastreabilidade {#us-01---backend-remoto-locking-e-rastreabilidade}

**Contexto.**  
O estado de infraestrutura deve estar centralizado, protegido e versionado. Sem backend remoto, os riscos incluem perda de estado, conflitos de concorrência e impossibilidade de auditoria.

:::userstory
**História.**  
Como **DevOps / SRE**, quero **armazenar o estado em backend remoto com locking e encriptação**, para evitar *drift*, conflitos e perda de integridade.

**Critérios de aceitação (BDD).**
- **Dado** um projeto IaC novo  
  **Quando** é inicializado  
  **Então** usa **backend remoto** (S3+DynamoDB, Azure Blob, GCS) com **locking** ativo e **encriptação KMS**, obrigatórios a partir de L2 e recomendados em L1 (Política 21 §5).  
- **Dado** um `terraform apply` em execução  
  **Quando** outro operador tenta executar  
  **Então** é bloqueado até **release do lock** (locking obrigatório a partir de L2 e recomendado em L1).  
- **Dado** um plano de execução  
  **Quando** é gerado  
  **Então** é armazenado versionado com **metadados** (timestamp, autor, PR/MR ID).

**Checklist.**
- [ ] Backend remoto configurado e auditado; obrigatório a partir de L2, recomendado em L1  
- [ ] Locking ativo (DynamoDB, Consul, ou equivalente); obrigatório a partir de L2, recomendado em L1  
- [ ] Encriptação em trânsito e em repouso; obrigatória a partir de L2, recomendada em L1  
- [ ] Histórico de planos versionado  
:::

**🧾 Artefactos & evidências.**  
`backend.tf`, logs de locking, hash de estado, metadados de plano.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Backend remoto + locking básico (Política 21 §5; IAC-001 a partir de L2) |
| L2 | Sim | Backend + locking + encriptação KMS |
| L3 | Sim | Backend + locking + encriptação + MFA + auditoria |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Início | Inicialização de um projeto IaC novo | DevOps / SRE | Backend remoto, locking e encriptação KMS na inicialização; obrigatórios a partir de L2, recomendados em L1 |
| Operação | Tentativa de execução concorrente durante um `apply` | DevOps / SRE | Bloqueio até release do lock |
| Desenvolvimento / Revisão | Geração de um plano de execução | DevOps / SRE | Plano versionado com metadados (timestamp, autor, PR/MR ID) |

---

### US-02 - Segregação de ambientes, tagging e permissões mínimas {#us-02---segregação-de-ambientes-tagging-e-permissões-mínimas}

**Contexto.**  
Ambientes (dev, staging, prod) devem ser isolados, com tags obrigatórias e permissões restritivas por princípio. O "fail securely" começa aqui: recursos criados sem permissões, apenas adicionadas conforme necessário.

:::userstory
**História.**  
Como **DevOps / SRE** e **Arquitetos de Software**, quero **ambientes segregados com tagging obrigatório e permissões mínimas por default**, para evitar alterações acidentais e garantir rastreabilidade.

**Critérios de aceitação (BDD).**
- **Dado** um novo projeto IaC  
  **Quando** é inicializado  
  **Então** tem diretórios segregados (`envs/dev/`, `envs/staging/`, `envs/prod/`) e `variable "environment"` obrigatória.  
- **Dado** um recurso criado (ex: S3 bucket, security group)  
  **Quando** é provisionado  
  **Então** possui **tags obrigatórias**: Environment, Owner, Application, Criticality, ManagedBy.  
- **Dado** uma role ou permissão  
  **Quando** é criada  
  **Então** tem **scope mínimo** (ex: `s3:GetObject` para apenas um bucket, não `s3:*`).

**Checklist.**
- [ ] Diretórios de ambiente segregados  
- [ ] Tags obrigatórias em todos os recursos  
- [ ] Permissões com princípio de privilégio mínimo  
- [ ] Validação de tagging + permissões em policy-as-code  
:::

**🧾 Artefactos & evidências.**  
Estrutura de repositório (`envs/`), código de módulo com `tags` obrigatórias, política OPA/Rego validando presença de tags, output de `terraform plan` mostrando permissões.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Segregação mínima + tags básicas |
| L2 | Sim | Segregação + tags completas + validação de permissões |
| L3 | Sim | Segregação + tags + permissões mínimas + enforcement em OPA |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Início | Inicialização de um projeto IaC novo | DevOps / SRE + Arquitetos de Software | Diretórios de ambiente segregados e `variable "environment"` obrigatória |
| Provisionamento | Provisionamento de um recurso | DevOps / SRE + Arquitetos de Software | Tags obrigatórias: Environment, Owner, Application, Criticality, ManagedBy |
| Desenvolvimento / Revisão | Criação de uma role ou permissão | DevOps / SRE + Arquitetos de Software | Scope mínimo na criação |

---

### US-03 - Validações automáticas integradas {#us-03---validações-automáticas-integradas}

**Contexto.**  
Erros de sintaxe, configurações inseguras e violações de políticas devem ser detetadas **antes** de qualquer aplicação em ambiente real.

:::userstory
**História.**  
Como **Developer** e **AppSec Engineer**, quero **validações automáticas obrigatórias no pipeline** (lint, segurança, policies), para bloquear erros e configurações perigosas.

**Critérios de aceitação (BDD).**
- **Dado** um commit com IaC  
  **Quando** é feito push  
  **Então** **linters** (`terraform fmt`, `tflint`) e **scanners de segurança** (`tfsec`, `checkov`) correm automaticamente.  
- **Dado** uma violação de política crítica  
  **Quando** é detetada  
  **Então** o pipeline **bloqueia o merge** e reporta em PR.  
- **Dado** um `plan` falhado  
  **Quando** não passa validação mínima  
  **Então** é impedido o `apply`.

**Checklist.**
- [ ] Linters (`terraform validate`, `tflint`) no CI/CD  
- [ ] Scanners de segurança (`tfsec`, `checkov`)  
- [ ] Validação de política: regras dos scanners em L1/L2; políticas próprias versionadas em L3 (`IAC-009`), recomendadas em L2  
- [ ] Pre-commit hooks obrigatórios  
:::

**🧾 Artefactos & evidências.**  
Relatórios de lint, outputs de scanners, logs de pipeline, badges de conformidade.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Linters + scanners de segurança + validação de política; falha bloqueia o `apply` |
| L2 | Sim | Linters + scanners + validação de política; falha bloqueia o `apply` |
| L3 | Sim | Linters + scanners + policies aplicados a todos os ficheiros e módulos IaC do repositório |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI/CD | Push de commit com IaC | Developer + AppSec Engineer | Linters e scanners de segurança a cada push |
| PR/MR | Violação de política crítica detetada | Developer + AppSec Engineer | Bloqueio do merge, reportado em PR |
| Deploy / Operação | `plan` que não passa validação mínima | Developer + AppSec Engineer | `apply` impedido |

---

### US-04 - Governança e origem confiável de módulos {#us-04---governança-e-origem-confiável-de-módulos}

**Contexto.**  
Módulos mal mantidos ou não verificados propagam riscos na cadeia de fornecimento. É necessário validar origem, versão, conformidade e proveniência antes de permitir uso.

:::userstory
**História.**  
Como **AppSec Engineer**, **Arquitetos de Software** e **DevOps / SRE**, quero **governança formal de módulos com verificação de origem confiável**, para evitar propagação de má prática e reduzir risco de supply chain.

**Critérios de aceitação (BDD).**

**Fase 1: Governança & Aprovação**
- **Dado** um módulo externo novo  
  **Quando** é referenciado no projeto  
  **Então** deve estar **pinned a versão exata** (sem `main`, `latest`) e, em L2/L3, constar de **allowlist** de módulos aprovados, depois da avaliação de origem da Política 21 §6.1.  
- **Dado** um módulo interno  
  **Quando** é publicado  
  **Então** passou por **testes automatizados** e **linting** e, em L2/L3, por **revisão explícita** (Política 21 §6.2).  
- **Dado** uma atualização de módulo  
  **Quando** tem vulnerabilidade reportada  
  **Então** é marcada e revisão de uso é **obrigatória**.

**Fase 2: Origem Confiável & Verificação**
- **Dado** um módulo novo numa aplicação L2/L3  
  **Quando** é referenciado no repositório  
  **Então** deve constar da **allowlist** e estar **versionado** (sem *ranges*) com **digest** verificado.  
- **Dado** atualização de módulo numa aplicação L3  
  **Quando** o *pipeline* corre  
  **Então** valida **attestation** e recusa se a origem não cumprir a política.  
- **Dado** um módulo *private* numa aplicação L3  
  **Quando** é consumido  
  **Então** é exigida **assinatura** do produtor interno e revisão por **AppSec**.

**Checklist.**
- [ ] Em L2/L3: Repositório central de módulos internos versionado  
- [ ] Em L2/L3: **Whitelist/allowlist** de fontes externas publicada (recomendada em L1)  
- [ ] **Pinning de versão** verificado em pipeline  
- [ ] Em L2/L3: **SBOM** de módulos em cada deploy  
- [ ] Em L3: Política de **allowlist/denylist** publicada  
- [ ] Em L2/L3: **Digest/SHA256** verificado em *pipeline*  
- [ ] Em L3: **Attestation** exigida para fontes externas  
:::

**🧾 Artefactos & evidências.**  
Registry de módulos, policy de whitelist, SBOM, registos de aprovação, histórico de updates, verificação de digest/attestation, logs de pipeline com gate de origem.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Versionamento + pinning + origem documentada (Política 21 §6.1; IAC-004); whitelist e repositório central recomendados |
| L2 | Sim | Whitelist + validação automática + SBOM + digest verificado |
| L3 | Sim | Whitelist + validação + SBOM + attestation e revisão AppSec; denylist ativa |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Governação | Referência a módulo externo novo | AppSec Engineer + Arquitetos de Software + DevOps / SRE | Pinned a versão exata, sem `main` nem `latest`; em L2/L3, também em allowlist |
| Governação | Publicação de módulo interno | AppSec Engineer + Arquitetos de Software + DevOps / SRE | Testes automatizados e linting antes da publicação; em L2/L3, também revisão explícita |
| Governação | Vulnerabilidade reportada numa atualização de módulo | AppSec Engineer + Arquitetos de Software + DevOps / SRE | Marcação e revisão de uso obrigatória |
| CI/CD | Referência a módulo novo no repositório | AppSec Engineer + Arquitetos de Software + DevOps / SRE | Em L2/L3: em allowlist, versionado sem ranges e com digest verificado |
| CI/CD | Execução do pipeline sobre atualização de módulo | AppSec Engineer + Arquitetos de Software + DevOps / SRE | Em L3: validação de attestation; recusa se a origem não cumprir a política |
| CI/CD | Consumo de módulo private | AppSec Engineer + Arquitetos de Software + DevOps / SRE | Em L3: assinatura do produtor interno e revisão por AppSec |

---

### US-05 - Rastreabilidade, versionamento e naming {#us-05---rastreabilidade-versionamento-e-naming}

**Contexto.**  
Alterações devem ser rastreáveis via Git com convenções formais de commit, tagging e releases. Nomes de recursos devem seguir padrão consistente.

:::userstory
**História.**  
Como **DevOps / SRE** e **GRC / Compliance**, quero **histórico completo de alterações com naming conventions, tags git e releases versionadas**, para suportar rollback e auditoria.

**Critérios de aceitação (BDD).**
- **Dado** uma alteração de infraestrutura  
  **Quando** é comitada  
  **Então** segue padrão: `[IaC] Tipo de mudança em ambiente Y (issue-XXX)` e liga a ticket.  
- **Dado** uma release pronta  
  **Quando** é promovida para produção  
  **Então** é criada tag git com formato semântico (`iac-prod-v2025.07.10`, hash, timestamp).  
- **Dado** uma convenção de naming  
  **Quando** é violada  
  **Então** é rejeitada por pre-commit hook ou linter.

**Checklist.**
- [ ] Convenções de naming definidas (`app-env-resource-counter`)  
- [ ] Pre-commit hooks validam padrão  
- [ ] Tagging semântico em releases  
- [ ] Documentação de changelog  
:::

**🧾 Artefactos & evidências.**  
Ficheiro `NAMING.md`, logs de Git com commits estruturados, tags e releases no repositório, output de pre-commit validação.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Naming simples + histórico Git intacto, tags semânticas por release e notas de versão |
| L2 | Sim | Naming + convenções commit + tagging |
| L3 | Sim | Naming + convenções + tagging semântico + CHANGELOG |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Desenvolvimento / Revisão | Commit de uma alteração de infraestrutura | DevOps / SRE + GRC / Compliance | Padrão de mensagem e ligação a ticket no commit |
| Release | Promoção de uma release para produção | DevOps / SRE + GRC / Compliance | Tag git semântica com hash e timestamp na promoção |
| CI/CD | Violação de convenção de naming | DevOps / SRE + GRC / Compliance | Rejeição por pre-commit hook ou linter |

---

### US-06 - Revisão formal de plan antes de apply {#us-06---revisão-formal-de-plan-antes-de-apply}

**Contexto.**  
O `terraform plan` (ou equivalente) deve ser revisto e aprovado antes de qualquer aplicação. Isso permite validar impacto, detectar alterações inesperadas e associar a change request.  
A aprovação humana de cada plan aplica-se no apetite AP1. Com apetite AP2 ou AP3 declarado e a sua preparação, um plan fora das classes sensíveis que passa a política como código aplica-se sem aprovação por plan; IAM, rede, `destroy` e módulos partilhados ficam sempre aqui ([Política 22 §2](/sbd-toe/assets/policies/policy-aprovacao-plan-iac#2-âmbito-e-obrigatoriedade); [«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)).

:::userstory
**História.**  
Como **DevOps / SRE** e **AppSec Engineer**, quero **aprovação formal de `terraform plan` em PR antes de `apply`**, para validar impacto e associar a change control.

**Critérios de aceitação (BDD).**
- **Dado** um PR com mudança de IaC  
  **Quando** é submetida  
  **Então** o pipeline executa `terraform plan` e anexa output legível no comentário do PR.  
- **Dado** o plan é revisto  
  **Quando** não há alterações inesperadas  
  **Então** recebe aprovação explícita dos reviewers da Política 22 §4.2 para o ambiente e o nível (em produção: um aprovador distinto do autor, Tech Lead ou DevOps / SRE, em L1; DevOps / SRE + AppSec Engineer em L2 e L3), sem self-approval.  
- **Dado** um `apply` agendado numa aplicação L3  
  **Quando** corresponde a ambiente crítico (staging/prod)  
  **Então** requer **dupla aprovação** (DevOps / SRE + AppSec Engineer) e, em produção, **janela de mudança** (Política 22 §4.2 e §7).

**Checklist.**
- [ ] Pipeline executa `terraform plan` em PR  
- [ ] Plan output anexado legível  
- [ ] Aprovação pelos reviewers da Política 22 §4.2 para o ambiente e o nível, sem self-approval  
- [ ] Auditoria de aprovação registada  
:::

**🧾 Artefactos & evidências.**  
PR com plan anexado, comentários de aprovação, logs de gate em pipeline, trilha de aprovações.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Em produção: plan anexado em PR; aprovação obrigatória em produção (um aprovador distinto do autor: Tech Lead ou DevOps / SRE) e recomendada em staging (Tech Lead) |
| L2 | Sim | Plan + aprovação por DevOps / SRE (staging) ou DevOps / SRE + AppSec Engineer (produção) |
| L3 | Sim | Plan + dupla aprovação (DevOps / SRE + AppSec Engineer) + janela de mudança em produção (Política 22 §4.2 e §7) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| PR/MR | Submissão de PR com mudança de IaC | DevOps / SRE + AppSec Engineer | `terraform plan` executado e anexado ao PR na submissão |
| Desenvolvimento / Revisão | `plan` revisto sem alterações inesperadas | DevOps / SRE + AppSec Engineer | Aprovação explícita pelos reviewers da Política 22 §4.2 para o ambiente e o nível |
| Deploy / Operação | `apply` agendado para ambiente crítico (staging/prod) | DevOps / SRE + AppSec Engineer | Em L3: dupla aprovação e, em produção, janela de mudança antes do `apply` |

---

### US-07 - Rastreabilidade ficheiro → recurso → ambiente {#us-07---rastreabilidade-ficheiro--recurso--ambiente}

**Contexto.**  
Deve haver mapeamento claro entre alterações em ficheiros IaC, recursos criados e ambientes afetados. Isso suporta accountability e avaliação de impacto.

:::userstory
**História.**  
Como **GRC / Compliance** e **Auditores Internos**, quero **mapeamento documentado de ficheiro IaC → recurso → ambiente**, para validar impacto e rastreabilidade.

**Critérios de aceitação (BDD).**
- **Dado** um recurso em produção  
  **Quando** é preciso identificar a sua origem  
  **Então** o mapeamento ficheiro `.tf` (branch + commit) → recurso (ID, nome) → ambiente (prod) está disponível.  
- **Dado** uma auditoria de conformidade  
  **Quando** é executada  
  **Então** é possível gerar o relatório "recurso criado em ambiente X por quem, quando, com que código".  
- **Dado** metadata em código  
  **Quando** é preservada (ex: `locals { application = "..." }`, tags com aplicação)  
  **Então** facilita rastreabilidade automática.

**Checklist.**
- [ ] Metadata em `locals` com aplicação, owner, versão  
- [ ] Tags incluem aplicação e team  
- [ ] Dashboard/script que mapeia recurso → ficheiro → commit  
- [ ] Documentação de relações entre módulos  
:::

**🧾 Artefactos & evidências.**  
Metadata em código, tags em recursos, dashboard de rastreabilidade, script de mapeamento, logs de `terraform apply` com artefactos.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Metadata em locals |
| L2 | Sim | Metadata + tags + documentação |
| L3 | Sim | Metadata + tags + dashboard automático de rastreabilidade |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Operação | Necessidade de identificar a origem de um recurso em produção | GRC / Compliance + Auditores Internos | Mapeamento ficheiro `.tf` (branch + commit) → recurso → ambiente disponível |
| Auditoria | Execução de auditoria de conformidade | GRC / Compliance + Auditores Internos | Relatório de recurso, ambiente, autor, data e código |
| Desenvolvimento / Revisão | Preservação de metadata em código | GRC / Compliance + Auditores Internos | Metadata em `locals` e tags mantidas na alteração |

---

### US-08 - Enforcement automático de políticas {#us-08---enforcement-automático-de-políticas}

**Contexto.**  
Políticas de segurança devem ser aplicadas automaticamente no pipeline, sem depender exclusivamente de revisão manual. Em L1 e L2, a validação de política do `IAC-003` faz-se com as regras dos scanners de IaC; as políticas próprias versionadas, escritas num motor de política como código, são as do `IAC-009`, obrigatórias em L3 e recomendadas em L2.

:::userstory
**História.**  
Como **AppSec Engineer** e **DevOps / SRE**, quero **enforcement automático de políticas em pipeline** (bloqueio de permissões amplas, ausência de tags, etc.), para aplicar conformidade sistemática.

**Critérios de aceitação (BDD).**
- **Dado** um recurso com permissões amplas (ex: `s3:*`)  
  **Quando** é validado pelas regras dos scanners ou pelo motor de política como código  
  **Então** é **rejeitado automaticamente** com mensagem clara.  
- **Dado** uma política configurada (ex: "todos buckets S3 devem ter versionamento")  
  **Quando** é executada no pipeline  
  **Então** bloqueia `apply` se não for cumprida.  
- **Dado** uma exceção justificada  
  **Quando** é registada (comentário `# iac-exception: <ID>` no recurso, como na US-14)  
  **Então** é auditada e contabilizada em métricas de conformidade.

**Checklist.**
- [ ] Regras de política definidas e versionadas: as dos scanners em L1/L2; políticas próprias num motor de política como código em L3 (`IAC-009`), recomendadas em L2  
- [ ] Integração em pipeline (pre-merge, pre-apply)  
- [ ] Mecanismo de exceção rastreável  
- [ ] Métricas de conformidade (% bloqueios, exceções ativas)  
:::

**🧾 Artefactos & evidências.**  
Regras de política em repositório (as dos scanners; em L3, as políticas próprias), output de execução, logs de bloqueios, exceções registadas, métricas de conformidade.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Validação básica em pipeline |
| L2 | Sim | Regras dos scanners com bloqueio (`IAC-003`) e logs de bloqueios; políticas próprias versionadas recomendadas (`IAC-009` obrigatório em L3) |
| L3 | Sim | Políticas próprias versionadas com enforcement (`IAC-009`) + exceções formais + métricas + revisão trimestral |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI/CD | Recurso com permissões amplas validado pelas regras de política | AppSec Engineer + DevOps / SRE | Rejeição automática com mensagem clara |
| Deploy / Operação | Execução de política no pipeline | AppSec Engineer + DevOps / SRE | Bloqueio do `apply` se a política não for cumprida |
| Governação | Registo de exceção justificada | AppSec Engineer + DevOps / SRE | Auditada e contabilizada em métricas; revisão trimestral em L3 |

---

### US-09 - Assinatura e Proveniência de artefactos IaC {#us-09---assinatura-e-proveniência-de-artefactos-iac}

**Contexto.**  
Sem proveniência verificável, *plans* e *applies* podem ser adulterados. A integridade do `plan` deve ser verificada **antes da promoção**: por hash em L2 (`IAC-010`), por assinatura e **attestation** em L3 (Política 22 §6).

:::userstory
**História.**  
Como **DevOps / SRE** e **AppSec Engineer**, quero **garantir a integridade dos *plans*** (hash em L2, assinatura e *attestation* de *pipeline* em L3), para garantir integridade ponta-a-ponta até ao *apply* em ambiente crítico.

**Critérios de aceitação (BDD).**
- **Dado** um `terraform plan` gerado numa aplicação L2/L3  
  **Quando** é submetido a revisão  
  **Então** tem hash verificável (L2) ou está **assinado** e possui **attestation** do *pipeline* (L3).  
- **Dado** uma promoção para `prod` numa aplicação L2/L3  
  **Quando** o *gate* valida artefactos  
  **Então** rejeita *plan/apply* sem integridade confirmada (L2) ou **sem assinatura válida** e **attestation** (L3).
- **Dado** um `plan` gerado, com hash ou assinatura, para o ambiente X de uma aplicação L2/L3  
  **Quando** se tenta aplicá-lo noutro ambiente  
  **Então** o *gate* rejeita o `apply` (IAC-010).

**Checklist.**
- [ ] Em L3: assinatura de `plan` e *apply logs* (recomendada em L1/L2)  
- [ ] Em L3: **attestation** (SLSA-like) do *pipeline*  
- [ ] Em L2/L3: gate de verificação antes de `prod`  
- [ ] Em L2/L3: integridade do `plan` (hash ou assinatura) confirmada antes de qualquer `apply`, em todos os ambientes (IAC-010)  
- [ ] Em L2/L3: `plan` não reutilizável entre ambientes distintos (IAC-010)  
:::

**🧾 Artefactos & evidências.**  
Ficheiros de assinatura; `attestation.json`; *logs* de *gate*; trilha de aprovação.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Hash ou assinatura do `plan` |
| L2 | Sim | Hash do `plan` verificado automaticamente antes de qualquer `apply`; `plan` não reutilizável entre ambientes; assinatura recomendada |
| L3 | Sim | Assinatura + **attestation** e *gate* bloqueante (Política 22 §6) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Desenvolvimento / Revisão | Submissão de `terraform plan` a revisão | DevOps / SRE + AppSec Engineer | Em L2, `plan` com hash; em L3, `plan` assinado e com attestation do pipeline |
| Deploy / Operação | Promoção para `prod` avaliada pelo gate | DevOps / SRE + AppSec Engineer | Rejeição, antes da promoção, de `plan`/`apply` sem integridade confirmada (L2) ou sem assinatura válida e attestation (L3) |
| Deploy / Operação | `apply` de um `plan` gerado para outro ambiente, ou sem integridade confirmada | DevOps / SRE + AppSec Engineer | Em L2/L3: rejeição pelo gate antes do `apply` |

> **Padrão Comum:** Assinatura e verificação de proveniência ocorrem em **múltiplos contextos** (CI/CD, IaC, imagens, deploy).
> Este US foca o contexto de **módulos e *plans* de IaC**; ver também **Cap 07-US-06** (CI/CD),
> **Cap 09-US-03** (imagens), **Cap 11-US-01** (deploy). Todos aplicam o **mesmo princípio** (sign → validate → use).

---

### US-10 - Gestão de segredos e identidades para IaC {#us-10---gestão-de-segredos-e-identidades-para-iac}

**Contexto.**  
Chaves estáticas em *providers* ou *runners* representam risco elevado. Preferir **OIDC / workload identity**, *scopes* mínimos e **TTL curto**.

:::userstory
**História.**  
Como **DevOps / SRE** e **AppSec Engineer**, quero **emitir credenciais temporárias via OIDC/workload identity** com **permissões mínimas**, para eliminar chaves long-lived e reduzir abuso.

**Critérios de aceitação (BDD).**
- **Dado** um *commit* ou *pipeline* de IaC  
  **Quando** o scan automatizado de segredos corre  
  **Então** deteta segredos em código, no histórico Git e em variáveis de pipeline (Política 21 §4.2; IAC-011) e um finding bloqueia o merge em todos os níveis (Políticas 17 §4.1 e 18 §3).  
- **Dado** um *pipeline* de IaC de uma aplicação L2/L3  
  **Quando** necessita aceder ao *provider*  
  **Então** obtém **token efémero** via OIDC, com *scope* mínimo e **TTL ≤ 1h**; em L2, onde a plataforma não suporta OIDC/workload identity, usa segredo de vida curta com rotação.  
- **Dado** um *runner* comprometido numa aplicação L2/L3  
  **Quando** o token expira  
  **Então** **não** é possível reutilização ou escalada.

**Checklist.**
- [ ] Scan automatizado de segredos no pipeline (código, histórico Git e variáveis de pipeline)  
- [ ] OIDC/workload identity configurado: recomendado em L1; obrigatório em L2 onde a plataforma o suporta (caso contrário, segredo de vida curta com rotação); obrigatório em L3  
- [ ] *Scopes* mínimos e *boundaries* por ambiente  
- [ ] Proibição de chaves estáticas no repositório  
:::

**🧾 Artefactos & evidências.**  
Política de segredos; configuração OIDC; *logs* de emissão/expiração.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Sem *hardcoding*; segredos cifrados e rotacionados; scan de segredos no pipeline; OIDC/workload identity recomendado |
| L2 | Sim | OIDC/workload identity obrigatório onde a plataforma o suporta (caso contrário, segredo de vida curta com rotação); TTL curto |
| L3 | Sim | OIDC/workload identity obrigatório + *Just-In-Time* + *break-glass* auditado |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI/CD | Commit ou execução de pipeline de IaC | DevOps / SRE + AppSec Engineer | Scan de segredos a cada execução; um finding bloqueia o merge |
| CI/CD | Pipeline de IaC que necessita aceder ao provider | DevOps / SRE + AppSec Engineer | Em L2/L3: token efémero via OIDC com scope mínimo e TTL ≤ 1h (em L2, onde a plataforma não suporta OIDC/workload identity, segredo de vida curta com rotação) |
| Operação | Expiração do token | DevOps / SRE + AppSec Engineer | Em L2/L3: sem reutilização nem escalada após a expiração |

---

### US-11 - Deteção e correção de *drift* {#us-11---deteção-e-correção-de-drift}

**Contexto.**  
Mudanças manuais no *runtime* criam **desalinhamento** (*drift*) com o IaC. É necessário **auditar** e **corrigir** de forma controlada.

:::userstory
**História.**  
Como **AppSec Engineer** e **DevOps / SRE**, quero **auditorias periódicas de *drift*** e **correção controlada**, para manter coerência entre IaC e infraestrutura.

**Critérios de aceitação (BDD).**
- **Dado** o ciclo agendado (mensal em L1, quinzenal em L2, semanal em L3; Política 21 §8)  
  **Quando** corre `terraform plan -refresh-only`  
  **Então** são gerados **relatórios de *drift*** por ambiente.  
- **Dado** *drift* crítico em `prod`  
  **Quando** é confirmado  
  **Então** é criada tarefa de correção com **aprovação** antes de *apply*.

**Checklist.**
- [ ] Job agendado de *drift* por ambiente  
- [ ] Relatórios versionados  
- [ ] Correções via PR + revisão  
:::

**🧾 Artefactos & evidências.**  
Relatórios de *drift*; PRs de correção; aprovações.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Auditoria mensal (Política 21 §8; IAC-012 a partir de L2) |
| L2 | Sim | Quinzenal + alertas |
| L3 | Sim | Semanal + *gate* para *drift* crítico |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Governação | Ciclo agendado de `terraform plan -refresh-only` | AppSec Engineer + DevOps / SRE | Mensal (L1, recomendado), quinzenal (L2), semanal (L3) |
| Operação | Drift crítico confirmado em `prod` | AppSec Engineer + DevOps / SRE | Tarefa de correção com aprovação antes do `apply` |

---

### US-12 - *Rollback* e salvaguarda de *destroy* {#us-12---rollback-e-salvaguarda-de-destroy}

**Contexto.**  
Falhas de *apply* e *destroy* acidentais têm impacto elevado. É necessária **estratégia de *rollback*** e *guardrails*.

:::userstory
**História.**  
Como **DevOps / SRE**, quero **pontos de restauração**, **confirmações explícitas** para *destroy* e **procedimento de *rollback***, para reduzir *downtime* e evitar perda de dados.

**Critérios de aceitação (BDD).**
- **Dado** um *apply* falhado  
  **Quando** é acionado *rollback*  
  **Então** recursos críticos regressam ao estado anterior.  
- **Dado** uma operação `destroy`  
  **Quando** corre em `prod`  
  **Então** requer **dupla confirmação** e, em L3, execução numa **janela de mudança** (Política 22 §7).

**Checklist.**
- [ ] *Snapshots* de estado/recursos críticos  
- [ ] Procedimento de *rollback* testado  
- [ ] *Kill-switch* para *destroy* em `prod`  
:::

**🧾 Artefactos & evidências.**  
Procedimento `rollback.md`; *snapshots*; *logs* de confirmação dupla.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | *Rollback* manual documentado e testado anualmente |
| L2 | Sim | *Snapshots* automáticos |
| L3 | Sim | *Rollback* automatizado e *kill-switch* |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Operação | Rollback acionado após um `apply` falhado | DevOps / SRE | Recursos críticos repostos no estado anterior |
| Deploy / Operação | Operação `destroy` em `prod` | DevOps / SRE | Dupla confirmação antes da execução; em L3, dentro da janela de mudança |

---

### US-13 - Janela de mudança e aprovações por papel {#us-13---janela-de-mudança-e-aprovações-por-papel}

**Contexto.**  
Alterações em ambientes críticos exigem **janela de mudança** e **aprovação multinível**.

:::userstory
**História.**  
Como **GRC / Compliance**, **AppSec Engineer** e **Auditores Internos**, quero **janelas de mudança definidas** e **aprovações por papel** antes do *apply* em `prod`, para reduzir risco operacional.

**Critérios de aceitação (BDD).**
- **Dado** uma alteração a `prod`  
  **Quando** o *plan* é aprovado  
  **Então** o *apply* ocorre só com as aprovações da Política 22 §4.2 (um aprovador distinto do autor, Tech Lead ou DevOps / SRE, em L1; DevOps / SRE + AppSec Engineer em L2; os mesmos, em dupla aprovação, em L3).  
- **Dado** um *apply* aprovado para `prod` numa aplicação L3  
  **Quando** é agendado  
  **Então** ocorre **apenas** na janela de mudança autorizada, comunicada e registada antes da execução (Política 22 §7).

**Checklist.**
- [ ] Em L3: Janelas de mudança publicadas  
- [ ] Fluxo de aprovação com os reviewers da Política 22 §4.2 por nível  
- [ ] Trilha de auditoria completa  
:::

**🧾 Artefactos & evidências.**  
Calendário de mudança; registos de aprovação; *logs* de *apply*.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Em produção: aprov. Tech Lead ou DevOps / SRE (um aprovador, distinto do autor) |
| L2 | Sim | Aprov. DevOps / SRE + AppSec Engineer |
| L3 | Sim | Dupla aprov. DevOps / SRE + AppSec Engineer + janela de mudança (Política 22 §4.2 e §7) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Deploy / Operação | `plan` aprovado para uma alteração em `prod` | Tech Lead ou DevOps / SRE (L1); DevOps / SRE + AppSec Engineer (L2/L3), conforme a Política 22 §4.2 | `apply` só com as aprovações da Política 22 §4.2; em L3, só na janela autorizada |

---

### US-14 - Exceções formais em IaC {#us-14---exceções-formais-em-iac}

**Contexto.**  
Nem todas as políticas podem ser cumpridas em todas as circunstâncias. Exceções devem ser **temporárias**, **justificadas** e com **compensações** (addon/09).

:::userstory
**História.**  
Como **GRC / Compliance** e **AppSec Engineer**, quero **exceções registadas** com **prazo** e **contramedidas**, para evitar dívida estrutural.

**Critérios de aceitação (BDD).**
- **Dado** um pedido de exceção  
  **Quando** é analisado  
  **Então** só é aprovado com **prazo** e **compensações**; **expirado** → **revogar** e restaurar política.

**Checklist.**
- [ ] Registo de exceção com dono  
- [ ] Prazo e contramedidas  
- [ ] Revisão periódica automatizada  
:::

**🧾 Artefactos & evidências.**  
`excecoes-iac.json`; decisões; *logs* de revisão e expiração.

**Exceção neste domínio.**
| Campo | Neste domínio |
|---|---|
| Gatilho | Regra de policy-as-code (OPA, Sentinel, Rego) violada por um módulo, recurso ou pipeline (`IAC-001`…`IAC-013`) |
| Mecanismo técnico | Ficheiro YAML/JSON em `exceptions/` lido pelo policy engine como contexto de avaliação, mais comentário `# iac-exception: <ID>` no recurso; a expiração bloqueia o pipeline |
| Mitigação compensatória típica | `tfsec`/`checkov` manual pós-deploy, revisão AppSec, restrição do ambiente (staging) |
| Evidência | `excecoes-iac.json`, decisão, logs de revisão e de expiração |
| Regras | Alçada (§6), TTL e alerta (§7) e reavaliação (§8) da [Política 05](/sbd-toe/assets/policies/policy-gestao-excecoes); processo em [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco). Critical não é aceitável em L3. |
| Mais restritivo neste domínio | Aprovação dupla (AppSec + Product Owner) também no L2 Low/Medium; em L3, AppSec + GRC também no Low; *review* por sprint em L3; expiração bloqueia o pipeline |

Especificidades: [Exceções em IaC](/sbd-toe/sbd-manual/iac-infraestrutura/addon/gestao-excecoes).

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Exceção por regra e por recurso, nunca desativando a regra; registo de uma linha com dono, prazo de no máximo 90 dias e o aprovador da alçada da Política 05 §6 |
| L2 | Sim | Igual a L1 + aprovação dupla (AppSec + Product Owner) de Low a High |
| L3 | Sim | Igual a L2 (aprovação AppSec + Product Owner) + GRC no mínimo (em High, CISO) + *review* por sprint |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Governação | Pedido de exceção submetido a análise | GRC / Compliance + AppSec Engineer | Aprovação só com prazo e compensações; review por sprint em L3 |
| Exceção | Exceção expirada | GRC / Compliance + AppSec Engineer | Revogação e restauro da política na expiração |

---

## 🆕 User Stories adicionais (processo automatizado e assistido) {#-user-stories-adicionais-processo-automatizado-e-assistido}

### US-15 - Separação de funções (SoD) e controlo de execução de `apply` {#us-15---separação-de-funções-sod-e-controlo-de-execução-de-apply}

**Contexto.**  
Em IaC, `apply` é a ação de maior impacto: cria, altera ou destrói recursos reais. Para reduzir risco operacional e evitar abuso (incluindo por automatismos), é necessário aplicar **separação de funções** e controlo explícito de quem pode executar.  
Com apetite AP2 ou AP3 declarado, a aprovação pode ser a das regras de política como código ao abrigo das quais o pipeline aplica (Política 22 §2); a separação mantém-se: quem aprova as regras não é o autor nem o executor, e um agente nunca aprova ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-invariantes)).

:::userstory
**História.**  
Como **GRC / Compliance** e **DevOps / SRE**, quero **impor separação de funções e controlo de execução de `apply`**, para garantir que nenhuma alteração chega a ambientes críticos sem aprovação e rastreabilidade.

**Critérios de aceitação (BDD).**
- **Dado** um `apply` para ambiente `prod` numa aplicação L2/L3  
  **Quando** é solicitado  
  **Então** requer **aprovação explícita** de dois papéis (DevOps / SRE + AppSec Engineer) e, em L3, execução numa **janela de mudança** (Política 22 §4.2 e §7).
- **Dado** um `apply` para ambiente `staging` numa aplicação L2/L3  
  **Quando** é solicitado  
  **Então** requer aprovação de um revisor distinto do autor (DevOps / SRE; em L3, com AppSec Engineer).  
- **Dado** um utilizador sem permissão de execução  
  **Quando** tenta acionar `apply`  
  **Então** é bloqueado pelo pipeline (RBAC / environment protection).

**Checklist.**
- [ ] Proteção de ambientes configurada (RBAC + approvals)  
- [ ] Aprovação exigida antes de `apply` em ambientes críticos  
- [ ] SoD documentado (quem propõe ≠ quem executa, quando aplicável)  
- [ ] Evidência de execução associada a aprovações  
:::

**🧾 Artefactos & evidências.**  
Políticas de environment protection, logs de aprovações, registos de execução, auditoria de RBAC.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Separação de funções recomendada; a aprovação em produção é obrigatória pela US-06 |
| L2 | Sim | Aprovação por DevOps / SRE + AppSec Engineer em produção e por DevOps / SRE em staging + RBAC |
| L3 | Sim | SoD + dupla aprovação + janela de mudança + auditoria reforçada |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Deploy / Operação | `apply` solicitado para ambiente `prod` | GRC / Compliance + DevOps / SRE | Em L2/L3, aprovação de dois papéis; em L3, execução em janela de mudança |
| Deploy / Operação | `apply` solicitado para ambiente `staging` | GRC / Compliance + DevOps / SRE | Em L2/L3, aprovação de um revisor distinto do autor |
| Operação | Tentativa de `apply` por utilizador sem permissão | GRC / Compliance + DevOps / SRE | Bloqueio pelo pipeline (RBAC / environment protection) |

---

### US-16 - Minimização de contexto e proteção de informação sensível em IaC {#us-16---minimização-de-contexto-e-proteção-de-informação-sensível-em-iac}

**Contexto.**  
Planos, logs de pipeline, outputs e diffs podem revelar segredos e informação sensível (IDs, naming, topologias, permissões, endpoints). Este risco aumenta quando existe automação assistida, integrações externas ou exportação de artefactos.

:::userstory
**História.**  
Como **AppSec Engineer** e **DevOps / SRE**, quero **impor minimização de contexto e redaction automática de informação sensível** em artefactos e logs de IaC, para reduzir risco de exfiltração e exposição involuntária.

**Critérios de aceitação (BDD).**
- **Dado** um `plan` e logs de pipeline  
  **Quando** são publicados em PR, storage ou sistemas de observabilidade  
  **Então** segredos e campos sensíveis são **mascarados** (redaction) e nunca ficam em claro.  
- **Dado** um PR que inclui outputs sensíveis (ex.: access keys, tokens, endpoints privados)  
  **Quando** é analisado pelo pipeline  
  **Então** é bloqueado por **secret scanning** e políticas de exposição mínima.  
- **Dado** integração com sistemas externos (tickets, chatops, assistentes, etc.)  
  **Quando** ocorre exportação de logs/plan  
  **Então** apenas é enviado o **mínimo necessário**, sem topologia detalhada nem segredos.

**Checklist.**
- [ ] Redaction configurada para logs e artefactos  
- [ ] Secret scanning antes de publicar artefactos  
- [ ] Política de “mínimo necessário” para integrações externas  
- [ ] Exceções rastreáveis e temporárias  
:::

**🧾 Artefactos & evidências.**  
Config de redaction, relatórios de secret scanning, evidência de bloqueios, registo de exceções.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Secret scanning + boas práticas |
| L2 | Sim | Redaction automática + políticas de publicação |
| L3 | Sim | Redaction + classificação de outputs + controlos reforçados em integrações |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI/CD | Publicação de `plan` e logs em PR, storage ou observabilidade | AppSec Engineer + DevOps / SRE | Redaction de segredos e campos sensíveis na publicação |
| PR/MR | PR com outputs sensíveis analisado pelo pipeline | AppSec Engineer + DevOps / SRE | Bloqueio por secret scanning e política de exposição mínima |
| Operação | Exportação de logs ou `plan` para sistemas externos | AppSec Engineer + DevOps / SRE | Apenas o mínimo necessário, sem topologia detalhada nem segredos |

---

### US-17 - Determinismo e reprodutibilidade do `plan` {#us-17---determinismo-e-reprodutibilidade-do-plan}

**Contexto.**  
Sem determinismo, o `plan` pode variar consoante versões de provider, módulos, ambiente de runner ou dependências transitivas, tornando auditoria e controlo de mudança frágeis. Em ambientes críticos, a organização deve conseguir reproduzir o `plan` e explicar diferenças.

:::userstory
**História.**  
Como **DevOps / SRE** e **AppSec Engineer**, quero **garantir determinismo e reprodutibilidade do `plan`**, para que cada alteração possa ser reproduzida, auditada e analisada retrospetivamente.

**Critérios de aceitação (BDD).**
- **Dado** um repositório IaC  
  **Quando** é executado `plan` em CI  
  **Então** providers e módulos estão **pinados** (sem ranges) e o ambiente de execução é conhecido e versionado.  
- **Dado** um `plan` aprovado  
  **Quando** é reexecutado para validação  
  **Então** o resultado é funcionalmente equivalente, ou diferenças são justificadas e registadas.  
- **Dado** uma alteração de versão de provider/módulo  
  **Quando** é proposta  
  **Então** é tratada como mudança de risco (revisão reforçada e evidência adicional).

**Checklist.**
- [ ] Pinning de versões (providers e módulos)  
- [ ] Ambiente de runner versionado e rastreável  
- [ ] Registo de versões efetivas usadas no `plan`  
- [ ] Reexecução/verificação de consistência quando aplicável  
:::

**🧾 Artefactos & evidências.**  
Lockfiles, manifests de versões, logs de execução, registo de diffs justificadas.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Pinning básico |
| L2 | Sim | Pinning + registo de versões efetivas |
| L3 | Sim | Pinning + reexecução/verificação + revisão reforçada de upgrades |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI/CD | Execução de `plan` em CI | DevOps / SRE + AppSec Engineer | Providers e módulos pinados; ambiente de execução conhecido e versionado |
| Desenvolvimento / Revisão | Reexecução de um `plan` aprovado para validação | DevOps / SRE + AppSec Engineer | Resultado funcionalmente equivalente, ou diferenças justificadas e registadas |
| PR/MR | Proposta de alteração de versão de provider ou módulo | DevOps / SRE + AppSec Engineer | Tratada como mudança de risco: revisão reforçada e evidência adicional |

---

### US-18 - Proibição de `apply` manual/local fora do pipeline {#us-18---proibição-de-apply-manuallocal-fora-do-pipeline}

**Contexto.** Só o pipeline autorizado pode alterar infraestrutura real, e a estação de trabalho não é um ponto de execução. Um `apply` executado localmente ou fora do pipeline contorna validações bloqueantes, enforcement de policy, assinatura de artefactos e a trilha de aprovação. Mesmo com SoD e RBAC definidos (US-15), persiste o risco de alguém com credenciais de provider correr `terraform apply` a partir da estação de trabalho, deixando o estado real divergente do baseline aprovado e sem evidência auditável. A prescrição é explícita no addon/01 ("Proibir execuções locais manuais fora de contexto validado"; "Nunca executar `terraform apply` localmente em ambientes de produção") e no item `IAC-007` do checklist ("sem `apply` manual fora do pipeline").  

:::userstory
**História.**   
Como **DevOps / SRE** e **AppSec Engineer**, quero **garantir que todo o `apply` ocorre exclusivamente no pipeline autorizado, com bloqueio técnico de execução local/manual**, para que nenhuma alteração chegue a ambientes reais sem passar por validações, enforcement e aprovação rastreável.  

**Critérios de aceitação (BDD).**  
- **Dado** as credenciais/identidade de execução do provider  
  **Quando** são emitidas  
  **Então** só são obteníveis pelo runner do pipeline (OIDC/workload identity), não por utilizadores em estações de trabalho  
- **Dado** uma tentativa de `apply` fora do pipeline autorizado  
  **Quando** é acionada  
  **Então** é bloqueada por ausência de credenciais válidas e/ou por environment protection, e o evento é registado  
- **Dado** um `apply` legítimo  
  **Quando** é executado  
  **Então** corre no pipeline sobre um `plan` aprovado, deixando log de execução associado ao PR/aprovação  

**Checklist.**  
- [ ] Credenciais de provider para `apply` indisponíveis a utilizadores fora do runner (OIDC/JIT)  
- [ ] Environment protection / branch protection impede `apply` fora do pipeline  
- [ ] Política organizacional que proíbe explicitamente `apply` manual/local em ambientes reais  
- [ ] Logs de execução de `apply` sempre rastreáveis ao pipeline e à aprovação  

:::

**Artefactos & evidências.** Configuração OIDC/environment protection, política de execução controlada, logs de `apply` com origem (pipeline run ID), evidência de bloqueio de tentativas fora do pipeline.  

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Política documentada + `apply` via pipeline em produção (`IAC-007`) |
| L2 | Sim | Bloqueio técnico (sem credenciais locais) em staging e produção |
| L3 | Sim | Bloqueio técnico em todos os ambientes + auditoria de tentativas e *break-glass* registado |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Deploy / Operação | Pedido de `apply` | DevOps / SRE | Execução só em pipeline; bloqueio imediato fora dele |
| Governação | Auditoria periódica | GRC / Compliance | Revisão trimestral de tentativas e exceções |

**Ligações úteis.** [Planeamento e Controlo da Aplicação de IaC](/sbd-toe/sbd-manual/iac-infraestrutura/addon/planeamento-e-controle) · [Catálogo IAC-007](/sbd-toe/sbd-manual/iac-infraestrutura/addon/catalogo-requisitos-iac)

---

### US-19 - Reabertura da revisão de hardening por integridade do baseline {#us-19---reabertura-da-revisão-de-hardening-por-integridade-do-baseline}

**Contexto.** Uma alteração ao que define a baseline reabre a revisão da postura de segurança antes do próximo `apply`. Em IaC o objeto a proteger não é só o recurso final, mas o **baseline versionado** que define como esse recurso nasce e pode mudar. Quando um módulo, provider, política bloqueante ou template é alterado — ou quando o *drift detection* revela divergência — a postura de hardening aprovada pode ter sido erodida silenciosamente sem que qualquer validação por recurso o detete. A prescrição vive no princípio "Integridade do baseline" (addon/04), na Nota Operacional e na "Regra de integridade do baseline" do próprio lifecycle, e no intro ("qualquer desvio material deve ser bloqueado, revisto ou explicitamente aceite"). Falta uma US que torne a reabertura desta revisão um evento operacional com gate, owner e registo.  

:::userstory
**História.**   
Como **AppSec Engineer** e **DevOps / SRE**, quero **tratar a alteração de módulos, providers, políticas ou templates (e o drift confirmado) como evento que reabre obrigatoriamente a revisão de hardening antes do próximo `apply`**, para impedir erosão silenciosa do baseline aprovado.  

**Critérios de aceitação (BDD).**  
- **Dado** um PR que altera módulo, provider, política bloqueante ou template base  
  **Quando** é submetido  
  **Então** o pipeline marca-o como **evento de revisão de baseline** e exige confirmação registada de que a postura de hardening continua segura antes de permitir `apply`  
- **Dado** um resultado de *drift detection* que revela divergência face ao baseline  
  **Quando** é confirmado  
  **Então** é aberta revisão com *owner* atribuído, e o `apply` de reconciliação só prossegue após decisão registada  
- **Dado** uma revisão de baseline concluída  
  **Quando** é aprovada  
  **Então** mantém-se rastreabilidade entre módulo/template alterado, `plan`, evidência de validação e exceções aplicáveis  

**Checklist.**  
- [ ] Pipeline deteta alterações a módulos/providers/políticas/templates e marca-as como evento de baseline  
- [ ] Gate que exige revisão de hardening registada antes do `apply` nesses eventos  
- [ ] *Owner* atribuído e decisão de revisão registada (incl. drift confirmado)  
- [ ] Rastreabilidade módulo/template → `plan` → evidência de validação → exceções  
- [ ] Em L3: ciclo de revisão periódica de módulos e templates definido, com registo de data, responsável e findings (IAC-013)  
- [ ] Em L3: módulos obsoletos ou com vulnerabilidades conhecidas retirados de serviço, com registo (IAC-013)  

:::

**Artefactos & evidências.** Registo de revisão de baseline (data, *owner*, findings), output de `plan` associado, relatórios de validação/policy pós-alteração, relatórios de drift e respetivas decisões, registo de exceções aplicáveis.  

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Revisão manual registada quando módulo, *policy* ou *template* muda |
| L2 | Sim | Gate no pipeline marca eventos de baseline + revisão obrigatória antes de `apply` |
| L3 | Sim | Revisão formal com *owner* + revisão periódica de *templates* e módulos + retirada de módulos obsoletos ou vulneráveis (`IAC-013`) + *drift* confirmado como falha de segurança bloqueante |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Desenvolvimento / Revisão | PR altera módulo/provider/policy/template | AppSec Engineer | Revisão antes do merge/`apply` |
| Operação | Drift confirmado | DevOps / SRE | Abertura de revisão e correção via PR |
| Governação | Revisão periódica de baseline | GRC / Compliance | Cadência L3 (semanal/trimestral conforme criticidade) |
| Governação | Módulo obsoleto ou com vulnerabilidade conhecida identificado na revisão | AppSec Engineer | Em L3: retirada de serviço, com registo |

**Ligações úteis.** [Princípios SbD para IaC — Integridade do baseline](/sbd-toe/sbd-manual/iac-infraestrutura/addon/principios-sbd-iac) · [Catálogo IAC-013](/sbd-toe/sbd-manual/iac-infraestrutura/addon/catalogo-requisitos-iac)

---

### US-20 - Agente que aplica IaC (`plan` e `apply`) {#us-20}

**Contexto.** Um `apply` cria, altera ou destrói infraestrutura real, e, quando é um agente a pedi-lo, é preciso saber quem aprovou a alteração e com base em quê. Um agente pode escrever IaC, gerar o `plan` e pedir o `apply`. As regras do `apply` não mudam por isso: o `apply` só corre no pipeline ([US-18](#us-18---proibição-de-apply-manuallocal-fora-do-pipeline)), sobre o `plan` aprovado ([US-06](#us-06---revisão-formal-de-plan-antes-de-apply)), com separação de funções ([US-15](#us-15---separação-de-funções-sod-e-controlo-de-execução-de-apply)). O agente pode ocupar o papel de autor ou de quem pede; nunca o de quem aprova. Em apetite AP1, uma pessoa aprova cada `plan`; em AP2 e AP3, declarados com a preparação exigida, um `plan` fora das classes sensíveis que passa a política como código aplica-se sem aprovação por `plan` ([Política 22 §2](/sbd-toe/assets/policies/policy-aprovacao-plan-iac#2-âmbito-e-obrigatoriedade)). Os `plan` que tocam identidades e permissões, rede, ou que destroem recursos ficam sempre com aprovação humana.

:::userstory
**História.**
Como **DevOps / SRE**, quero que um agente que trabalha com IaC só consiga aplicar alterações pelo pipeline, sobre um `plan` aprovado por uma pessoa ou pelas regras de política aprovadas, com as classes sensíveis sempre aprovadas por uma pessoa, para que a infraestrutura não mude por iniciativa de um agente sem alguém que responda por isso.

**Critérios de aceitação (BDD).**
- **Dado** um agente com mandato para IaC
  **Quando** pede um `apply`
  **Então** declara a intenção antes (`REQ-AGN-004`), o `apply` corre no pipeline e a identidade do agente não tem permissão para o executar fora dele
- **Dado** um `plan` gerado por um agente em apetite AP1
  **Quando** é submetido
  **Então** é aprovado por uma pessoa distinta do agente e do seu *owner*, pelos aprovadores da Política 22
- **Dado** um `plan` em apetite AP2 ou AP3 declarado, que só toca recursos fora das classes sensíveis
  **Quando** passa todas as regras de política como código
  **Então** aplica-se sem aprovação por `plan`, e o registo identifica a versão das regras e quem as aprovou
- **Dado** um `plan` que altera identidades e permissões, rede, ou que destrói recursos
  **Quando** é submetido
  **Então** exige aprovação humana, seja qual for o apetite declarado

**Checklist.**
- [ ] Mandato do agente com os ambientes e as acções de IaC permitidas
- [ ] Identidade do agente sem permissão de `apply` fora do pipeline
- [ ] Declaração de intenção antes de cada `apply`; *kill-switch* que revoga as credenciais do agente
- [ ] Aprovação humana em AP1 e sempre nas classes sensíveis
- [ ] Em AP2/AP3: política como código activa, versionada e aprovada; registo da versão das regras em cada `apply`

:::

**Artefactos & evidências.** Mandato do agente; `plan` e logs do `apply` no pipeline; registo de aprovação (pessoa ou versão das regras); eventos de intenção; exercício do *kill-switch*.

**⚖️ Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|---|---|---|
| L1 | Sim | Quando um agente pede `apply`: só pelo pipeline, com aprovação humana do `plan` em produção (ou regras de política em AP2/AP3) |
| L2 | Sim | Igual a L1, em staging e produção, com separação de funções |
| L3 | Sim | Igual a L2 + dupla aprovação nas classes sensíveis + `plan` assinado |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Build | Agente gera um `plan` | DevOps / SRE | Antes do `apply` |
| Release | `apply` pedido por um agente | DevOps / SRE + AppSec Engineer | Aprovação (ou regras) antes do `apply` |

**Ligações úteis.** [Política 22 — Aprovação de `plan` IaC](/sbd-toe/assets/policies/policy-aprovacao-plan-iac) · [Graus de agentificação (playbook)](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-agentic-sdlc#graus-de-agentificacao)

---

## 🛡️ Princípios de SbD Reforçados em IaC {#️-princípios-de-sbd-reforçados-em-iac}

### Fail Securely (Falhar com Segurança) {#fail-securely-falhar-com-segurança}

O princípio de **fail securely** em IaC estabelece que recursos e permissões devem ter **defaults seguros** por omissão, com **recusa explícita** em vez de permissão ampla:

**Implementação prática (US-02, US-08):**
- Recursos criados **sem permissões**; permissões são adicionadas explicitamente após justificação
- Exemplo: `aws_s3_bucket` com `block_public_acls = true` como default automático
- Policy-as-code rejeita qualquer S3 bucket **sem** *server-side encryption* ativada
- Regra Rego: `deny[msg] { input.resource == "aws_s3_bucket" }` com ausência de encriptação

**Checklist de validação (reforço em US-03, US-08):**
- [ ] Validação de defaults seguros em **policy-as-code** (OPA/Sentinel)
- [ ] Rejeição automática de recursos sem conformidade mínima
- [ ] Documentação de exceções a defaults (rastreáveis e temporárias)

---

### Desacoplamento entre Módulos e Ambientes {#desacoplamento-entre-módulos-e-ambientes}

O princípio de **desacoplamento** previne dependências circulares ou implícitas que comprometem a reutilização e testabilidade:

**Implementação prática (US-02, US-04):**
- Módulos IaC não contêm **hardcodes** de outputs de outros módulos
- Exemplo ERRADO: `security_group_id = module.network.security_group_id` hardcoded
- Exemplo CERTO: `security_group_id = var.security_group_id` (passado como variável)
- Ambientes segregados não contêm referências cruzadas entre backend states

**Checklist de validação (reforço em US-03, US-06):**
- [ ] Linter detecta hardcodes e interdependências inválidas
- [ ] Módulos publicados com outputs documentados e tipados
- [ ] Testes automatizados validam independência de módulos

---

## 📦 Artefactos & Evidências Esperadas {#-artefactos--evidências-esperadas}

Cada prática deixa uma pegada objetiva.  
Sem evidência, não há conformidade. A tabela abaixo resume os outputs esperados.

| Artefacto/Evidência | Origem / US | Observações |
|---|---|---|
| `backend.tf` + logs de locking | US-01 | Prova de locking e encriptação KMS |
| Histórico de `plan` com metadados | US-01 | Timestamp, autor, PR/MR ID, hash |
| Estrutura de diretórios por ambiente | US-02 | `envs/dev/`, `envs/staging/`, `envs/prod/` |
| Tags obrigatórias em recursos | US-02 | Environment, Owner, Application, Criticality, ManagedBy |
| Evidência de permissões mínimas (IAM/policies) | US-02 | Outputs de `plan` + validações em policy-as-code |
| Relatórios de lint/security | US-03 | `terraform validate`, `tflint`, `tfsec`, `checkov`, etc. |
| Configuração de validações em CI/CD + pre-commit | US-03 | Jobs de pipeline, hooks obrigatórios |
| Allowlist/denylist de módulos e fontes | US-04 | Política publicada e versionada |
| Registry de módulos internos + documentação | US-04 | Versionado, com testes e revisão |
| SBOM/digest/attestation de módulos (quando aplicável) | US-04 | Evidência de proveniência e integridade |
| `NAMING.md` + pre-commit hooks | US-05 | Convenções de nomeação |
| Histórico Git com padrão de commits + CHANGELOG | US-05 | Change control e auditoria |
| Tags git semânticas e releases | US-05 | Ex.: `iac-prod-v2025.07.10` |
| PR com `terraform plan` anexado | US-06 | Revisão humana antes de `apply` |
| Trilha de aprovações (roles) | US-06 | Reviewers da Política 22 §4.2, por ambiente e nível |
| Dashboard/script de rastreabilidade | US-07 | Mapas ficheiro → recurso → ambiente |
| Metadata em `locals` e tags por equipa/aplicação | US-07 | Suporte a rastreabilidade automática |
| Regras de política versionadas | US-08 | Validação de política (`IAC-003`); políticas próprias em L3 (`IAC-009`) |
| Logs de bloqueios, métricas e exceções | US-08 | Exceções ativas, % conformidade |
| Hash do `plan` (L2); assinaturas + `attestation.json` (L3) | US-09 | Gate obrigatório em L2/L3 |
| Logs de verificação de proveniência antes de `prod` | US-09 | Rejeição automática quando inválido |
| Configuração OIDC/workload identity | US-10 | Tokens efémeros, TTL curto |
| Relatórios de drift e correção | US-11 | Auditorias periódicas por ambiente |
| Snapshots e logs de rollback | US-12 | Recuperação após falha |
| Calendário/janelas de mudança + aprovações | US-13 | Gestão operacional de mudanças |
| Registo de exceções com TTL e contramedidas | US-14 | Dívida controlada, revisões |

---

## ⚖️ Matriz de proporcionalidade L1–L3 {#️-matriz-de-proporcionalidade-l1l3}

Nem todas as aplicações exigem o mesmo rigor.  
A proporcionalidade permite equilibrar custo, risco e controlo.

| Prática | L1 (baixo) | L2 (médio) | L3 (alto/crítico) |
|---|---|---|---|
| Backend remoto + locking | Recomendado | Obrigatório | Obrigatório + auditoria reforçada |
| Validações automáticas | Bloqueio (lint, scanners e política) | Bloqueio (lint, scanners e política) | Bloqueio total + cobertura completa |
| Governança de módulos | Pinning (whitelist recomendada) | Whitelist + validação automática | Whitelist + validação + SBOM + revisão reforçada |
| Segregação ambientes + tagging | **Obrigatório (mínimo)** | Obrigatório + tagging completo | Obrigatório + tags + validação OPA |
| Rastreabilidade e naming | Obrigatório (histórico Git + tags semânticas + notas de versão) | Obrigatório + convenções formais | Obrigatório + pre-commit + CHANGELOG |
| Revisão formal de plan | Obrigatório em produção; recomendado nos restantes ambientes | Obrigatório | Obrigatório + dupla aprovação + janela de mudança |
| Rastreabilidade ficheiro→recurso | Recomendado | Obrigatório + documentação | Obrigatório + dashboard automático |
| Enforcement de políticas | Regras dos scanners com bloqueio (`IAC-003`) | Regras dos scanners com bloqueio; políticas próprias recomendadas | Políticas próprias versionadas (`IAC-009`) + exceções formais + métricas |
| Origem confiável de módulos | Pinagem e origem documentada obrigatórias (IAC-004; Política 21 §6.1); allowlist e repositório central recomendados | Obrigatório + pinagem | Obrigatório + proveniência formal |
| Gestão de segredos IaC | Obrigatório (sem *hardcoding*; cofre + scan de segredos); OIDC/workload identity recomendado | Obrigatório (OIDC/workload identity onde a plataforma o suporta; caso contrário, segredo de vida curta com rotação) | Obrigatório (OIDC/workload identity) + JIT + auditoria |
| Drift detection | Recomendado | Obrigatório (quinzenal) | Obrigatório (semanal) + alertas |
| Rollback e guardrails | Obrigatório (*rollback* manual documentado e testado) | Obrigatório (snapshots) | Obrigatório + rollback automatizado |
| Integridade + proveniência do `plan` | Recomendado | Obrigatório: hash verificado antes do `apply` | Obrigatório: assinatura + attestation e rejeição automática |
| Separação de funções no `apply` (US-15) | Recomendado; aprovação em produção pela US-06 | Aprovação por papéis distintos + RBAC | SoD + dupla aprovação + janela de mudança |
| Minimização de contexto (US-16) | Secret scanning + boas práticas | Redaction automática + políticas de publicação | + classificação de outputs e controlos em integrações |
| Determinismo do `plan` (US-17) | Pinning básico | + registo de versões efetivas | + reexecução/verificação e revisão de upgrades |
| `apply` só pelo pipeline (US-18) | Política documentada + `apply` via pipeline em produção | Bloqueio técnico em staging/produção | Bloqueio técnico em todos os ambientes + auditoria de tentativas |
| Integridade do baseline (US-19) | Revisão manual registada quando módulo/policy/template muda | Gate no pipeline + revisão antes do `apply` | Revisão formal com owner + revisão periódica + retirada de módulos obsoletos |
| Agente que aplica IaC (US-20) | `apply` só pelo pipeline; aprovação humana em produção (ou regras em AP2/AP3) | + staging e separação de funções | + dupla aprovação nas classes sensíveis |

---

## 🏁 Recomendações finais {#-recomendações-finais}

A segurança de IaC deve ser entendida como **disciplina contínua**.  
Não basta aplicar controlos isolados: é preciso garantir que todos se reforçam mutuamente, formando uma rede de confiança.

- **Padronizar backends e providers** para reduzir drift.  
- **Adotar policy-as-code** como prática central, versionada e testada.  
- **Assinar artefactos** e aplicar proveniência como gates obrigatórios em ambientes críticos.  
- **Automatizar o ciclo plan→review→apply** em pipelines com aprovação formal.  
- **Medir conformidade** com métricas (drift, bloqueios, exceções) e reportar por L1–L3.  
- **Rever exceções periodicamente**, garantindo que não se eternizam como riscos ocultos.

Em síntese, **IaC é software** - e deve ser tratado com o mesmo rigor, visibilidade e proporcionalidade que qualquer outra peça crítica do ciclo de vida.
