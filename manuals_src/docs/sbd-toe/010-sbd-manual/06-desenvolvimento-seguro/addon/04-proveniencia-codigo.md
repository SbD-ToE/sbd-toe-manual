---
id: proveniencia-codigo
title: Origem e Proveniência do Código
description: Tratamento do código como artefacto de proveniência controlada no desenvolvimento seguro
---

# Origem e Proveniência do Código

O desenvolvimento seguro partiu durante muito tempo do pressuposto implícito de que o código era escrito sobretudo pela própria equipa, de forma deliberada e compreendida. Uma base de código típica resulta hoje da combinação de código escrito localmente, código reutilizado entre projetos, exemplos adaptados, transformações automáticas e sugestões de ferramentas de apoio, e por isso tem proveniência múltipla, mesmo quando reside num único repositório.

---

## Porque a proveniência importa {#porque-a-proveniência-importa}

A proveniência do código é uma questão de risco. Sem compreensão clara da origem e do contexto de um fragmento de código, surgem riscos como:
- uso inadvertido de padrões inseguros;
- introdução de dependências implícitas;
- incompatibilidades com decisões arquiteturais;
- conflitos com requisitos de segurança existentes;
- riscos legais ou de licenciamento.

Tratar código sem proveniência conhecida como “normal” equivale a aceitar uma dependência externa sem análise, o que o SbD-ToE rejeita.

---

## Código interno como supply chain interno {#código-interno-como-supply-chain-interno}

O código produzido internamente deve ser tratado como parte da supply chain interna. Tal como uma dependência externa, tem origem, contexto, histórico e risco associado; muda o perímetro de controlo, e a necessidade de validação mantém-se.

Esta perspetiva é coerente com o Capítulo 05 - Dependências e Supply Chain, sem duplicar os seus mecanismos.

---

## Proveniência não é autoria {#proveniência-não-é-autoria}

A **autoria** diz quem escreveu o código; a **proveniência** diz em que contexto surgiu, com que pressupostos e com que grau de compreensão. Um fragmento de código pode estar corretamente escrito e funcionar, e ainda assim ser inadequado ao contexto em que é incorporado. Por isso, o desenvolvimento seguro verifica a adequação ao contexto, além da correção sintática.

---

## Implicações práticas no desenvolvimento {#implicações-práticas-no-desenvolvimento}

Assumir a proveniência implica que:
- o código incorporado deve ser compreendido, além de testado;
- as decisões de incorporação devem ser explícitas;
- as exceções devem ser registadas quando o entendimento é parcial;
- a revisão humana funciona como mecanismo de governação, além de controlo de qualidade.

Estas implicações refletem-se nas regras de validação, nos gates do lifecycle e na evidência exigida para aceitação.

---

## Encerramento {#encerramento}

Quando o código é tratado como artefacto de proveniência controlada, a segurança do desenvolvimento assenta em processos verificáveis, independentemente da “qualidade média” das contribuições. O modelo continua aplicável quando o desenvolvimento é rápido, distribuído e assistido por ferramentas.

---
