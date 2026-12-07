---
id: aplicacao-lifecycle
title: Como Fazer
description: Como aplicar práticas de desenvolvimento seguro em cada fase do SDLC, com user stories reutilizáveis, artefactos auditáveis e matriz proporcional L1–L3
tags: [tipo:aplicacao, ciclo-vida, desenvolvimento, codificacao-segura, validacao, user-stories]
genia: us-format-normalization
---

# Aplicação no Ciclo de Vida - Desenvolvimento Seguro

O desenvolvimento seguro não é um exercício teórico nem uma “boa prática” vaga: exige aplicação consistente em cada fase do ciclo de vida do software.  
Neste documento mostramos **como transformar as prescrições do capítulo em prática diária**, detalhando quando aplicar, quem executa, que user stories devem entrar no backlog e quais as evidências que permitem auditoria e governação.  
O objetivo é simples mas ambicioso: fazer do desenvolvimento seguro um hábito mensurável, rastreável e parte intrínseca da qualidade do produto.

---

## 🧭 Quando aplicar {#-quando-aplicar}

A segurança acompanha o projeto desde o início e não pode ser relegada para fases finais.  
O quadro seguinte mostra **em que momentos concretos do SDLC** cada prática deve ser aplicada e qual a ação esperada em cada um deles.

| Fase do SDLC          | Momento específico                          | Ação esperada                                       |
|-----------------------|----------------------------------------------|-----------------------------------------------------|
| Planeamento           | Definição de stack, dependências, guidelines | Criar/adaptar guidelines seguras                    |
| Desenvolvimento       | Ao escrever/refatorar código                 | Aplicar linters, validações locais                  |
| Revisão de Código     | Em cada PR / merge                           | Checklist e validação formal                        |
| Integração Contínua   | Execução do pipeline                         | SAST, validação de dependências e *rulesets*        |
| Pré-produção          | Go-live / release                            | Validação de exceções, checklist final              |
| Operação / Manutenção | Atualizações, patches, refatorizações        | Revisão de guidelines, dependências e exceções      |

---

## 🧱 Gates de desenvolvimento seguro (proposto → revisto → validado → aceite) {#-gates-de-desenvolvimento-seguro-proposto--revisto--validado--aceite}

Para escalar em frequência de entrega e diversidade de contribuições, o desenvolvimento seguro não pode depender de “confiança” na origem do código.  
O SbD-ToE assume que **todo o código é entrada não confiável** até existir validação suficiente e evidência verificável.

Por isso, a aceitação de código deve ser tratada como um processo com estados explícitos:

- **Proposto**: mudança criada, ainda não compreendida nem validada (risco máximo).  
- **Revisto**: entendimento técnico humano confirmado (risco reduzido).  
- **Validado**: validação empírica concluída (testes + validações automáticas relevantes).  
- **Aceite**: decisão explícita de incorporação, atribuída a role identificável, com evidência registada.

Estes estados não são “burocracia”; são mecanismos práticos para reduzir o risco introduzido pelo processo de desenvolvimento.

| Gate | Estado de entrada | Ação obrigatória | Evidência mínima | Role responsável |
|-----|-------------------|------------------|------------------|------------------|
| G1 | Proposto | Revisão humana estruturada com checklist | Aprovação registada no PR + checklist | **Scrum Master / Team Lead** (com execução por **Developer** / **Quality Assurance (QA)**) |
| G2 | Revisto | Validação técnica automatizada | Relatórios CI/CD + logs + testes | **DevOps / SRE** + **Developer** |
| G3 | Validado | Decisão final de aceitação | Aprovação final + referência a exceções | **Tech Lead** (L1) · **AppSec Engineer** (L2/L3) · **Gestão Executiva** (L3 quando aplicável) |

> Falhar um gate implica correção ou rejeição.  
> Um PR não deve ser “aceite” sem atravessar G1–G3 com evidência.

> O G1, com revisão humana de cada PR, aplica-se no apetite AP1, o grau por omissão. Com apetite AP2 ou AP3 declarado para a classe de alteração, e a sua preparação, o G1 faz-se por amostragem e por excepção (AP2), ou por verificação independente com amostra revista depois (AP3), e o G3 decide-se pelos critérios aprovados em AP3. As classes sensíveis ficam sempre em AP1, e as excepções são sempre humanas ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)).

---

## 👥 Quem executa cada ação {#-quem-executa-cada-ação}

A segurança no desenvolvimento é um **esforço coletivo**: diferentes papéis contribuem de forma complementar, formando uma cadeia de confiança.  
A tabela seguinte explicita estas responsabilidades, usando **apenas os roles definidos no SbD-ToE**.

| Role (SbD-ToE) | Responsabilidades principais |
|---|---|
| **Developer** | Aplicar guidelines, linters e validações locais; registar desvios e propor *tailoring* quando necessário |
| **Quality Assurance (QA)** | Validar critérios de qualidade e segurança em PRs; confirmar critérios e exceções; suportar evidência e rastreabilidade |
| **Scrum Master / Team Lead** | Garantir que G1 e G3 são executados; confirmar checklists; assegurar integração no ciclo ágil; bloquear merges sem evidência |
| **Tech Lead** | Dar a aceitação final do PR em L1 (G3); rever PRs com output GenAI (Política 16 §10); validar dependências novas; dar a aprovação final de release em L1 (Política 26 §4.1); garantir a revisão independente dos PRs escritos por agentes (US-18) |
| **DevOps / SRE** | Automatizar linters/SAST; versionar e distribuir *rulesets* organizacionais; aplicar enforcement e *quality gates* em pipelines |
| **AppSec Engineer** | Definir critérios mínimos; aprovar exceções; validar dependências críticas; mapear requisitos e findings a OWASP/ASVS/CWE; definir perfis L1–L3 |
| **Arquitetos de Software** | Definir padrões por stack, decisões estruturais e guidelines base; aprovar curadoria técnica de guidelines/rulesets; assegurar consistência arquitetural |
| **Product Owner (PO)** | Priorizar trabalho (incluindo dívida e exceções); assegurar que requisitos de segurança entram no backlog e são aceites com critérios objetivos |

> Nota: ferramentas podem apoiar e automatizar, mas **não assumem responsabilidade**.  
> A responsabilidade de aceitar código é sempre atribuída a roles humanos identificáveis.

---

## 📖 User Stories reutilizáveis {#-user-stories-reutilizáveis}

### US-01 - Guidelines de Desenvolvimento Seguro {#us-01---guidelines-de-desenvolvimento-seguro}

**Contexto.**  
Guidelines claras e versionadas por *stack* evitam decisões ad-hoc e asseguram consistência. Mais do que um documento estático, são um **mecanismo vivo** de governação: atualizadas, revistas e aplicadas diariamente. A existência de *rulesets* derivadas de linters e analisadores automáticos, com *tailoring* documentado, reduz significativamente riscos de interpretação subjetiva.

:::userstory
**História.**   
Como **Developer**, quero aplicar as guidelines de código seguro aprovadas, para garantir consistência e reduzir vulnerabilidades desde o início.

**Critérios de aceitação (BDD).**
- **Dado** que a equipa inicia o desenvolvimento numa *stack* definida  
  **Quando** o Developer consulta as guidelines aprovadas  
  **Então** aplica as regras mínimas obrigatórias e regista qualquer desvio justificado

