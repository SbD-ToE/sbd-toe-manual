---
id: estrategia-testes
title: Validação Contínua de Segurança
description: Estratégias e práticas para validar continuamente a segurança de aplicações através de testes automatizados, manuais e ofensivos.
tags: [testes, segurança, validação contínua, SAST, DAST, fuzzing, pentesting, DSOMM, SAMM, SSDF, SLSA]
sidebar_position: 0
---


# Estratégia de Testes de Segurança no Ciclo de Vida

## Objetivo {#-objetivo}

Estabelecer uma estratégia integrada e proporcional para a aplicação de testes de segurança ao longo do ciclo de vida de desenvolvimento (SDLC), garantindo que:

- Os testes certos são aplicados no momento certo;
- A profundidade e frequência de testes estão alinhadas com o risco da aplicação;
- As equipas compreendem o propósito e complementaridade de cada tipo de teste;
- A estratégia pode evoluir com a maturidade da organização.

Uma estratégia eficaz evita tanto a falsa confiança (muitas ferramentas sem cobertura real) como o défice de validação (assunções não testadas).

---

## 🔍 O que é uma estratégia de testes de segurança {#-o-que-é-uma-estratégia-de-testes-de-segurança}

Uma estratégia de testes de segurança define:

- quando testar (ex: por fase do SDLC: coding, build, staging, produção);
- o que testar (ex: código-fonte, binários, APIs, fluxos de negócio);
- como testar (ex: estático, dinâmico, interativo, fuzzing, manual);
- quem é responsável por interpretar os resultados e responder;
- com que frequência (ex: contínuo, por release, por risco);
- os critérios de aceitação e os thresholds mínimos por tipo de teste.

---

## 🧬 Mapeamento SDLC → Testes {#-mapeamento-sdlc--testes}

| Fase do SDLC        | Tipos de testes recomendados                            | Objetivo principal                    |
|---------------------|----------------------------------------------------------|----------------------------------------|
| Planeamento         | Threat modeling, revisão de requisitos                  | Prevenção e cobertura                  |
| Desenvolvimento     | Linters, SAST, IAST                                     | Deteção precoce no código             |
| Build/CI            | SAST, SCA, testes de regressão, geração de SBOM         | Validação contínua                     |
| Staging/Testes      | DAST, Fuzzing, IAST, validações manuais                 | Avaliação de comportamento real        |
| Produção/Operação   | Monitorização, validações por amostragem, pentest       | Verificação pós-deploy                 |

---

## 🛠️ Como aplicar na prática {#️-como-aplicar-na-prática}

1. O risco da aplicação é classificado (L1–L3) conforme o Capítulo 01.
2. Os tipos de teste são selecionados em função do nível de risco:
   - L1: Linters + SAST + testes manuais básicos;
   - L2: Adição de DAST, regressão de segurança e PenTesting anual; IAST recomendado;
   - L3: pipeline completo com fuzzing, IAST, cobertura por tipo de API, testes diferenciais e PenTesting;
3. Os testes são integrados no pipeline, com gates, thresholds e artefactos rastreáveis.
4. A estratégia de testes é documentada no repositório ou projeto (ex: ficheiro `SECURITY-TESTS.md`).
5. A eficácia dos testes é avaliada com regularidade, com base em findings reais e incidentes.

---

## ✅ Boas práticas {#-boas-práticas}

- Aplicar testes shift-left sempre que possível (ex: SAST no PR);
- Definir critérios claros de aprovação (ex: cobertura mínima, 0 findings críticos);
- Adotar matrizes de risco vs tipo de teste para cada repositório ou produto;
- Rever periodicamente a estratégia com a equipa AppSec;
- Incluir o feedback dos testes no backlog e nos processos de melhoria contínua.

---

## 📎 Referências cruzadas {#-referências-cruzadas}

| Documento                       | Relevância estratégica                         |
|----------------------------------|------------------------------------------------|
| `01-sast.md`                     | Parte essencial do início da estratégia        |
| `02-dast.md`                     | Validação dinâmica - depende do contexto       |
| `06-cobertura-e-priorizacao.md` | Define alvos e profundidade dos testes         |
| `07-integracao-pipeline.md`     | Onde e como ligar a estratégia ao CI/CD        |
| Capítulo 01 - Classificação da Criticidade Aplicacional   | Define o nível de criticidade da aplicação     |
| Capítulo 02 - Requisitos        | Define o que deve ser testado (REQs)           |
| Capítulo 06 - Desenvolvimento   | Define práticas seguras a validar              |
| Capítulo 07 - CI/CD Seguro      | Define como os testes se integram na entrega   |
| Capítulo 12 - Monitorização     | Observação pós-deploy e validações em runtime  |
