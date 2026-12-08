---
id: riscos-processo-threat-modeling
title: Riscos de Processo no Threat Modeling
description: Identificação e tratamento dos riscos inerentes ao processo de Threat Modeling, independentemente do método utilizado
tags: [threat-modeling, risco-processo, decisao, validacao]
---

# Riscos de Processo no Threat Modeling

O Threat Modeling é um **processo de decisão estruturada** que visa identificar, analisar e priorizar ameaças relevantes para um sistema concreto, num determinado contexto.

Como qualquer processo decisional complexo, está sujeito a **riscos próprios**, independentes:
- do método utilizado (STRIDE, PASTA, LINDDUN, etc.),
- das ferramentas de apoio,
- da experiência individual dos participantes.

A não identificação explícita destes riscos compromete a fiabilidade do modelo de ameaças produzido.

---

## 1. Omissão estrutural de ameaças {#1-omissão-estrutural-de-ameaças}

Nem todas as ameaças relevantes são necessariamente identificadas durante uma sessão de Threat Modeling.

As omissões podem resultar de:
- limitações do método adotado;
- foco excessivo em componentes visíveis;
- desconhecimento de domínios adjacentes;
- reutilização acrítica de modelos anteriores.

A ausência de uma ameaça num modelo **não constitui evidência da sua inexistência**.

**Relaciona.** Viola `THR-003`; materializa `MT-039`.

---

## 2. Enviesamento de perspetiva {#2-enviesamento-de-perspetiva}

O Threat Modeling reflete inevitavelmente as perspetivas, experiências e pressupostos dos participantes.

Riscos comuns incluem:
- subvalorização de ameaças fora do domínio técnico imediato;
- normalização de riscos conhecidos (“sempre foi assim”);
- sobrevalorização de cenários improváveis em detrimento de falhas sistémicas.

Este enviesamento deve ser assumido como **risco inerente**, não como falha excecional.

**Relaciona.** Sem requisito ligável no catálogo actual; materializa `MT-043`.

---

## 3. Confusão entre análise intermédia e decisão formal {#3-confusão-entre-análise-intermédia-e-decisão-formal}

Durante o processo são produzidos múltiplos artefactos intermédios:
- listas de ameaças potenciais;
- notas de sessão;
- diagramas exploratórios;
- hipóteses de ataque.

Estes artefactos **não constituem, por si só**, um modelo de ameaças aprovado.

A ausência de distinção clara entre:
- material de apoio,
- e decisão validada,

introduz ambiguidade e fragiliza a governação do risco.

**Relaciona.** Viola `THR-004`; sem ameaça ligável no catálogo actual.

---

## 4. Dependência acrítica de modelos prévios {#4-dependência-acrítica-de-modelos-prévios}

A reutilização de modelos anteriores é prática comum e legítima, mas introduz riscos quando:
- o contexto mudou;
- a arquitetura evoluiu;
- novas dependências foram introduzidas;
- o perfil de risco foi alterado.

Modelos herdados devem ser tratados como **hipóteses de partida**, nunca como verdade validada.

**Relaciona.** Viola `THR-006`; materializa `MT-049`.

---

## 5. Uso não controlado de informação sensível {#5-uso-não-controlado-de-informação-sensível}

O processo de Threat Modeling envolve frequentemente:
- diagramas arquiteturais detalhados;
- fluxos de dados sensíveis;
- decisões de mitigação críticas.

Estes artefactos constituem **ativos de alto valor**, sujeitos a requisitos de confidencialidade, controlo de acesso e retenção.

**Relaciona.** Sem requisito nem ameaça ligáveis no catálogo actual.

---

## 6. Resultados plausíveis mas incorretos {#6-resultados-plausíveis-mas-incorretos}

Um modelo de ameaças pode parecer coerente, completo e tecnicamente bem articulado e, ainda assim, estar incorreto ou incompleto. Por isso, a plausibilidade de um modelo não dispensa a validação, a revisão e a evidência.

**Relaciona.** Viola `THR-007`; materializa `MT-045`.

### 6.1 Quando o modelo é feito com ajuda de IA {#61-quando-o-modelo-é-feito-com-ajuda-de-ia}

Um assistente de IA ajuda a percorrer categorias de ameaças, a sugerir casos de abuso e a redigir o artefacto, e é um instrumento normal do exercício. O risco é o deste ponto, mais acentuado: o assistente produz depressa uma lista coerente e completa na aparência, mas que não conhece o sistema, os fluxos reais nem as decisões já tomadas. Por isso:
- a ajuda declara-se no artefacto, com a ferramenta e as fontes usadas, como qualquer outra fonte do modelo;
- os fluxos, as fronteiras e as assunções são confirmados por quem conhece o sistema, antes da revisão;
- uma ameaça só entra no modelo quando está ligada a um elemento ou a um fluxo real do diagrama; as ameaças genéricas sem essa ligação ficam como material de apoio;
- a ferramenta usada está na lista aprovada, porque os diagramas e as decisões de mitigação são informação sensível (ponto 5; [Política 16 §9](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#9-proibição-de-envio-de-informação-confidencial)).

---

## 7. Implicações para o SbD-ToE {#7-implicações-para-o-sbd-toe}

O SbD-ToE trata o Threat Modeling como um processo falível, cujos riscos de processo se tratam de forma sistemática, com validação humana, decisão explícita e evidência verificável.

Os controlos associados a estas exigências são definidos no ficheiro de validação e evidência deste capítulo.