**Checklist.**
- [ ] `guidelines-stack.md` referenciado no README do projeto  
- [ ] Ficheiros de configuração de linters/analisadores presentes e versionados  
- [ ] Regras mínimas aplicadas  
- [ ] *Tailoring* documentado (`rules/README.md`) e aprovado (por **Arquitetos de Software** / **AppSec Engineer** conforme aplicável)  
- [ ] Desvios registados em `excecoes-seguranca.md`  
- [ ] Evidência de revisão do PR
:::

**Artefactos & evidências.**
- Artefactos: `guidelines-stack.md`, diretório `rules/`  
- Evidência: commit IDs + histórico do PR

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim          | Regras upstream com ajustes mínimos |
| L2    | Sim          | Conjunto organizacional curado |
| L3    | Sim          | Auditoria periódica e *policy-as-code* |

**Integração no SDLC.**
| Fase        | Trigger            | Responsável                                   | SLA              |
|-------------|--------------------|-----------------------------------------------|------------------|
| Planeamento | Definição de stack | **Arquitetos de Software** + **Developer**    | Antes do 1.º sprint |

**Ligações úteis.**  
[Desenvolvimento Seguro](/sbd-toe/sbd-manual/desenvolvimento-seguro/intro)

---

### US-02 - Revisão de Código Segura {#us-02---revisão-de-código-segura}

**Contexto.**  
Revisões de código não são apenas uma prática de qualidade, mas um **ponto de controlo de segurança**. Quando sistematizadas com checklist, previnem vulnerabilidades, promovem partilha de conhecimento e criam registo formal de conformidade.

:::userstory
**História.**   
Como **Scrum Master / Team Lead**, quero garantir que cada PR abrangido pela Política 15 §2 é revisto com checklist de segurança, para prevenir vulnerabilidades e manter registo de conformidade.

*(Executa: **Developer** / **Quality Assurance (QA)** com governação do **Scrum Master / Team Lead**)*

**Critérios de aceitação (BDD).**
- **Dado** que um PR é criado  
  **Quando** é submetido à revisão  
  **Então** a checklist de segurança é preenchida e o PR apenas é aceite após validação

**Checklist.**
- [ ] `checklist-pr.md` incluído no **template de PR**  
- [ ] Itens críticos validados (autenticação, entradas, dependências)  
- [ ] Comentários de segurança registados quando aplicável  
- [ ] Eventos de segurança do fluxo alterado registados conforme o catálogo de eventos críticos (Cap. 12, OPS-002), com os campos mínimos da Política 29 §4  
- [ ] **PR rejeitado automaticamente se checklist não estiver completa**  
- [ ] O PR só progride quando existe aprovação humana registada (estado “revisto”), ou, com apetite AP2 ou AP3 declarado, nos termos do G1 acima
:::

**Artefactos & evidências.**  
`checklist-pr.md` (PR template), histórico e comentários no PR

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim          | Checklist obrigatória nas alterações das classes sensíveis (`DEV-004`); na restante lógica de negócio, revisão recomendada (Política 15 §2) |
| L2    | Sim          | Checklist completa e um reviewer em cada PR; **AppSec Engineer** nas classes sensíveis |
| L3    | Sim          | Dois reviewers, com revisão dedicada a segurança; **AppSec Engineer** nas classes sensíveis |

**Integração no SDLC.**
| Fase              | Trigger  | Responsável                                                     | SLA          |
|-------------------|----------|------------------------------------------------------------------|--------------|
| Revisão de código | PR aberto | **Developer** / **Quality Assurance (QA)** + **Scrum Master / Team Lead** | Antes do merge |

---

### US-03 - Gestão de Dependências no Código {#us-03---gestão-de-dependências-no-código}

**Contexto.**  
Cada dependência externa adicionada ao projeto é uma potencial porta de entrada para riscos de cadeia de fornecimento. A gestão rigorosa destas dependências garante que não se introduz software obsoleto, vulnerável ou malicioso.

:::userstory
**História.**   
Como **Developer**, quero justificar no PR cada dependência externa que introduzo, para que a sua entrada no código seja decidida com base na necessidade, na licença, na manutenção e nos CVEs conhecidos.

**Critérios de aceitação (BDD).**
- **Dado** que um PR introduz uma nova dependência  
  **Quando** é submetido para revisão  
  **Então** inclui a justificação da dependência e segue para aprovação conforme a [05-US-01](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-01---gestão-de-dependências-seguras)

**Checklist.**
- [ ] Justificação da dependência no PR (necessidade, licença, manutenção e CVEs conhecidos)  
- [ ] Dependência listada em `sbom-deps.json`  
- [ ] Sem CVEs críticos (ou exceção formal aprovada)  
- [ ] Aprovação conforme a [05-US-01](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-01---gestão-de-dependências-seguras) (formal e registada a partir de L2)  
- [ ] *Lock file* versionado conforme a [05-US-15](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-15---pinning-de-versões-e-integridade-por-hash)
:::

**Artefactos & evidências.**
- Artefacto: `sbom-deps.json`  
- Evidência: justificação no PR; a partir de L2, registo em `dependencies-approval.md`

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim          | Justificação no PR; a aprovação formal é recomendada e o registo em `dependencies-approval.md` é opcional (Política 10 §3.3) |
| L2    | Sim          | Aprovação formal e registo em `dependencies-approval.md` (Política 10 §3.3) + proveniência registada |
| L3    | Sim          | Aprovação pelo **AppSec Engineer** (Política 10 §11) |

**Integração no SDLC.**
| Fase            | Trigger              | Responsável                         | SLA            |
|-----------------|----------------------|-------------------------------------|----------------|
| Desenvolvimento | Inclusão dependência | **Developer** + **Tech Lead** / **AppSec Engineer** (L3) | Antes do merge |

**Nota - cruza com outras práticas**  
A aprovação da dependência segue a [05-US-01](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-01---gestão-de-dependências-seguras) e o *pinning* segue a [05-US-15](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-15---pinning-de-versões-e-integridade-por-hash), com os níveis do Cap. 05; esta história fica com a justificação no PR, que o capítulo pede em L1 («dependências justificadas»). Cruza também com [Dependências, SBOM e SCA](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro) e, de certa forma, permite a monitorização de *drift* como indicado em [Monitorização & Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro).

---

### US-04 - Automatização em CI/CD (Linters & SAST) {#us-04---automatização-em-cicd-linters--sast}

**Contexto.**  
A automatização de validações em pipelines CI/CD garante consistência, acelera a deteção de falhas e cria evidência contínua. Automatizar significa **remover o fator humano de distração ou esquecimento** em controlos repetitivos.

:::userstory
**História.**   
Como **DevOps / SRE**, quero integrar linters e SAST no pipeline, para detetar falhas precocemente e gerar evidência contínua.

**Critérios de aceitação (BDD).**
- **Dado** que o pipeline é executado  
  **Quando** correm linters e SAST  
  **Então** relatórios são arquivados e a build falha em findings críticos

**Checklist.**
- [ ] Jobs configurados no pipeline  
- [ ] Limiares (*thresholds*) de severidade definidos  
- [ ] Relatórios arquivados de forma imutável  
- [ ] Build falha em findings High/Critical (L1 e L2) e Medium+ (L3), conforme a Política 17 §4.1  
- [ ] O PR só progride para “validado” quando G2 é satisfeito (evidência CI/CD)
:::

