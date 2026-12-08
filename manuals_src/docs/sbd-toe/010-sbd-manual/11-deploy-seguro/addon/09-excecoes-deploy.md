---
id: excecoes-deploy
title: Excepções em Deploy Seguro
sidebar_position: 9
description: Especificidades da gestão de excepções no contexto de deploy seguro - emergency deploy, break glass e desvios a gates de promoção
tags: [exceções, deploy, emergency, break-glass, gates, aprovacao, rollback]
---

# Excepções em Deploy Seguro

> Processo base, campos obrigatórios, cadeia de autoridade e lifecycle estão definidos em **Cap. 14 - `addon/12-processo-excecoes.md`**; as alçadas e os prazos são os da [Política 05](/sbd-toe/assets/policies/policy-gestao-excecoes) (§6 e §7). Este ficheiro define apenas as especificidades deste domínio.

---

## Âmbito {#âmbito}

Excepções a requisitos do catálogo de deploy seguro: `DPL-001` a `DPL-011`. Inclui o cenário de emergency deploy (break glass) como caso de excepção imediata, formalizada a posteriori.

---

## Triggers específicos deste domínio {#triggers-específicos-deste-domínio}

- deploy de emergência (hotfix crítico, resposta a incidente em produção) que não pode aguardar o processo normal de aprovação e gates - "break glass" (DPL-001, DPL-003);
- artefacto sem proveniência verificável em contexto de recuperação de desastre onde o pipeline normal está indisponível (DPL-002);
- staging não suficientemente representativo de produção para determinado tipo de validação, com justificação técnica documentada (DPL-007);
- rollback não testável para determinado componente legado - com compensação operacional (DPL-005);
- deploy progressivo arquitecturalmente inviável para componente específico, com justificação técnica (DPL-009).

---

## Emergency deploy - break glass {#emergency-deploy---break-glass}

O emergency deploy é o único cenário em que a excepção é formalizada *post-facto*. A aprovação de emergência é obtida antes do deploy, e pode ser dada por um único aprovador pelo canal de emergência; a formalização segue no prazo máximo de 24h (Política 26 §7). É uma excepção única e rastreável, que não abre um bypass permanente.

Requisitos específicos:

| Elemento | Obrigatório |
|---|---|
| Referência ao incidente ou motivo de emergência | Sim |
| Aprovação de emergência obtida antes do deploy (um aprovador basta, pelo canal de emergência) | Sim |
| Notificação ao CISO ou equivalente antes ou durante o deploy | Sim em L2/L3; recomendado em L1 |
| Registo de change de emergência no sistema de change management | Sim |
| Gates de segurança executados em modo acelerado, sem bypass completo de SAST e de deteção de segredos (Política 26 §7) | Sim |
| Formalização da aprovação no prazo máximo de 24h após o deploy | Sim |
| Post-mortem documentado com análise da causa e acções correctivas | Sim |
| Revisão do processo para prevenir recorrência | Recomendado |

A ausência de aprovação de emergência prévia, de registo de change de emergência ou, em L2/L3, de notificação ao CISO invalida o emergency deploy como excepção - passa a ser um deploy não autorizado.

---

## Campos adicionais obrigatórios (deploy) {#campos-adicionais-obrigatórios-deploy}

| Campo | Obrigatório | Notas |
|---|---|---|
| ID do deploy / release | Sim | Identificador único rastreável |
| Ambiente afectado | Sim | staging / production / etc. |
| Artefacto(s) promovido(s) | Sim | Nome, versão, commit SHA |
| Gates não executados | Sim | Quais gates foram saltados e porquê |
| Referência ao incidente (se emergency) | Condicional | Obrigatório em break glass |

---

## Referências cruzadas {#referências-cruzadas}

| Documento | Relação |
|---|---|
| `00-catalogo-requisitos.md` | Catálogo DPL-001..011 - requisitos que podem ter excepções |
| `04-validacoes-pre-deploy.md` | Gates de segurança que podem ser objecto de excepção |
| `06-controle-versao-e-rollback.md` | Rollback como compensação em excepções de deploy |
| Cap. 07 - `addon/09-controle-excecoes-visibilidade.md` | Bypass de gates CI/CD - distinto do emergency deploy a produção |
| Cap. 14 - `addon/12-processo-excecoes.md` | Processo canónico de gestão de excepções |
