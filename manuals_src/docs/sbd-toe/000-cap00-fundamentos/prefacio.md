---
id: prefacio
title: Prefácio e Enquadramento Conceptual
description: Contexto, origem, princípios e alinhamento normativo do SbD-ToE
sidebar_label: 📖 Prefácio
sidebar_position: 4
---

# Prefácio e Enquadramento Conceptual

## Por que o SbD-ToE existe

A segurança de software é fragmentada. Cada organização, equipa e projeto fala linguagens diferentes:

- Alguns falam **GDPR** e **NIS2**
- Outros falam **SAMM, BSIMM e maturity models**
- Outros falam **MITRE ATT&CK, CWE e ameaças reais**
- Outros falam **SDLC e engenharia**

Ninguém integra tudo isto de forma coerente.

O **SbD-ToE** (Security by Design — Theory of Everything) é uma tentativa de unificar estes domínios num modelo prático, prescritivo e adaptado ao risco real de cada aplicação.

---

## 🧠 Filosofia: Top-Down & Bottom-Up

O SbD-ToE integra duas perspetivas:

### Top-Down: Normativos e Modelos
Modelos de maturidade (SAMM, BSIMM, DSOMM), normas (ISO/IEC 27001/27034, CIS), e regulações (NIS2, DORA, GDPR).

Definem: **O que fazer? Quando? A que nível?**

### Bottom-Up: Ameaças e Realidade
Taxonomias (MITRE ATT&CK, CAPEC, CWE), incidentes reais e experiência operacional.

Definem: **Para quê? Qual a relevância? Qual a prioridade?**

**O SbD-ToE liga ambas**, criando um quadro onde:
- Normativos dão **estrutura e proporcionalidade**
- Ameaças dão **realismo e priorização**
- Engenharia dá **prática e execução**

---

## 🏗️ Princípios Fundadores

### 1. Proporcionalidade ao Risco
Nem todas as aplicações justificam o mesmo esforço. O SbD-ToE define 3 níveis:

- **L1** — Baixo risco (protótipos, sistemas internos)
- **L2** — Risco moderado (maioria em produção)
- **L3** — Crítico (dados sensíveis, infraestrutura crítica)

Cada capítulo indica o que é obrigatório em cada nível.

### 2. Responsabilidade Partilhada
Segurança não é apenas "coisa de Security". Toda a organização tem papel:

- **Developer** — Implementar com segurança
- **Arquiteto** — Desenhar componentes seguros
- **Tester** — Validar segurança
- **DevOps** — Infraestrutura e deploy seguro
- **CISO** — Governação e compliance
- **Gestão** — Investimento e accountability

Ver [Roles & Responsabilidades](./roles-responsabilidades) para detalhe.

### 3. Modularidade
Cada capítulo (01–14) é **independente**. Pode focar-se em um ou vários conforme a necessidade.

Não precisa implementar tudo de uma vez. Pode ser progressivo e adaptado.

### 4. Prescrição com Flexibilidade
O SbD-ToE é **prescritivo** — diz claramente o que fazer. Mas também é **flexível** — permite adaptações ao contexto.

Não é um checklist genérico. É um guia prático com exemplos, templates e ferramentas.

### 5. Rastreabilidade
Cada prática é rastreável até:
- **Normas e regulações** — NIS2, DORA, GDPR, ISO 27001, etc.
- **Ameaças reais** — MITRE ATT&CK, CWE, incidentes conhecidos
- **Capítulos do manual** — links diretos para implementação

---

## 🌍 Alinhamento Normativo

O SbD-ToE está alinhado com:

- **NIS2** — Cibersegurança de infraestruturas críticas
- **DORA** — Resiliência digital de instituições financeiras
- **GDPR** — Proteção de dados pessoais
- **CRA** — Cyber Resilience Act (emergente)
- **ISO/IEC 27001/27034** — Segurança de informação
- **CIS Controls** — Controlos de segurança
- **ENISA** — Recomendações de segurança

Ver [Cross-check Normativo](/docs/sbd-toe/cross-check-normativo/intro) para matriz detalhada.

---

## 📐 Estrutura: Os 4 Grupos e 14 Capítulos

O manual técnico (Cap. 01–14) está organizado em 4 grupos:

1. **Fundamentos** — Classificação, formação, governação
2. **Engenharia** — Requisitos, threat modeling, arquitetura, dependências
3. **Implementação** — Dev, CI/CD, IaC, containers, testes
4. **Operação** — Deploy, monitorização

Ver [Organização do Manual](./organizacao-manual) para detalhe.

---

## 🎯 Obrigações Mínimas Transversais

Todas as aplicações, **independentemente do nível**, devem cumprir um **baseline mínimo**:

- ✅ Classificação de criticidade (Cap. 01)
- ✅ Requisitos mínimos de segurança (Cap. 02)
- ✅ Gestão de dependências críticas (Cap. 05)
- ✅ Coding guidelines básicas (Cap. 06)
- ✅ CI/CD com verificações mínimas (Cap. 07)
- ✅ Logging essencial e monitorização (Cap. 12)
- ✅ Formação inicial em segurança (Cap. 13)
- ✅ Cláusulas mínimas de segurança em fornecedores (Cap. 14)

Este baseline garante que **mesmo o software menos crítico** não fica desprotegido.

---

## 👥 Quem Está Por Trás

O SbD-ToE resulta de:

- **Mais de uma década** de experiência em segurança operacional
- **Comunidades** de segurança (OWASP, MITRE, etc.)
- **Prática real** em organizações de vários setores
- **Evolução contínua** baseada em feedback e incidentes

O manual é **aberto** e **versionado em Git** — [contribuições bem-vindas](https://github.com/Shiftleftpt/SbD-ToE-Manual).

---

## 🔗 Próximos Passos

- **Entender a filosofia?** → Veja [Theory of Everything](/docs/sbd-toe/teory-of-everything)
- **Começar a implementar?** → Veja [Como Usar Este Manual](./como-usar)
- **Explorar os capítulos?** → Veja [Organização do Manual](./organizacao-manual)
- **Mapear responsabilidades?** → Veja [Roles & Responsabilidades](./roles-responsabilidades)

---

**Bem-vindo ao SbD-ToE. Segurança por desenho começa com compreender o todo.**
