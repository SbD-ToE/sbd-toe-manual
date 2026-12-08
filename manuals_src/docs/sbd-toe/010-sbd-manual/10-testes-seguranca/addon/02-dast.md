---
id: dast
title: Validação Dinâmica de Aplicações (DAST)
description: Testes dinâmicos em runtime para deteção de vulnerabilidades através da simulação de interações externas.
tags: [dast, testes dinâmicos, runtime, segurança]
sidebar_position: 3
---


# Testes Dinâmicos de Segurança (DAST)

## Objetivo {#-objetivo}

Detetar vulnerabilidades em aplicações durante a sua execução, simulando o comportamento de um utilizador ou atacante, com o objetivo de:

- Identificar falhas que não são visíveis no código (ex: injeções, bypass de autenticação);
- Validar a configuração real do ambiente (ex: headers, permissões, exposição de serviços);
- Testar fluxos e interações completas com a aplicação em funcionamento;
- Complementar os testes estáticos (SAST) com visibilidade runtime.

O DAST testa o que só se revela com a aplicação em funcionamento real.

---

## 🔍 O que é DAST {#-o-que-é-dast}

DAST (Dynamic Application Security Testing) consiste em executar testes automáticos de segurança sobre uma aplicação em funcionamento (geralmente em staging ou ambientes controlados), simulando comportamentos externos maliciosos ou errados.

Pode incluir:

- Ataques de injeção (SQLi, XSS, command injection);
- Manipulação de sessões, cookies e autenticação;
- Exploração de endpoints ou APIs públicas;
- Verificação de headers de segurança (ex: CSP, HSTS, CORS);
- Testes a workflows multi-etapa.

O DAST exige um ambiente executável e autenticação configurada para simular utilizadores reais.

---

## ⚙️ Como aplicar {#️-como-aplicar}

1. Preparar um ambiente isolado de staging ou pré-produção, com dados controlados;
2. Selecionar um scanner DAST adequado ao tipo de aplicação (web, API, mobile);
3. Configurar a autenticação, o âmbito e o crawling;
4. Executar scans regulares por versão ou por release;
5. Rever os findings manualmente antes de acionar ações de correção;
6. Integrar os resultados no backlog, com rastreabilidade por artefacto ou release.

É recomendado definir perfis de scan distintos por tipo de aplicação (ex: portal vs API REST).

---

## ✅ Boas práticas {#-boas-práticas}

- Automatizar execução de DAST no pipeline, mas fora da linha crítica (ex: ambiente de validação);
- Usar dados fictícios ou mascarados;
- Evitar testes destrutivos em ambientes partilhados;
- Configurar tempos de espera, autenticação multi-utilizador e fallback de sessão;
- Rever os âmbitos de scan após mudanças de arquitetura ou rotas;
- Incluir APIs e pontos de integração externos.

---

## 📎 Referências cruzadas {#-referências-cruzadas}

| Documento                       | Relevância estratégica                     |
|--------------------------------|--------------------------------------------|
| Capítulo 02 - Requisitos       | Valida `EX-REQ-208`, `EX-REQ-310`, `EX-REQ-405`     |
| Capítulo 07 - CI/CD Seguro     | Integração com pipelines paralelos         |
| `04-fuzzing.md`                | Complementa validação dinâmica com aleatoriedade |
| `06-cobertura-e-priorizacao.md`| Define criticidade de endpoints a testar   |
| `08-gestao-findings.md`        | Gestão dos resultados e follow-up          |
| `09-feedback-equipa.md`        | Envolvimento das equipas de QA e DevOps    |

*Identificadores ilustrativos (`EX-…`); não correspondem ao Catálogo de Requisitos do Cap. 02.*