**Artefactos & evidências.**
- Artefacto: `ci/pipeline.yml`  
- Evidência: relatórios SARIF/JSON arquivados

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim          | Linters de segurança + SAST com bloqueio de findings High/Critical |
| L2    | Sim          | SAST completo + *gating* de severidade (bloqueio High/Critical) |
| L3    | Sim          | SAST + validações adicionais (IaC/DAST) |

**Integração no SDLC.**
| Fase | Trigger            | Responsável       | SLA        |
|------|--------------------|-------------------|------------|
| CI/CD| Execução pipeline  | **DevOps / SRE**  | Cada build |

**Ligações úteis.**  
[CI/CD Seguro](/sbd-toe/sbd-manual/cicd-seguro/intro)

---

### US-05 - Gestão de Exceções Técnicas {#us-05---gestão-de-exceções-técnicas}

**Contexto.**  
Nem sempre todos os controlos podem ser aplicados em tempo útil. É inevitável lidar com exceções técnicas - mas se estas não forem **formalmente registadas, aprovadas e temporárias**, tornam-se dívida de risco e criam vulnerabilidades persistentes.

:::userstory
**História.**   
Como **AppSec Engineer**, quero que as exceções técnicas sejam registadas e aprovadas pela alçada da Política 05 §6, para garantir rastreabilidade, mitigação e revisão futura.

**Critérios de aceitação (BDD).**
- **Dado** que uma exceção é solicitada  
  **Quando** o aprovador da alçada da Política 05 §6 avalia a justificação e a mitigação propostas  
  **Então** aprova ou recusa a exceção e define o prazo de validade, dentro do TTL da Política 05 §7

**Checklist.**
- [ ] Exceção registada em `excecoes-seguranca.md`  
- [ ] Mitigação alternativa definida  
- [ ] Prazo de validade atribuído  
- [ ] Reavaliação agendada
:::

**Artefactos & evidências.**
- Artefacto: `excecoes-seguranca.md`  
- Evidência: aprovação formal em issue/PR

**Exceção neste domínio.**
| Campo | Neste domínio |
|---|---|
| Gatilho | Finding SAST, de linter ou de revisão de código que fica no código (falso positivo demonstrável, constraint de framework, retrocompatibilidade) |
| Mecanismo técnico | Marcação na ferramenta (`mute`, `waive`) mais anotação inline `@sec:justificado: <ID-exceção>` e entrada em `excecoes-aprovadas.yml`; a marcação na ferramenta não substitui a aprovação |
| Mitigação compensatória típica | Validação a montante, teste dirigido ao caminho afetado, revisão de código obrigatória no ficheiro |
| Evidência | `excecoes-seguranca.md` ou `excecoes-aprovadas.yml`, aprovação no PR |
| Regras | Alçada (§6), TTL e alerta (§7) e reavaliação (§8) da [Política 05](/sbd-toe/assets/policies/policy-gestao-excecoes); processo em [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco). Critical não é aceitável em L3. |
| Mais restritivo neste domínio | Revalidação por sprint em L2; aprovação executiva e plano compensatório em L3 |

Especificidades: [Exceções e justificações](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/excecoes-e-justificacoes).

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim          | Registo de uma linha com dono, justificação, prazo de no máximo 90 dias e o aprovador da alçada da Política 05 §6 (`DEV-005`) |
| L2    | Sim          | Revalidação por sprint |
| L3    | Sim          | Aprovação executiva + plano compensatório |

**Integração no SDLC.**
| Fase    | Trigger            | Responsável                                  | SLA              |
|---------|--------------------|-----------------------------------------------|------------------|
| Release | Exceção solicitada | **AppSec Engineer** + **Product Owner (PO)** | Antes do go-live |

**Ligações úteis.**  
[Requisitos de Segurança](/sbd-toe/sbd-manual/requisitos-seguranca/intro)

---

### US-06 - Uso Validado de GenIA {#us-06---uso-validado-de-genia}

**Contexto.**  
Ferramentas de IA generativa (GenIA) aceleram a escrita de código, mas podem introduzir **vulnerabilidades, violações de licença e desalinhamento com regras técnicas obrigatórias**.  
O seu uso deve ser rastreável, validado e sempre sujeito a revisão técnica humana.  
A revisão de cada PR aplica-se no apetite AP1; com apetite AP2 ou AP3 declarado e a sua preparação, faz-se por amostragem e por excepção ou por verificação independente, fora das classes sensíveis ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)).  
Quem submete revê sempre o output antes de submeter, em qualquer nível. A revisão de código com foco no output GenAI é do Tech Lead, a quem a Política 16 §10 a atribui, e a Política 16 §4 dá-a como recomendada em L1, obrigatória em L2 e obrigatória com AppSec em L3. A 02-US-14 (Cap. 02) remete para aqui.

:::userstory
**História.**   
Como **Developer**, com revisão do **Tech Lead**, quero usar IA generativa com revisão humana obrigatória, gates de SAST/SCA e constrangimentos técnicos explícitos, para acelerar produtividade sem comprometer segurança.

**Critérios de aceitação (BDD).**
- **Dado** que um Developer gera código, configuração ou testes com um assistente automatizado (incluindo GenIA)  
  **Quando** submete o PR  
  **Então** o PR só é aceite depois da revisão registada de quem submete, em qualquer nível, e dos gates de SAST/SCA; em L2 e L3, também depois da revisão por outra pessoa (`IDE-003`)
- **Dado** que um Developer gera código com GenIA  
  **Quando** o submete a revisão  
  **Então** o código só é aceite se cumprir as guidelines, os constrangimentos técnicos do projeto e o licenciamento
- E o PR não progride sem evidência de revisão humana (G1) e validação (G2)

**Checklist.**
- [ ] Revisão técnica humana do output pelo **Developer** que submete, desde L1; revisão com foco no output GenAI pelo **Tech Lead** recomendada em L1 e obrigatória desde L2, com **AppSec Engineer** em L3 (Política 16 §4)  
- [ ] Gates de SAST/SCA executados, conforme a Política 17 §4.1, desde L1  
- [ ] Uso registado em `uso-genia.md` ou no PR (opcional em L1; obrigatório desde L2)  
- [ ] Constrangimentos técnicos versionados e aplicáveis ao projeto (`constrangimentos-dev.md`) (recomendados em L1; obrigatórios desde L2)  
- [ ] Conformidade de licença verificada (recomendada em L1; obrigatória desde L2)  
- [ ] Nenhum segredo, credencial ou dado sensível incluído em prompts ou artefactos gerados  
- [ ] Evidência anexada ao PR (inclui ligações a validações e ao constrangimento relevante)
:::

**Artefactos & evidências.**
- Artefactos: `uso-genia.md`, `constrangimentos-dev.md`  
- Evidência: comentários de revisão + validações no PR

> **Nota de IA:** Esta história aplica-se a todo o código, configuração ou teste gerado com assistentes automatizados, incluindo IA generativa. Esse output pode introduzir vulnerabilidades, violações de licença e desalinhamento com os constrangimentos técnicos do projeto, e por isso é tratado como código de terceiros. A prática é a revisão de código da 06-US-02 com os gates de SAST/SCA, obrigatória desde L1; a IA acrescenta o registo do uso de IA no PR e a verificação de licença, obrigatórios a partir de L2 (Política 16 §4), e a responsabilidade pela aprovação continua humana. A 02-US-14 remete para esta história.

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim          | Revisão por quem submete + gates de SAST/SCA; registo do uso opcional; licença e constrangimentos recomendados |
| L2    | Sim          | Igual a L1 + revisão por outra pessoa (`IDE-003`), registo do uso, verificação de licença e constrangimentos obrigatórios |
| L3    | Sim          | Igual a L2 + revisão formal com AppSec Engineer + validações adicionais + evidência reforçada |

