---
id: index
title: Theory of Everything
description: A filosofia que fundamenta o SbD-ToE
sidebar_label: 🧠 Introdução
sidebar_position: 1
---

# 🌍 Theory of Everything

O SbD-ToE baseia-se numa **filosofia integrada** de segurança. Este capítulo explica o "porquê" e o "como" dessa integração.

## 🎯 O Essencial

### A Metáfora
Tal como a física procura uma formulação unificadora, o SbD-ToE procura integrar referenciais de segurança (organizacionais e técnicos) num quadro único e coerente.

**Não simplifica indevidas.** Define **estrutura de integração** e aplicação concreta.

---

## 📚 Filosofia: Top-Down & Bottom-Up

### 🧭 Top-Down: Normativos e Modelos
Modelos de maturidade (SAMM, BSIMM, DSOMM), normas (ISO/IEC 27001/27034, CIS), regulações (NIS2, DORA, GDPR).

**Definem:** O que fazer? Quando? A que nível?

### 🧩 Bottom-Up: Ameaças e Realidade
Taxonomias (MITRE ATT&CK, CAPEC, CWE), incidentes reais, experiência operacional.

**Definem:** Para quê? Qual a relevância? Qual a prioridade?

### 🔗 Integração
O SbD-ToE **liga ambas as perspetivas**:
- Normativos dão **estrutura e proporcionalidade**
- Ameaças dão **realismo e priorização**
- Engenharia dá **prática e execução**

---

## 🏗️ Princípios Fundadores

### 1. Proporcionalidade ao Risco
Nem todas as aplicações justificam o mesmo esforço.

- **L1** — Baixo risco (protótipos, sistemas internos)
- **L2** — Risco moderado (maioria em produção)
- **L3** — Crítico (dados sensíveis, infraestrutura crítica)

### 2. Responsabilidade Partilhada
Segurança não é isolada. Toda a organização tem papel:

Developer → Arquiteto → Tester → DevOps → CISO → Gestão

### 3. Modularidade
Cada capítulo (01–14) é **independente**. Não precisa implementar tudo de uma vez.

### 4. Prescrição com Flexibilidade
É **prescritivo** (diz claramente o que fazer), mas **flexível** (permite adaptações).

### 5. Rastreabilidade
Cada prática é rastreável até:
- **Normas** — NIS2, DORA, GDPR, ISO 27001, etc.
- **Ameaças** — MITRE ATT&CK, CWE, incidentes conhecidos
- **Capítulos** — Implementação prática

---

## 📚 Alinhamento Normativo

O SbD-ToE está alinhado com:

- **NIS2** — Cibersegurança de infraestruturas críticas
- **DORA** — Resiliência digital de instituições financeiras
- **GDPR** — Proteção de dados pessoais
- **CRA** — Cyber Resilience Act
- **ISO/IEC 27001/27034** — Segurança de informação
- **CIS Controls** — Controlos de segurança
- **ENISA** — Recomendações europeias

👉 Detalhes em [Cross-check Normativo](/docs/sbd-toe/cross-check-normativo/intro)

---

## 🚀 A Prática

### Obrigações Mínimas Transversais
Todas as aplicações, **independentemente do nível**, devem cumprir:

✅ Classificação de criticidade  
✅ Requisitos mínimos de segurança  
✅ Gestão de dependências críticas  
✅ Coding guidelines básicas  
✅ CI/CD com verificações mínimas  
✅ Logging essencial e monitorização  
✅ Formação inicial em segurança  
✅ Cláusulas mínimas de segurança em fornecedores  

Este **baseline** garante que mesmo o software menos crítico não fica desprotegido.

---

## 🔗 Como Usar Esta Filosofia

### Sou novo no SbD-ToE
Leia esta página (você está aqui), depois vá a:
- [Cap. 00 — Fundamentos](/docs/sbd-toe/cap00-fundamentos) — Como usar o manual
- [Manual Técnico](/docs/sbd-toe/sbd-manual/index) — Implementação prática

### Quero implementar
- [Cap. 00 — Fundamentos](/docs/sbd-toe/cap00-fundamentos) — Estrutura e roles
- [Manual Técnico](/docs/sbd-toe/sbd-manual/index) — Capítulos 01–14

### Estou numa auditoria
- [Cap. 00 — Prefácio](/docs/sbd-toe/cap00-fundamentos/prefacio) — Alinhamento normativo
- [Cross-check Normativo](/docs/sbd-toe/cross-check-normativo/intro) — Matriz regulatória

---

## 📖 Estrutura Completa

```
Filosofia (você está aqui)
    ↓
Cap. 00 — Fundamentos (estrutura, roles, como usar)
    ↓
Cap. 01–14 — Manual Técnico (implementação)
    ↓
Cross-check Normativo (compliance)
```

---

**O ToE é a filosofia que fundamenta o manual. Para estrutura, papéis e aplicação prática, consulte [Cap. 00 — Fundamentos](/docs/sbd-toe/cap00-fundamentos).**
