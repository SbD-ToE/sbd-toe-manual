---
id: threat-modeling-ci
title: Threat Modeling em CI/CD
description: Requisitos e validações práticas para garantir a existência, integridade e impacto do threat modeling no ciclo de vida CI/CD
tags: [ci, cd, devsecops, threat modeling, automação, validação, iriusrisk]
---

# Threat Modeling em CI/CD

## 🌟 Objetivo {#-objetivo}

Definir como garantir - de forma testável e automatizável - que a atividade de *threat modeling*:

- Foi realizada e está atualizada;
- Produziu artefactos rastreáveis e úteis para o projeto;
- Influenciou decisões reais e controlos de segurança;
- Está integrada no ciclo de vida via CI/CD;
- Cumpre requisitos de frameworks como NIST SSDF ou SAMM.

---

## 📌 Requisitos mínimos por projeto {#-requisitos-mínimos-por-projeto}

A presença de threat modeling não pode ser apenas simbólica: deve resultar em **artefactos rastreáveis, controlos efetivos e validações mensuráveis**. Os elementos abaixo são obrigatórios em L2 e L3, onde o threat model formal é exigido (`THR-001`). Em L1 não há threat model formal; quando a aplicação trata dados pessoais, a análise LINDDUN leve (`THR-003`) guarda-se no mesmo repositório.

| Elemento obrigatório                           | Descrição                                                                 |
| ---------------------------------------------- | ------------------------------------------------------------------------- |
| Modelo de ameaça versionado                    | Diagrama DFD (`dfd.drawio`, `dfd.mmd`), lista de ameaças (`threats.yaml`) |
| Mapeamento threat → requisito → controlo       | Ficheiro `mitigations.md` com status e referência cruzada                 |
| Justificações documentadas para riscos aceites | Ficheiro `decisions.md` com data, autor, razão de aceitação               |
| Rastreabilidade no backlog ou código           | Identificadores como `THREAT-001` ou `ACC-003` referenciados em PRs/issues |
| Data da última revisão                         | Campos `last_reviewed` e `last_trigger` num ficheiro `threat-model.yml`   |

---

## 🧲 Como validar no pipeline (CI/CD) {#-como-validar-no-pipeline-cicd}

A pipeline de CI/CD deve verificar não apenas a presença de ficheiros, mas também se:

- Estão atualizados face a alterações no código;
- Foram usados como base para decisões de desenvolvimento;
- Geraram tickets, commits ou testes relacionados.

| Etapa           | Validação recomendada                                                |
| --------------- | -------------------------------------------------------------------- |
| `pre-commit`    | Ficheiros obrigatórios existem (`dfd`, `threats.yaml`)               |
| `build`         | Linting dos modelos (`yaml`, `mermaid`), parsing de `mitigations.md` |
| `security test` | Ligação threat → controlo existe (ou tem justificação)               |
| `release`       | Última revisão foi realizada + ameaças críticas têm planos definidos |

---

## ✅ Checklist CI/CD de conformidade mínima {#-checklist-cicd-de-conformidade-mínima}

| Item                                                                | Verificado |
| ------------------------------------------------------------------- | ---------- |
| Estrutura `/threat-model/` presente no repositório                  | ☑️         |
| Ficheiros principais existem (`dfd`, `threats.yaml`, `mitigations`) | ☑️         |
| Ficheiro `mitigations.md` ou `yaml` tem estado definido por threat  | ☑️         |
| `decisions.md` documenta riscos aceites com data + justificação     | ☑️         |
| Commits ou issues referenciam ameaças (`THREAT-001`, etc.)          | ☑️         |
| Modelo revisto dentro da cadência da Política 08 e ≤ 30 dias após a última alteração arquitectural | ☑️         |

---

## 📂 Estrutura sugerida do modelo {#-estrutura-sugerida-do-modelo}

```
📁 threat-model/
📌 README.md              # âmbito e método
📌 dfd.drawio             # Diagrama técnico ou .mmd (Mermaid)
📌 threats.yaml           # Lista de ameaças (id, descrição, severidade, requisito associado)
📌 mitigations.md         # Tabela com status (mitigado, em curso, aceite)
📌 decisions.md           # Justificações de risco aceite
📌 threat-model.yml       # Metadados: última revisão, revisores, etc.
```

