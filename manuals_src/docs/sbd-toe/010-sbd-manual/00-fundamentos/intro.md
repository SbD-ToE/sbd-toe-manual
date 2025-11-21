---
id: sbd-manual-fundamentos-intro
title: Fundamentos do Manual Técnico
sidebar_label: 📖 Introdução
description: Estrutura, papéis e obrigações mínimas que fundamentam a aplicação prática do SbD-ToE no manual técnico
tags: [fundamentos, introducao, manual, estrutura, roles, baseline]
sidebar_position: 0
---

# Fundamentos do Manual Técnico — Cap. 00

Este capítulo é o alicerce prático do manual SbD-ToE.  
Enquanto o **Cap. 00 — Fundamentos** (fora do manual técnico) establece a filosofia, origem e princípios, este capítulo detalha como o manual técnico está estruturado, quem intervém na sua aplicação prática e qual o conjunto mínimo de obrigações que nunca pode ser negligenciado.

---

## 🎯 O que cobre este capítulo

### 1. **Papéis e Responsabilidades** 
Identifica os 13 roles organizacionais que intervêm na implementação do SbD-ToE:
- Equipas técnicas (Developers, QA, DevOps, AppSec, Arquitetos)
- Gestão e Governação (CISO, GRC, Product Owner, Scrum Master)
- Papéis de Advocacy (Security Champion)
- Validação externa (Fornecedores, Auditores)

Cada role tem responsabilidades explícitas mapeadas aos 14 capítulos técnicos e alinhadas com NIS2, DORA e outros regulamentos.

### 2. **Obrigações Mínimas Transversais**
Define o "piso mínimo comum" — o conjunto de práticas que **nenhuma aplicação pode deixar de cumprir**, independentemente da sua criticidade.

Este baseline garante:
- ✅ Consistência organizacional
- ✅ Simplicidade regulatória
- ✅ Prevenção de riscos triviais
- ✅ Auditabilidade transversal

### 3. **Estrutura e Aplicabilidade do Manual**
Explica como os 14 capítulos técnicos estão organizados e como interagem com os papéis definidos.

---

## 📊 Estrutura do Manual Técnico

Os **14 capítulos técnicos** agrupam-se em **4 temas** naturais:

### 🏗️ **Grupo 1: Fundamentos & Arquitetura** (Caps. 01–04)
- Cap. 01: Classificação de Aplicações
- Cap. 02: Requisitos de Segurança
- Cap. 03: Threat Modeling
- Cap. 04: Arquitetura Segura

*Foco*: Decisões de design, nível de risco, padrões arquiteturais.

### 🔧 **Grupo 2: Construção & Dependências** (Caps. 05–07)
- Cap. 05: Controlo de Dependências (SBOM, SCA)
- Cap. 06: Desenvolvimento Seguro
- Cap. 07: CI/CD Seguro

*Foco*: Código, build, pipelines, automação.

### 🚀 **Grupo 3: Infraestrutura & Deploy** (Caps. 08–11)
- Cap. 08: Infrastructure as Code (IaC)
- Cap. 09: Containers e Imagens
- Cap. 10: Testes de Segurança
- Cap. 11: Deploy Seguro

*Foco*: Infraestrutura, runtime, validação pré-produção.

### 📡 **Grupo 4: Operação & Governação** (Caps. 12–14)
- Cap. 12: Monitorização e Operações
- Cap. 13: Formação e Onboarding
- Cap. 14: Governança e Contratação

*Foco*: Vida após deploy, evolução, compliance.

---

## 🎭 Quem Intervém

Cada capítulo técnico define **responsabilidades específicas por papel**.  
Um mesmo role pode ter papéis em múltiplos capítulos, mas com nuances distintas:

- Um **Developer** intervém em (06) e (10), com focos diferentes
- Um **DevOps** intervém em (05), (07), (08), (09), com intensidade crescente
- Um **CISO** intervém em (01), (13), (14) como validador/diretor

