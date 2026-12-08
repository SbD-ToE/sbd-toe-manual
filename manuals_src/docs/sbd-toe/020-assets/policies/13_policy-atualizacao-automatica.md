---
id: policy-atualizacao-automatica
title: Política de Atualização Automática de Dependências
description: Política organizacional que define os requisitos para a operação de bots de atualização automática de dependências, incluindo critérios de auto-merge, análise de impacto, handoff humano e configuração proporcional ao nível de criticidade da aplicação (L2, L3).
tags: [policy, dependências, atualização, Renovate, Dependabot, auto-merge, impact analysis, handoff, cap05, L2, L3, governance, supply chain]
grupo: supply-chain
sidebar_position: 13
---

# Política de Atualização Automática de Dependências

## 1. Objetivo {#1-objetivo}

Esta política define os requisitos para a **operação controlada de bots de atualização automática de dependências** em repositórios de software classificados como L2 ou L3.

Dependências desatualizadas acumulam vulnerabilidades e derivam do estado seguro aprovado. A atualização manual sistemática é ineficiente e propensa a omissões. Ferramentas de automação como Renovate ou Dependabot permitem detetar e propor atualizações de forma contínua. Sem critérios de governação claros, porém, podem introduzir alterações incompatíveis sem revisão humana adequada ou, no extremo oposto, gerar tanto ruído que as equipas acabam por desativar os bots.

O objetivo desta política é garantir que:

- Bots de atualização estão ativos e configurados em todos os repositórios L2/L3
- O critério de auto-merge é restrito a atualizações *patch* ou de segurança, com todos os gates obrigatórios verdes e registo rastreável
- Atualizações com potencial de breaking change exigem revisão e aprovação humana
- A cadência e o agrupamento de PRs são configurados para minimizar ruído operacional

---

## 2. Âmbito e obrigatoriedade {#2-âmbito-e-obrigatoriedade}

| Nível | Obrigatoriedade |
|---|---|
| L1 | Recomendado; configuração mínima sem auto-merge |
| L2 | Obrigatório; bot ativo com auto-merge condicional |
| L3 | Obrigatório; bot ativo sem auto-merge e handoff humano para todas as atualizações (revisão acelerada para *security patches*); com apetite AP2 ou AP3 declarado, ver §4 |

---

## 3. Ferramentas aceites {#3-ferramentas-aceites}

A organização aceita qualquer bot de atualização de dependências (por exemplo, Renovate ou Dependabot) que cumpra estes critérios:

| Critério | O que se exige |
|---|---|
| Cobertura de ecossistemas | Suporta os gestores de pacotes e os formatos usados pela aplicação (bibliotecas, imagens base, módulos de IaC, ações de pipeline) |
| *Impact analysis* | Indica o tipo de mudança (*patch*, *minor*, *major*) de cada atualização |
| Agrupamento | Permite agrupar atualizações relacionadas num só PR |
| Configuração de *auto-merge* | Permite limitar o *auto-merge* por tipo de mudança e por dependência, conforme a §4 |

---

## 4. Critérios de auto-merge {#4-critérios-de-auto-merge}

O auto-merge automático de PRs de atualização só é permitido nos níveis e tipos de atualização declarados na secção 4.1, quando todos os critérios seguintes são satisfeitos e cada merge automático fica registado de forma rastreável (PR, versão anterior e nova, resultado dos gates):

| Critério | Requisito |
|---|---|
| Tipo de atualização | Patch ou atualização de segurança (correção de CVE), sem breaking change declarado; minor e major exigem sempre revisão humana |
| Análise de impacto | Bot confirma: sem alteração de API pública, sem major semver, sem flags de breaking change em release notes |
| Pipeline CI | Todos os jobs e gates obrigatórios passam (testes, SAST, SCA, linters) |
| Gates de segurança | Nenhum CVE novo introduzido pela atualização |
| Licença | Licença da nova versão idêntica ou equivalente à anterior; sem licença nova que não esteja na lista de licenças aprovadas |

:::warning
Atualizações minor e major requerem sempre revisão humana, em qualquer nível, mesmo que o CI passe. Em L3 não há auto-merge: patches e *security patches* seguem revisão humana (acelerada no caso de CVE), conforme a secção 4.1.
:::

A revisão humana desta secção e da 4.1 aplica-se no apetite AP1, o grau por omissão. Quando a aplicação declarou apetite AP2 ou AP3 para as actualizações de dependências, com a preparação exigida ([anexo de automatismos, «Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)), lê-se assim, em qualquer nível:
- **AP2:** patch, *security patch* e minor entram por auto-merge, com os critérios da tabela acima e verificação independente; uma pessoa revê uma amostra;
- **AP3:** patch, *security patch* e minor entram ao abrigo dos critérios aprovados; uma pessoa revê depois uma amostra.

O major é classe sensível e fica sempre em AP1, com a revisão desta secção e da 4.1, seja qual for o apetite. Uma dependência nova, nunca antes aprovada, também é classe sensível e fica sempre em AP1 (`DEP-006`).

### 4.1 Proporcionalidade do auto-merge {#41-proporcionalidade-do-auto-merge}

| Tipo de atualização | L1 | L2 | L3 |
|---|---|---|---|
| Patch (ex: 1.2.3 → 1.2.4) | Requer revisão (sem auto-merge em L1, ver §2) | Auto-merge se CI verde + gates OK | Requer revisão humana |
| Minor sem breaking (ex: 1.2.x → 1.3.0) | Requer revisão | Requer revisão | Requer revisão + aprovação AppSec |
| Major (ex: 1.x → 2.0.0) | Requer revisão + testes | Requer revisão + AppSec + testes | Requer revisão + AppSec + arquiteto |
| Security patch (CVE fix) | Requer revisão (sem auto-merge em L1, ver §2) | Auto-merge prioritário se CI verde + gates OK | Revisão acelerada: prazo ≤ 24h |