---

## 🛠️ Exemplos práticos e validações automatizadas {#️-exemplos-práticos-e-validações-automatizadas}

### Linting de artefactos: {#linting-de-artefactos}

```yaml
- name: Verificar syntax YAML
  run: yamllint threat-model/threats.yaml
```

### Validação de referências cruzadas: {#validação-de-referências-cruzadas}

```bash
grep -oE 'THREAT-[0-9]{3}' threat-model/mitigations.md | sort -u \
  | while read threat_id; do
    git log --oneline | grep "$threat_id" || echo "❌ Threat $threat_id sem commit associado"
  done
```

### Verificar última revisão: {#verificar-última-revisão}

```bash
# Datas em formato ISO (AAAA-MM-DD), que se comparam como texto.
REVIEWED=$(yq '.last_reviewed' threat-model/threat-model.yml)
TRIGGER=$(yq '.last_trigger' threat-model/threat-model.yml)   # último trigger de mudança (THR-006)
LIMITE=$(date -d '30 days ago' +%F)
# Falha se o último trigger tem mais de 30 dias e o modelo não foi revisto depois dele.
if [[ "$REVIEWED" < "$TRIGGER" && "$TRIGGER" < "$LIMITE" ]]; then
  echo "❌ Threat model não revisto nos 30 dias após o último trigger"; exit 1;
fi
```

---

## 🔄 Integração com IriusRisk {#-integração-com-iriusrisk}

### 🧠 O que IriusRisk pode fazer automaticamente: {#-o-que-iriusrisk-pode-fazer-automaticamente}

| Capacidade                              | Detalhe                                               |
| --------------------------------------- | ----------------------------------------------------- |
| Derivar ameaças com base em componentes | Templates modelam ameaças por tipo (ex: JWT, API, S3) |
| Gerar requisitos e controlos            | Automático, com criticidade e estado                  |
| Exportar dados via API                  | JSON/YAML para integração com CI/CD                   |
| Criar tickets em Jira / ADO             | Integração com fluxos de backlog                      |

### 🧲 O que ainda precisa ser verificado no CI/CD: {#-o-que-ainda-precisa-ser-verificado-no-cicd}

| Validação necessária                         | Como fazer                                                 |
| -------------------------------------------- | ---------------------------------------------------------- |
| As ameaças exportadas têm controlo aplicado? | Scripts cruzam IDs com código, PRs ou testes               |
| As justificativas estão documentadas?        | `decisions.md` extraído do IriusRisk ou mantido localmente |
| A revisão foi recente?                       | Verificar metadados ou sincronização com API               |

---

## ⚠️ Comportamento esperado da pipeline {#️-comportamento-esperado-da-pipeline}

| Tipo de falha                                 | Reação recomendada da pipeline    |
| --------------------------------------------- | --------------------------------- |
| Modelo inexistente                            | ❌ Falha crítica                   |
| Modelo desatualizado (> 30 dias após alteração arquitectural, ou fora da cadência da Política 08) | ⚠️ Alerta + bloqueio condicional  |
| Threats não mitigadas nem justificadas        | ⚠️ Aviso + requer issue/documento |
| Linting falha (YAML, Mermaid inválido)        | ❌ Build falha                     |
| Nenhuma ligação entre threat e código/backlog | ⚠️ Alerta para revisão manual     |

---

## ✅ Boas práticas {#-boas-práticas}

- Tratar o threat modeling, em L2 e L3, como **artefacto obrigatório e verificável**;
- Garantir rastreabilidade entre ameaça, controlo, requisito e backlog;
- Automatizar validações de frescura e cobertura na pipeline;
- Integrar resultados com ferramentas de gestão de risco (ex: IriusRisk);
- Incluir referência a ameaças em commits, issues e PRs relevantes.

---

## 🛍️ Considerações finais {#️-considerações-finais}

O objetivo do CI/CD não é apenas **detetar a presença do modelo**, mas **confirmar o seu impacto real no projeto**.
Este impacto manifesta-se em:

- Decisões documentadas;
- Mitigações implementadas;
- Requisitos derivados;
- Riscos aceites com responsabilidade.

> Esta abordagem reforça a rastreabilidade e dá evidência concreta do cumprimento de *Security by Design* com Threat Modeling.