**Integração no SDLC.**
| Fase            | Trigger   | Responsável                         | SLA           |
|-----------------|-----------|--------------------------------------|---------------|
| Desenvolvimento | Uso GenIA  | **Developer** + **Tech Lead** | Antes do merge |

**Ligações úteis.**  
[Desenvolvimento Seguro](/sbd-toe/sbd-manual/desenvolvimento-seguro/intro)

---

### US-07 - Governação e Curadoria de Guidelines {#us-07---governação-e-curadoria-de-guidelines}

**Contexto.**  
A governação ativa das guidelines assegura que estas evoluem com as tecnologias e com as vulnerabilidades emergentes.  
A publicação formal e a revisão periódica são mecanismos de controlo e conformidade.

:::userstory
**História.**  
Como **AppSec Engineer**, quero rever e publicar guidelines curadas com a cadência do nível de risco, para garantir atualização contínua e governação formal das práticas de desenvolvimento seguro.

**Critérios de aceitação (BDD).**
- **Dado** que decorre o ciclo de revisão ou surge nova *stack*  
  **Quando** as *rulesets* são atualizadas  
  **Então** é publicada uma **release/tag** aprovada por **Arquitetos de Software** e **AppSec Engineer** (e, quando aplicável, operacionalizada por **DevOps / SRE**)

**Checklist.**
- [ ] *Rulesets* avaliados e documentados  
- [ ] *Tailoring* validado  
- [ ] Configurações versionadas e publicadas  
- [ ] Changelog incluído na release  
- [ ] Revisão periódica registada, com a cadência do nível (Política 14 §6)  
- [ ] Mapeamento atualizado para ASVS/CWE
:::

**Artefactos & evidências.**
- Artefacto: diretório `rules/`  
- Evidência: release/tag + changelog

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim          | Regras upstream *default*, aprovadas e revistas dentro do período de validade; revisão anual ou por alteração major de stack (Política 14 §6) |
| L2    | Sim          | Curadoria organizacional obrigatória; revisão trimestral ou por alteração major de stack |
| L3    | Sim          | *Policy-as-code* + distribuição controlada; revisão contínua, com revisão formal trimestral e alertas automáticos para novas regras upstream |

**Integração no SDLC.**
| Fase       | Trigger               | Responsável                                                     | SLA       |
|------------|-----------------------|------------------------------------------------------------------|-----------|
| Governação | Nova stack ou revisão | **Arquitetos de Software** + **AppSec Engineer** + **DevOps / SRE** | Até 2 sem. |

---

### US-08 - Rastreabilidade com Anotações de Segurança {#us-08---rastreabilidade-com-anotações-de-segurança}

**Contexto.**  
Validações de segurança devem ser rastreáveis até aos requisitos originais. Anotações padronizadas (`@sec:*`) no código e nos testes permitem **ligar implementação, requisitos e evidência de auditoria** de forma inequívoca.

:::userstory
**História.**   
Como **Developer**, quero anotar validações de segurança com `@sec:*`, para garantir rastreabilidade ponta-a-ponta até ao backlog.

**Critérios de aceitação (BDD).**
- **Dado** que um Developer implementa um requisito de segurança  
  **Quando** adiciona a anotação `@sec:*`  
  **Então** o requisito fica rastreável até ao backlog e relatórios de CI/CD

**Checklist.**
- [ ] Anotações incluídas em código/testes  
- [ ] Referência cruzada a requisitos (`SEC-*`)  
- [ ] Relatórios exportam anotações  
- [ ] Evidência arquivada
:::

**Artefactos & evidências.**
- Artefacto: código comentado, testes anotados  
- Evidência: relatórios de CI/CD

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Não          | Pode aplicar-se nos módulos críticos (`DEV-009` só em L3) |
| L2    | Recomendado  | Todas as validações de segurança |
| L3    | Sim          | Anotações + validação automática |

**Integração no SDLC.**
| Fase            | Trigger                    | Responsável                         | SLA        |
|-----------------|----------------------------|--------------------------------------|------------|
| Desenvolvimento | Implementação de requisito | **Developer** + **Quality Assurance (QA)** | Até ao merge |

---

### US-09 - Gate de Segurança Pré-release {#us-09---gate-de-segurança-pré-release}

**Contexto.**  
Antes de cada *release* deve existir um ponto de controlo objetivo que consolide todas as evidências de segurança - relatórios SAST, SBOM, exceções, checklists e aprovações.

:::userstory
**História.**  
Como **DevOps / SRE**, quero executar um **gate de segurança pré-release** que agregue todas as evidências de validação, para só permitir publicações conformes com os requisitos de segurança.

**Critérios de aceitação (BDD).**
- **Dado** que existe uma *release* candidata  
- E o nível de risco L1–L3 foi atribuído  
  **Quando** o *security gate* é executado  
  **Então** o resultado é binário (Aprovado/Rejeitado) e é registado como artefacto da release

**Checklist.**
- [ ] *Job* `release-security-gate` configurado no pipeline  
- [ ] Relatório agregado anexado à *tag/release*  
- [ ] Ligações a SAST, SBOM, exceções e checklist de PR  
- [ ] Bloqueio automático em caso de falha  
- [ ] Aprovação final pela alçada da Política 26 §4.1: **Tech Lead** em L1; **Tech Lead** + **AppSec Engineer** em L2; em L3, dupla aprovação com **Tech Lead**, **AppSec Engineer** e **Gestão Executiva / CISO** (Security Officer ou CISO delegado)
:::

**Artefactos & evidências.** `gate-relatorio.md`, anexos CI/CD, *tag/release* assinada

**Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|-------|---------------|---------|
| L1 | Sim | Gate básico (SAST + SBOM + checklist) |
| L2 | Sim | Gate reforçado com política de exceções |
| L3 | Sim | *Policy-as-code* e dupla aprovação formal |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| Pré-release | Execução do *security gate* sobre uma release candidata | **DevOps / SRE** | Resultado binário registado como artefacto da release, com bloqueio automático em falha |

---

### US-10 - Perfis de Validação por Nível de Risco (L1–L3) {#us-10---perfis-de-validação-por-nível-de-risco-l1l3}

**Contexto.**  
A aplicação proporcional dos controlos é essencial para garantir eficiência e consistência.  
Cada aplicação deve herdar um perfil técnico de validação compatível com a sua classificação de risco.

:::userstory
**História.**  
Como **AppSec Engineer**, quero definir e aplicar **perfis de validação L1–L3** que determinem regras, limiares e *quality gates* adequados ao risco, para uniformizar a execução e auditoria.

**Critérios de aceitação (BDD).**
- **Dado** que a aplicação tem classificação L1/L2/L3  
  **Quando** é executado o pipeline  
  **Então** são aplicadas as regras e limiares correspondentes ao perfil definido

**Checklist.**
- [ ] Perfis L1–L3 documentados e aprovados  
- [ ] *Rulesets* correspondentes no pipeline  
- [ ] Métricas de severidade e cobertura definidas  
- [ ] Gates G1–G3 parametrizados por perfil (thresholds e exceções)  
- [ ] Auditoria trimestral aos perfis e thresholds
:::

