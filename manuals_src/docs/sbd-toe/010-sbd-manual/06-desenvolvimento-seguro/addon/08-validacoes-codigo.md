---
id: validacoes-codigo
title: Validações de Segurança no Código
sidebar_position: 8
description: Técnicas e ferramentas para garantir a presença de controlos de segurança diretamente no código-fonte
tags: [validação, código, segurança, automação, integração contínua]
---


# Validações de Segurança no Código

> 💡 Nota prática:  
> As ferramentas de SAST permitem executar validações de segurança diretamente no código, durante o desenvolvimento, nos PRs ou em pipelines CI/CD. Estas validações complementam a revisão humana e devem ser configuradas com critérios mínimos obrigatórios por projeto. A sua eficácia depende da integração com as práticas de revisão, o onboarding técnico e o controlo de exceções.

---

## 📌 Objetivos {#-objetivos}

- Identificar vulnerabilidades no código-fonte antes da entrega.
- Automatizar verificações repetitivas e detetar falhas triviais de forma consistente.
- Suportar o processo de revisão com critérios objetivos e rastreáveis.
- Aumentar a maturidade da equipa na deteção e resposta a problemas de segurança.

---

## 👥 Quem deve aplicar {#-quem-deve-aplicar}

- **Developers**: ao escrever e validar código localmente.
- **Revisores técnicos**: ao aprovar código e releases.
- **Equipa de segurança**: ao definir regras, métricas e severidade.

---

## ⏱️ Quando aplicar {#️-quando-aplicar}

- Durante o desenvolvimento (localmente ou via IDE)
- Ao submeter um pull request
- Antes de cada release (via CI/CD)
- Em auditorias internas ou entregas certificadas

---

## 🧱 Requisitos obrigatórios {#-requisitos-obrigatórios}

1. **Validações automáticas obrigatórias com ferramentas SAST**
   - Devem executar em cada PR ou commit.
   - O resultado deve ser visível e rastreável.

2. **Bloqueio por falhas críticas ou não justificadas**
   - CWE de alta severidade devem impedir merge sem exceção aprovada.

3. **Integração com templates de PR**
   - Indicar se validação foi executada, qual ferramenta usada, e se existem findings pendentes.

4. **Definição de critérios mínimos por severidade**
   - Ex: rejeitar código com findings "High", permitir "Low" com anotação.

5. **Rastreabilidade de findings corrigidos, aceites ou justificados**
   - Findings devem ter justificação ou estado claro (aceite, falso positivo, mitigado).

---

## ✅ Como validar {#-como-validar}

- Relatórios gerados automaticamente no CI/CD ou nos PRs.
- Checklists de revisão com referência a findings e sua resolução.
- Marcação explícita em ficheiros afetados ou comentários no PR.
- Links para evidência do scan (ex.: output da ferramenta, relatório ou painel do scanner).

---

## 🧾 Como evidenciar {#-como-evidenciar}

- Logs arquivados das ferramentas de SAST/SCA.
- Anotação no PR com findings + resolução.
- Relatório por release com métricas de findings críticos resolvidos vs. justificados.
- Scripts de verificação usados nos pipelines versionados.

---

## 🔄 Ligação a outras práticas {#-ligação-a-outras-práticas}

| Tema                                | Ficheiro associado               |
|-------------------------------------|----------------------------------|
| Linters e validações locais         | `addon/02-linters-validacoes.md` |
| Justificação de exceções            | `addon/05-excecoes-e-justificacoes.md` |
| Rastreabilidade e evidência         | `addon/09-anotacoes-evidencia.md` |
| Guidelines de equipa                | `addon/07-guidelines-equipa.md` |

---

> 📌 A validação automatizada do código é uma etapa obrigatória do SDLC, com critérios claros, evidência objetiva e integração com os processos de revisão.
