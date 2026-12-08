---
id: sast
title: Validação Estática de Código (SAST)
description: Aplicação de testes estáticos ao código-fonte para deteção precoce de vulnerabilidades e falhas de segurança.
tags: [sast, validação, segurança, código, análise estática]
sidebar_position: 2
---

# Testes Estáticos de Segurança (SAST)

## Objetivo {#-objetivo}

Detetar vulnerabilidades de segurança no código-fonte antes da execução da aplicação, através de análise estática automática, garantindo:

- Feedback precoce e contínuo para as equipas de desenvolvimento;
- Rastreabilidade entre código, findings e requisitos de segurança;
- Integração automatizada com o ciclo de desenvolvimento e CI/CD;
- Redução de risco sem impacto na produtividade.

O SAST é a base da validação shift-left, porque deteta falhas sem executar a aplicação.

---

## 🔍 O que é SAST {#-o-que-é-sast}

O SAST (Static Application Security Testing) analisa o código-fonte ou o bytecode, sem executar a aplicação, para identificar padrões perigosos, más práticas, falhas lógicas e potenciais vulnerabilidades.

Pode ser realizado por:

- Ferramentas linguísticas (linters com regras de segurança);
- Scanners genéricos (ex: ferramentas de mercado);
- Motores semânticos configuráveis (ex: com regras personalizadas).

O SAST complementa os testes dinâmicos e manuais e não substitui as validações em tempo de execução.

---

## ⚙️ Como aplicar {#️-como-aplicar}

1. Selecionar a ferramenta adequada por stack (ex: Node, Java, .NET, Python);
2. Definir regras e thresholds mínimos de aceitação (ex: falhas críticas bloqueiam o build);
3. Executar automaticamente em cada pull request e pipeline de build;
4. Emitir findings com rastreabilidade por linha de código e commit;
5. Manter uma baseline que separe os findings aceites dos novos;
6. Documentar exceções e justificar falsos positivos, com acompanhamento AppSec.

Os findings podem levar tags que os associem a requisitos (ex: `EX-REQ-205`, identificador ilustrativo que não corresponde ao Catálogo de Requisitos do Cap. 02) e a mitigações.

---

## ✅ Boas práticas {#-boas-práticas}

- Executar o SAST localmente (pré-commit) e no pipeline (CI);
- Afinar regras para reduzir falsos positivos e ruído;
- Estabelecer política clara de findings bloqueantes por severidade;
- Integrar com o backlog da equipa para triagem e gestão;
- Validar cobertura da análise (ex: ficheiros ignorados, exclusões);
- Reavaliar configurações com cada evolução tecnológica.

---

## 📎 Referências cruzadas {#-referências-cruzadas}

| Documento                       | Relação com o SAST                            |
|--------------------------------|-----------------------------------------------|
| Capítulo 02 - Requisitos       | Valida `EX-REQ-203`, `EX-REQ-205`, `EX-REQ-303`        |
| Capítulo 06 - Desenvolvimento  | Reforça práticas de secure coding             |
| Capítulo 07 - CI/CD Seguro     | Ver `07-validacoes-seguranca-integradas.md`             |
| `06-cobertura-e-priorizacao.md`| Define targets e prioridades de análise       |
| `08-gestao-findings.md`        | Garante tratamento eficaz dos resultados      |
| `09-feedback-equipa.md`        | Envolvimento das equipas na validação         |

*Identificadores ilustrativos (`EX-…`); não correspondem ao Catálogo de Requisitos do Cap. 02.*