**Artefactos & evidências.** `matriz-proporcionalidade-dev.md`, `ci/pipeline.yml`, relatórios de auditoria

**Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|-------|---------------|---------|
| L1 | Sim | Perfil com linters + SAST com bloqueio High/Critical (`DEV-003`) + checklist nas classes sensíveis |
| L2 | Sim | Perfil com SAST completo + thresholds + revisão por um reviewer (Política 15 §2) |
| L3 | Sim | Perfil com *policy-as-code* + gates reforçados + retenção auditável |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI/CD | Execução do pipeline sobre aplicação classificada L1–L3 | **AppSec Engineer** | A cada execução, com as regras e limiares do perfil correspondente |

---

### US-11 - Arquivo Central de Evidências de Validação {#us-11---arquivo-central-de-evidências-de-validação}

**Contexto.**  
A retenção controlada de evidências é requisito de auditoria e conformidade.  
As provas de execução dos controlos devem ser exportadas e arquivadas de forma segura, imutável e auditável.

:::userstory
**História.**  
Como **Quality Assurance (QA)** e **DevOps / SRE**, quero **arquivar centralmente todas as evidências de validação** (relatórios SAST, SBOM, exceções, `@sec:*`), para garantir rastreabilidade e cumprimento de requisitos de auditoria.

**Critérios de aceitação (BDD).**
- **Dado** que o pipeline executa validações  
  **Quando** conclui a execução  
  **Então** exporta e arquiva relatórios e evidências num repositório controlado e versionado

**Checklist.**
- [ ] Repositório de evidências definido (preferencialmente WORM)  
- [ ] Export automático por *build/release*  
- [ ] Índice de evidências por aplicação e *commit*  
- [ ] Política de retenção definida (1 ano em L1, 2 anos em L2, 3 anos em L3; em produtos no âmbito do CRA, pelo menos 10 anos após a colocação no mercado ou o período de apoio, consoante o que for mais longo)  
- [ ] Acesso auditado e controlado
:::

**Artefactos & evidências.**  
diretório `evidencias/`, `evidencias-index.json`, registos de acesso

