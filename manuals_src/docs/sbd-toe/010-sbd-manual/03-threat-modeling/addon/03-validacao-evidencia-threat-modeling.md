---
id: validacao-evidencia-threat-modeling
title: Validação e Evidência no Threat Modeling
description: Critérios de aceitação, validação humana e evidência mínima para modelos de ameaças
tags: [threat-modeling, validacao, evidencia, decisao]
---

# Validação e Evidência no Threat Modeling

Um modelo de ameaças só é operacionalmente válido quando foi validado de forma explícita, tem um responsável identificado e produz evidência verificável. Sem estes elementos, o Threat Modeling fica como atividade exploratória e não funciona como controlo de segurança.

---

## 1. Validação humana obrigatória {#1-validação-humana-obrigatória}

Todo o modelo de ameaças deve ser:
- revisto criticamente;
- aprovado por um role explícito (ex.: Tech Lead, Security Architect).

Ferramentas, métodos ou suportes analíticos **não substituem esta decisão**.

---

## 2. Critérios mínimos de aceitação {#2-critérios-mínimos-de-aceitação}

Um Threat Model é considerado aceite quando, no mínimo:

- o contexto do sistema está claramente definido;
- a arquitetura analisada está identificada e versionada;
- as principais ameaças foram identificadas e classificadas;
- cada ameaça tem uma disposição associada, com o vocabulário do `THR-004`:
  - mitigada,
  - aceite,
  - transferida,
  - ou excluída (fora de âmbito) com justificação.

---

## 3. Evidência mínima obrigatória {#3-evidência-mínima-obrigatória}

A evidência associada a um Threat Model deve incluir, no mínimo:

- diagrama(s) arquitetural(is) versionado(s);
- lista de ameaças com decisão explícita;
- ligação clara a requisitos de segurança ou mitigações;
- identificação do responsável pela validação;
- data e versão do modelo.

A evidência deve ser:
- reproduzível;
- auditável;
- preservada de acordo com as políticas da organização.

---

## 4. Distinção entre apoio e decisão {#4-distinção-entre-apoio-e-decisão}

É obrigatório distinguir explicitamente entre:
- artefactos de apoio à análise;
- o modelo de ameaças validado.

Apenas o segundo constitui base para:
- definição de requisitos;
- aceitação de risco;
- auditoria.

---

## 5. Revisão e invalidação {#5-revisão-e-invalidação}

Um modelo de ameaças deve ser revisto sempre que ocorra:

- alteração significativa da arquitetura;
- introdução de novas dependências;
- mudança relevante no fluxo de dados;
- reclassificação do nível de risco (L1–L3).

Modelos não revistos devem ser considerados **potencialmente inválidos**.

---

## 6. Integração com outros capítulos {#6-integração-com-outros-capítulos}

O Threat Modeling validado constitui:
- input direto para o Capítulo 02 - Requisitos de Segurança;
- base de justificação para decisões arquiteturais;
- evidência de aplicação proporcional ao risco definido no Capítulo 01.