Este alinhamento garante que cada capítulo sabe:
1. Quem é responsável pela implementação
2. Quem valida ou audita
3. Qual o overhead organizacional

---

## 🛡️ Baseline Obrigatório

Antes de qualquer discussão sobre níveis (L1, L2, L3), existe um conjunto de obrigações **que nenhuma aplicação pode negligenciar**:

1. **Classificação** — Definir nível de risco antes de iniciar desenvolvimento (Cap. 01)
2. **Requisitos** — Estabelecer mínimos de segurança explícitos (Cap. 02)
3. **Dependências** — Manter inventário atualizado (Cap. 05)
4. **Coding** — Aplicar guidelines básicas e validação automática (Cap. 06)
5. **Pipeline** — Executar verificações mínimas em CI/CD (Cap. 07)
6. **Logging** — Registar eventos essenciais (Cap. 12)
7. **Formação** — Capacitar equipa em segurança (Cap. 13)
8. **Contratos** — Cláusulas de segurança mínimas em fornecedores (Cap. 14)

Este **baseline é transversal e não negociável**.  
A proporcionalidade L1–L3 define a intensidade, mas este núcleo é sempre obrigatório.

---

## 🔗 Relação com Cap. 00 (Fora do Manual)

```
┌─────────────────────────────────────────┐
│  Cap. 00 — Fundamentos (FORA)           │
│  Filosofia, origem, princípios, ToE     │
│  (Público e executivos)                 │
└──────────────────┬──────────────────────┘
                   │ "Como aplicar?"
                   ▼
┌─────────────────────────────────────────┐
│  Cap. 00 — Fundamentos (DENTRO manual)  │
│  Estrutura, roles, obrigações, baseline │
│  (Equipas técnicas e gestores)          │
└──────────────────┬──────────────────────┘
                   │ "Quem faz o quê?"
                   ▼
┌─────────────────────────────────────────┐
│  Caps. 01–14 — Manual Técnico           │
│  Implementação prática de segurança     │
│  (Developers, DevOps, QA, etc.)         │
└─────────────────────────────────────────┘
```

---

## 📚 Próximas Secções deste Capítulo

1. **[Papéis e Responsabilidades](./roles-responsabilidades.md)** — Os 13 roles e como se distribuem pelos 14 capítulos
2. **[Obrigações Mínimas](./obrigacoes-minimas.md)** — O baseline obrigatório e o seu racional
3. **[Aplicação Prática por Ciclo de Vida](./aplicacao-lifecycle.md)** — User Stories mapeadas a fases do desenvolvimento

---

## 🎯 Como Usar Este Capítulo

**Se és um Developer, QA ou DevOps:**  
→ Lê [Papéis e Responsabilidades](./roles-responsabilidades.md) para entender o teu papel + [Obrigações Mínimas](./obrigacoes-minimas.md) para garantir que cumpres o baseline.

**Se és um Gestor, CISO ou Product Owner:**  
→ Lê [Obrigações Mínimas](./obrigacoes-minimas.md) para entender o custo base + [Papéis e Responsabilidades](./roles-responsabilidades.md) para planejar alocação de recursos.

**Se és um Auditor ou Compliance Officer:**  
→ Lê [Obrigações Mínimas](./obrigacoes-minimas.md) para definir checklist transversal + [Papéis e Responsabilidades](./roles-responsabilidades.md) para validar segregação de funções.

---

## 🔍 Notas Importantes

- **Este capítulo NÃO substitui os restantes** (01–14). É um prefácio que ajuda a navegar.
- **Os papéis não são exclusivos** — Um developer pode ser também Security Champion; um DevOps pode assumir responsabilidades de GRC.
- **O baseline é transversal** — Aplica-se a todas as aplicações, em todos os contextos, independentemente de L1, L2 ou L3.

---

**Próximo passo**: Lê [Papéis e Responsabilidades](./roles-responsabilidades.md) para entender quem intervém na segurança de software.
