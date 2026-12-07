---
id: inclusao-terceiros
title: Modelo de Inclusão de Terceiros e Fornecedores
description: Procedimento padronizado para onboarding seguro de terceiros, com formação mínima exigida.
tags: [terceiros, onboarding, formacao, rastreabilidade, inclusao]
---


# Inclusão de Terceiros em Programas de Formação

Este documento define uma abordagem prática e verificável para garantir que **fornecedores externos, contractors e outsourcing** estão devidamente integrados nos programas de formação em segurança, antes de obterem acesso técnico a projetos, sistemas ou dados sensíveis.

---

## 🎯 Objetivo {#-objetivo}

- **Uniformizar critérios de formação** para elementos externos com impacto técnico
- Evitar disparidades de segurança entre equipas internas e externas
- **Garantir rastreabilidade e responsabilização** em auditorias e pós-incidente
- Formalizar a formação como **pré-condição para acesso técnico**

---

## ✅ Requisitos mínimos aplicáveis {#-requisitos-mínimos-aplicáveis}

Cada terceiro (indivíduo ou organização) deve cumprir os seguintes pontos **antes de obter permissões técnicas**:

| Requisito                                                                                   | Obrigatório? |
|---------------------------------------------------------------------------------------------|--------------|
| Assinatura de termo de responsabilidade (pode ser digital)                                  | Todos os níveis |
| Atribuição formal de trilho formativo conforme função técnica                               | L2/L3 (recomendado em L1) |
| Conclusão e validação da formação (ex: quiz com nota ≥ 80%, PR validado)                    | L2/L3 (recomendado em L1) |
| Registo de formação num repositório validado (projeto, LMS, GitHub, etc.)                   | L2/L3 (recomendado em L1) |
| Sessão de integração com elemento interno (ex: AppSec, PO, Champion)                        | Recomendado |

Em L1, a atribuição e a conclusão do trilho formativo são recomendadas, proporcionais ao perfil de acesso, e o termo de responsabilidade e confidencialidade é obrigatório ([Política 33 §5.1](/sbd-toe/assets/policies/policy-contratacao-segura#51-processo-de-onboarding)).

---

## 🧩 Modalidades práticas por tipo de terceiro {#-modalidades-práticas-por-tipo-de-terceiro}

| Tipo de terceiro         | Modalidade formativa sugerida                                      | Registo esperado                        |
|--------------------------|---------------------------------------------------------------------|------------------------------------------|
| Contractor individual    | Trilho técnico + quiz online + validação de PR                     | Checkpoint no onboarding                 |
| Fornecedor com equipa    | Sessão síncrona + conteúdos partilhados (LMS, repositório interno) | Lista de presenças + evidência por user |
| Outsourcing contínuo     | Formação formal com cláusula contratual + controlo por SLA         | Contrato + logs LMS                     |

---

## 🧭 Boas práticas de implementação {#-boas-práticas-de-implementação}

- Incluir referência ao **Capítulo 13 - Formação** no processo de contratação
- Formalizar exigências via **Capítulo 14 - Governança e Contratação**
- Manter um **repositório interno de evidência de onboarding de terceiros**
- Garantir que os **Champions** ou AppSec estão envolvidos na receção de terceiros
- Prever **auditorias periódicas** de formação em fornecedores críticos

---

## 🔗 Ligações a outros documentos {#-ligações-a-outros-documentos}

| Documento                         | Relevância                                   |
|-----------------------------------|----------------------------------------------|
| [Checklist de Onboarding Técnico](/sbd-toe/sbd-manual/formacao-onboarding/addon/checklist-onboarding) | Aplicável também a terceiros com acesso técnico |
| [Trilho de Formação por Nível de Risco](/sbd-toe/sbd-manual/formacao-onboarding/addon/trilho-formativo) | Define os trilhos a aplicar por função |
| [Governança & Contratação - Capítulo 14](/sbd-toe/sbd-manual/governanca-contratacao/intro) | Formaliza exigências via cláusulas contratuais |

---

> 🔐 Garantir que terceiros estão formados **não é uma cortesia - é uma obrigação de segurança organizacional.**
>  
> A aplicação deste modelo contribui diretamente para a redução de riscos de supply chain e exposição por má prática externa.