---

## 5. Handoff humano {#5-handoff-humano}

Quando a análise de impacto determina que a atualização não é elegível para auto-merge, o bot deve:

- [ ] Abrir PR com label `requires-human-review`
- [ ] Incluir no corpo do PR: versão anterior, versão nova, changelog relevante, breaking changes identificados, guidelines de refactor quando disponíveis
- [ ] Atribuir o PR ao Tech Lead ou Developer responsável pela dependência
- [ ] Não fazer merge sem aprovação explícita

O PR não deve ficar aberto sem resposta por mais de:

| Severidade | L1 (se o bot existir) | L2 | L3 |
|---|---|---|---|
| Security patch (CVE) | 48 horas | 48 horas | 24 horas |
| Minor / Major | 14 dias | 14 dias | 7 dias |

PRs de atualização sem resposta dentro do prazo devem gerar alerta para o Tech Lead e AppSec Engineer.

---

## 6. Configuração obrigatória dos bots {#6-configuração-obrigatória-dos-bots}

### 6.1 Parâmetros mínimos de configuração {#61-parâmetros-mínimos-de-configuração}

A configuração do bot (ex: `renovate.json`, `.github/dependabot.yml`) deve incluir:

- [ ] Agrupamento de dependências relacionadas em PRs únicos (ex: todas as dependências `@types/*` agrupadas)
- [ ] Janela de atualização definida (ex: segunda a sexta, fora de períodos de freeze)
- [ ] Número máximo de PRs simultâneos abertos (recomendado: ≤ 5 por repositório, escolha do Manual)
- [ ] Labels automáticos por tipo de atualização (`patch`, `minor`, `major`, `security`)
- [ ] Regras de auto-merge explícitas no ficheiro de configuração (não assumidas por defeito)
- [ ] Exclusão de dependências marcadas como geridas manualmente

### 6.2 Repositórios internos como fonte {#62-repositórios-internos-como-fonte}

Em L2/L3, o bot deve resolver pacotes através do repositório interno (proxy/mirror), não diretamente da internet. A configuração do bot deve referenciar os registos internos da organização.

---

## 7. Integração com SCA e gates {#7-integração-com-sca-e-gates}

A atualização automática não dispensa a análise SCA:

- [ ] Cada PR de atualização despoleta o pipeline CI completo, incluindo SCA
- [ ] O auto-merge é bloqueado se o SCA detetar CVE novo introduzido pela versão proposta
- [ ] O relatório SCA é anexado ao PR como artefacto ou comentário

---

## 8. Períodos de *freeze* e exceções {#8-freeze-periods-e-exceções}

Durante períodos de freeze de releases (ex: pré-release, janelas de manutenção regulamentada), os bots devem:

- Suspender a abertura de novos PRs de atualização não relacionados com segurança
- Permitir PRs de security patches mesmo durante freeze (com revisão humana obrigatória em L3)

A definição de freeze periods deve ser configurada no ficheiro de configuração do bot ou gerida por variável no pipeline.

---

## 9. Monitorização e métricas {#9-monitorização-e-métricas}

Os seguintes indicadores devem ser monitorizados para avaliar a saúde do processo de atualização:

| Métrica | Descrição |
|---|---|
| Taxa de auto-merge | % de PRs de atualização resolvidos por auto-merge vs. revisão humana |
| Tempo médio de resolução de PRs de segurança | MTTR para security patches |
| PRs de atualização abertos há mais de 14 dias | Indicador de acumulação de dívida técnica |
| CVEs detetados pós-merge | Atualizações que introduziram CVEs não detetados antes do merge |

---

## 10. Responsabilidades {#10-responsabilidades}

| Role | Responsabilidade |
|---|---|
| Developer | Responder a PRs de handoff humano dentro do prazo; rever breaking changes |
| Tech Lead | Configurar e manter o ficheiro de configuração do bot; gerir PRs com impacto major |
| AppSec Engineer | Definir critérios de auto-merge; validar PRs de atualização com impacto de segurança; rever configuração periodicamente |
| DevOps / SRE | Integrar bot no repositório; configurar repositórios internos como fonte; monitorizar métricas |

---

## 11. Revisão e auditoria desta política {#11-revisão-e-auditoria-desta-política}

Esta política deve ser revista anualmente ou após qualquer um dos seguintes eventos:

- Incidente causado por atualização automática que introduziu regressão ou vulnerabilidade
- Alteração significativa nas capacidades das ferramentas de automação utilizadas
- Alteração de política de freeze de releases que afete a operação dos bots

---

## 12. Referências normativas e técnicas {#12-referências-normativas-e-técnicas}

| Referência | Relevância |
|---|---|
| SbD-ToE Cap. 05 - Dependências, SBOM e SCA | Automação de atualização, impact analysis, handoff |
| Política de Dependências (`10_policy-dependencias.md`) | Aprovação de dependências e pinning |
| Política de Exceções a CVEs (`12_policy-excecoes-cve.md`) | Gestão de CVEs detetados durante atualização |
| Renovate Documentation | Configuração de bots de atualização |
| Dependabot Documentation | Configuração alternativa em ecossistemas GitHub |
| Semantic Versioning (semver.org) | Base para análise de impacto por tipo de versão |
| NIST SP 800-161 | Supply Chain Risk Management - atualização de componentes |