> **Referência:** Os prazos de 1, 2 e 3 anos são os do pacote de evidências de validação por *release* ([Política 06 §10](/sbd-toe/assets/policies/policy-rastreabilidade#10-prazos-de-retenção-mínimos)). Os logs operacionais do pipeline têm prazo próprio, mais curto (30 dias, 90 dias, 1 ano, na mesma tabela), e estão na [US-09 do Cap. 07](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-09---rastreabilidade-ponta-a-ponta-commitpipelinerelease).

**Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|-------|---------------|---------|
| L1 | Sim | Retenção mínima e export básico |
| L2 | Sim | Export assinado + índice por componente |
| L3 | Sim | Armazenamento imutável e verificação periódica de integridade |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|---|---|---|---|
| CI/CD | Conclusão da execução de validações no pipeline | **Quality Assurance (QA)** + **DevOps / SRE** | Export por *build*/*release*; pacote de evidências por *release* retido 1 ano (L1), 2 anos (L2), 3 anos (L3), ≥ 10 anos (ou o período de apoio, se mais longo) em produtos no âmbito do CRA (Política 06 §10) |

---

### US-12 - Validações Locais Obrigatórias (Pre-commit) {#us-12---validações-locais-obrigatórias-pre-commit}

**Contexto.**  
Validações executadas localmente antes de qualquer push reduzem ciclos de feedback, aumentam consistência de código e diminuem carga no pipeline. Git hooks e linters locais são a primeira linha de defesa.

:::userstory
**História.**  
Como **Developer**, quero executar **linters e validações de segurança localmente** antes de fazer commit, para detetar erros triviais e vulnerabilidades facilmente corrigíveis sem depender do pipeline CI/CD.

**Critérios de aceitação (BDD).**
- **Dado** que um Developer usa um IDE ou terminal no projeto  
  **Quando** executa `make lint` ou o hook pre-commit corre automaticamente  
  **Então** recebe feedback imediato de erros de linting e vulnerabilidades detetáveis localmente  
- E falhas críticas bloqueiam o commit

**Checklist.**
- [ ] Git hooks configurados (`.husky/pre-commit` ou `.git/hooks/`)  
- [ ] Targets `make lint` e `make check-security` funcionais  
- [ ] Regras mínimas locais alinhadas com CI/CD  
- [ ] Falhas críticas bloqueiam commit; avisos permitem *bypass* com flag  
- [ ] Documentação em `README.md` com comandos de setup e uso  
- [ ] *Bypass* seguro (`SKIP_HOOKS=1`) disponível com rastreabilidade
:::

**Artefactos & evidências.**
- Artefatos: `.husky/pre-commit`, `Makefile` (targets `lint`, `check-security`), `.eslintrc.json` (ou equivalente por stack)  
- Evidência: logs de execução pre-commit em histórico de commits, output em PR

**Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|-------|---------------|---------|
| L1 | Sim | Linter com regras de segurança activo localmente (hook ou IDE) |
| L2 | Sim | Linters obrigatórios + *secrets scanning* |
| L3 | Sim | Pre-commit + SAST leve local + validação de padrões |

**Integração no SDLC.**
| Fase       | Trigger           | Responsável   | SLA |
|------------|-------------------|---------------|-----|
| Dev (Local)| Preparação commit | **Developer** | Imediato (execução local) |

**Ligações úteis.**
- US-01 (Guidelines de Desenvolvimento)
- US-04 (Automatização em CI/CD)
- Cap. 06, addon 02 (Linters e Validações)

---

### US-13 - Validação de Padrões Perigosos e Anti-patterns {#us-13---validação-de-padrões-perigosos-e-anti-patterns}

**Contexto.**  
Padrões de código inseguro (eval, concatenação SQL, *hardcoded secrets*, XSS, etc.) devem ser detetados automaticamente e bloqueados, com educação sobre alternativas seguras.

:::userstory
**História.**  
Como **AppSec Engineer**, quero que o pipeline **detete automaticamente padrões perigosos** (eval, innerHTML sem sanitização, concatenação SQL, secrets, etc.) e bloqueie a build, com mensagem educativa e ligação para corrigir.

**Critérios de aceitação (BDD).**
- **Dado** que um PR introduz um padrão de código perigoso  
  **Quando** SAST/linters/semgrep executam  
  **Então** a build falha com mensagem explicativa, referência a CWE e alternativa segura  
- E o encontro é registado para mensuração de tendências

**Checklist.**
- [ ] Regras SAST/Semgrep configuradas para padrões perigosos por stack (Python, JS, Java, etc.)  
- [ ] Mensagens de erro educativas com exemplos inseguro vs. seguro  
- [ ] Referência cruzada com Cap. 06, addon 01 (Boas Práticas) e com OWASP/CWE  
- [ ] Escala de severidade clara: **critical** (eval, exec), **high** (SQL concat, XSS); os segredos *hardcoded* bloqueiam sempre, qualquer que seja a severidade (Política 17 §4.1)  
- [ ] Template em PR com "Como corrigir este padrão" por categoria  
- [ ] Métricas de deteções e resoluções reportadas em dashboard
:::

**Artefactos & evidências.**
- Artefatos: `.semgrep.yml`, `sonar-project.properties`, regras SAST (SonarQube, Checkmarx, Snyk)  
- Evidência: relatórios do PR com findings + educação, histórico de resoluções

**Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|-------|---------------|---------|
| L1 | Sim | Deteção e bloqueio de padrões critical e high (eval, exec, SQL, XSS) e de qualquer segredo *hardcoded* |
| L2 | Sim | Como L1, com regras expandidas por stack |
| L3 | Sim | Deteção completa, com bloqueio a partir de medium (Política 17 §4.1), contexto e reforço educativo |

**Integração no SDLC.**
| Fase              | Trigger                  | Responsável                         | SLA |
|-------------------|--------------------------|--------------------------------------|-----|
| CI/CD (Analysis)  | PR aberto ou commit em dev | **DevOps / SRE** + **AppSec Engineer** | Em cada build |

**Ligações úteis.**
- US-01, addon 01 (Boas Práticas de Código)
- US-04 (Automatização em CI/CD)
- US-08 (Anotações para Rastreabilidade)
- Cap. 06, addon 01 (Boas Práticas)

---

### US-14 - Monitorização de Conformidade e Métricas de Segurança {#us-14---monitorização-de-conformidade-e-métricas-de-segurança}

**Contexto.**  
Métricas contínuas de segurança (cobertura de linters, exceções ativas, findings resolvidos, compliance L1–L3) permitem governação informada e identificação rápida de desvios.

:::userstory
**História.**  
Como **Scrum Master / Team Lead** e **AppSec Engineer**, quero **visualizar dashboard de métricas de segurança** (cobertura SAST, exceções ativas/expiradas, findings resolvidos, compliance por nível L1–L3) para decisão informada e ação corretiva rápida.

**Critérios de aceitação (BDD).**
- **Dado** que decorrem múltiplas releases e sprints  
  **Quando** a equipa acede ao dashboard de conformidade  
  **Então** o dashboard mostra a tendência de conformidade, as exceções pendentes e as ações recomendadas  
- E recebo alertas automáticos para desvios críticos (ex: exceção expirada sem reavaliação)

**Checklist.**
- [ ] Dashboard centralizado (ex: Grafana, Kibana, painel interno) com dados de Cap. 06  
- [ ] Métricas-chave: cobertura SAST, exceções ativas/expiradas, findings resolvidos, compliance L1–L3  
- [ ] Agregação por aplicação, stack, nível de risco e sprint  
- [ ] Alertas automáticos para desvios (ex: exceção expirada, queda de compliance)  
- [ ] Export mensal/trimestral para auditoria interna e regulatória  
- [ ] Ligação com US-11 (Arquivo de Evidências) para rastreabilidade completa
:::

**Artefactos & evidências.**
- Artefatos: Configs dashboard (Grafana JSON, queries Elasticsearch), scripts de agregação  
- Evidência: capturas mensais/trimestrais de dashboard, relatórios de tendência, alertas gerados

**Proporcionalidade.**
| Nível | Obrigatório? | Ajustes |
|-------|---------------|---------|
| L1 | Recomendado | Métricas básicas (cobertura SAST, exceções) |
| L2 | Sim | Dashboard com alertas para desvios |
| L3 | Sim | Dashboard contínuo + auditoria automática + SLA de remediação |

**Integração no SDLC.**
| Fase                     | Trigger                     | Responsável                                              | SLA |
|--------------------------|-----------------------------|----------------------------------------------------------|-----|
| Governação (Trimestral +)| Conforme procura / agenda   | **AppSec Engineer** + **DevOps / SRE** + **GRC / Compliance** (quando aplicável) | Relatório mensal |

**Ligações úteis.**
- US-07 (Governação e Curadoria de Guidelines)
- US-09 (Gate de Segurança Pré-release)
- US-11 (Arquivo Central de Evidências)
- Cap. 12 (Monitorização e Operação)

---

### US-15 - Prompts e Outputs de GenAI sob Disciplina de Código {#us-15---prompts-e-outputs-de-genai-sob-disciplina-de-código}

**Contexto.** Os ficheiros que configuram assistentes e os outputs que estes devolvem são tratados como código: versionados, revistos e validados. Os *system prompts*, *skill files*, *agent files* e os ficheiros de regras e instruções dos assistentes (por exemplo, `.claude/skills/*.md`, `.cursorrules` ou `.github/copilot-instructions.md`) decidem o que o assistente sabe e que *tools* pode invocar; se mudam sem revisão, mudam o comportamento operacional sem rasto. De forma simétrica, quando o output estruturado de um modelo alimenta uma *tool call*, um registo ou uma decisão automatizada, o seu formato e semântica têm de ser validados lado-servidor antes de serem consumidos. Ambos os artefactos escapam frequentemente à disciplina de *secure development*.  

:::userstory
**História.**   
Como **AppSec Engineer**, quero que os *prompts*, *skill files*, *agent files* e *rules* sejam geridos como código e que os *structured outputs* de modelos sejam validados lado-servidor, para impedir mudança operacional silenciosa e consumo de output não confiável.  

**Critérios de aceitação (BDD).**  
- **Dado** que existe um *skill file*, *agent file*, *prompt* ou *rules* no projeto  
  **Quando** é alterado ou gerado por ferramenta canónica  
  **Então** passa por *code review*, *secret scanning* e *drift detection*, e consta de inventário versionado com *owner*  
- **Dado** que um output de modelo alimenta lógica aplicacional  
  **Quando** é recebido pelo servidor  
  **Então** é validado contra *schema* versionado (sintática e semanticamente) antes de qualquer ação, e em caso de falha o sistema não consome o output e segue *fallback* declarado  

**Checklist.**  
- [ ] *Prompts*, *skill files*, *agent files* e *rules* versionados em VCS, com *code review*, *secret scanning* estendido e *drift detection* configurados  
- [ ] Inventário versionado de *skill files*/*agent files*/*rules* ativos por projeto, com *owner* e cadência de re-revisão  
- [ ] *Schema* (JSON Schema/Pydantic/Zod) declarado lado-servidor, versionado e referenciado no log; validação sintática e semântica obrigatória pré-execução  
- [ ] Mecanismos nativos de *structured outputs* do *provider* adotados quando viáveis; sem *parsing* permissivo de texto bruto nem output a alimentar `eval()`  

:::

**Artefactos & evidências.** Inventário de *skill files*/*agent files*/*rules*; *schemas* versionados no repositório; relatórios de *code review*, *secret scanning* e *drift detection*; logs com *schema version* das validações falhadas.  

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim          | *Prompts*/*rules* versionados + *code review*; *schema* declarado e validado lado-servidor |
| L2    | Sim          | Igual a L1 + *secret scanning* estendido, inventário com *owner*, validação semântica por ação |
| L3    | Sim          | Igual a L2 + *drift detection* automático, *tool definitions* canónicas e telemetria de *schema* para *post-mortem* |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Revisão de código | Alteração de *prompt*/*skill*/*agent*/*rules* ou consumo de output de modelo | **AppSec Engineer** + **Developer** | Antes do merge |

**Ligações úteis.** [Prompts e skill files como código](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/genia-e-seguranca#prompts-como-codigo) · [Structured outputs](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/genia-e-seguranca#structured-outputs)

---

### US-16 - Proveniência e Quality Gate com Baseline Aprovada {#us-16---proveniência-e-quality-gate-com-baseline-aprovada}

**Contexto.** A proveniência de todo o código incorporado é identificada, e a integração é regida por um *quality gate* com *baseline* e *thresholds* aprovados. O risco de uma contribuição não depende da sua origem (humana, reutilizada ou gerada por GenAI), mas da sua compreensão, validação e responsabilização. Código reutilizado ou adaptado de origem externa não interna exige a mesma identificação de proveniência e revisão humana que o código gerado por GenAI. Em paralelo, o gate de SAST só é operacionalizável com uma *baseline* de falsos positivos aprovada por AppSec — sem ela o ruído de findings cria pressão para o desativar — e a integração deve ser regida por perfis de qualidade com *thresholds* de segurança versionados por nível de risco.  

:::userstory
**História.**   
Como **AppSec Engineer**, quero que a proveniência de todo o código incorporado seja identificada e que a integração passe um *quality gate* com *baseline* de falsos positivos e *thresholds* aprovados, para responsabilizar a incorporação e garantir um gate operável e não contornável.  

**Critérios de aceitação (BDD).**  
- **Dado** que código de origem externa (reutilizado, adaptado ou gerado por GenAI) é proposto  
  **Quando** é incorporado  
  **Então** a sua proveniência é identificada antes da incorporação e existe evidência de revisão humana por PR para proveniência não interna  
- **Dado** que o SAST corre no pipeline  
  **Quando** produz findings  
  **Então** aplica a *baseline* de falsos positivos aprovada por AppSec e os perfis de qualidade com *thresholds* por nível de risco, bloqueando o pipeline ou exigindo aprovação documentada em caso de desvio  

**Checklist.**  
- [ ] Proveniência do código incorporado (interno, reutilizado, adaptado ou GenAI) identificada antes da incorporação, com política de proveniência documentada  
- [ ] Revisão humana por PR registada para código de proveniência não interna (em apetite AP2/AP3, por amostragem e por excepção ou por verificação independente; `DEV-006`)  
- [ ] *Baseline* de falsos positivos do SAST versionada e aprovada por **AppSec Engineer**  
- [ ] Perfis de qualidade com *thresholds* de segurança por nível de risco versionados; desvios bloqueiam o pipeline ou exigem aprovação explícita documentada  

:::

**Artefactos & evidências.** Política de proveniência; registo de proveniência por componente; *baseline* de falsos positivos versionada; perfis de qualidade (ex.: *Quality Gates*) versionados; relatórios de SAST e aprovações de desvio.  

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim          | SAST com *baseline* aprovada por AppSec e bloqueio High/Critical (`DEV-003`); sinalização da proveniência recomendada (`DEV-006` obrigatório desde L2) |
| L2    | Sim          | Proveniência identificada + revisão humana para origem não interna; *baseline* aprovada por AppSec + *thresholds* por perfil |
| L3    | Sim          | Igual a L2 + *policy-as-code* do gate, auditoria periódica da *baseline* e dos perfis, retenção auditável dos desvios |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| CI/CD | Incorporação de código de origem não interna / execução do SAST | **Developer** + **AppSec Engineer** | Antes do merge |

**Ligações úteis.** [Proveniência do Código](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/proveniencia-codigo) · [Catálogo de Requisitos (DEV-003/006/008)](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/catalogo-requisitos-desenvolvimento)

---

### US-17 - Critérios de segurança na Definition of Done da equipa {#us-17---critérios-de-segurança-na-definition-of-done-da-equipa}

**Contexto.**
Os critérios de aceitação de segurança de cada cartão ([Cap. 02, US-05](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-05---definição-de-critérios-de-validação)) e os gates de release não chegam para garantir que todo o trabalho da equipa cumpre o mínimo de segurança. Esse mínimo pertence à Definition of Done (ou aos critérios de conclusão equivalentes do método da equipa), que se aplica a todos os itens.

:::userstory
**História.**
Como **Scrum Master / Team Lead**, quero **que a Definition of Done da equipa inclua critérios de segurança validáveis**, para que nenhum item seja dado como concluído sem os requisitos mínimos do seu nível de risco.

**Critérios de aceitação (BDD).**
- **Dado** que a equipa define ou revê a sua Definition of Done
  **Quando** a aplicação tem nível L1, L2 ou L3
  **Então** a Definition of Done inclui os requisitos mínimos do nível (Cap. 02), cada um com a forma de o validar
- **Dado** o planeamento de uma iteração (Sprint Planning, em Scrum)
  **Quando** a equipa escolhe os itens
  **Então** os critérios de segurança da Definition of Done contam para o que a equipa se compromete a entregar

**Checklist.**
- [ ] Definition of Done versionada e acessível à equipa
- [ ] Critérios de segurança mínimos do nível incluídos, com referência ao catálogo do Cap. 02
- [ ] Cada critério com forma de validação (teste, revisão, gate ou evidência)
- [ ] Revisão da Definition of Done quando o nível da aplicação muda ([Cap. 01, US-03](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle#us-03---revisão-por-alteração-relevante-event-based))
:::

**Artefactos & evidências.**
- Artefacto: `definition-of-done.md` (ou equivalente) com os critérios de segurança
- Evidência: histórico de versões e itens concluídos com a validação registada

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Recomendado  | Requisitos mínimos do nível (Cap. 02) |
| L2    | Recomendado  | Requisitos mínimos do nível (Cap. 02) |
| L3    | Recomendado  | Requisitos mínimos do nível (Cap. 02) |

**Integração no SDLC.**
| Fase        | Trigger                                   | Responsável                                         | SLA |
|-------------|-------------------------------------------|-----------------------------------------------------|-----|
| Planeamento | Início do projeto ou alteração do nível de risco | **Scrum Master / Team Lead** + **AppSec Engineer** | Antes da primeira iteração |
| Planeamento | Planeamento de cada iteração              | **Scrum Master / Team Lead** + **Developer**        | Critérios de segurança aplicados aos itens escolhidos |

**Ligações úteis.** [Catálogo de requisitos (Cap. 02)](/sbd-toe/sbd-manual/requisitos-seguranca/addon/catalogo-requisitos) · [Scrum Master / Team Lead](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/scrum-master)

---

### US-18 - Revisão independente de PR escrito por agente {#us-18}

**Contexto.** Um PR escrito por um agente chega depressa e tende a parecer bem escrito, e o risco está em ninguém ser, de facto, independente de quem o escreveu. Quando um agente abre PRs (grau A1 ou A2), as regras da revisão de código continuam a valer: a self-review é proibida ([Política 15 §5.2](/sbd-toe/assets/policies/policy-revisao-codigo#52-self-review)) e quem escreve não aprova (incompatibilidade INC-01 dos [papéis](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)). Com agentes, isto tem três consequências práticas: o agente que escreveu não aprova nem faz *merge* do seu PR, e a sua identidade não tem essa permissão no ramo protegido; o *owner* do agente não é revisor independente dos PRs do seu agente quando é ele quem pede o trabalho; e um segundo agente pode verificar, mas não substitui a revisão humana do apetite AP1. O volume de PRs que os agentes geram cansa os revisores, e, para rever menos sem perder o controlo, a aplicação declara apetite AP2 ou AP3 com a preparação que o sustenta ([anexo de automatismos, «Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)).

:::userstory
**História.**
Como **Tech Lead**, quero que cada PR escrito por um agente seja revisto por alguém independente do autor, com o ramo protegido contra a aprovação e o *merge* pelo próprio agente, para que a revisão continue a ser um controlo efectivo.

**Critérios de aceitação (BDD).**
- **Dado** um PR aberto por um agente
  **Quando** é submetido para *merge*
  **Então** está marcado como escrito por agente (identidade do agente e mandato), e a aprovação vem de uma pessoa que não é o agente; em L2 e L3, também não é quem lhe pediu o trabalho
- **Dado** a identidade de um agente
  **Quando** tenta aprovar ou fazer *merge* de um PR no ramo protegido
  **Então** a plataforma recusa, porque a identidade do agente não tem essa permissão
- **Dado** uma aplicação com apetite AP2 ou AP3 declarado para a classe de alteração, com a preparação verificada
  **Quando** o PR do agente não toca em nenhuma classe sensível e passa os gates e o verificador independente
  **Então** segue a regra do apetite: entra na amostra para revisão humana (AP2) ou faz *merge* ao abrigo dos critérios aprovados, com a amostra revista depois (AP3)
- **Dado** um PR do agente que a classificação determinística do pipeline põe numa classe sensível, ou que ela não consegue classificar
  **Quando** é submetido
  **Então** tem revisão humana, seja qual for o apetite declarado

**Checklist.**
- [ ] PRs de agentes identificados (identidade do agente, referência ao mandato)
- [ ] Protecção do ramo: a identidade do agente não aprova nem faz *merge*
- [ ] Revisor independente do agente e de quem pediu o trabalho
- [ ] Verificador automático distinto do agente autor, quando usado
- [ ] Classes sensíveis sempre com revisão humana
- [ ] Em AP2/AP3: amostragem definida e registo da amostra revista

:::

**Artefactos & evidências.** Configuração da protecção do ramo e das permissões da identidade do agente; PRs com a marca de autoria do agente; registo de revisão com o revisor; em AP2/AP3, registo da amostra.

**Proporcionalidade por risco.**
| Nível | Obrigatório? | Ajustes |
|-------|--------------|---------|
| L1    | Sim          | Quando há agentes a abrir PRs: protecção do ramo e revisor distinto do agente |
| L2    | Sim          | Igual a L1 + revisor independente de quem pediu o trabalho; verificador distinto do autor |
| L3    | Sim          | Igual a L2 + revisão com AppSec nas classes sensíveis (Política 15 §2) |

**Integração no SDLC.**
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Desenvolvimento | Agente abre um PR | Tech Lead | Antes do *merge* |

**Ligações úteis.** [Política 15 — Revisão de código](/sbd-toe/assets/policies/policy-revisao-codigo) · [`DEV-004`, `DEV-006`](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/catalogo-requisitos-desenvolvimento#catálogo-dev---desenvolvimento-seguro) · [Graus de agentificação (playbook)](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-agentic-sdlc#graus-de-agentificacao)

---

## 📦 Artefactos Esperados {#-artefactos-esperados}

| Artefacto                  | Evidência auditável                                      |
|---------------------------|----------------------------------------------------------|
| `guidelines-stack.md`     | Guidelines curadas e aprovadas, com *changelog*          |
| `rules/`                  | *Rulesets* versionados e aprovados                       |
| `checklist-pr.md`         | Checklist formal integrada em PRs                        |
| `sbom-deps.json`          | SBOM validado e aprovado                                 |
| `gate-relatorio.md`       | Relatório consolidado do *security gate*                 |
| `excecoes-seguranca.md`   | Registo de exceções e aprovações                         |
| `uso-genia.md`            | Registo e revisão de uso de GenIA                        |
| `constrangimentos-dev.md` | Constrangimentos técnicos versionados (inclui GenIA)     |
| `.husky/pre-commit`       | Git hooks configurados e funcionais (US-12)              |
| `Makefile` (lint targets) | Validações locais disponíveis (US-12)                    |
| `.semgrep.yml`            | Regras de deteção de padrões perigosos (US-13)           |
| `sonar-rules.txt`         | Configuração de padrões perigosos em SAST (US-13)        |
| `evidencias/`             | Arquivo centralizado e indexado de evidências            |
| `dashboard-metrics.json`  | Config de dashboard de conformidade (US-14)              |
| `compliance-report.md`    | Relatório mensal/trimestral de métricas (US-14)          |
| `definition-of-done.md`  | Definition of Done com os critérios de segurança do nível (US-17) |

---

## ⚖️ Matriz de Proporcionalidade L1–L3 {#️-matriz-de-proporcionalidade-l1l3}

| Prática / Controlo | L1 (baixo) | L2 (médio) | L3 (crítico) |
|--------------------|------------|-------------|--------------|
| Guidelines | Regras upstream | Curadas por stack | Auditadas e *policy-as-code* |
| Revisão de código | Checklist nas classes sensíveis | Um reviewer (AppSec nas classes sensíveis) | Dois reviewers (AppSec nas classes sensíveis) |
| Dependências | Validação simples | Validação formal | SBOM rastreável |
| CI/CD | Linters de segurança + SAST (bloqueio High/Critical) | SAST obrigatório (bloqueio High/Critical) | SAST + IaC/DAST + políticas |
| Exceções | Registo de uma linha, ≤ 90 dias, alçada da Política 05 §6 | Revalidação por sprint | Aprovação executiva + plano compensatório |
| GenIA | Revisão por quem submete + gates SAST/SCA; registo opcional | + revisão por outra pessoa (`IDE-003`), registo, licenças e constrangimentos obrigatórios | Revisão formal com AppSec, licenças e evidência reforçada |
| Governação | Curadoria anual | Trimestral | Contínua e automatizada |
| Evidências | Export manual | Export automático | Arquivo imutável e auditado |
| Security Gate | Básico | Completo | Reforçado e automatizado |
| Validações Locais (US-12) | Obrigatório (linter de segurança local) | Obrigatório | Obrigatório + SAST leve |
| Padrões Perigosos (US-13) | Critical + High + segredos | Critical + High + segredos | Completo (bloqueio Medium+) + educação |
| Métricas & Conformidade (US-14) | Recomendado | Com alertas | Contínuo + SLA |
| Prompts e outputs GenAI (US-15) | Versionados + *code review*; *schema* validado lado-servidor | + *secret scanning* estendido, inventário com *owner* | + *drift detection* e telemetria de *schema* |
| Proveniência e quality gate (US-16) | Proveniência sinalizada (recomendado); SAST com baseline aprovada | Proveniência identificada + revisão humana; *thresholds* por perfil | + *policy-as-code* do gate e auditoria periódica |
| Definition of Done (US-17) | Recomendado: requisitos mínimos do nível (Cap. 02) | Recomendado: requisitos mínimos do nível (Cap. 02) | Recomendado: requisitos mínimos do nível (Cap. 02) |
| PR escrito por agente (US-18) | Protecção do ramo; revisor distinto do agente | + revisor independente de quem pediu; verificador distinto | + AppSec nas classes sensíveis |

---

## 🏁 Recomendações Finais {#-recomendações-finais}

O desenvolvimento seguro deve ser tratado como um **processo contínuo e mensurável**.  
As *user stories* deste capítulo operacionalizam as prescrições normativas, assegurando que cada prática deixa rasto verificável e que o grau de aplicação é proporcional ao risco.  
A integração destas ações no backlog e no pipeline transforma a segurança de software em disciplina diária e auditável.

Em síntese: o capítulo demonstra que **desenvolvimento seguro é a fundação sobre a qual o resto do ciclo de vida assenta**.  
Sem ele, nenhuma prática subsequente - seja CI/CD, IaC ou runtime - consegue oferecer confiança total.
