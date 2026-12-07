---
id: matriz-controlos-por-risco
title: Controlos Mínimos por Nível de Risco
sidebar_position: 5
tags: [tipo:matriz, risco, controlos, proporcionalidade]
---

<!--template: sbdtoe-core -->

# Controlos Mínimos por Nível de Risco

O nível de risco da aplicação (L1–L3), determinado neste capítulo, fixa o patamar mínimo de controlos de segurança. Esse patamar está nos catálogos de requisitos: cada requisito tem a sua obrigatoriedade em L1, L2 e L3, na [lista de requisitos base](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base) do Capítulo 02 e nos catálogos de cada capítulo técnico. O [mapeamento de catálogos](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#mapeamento-de-catalogos) indica, por domínio técnico, o prefixo e o capítulo de cada catálogo.

Os requisitos marcados como obrigatórios num nível são mínimos exigíveis, e não um limite máximo de aplicação. Esta página explica como esse patamar se lê em conjunto com os atributos do risco e quando deve ser reforçado.

---

## 🧠 Enquadramento normativo {#-enquadramento-normativo}

No *Security by Design – Theory of Everything (SbD-ToE)*, o nível de risco da aplicação determina **o grau mínimo de rigor** esperado na aplicação de controlos de segurança.

Contudo:

- o nível **L1–L3** resulta de uma **projeção simplificada** do risco (modelo E/D/I);
- os **atributos do risco** (detetabilidade, evidenciabilidade, reprodutibilidade, delegação, impacto real) podem exigir **reforços adicionais**;
- a ausência de evidência adequada **invalida a aplicação efetiva do controlo**, mesmo que este esteja “previsto”.

Esta matriz deve, por isso, ser aplicada **em conjunto** com:
- o modelo de classificação de risco;
- os critérios de aceitação;
- a análise de risco residual;
- e o ciclo de vida do risco.

---

## 🛠️ Controlos por nível de risco {#️-matriz-de-controlos-por-nível-de-risco}

Os controlos exigidos em cada nível não se repetem aqui numa tabela própria, para não divergirem dos catálogos. Para saber o que uma aplicação de um dado nível tem de cumprir num domínio, consulta-se o catálogo desse domínio (pelo [mapeamento de catálogos](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#mapeamento-de-catalogos)) e lê-se a coluna do nível: «✔» é obrigatório, «rec.» é recomendado e «-» não se exige nesse nível. Os pisos regulatórios, quando um regulamento se aplica, sobem esse mínimo.

---

## ⚠️ Regra de reforço obrigatório de controlos {#️-regra-de-reforço-obrigatório-de-controlos}

> ⚠️ **Nota normativa essencial**

Sempre que os **atributos do risco** indiquem:
- baixa detetabilidade;
- baixa evidenciabilidade;
- comportamento não determinístico;
- elevada delegação ou execução automática com impacto real  
  (incluindo automação avançada ou apoio à decisão),

devem ser aplicados **controlos equivalentes ao nível imediatamente superior**,  
**independentemente** da classificação L1–L3 inicialmente atribuída.

Esta regra aplica-se a qualquer tecnologia ou prática de desenvolvimento e **não depende da presença explícita de IA**.

A execução automática com impacto real não desencadeia o reforço quando a aplicação declarou apetite AP2 ou AP3 com a preparação exigida ([anexo de automatismos, «Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-preparacao)): essa preparação (verificação independente, critérios pré-aprovados, raio de dano limitado, observação contínua, *kill-switch*) é o controlo que o reforço pediria. Se a preparação falha, a aplicação volta a AP1 e a regra aplica-se. Os níveis não mudam, e os outros atributos continuam a desencadear o reforço.

---

## 🔄 Aplicação {#-atualização-e-manutenção-da-matriz}

A leitura dos catálogos por nível não dispensa a análise contextual, a produção de evidência nem o registo formal das decisões tomadas.

---

## 🔗 Ligações úteis {#-ligações-úteis}

- [Capítulo 01 – Classificação da Criticidade Aplicacional](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)
- [Modelo de Classificação por Eixos (E/D/I)](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/modelo-classificacao-eixos)
- [Critérios para Aceitação de Risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco)
- [Análise de Risco Residual](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/risco-residual)
