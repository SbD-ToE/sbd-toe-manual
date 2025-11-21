---
id: roles-responsabilidades
title: Roles & Responsabilidades
description: Os 13 roles organizacionais no SbD-ToE e suas responsabilidades no ciclo de vida
sidebar_label: 👥 Roles
sidebar_position: 5
---

# Papéis e Responsabilidades Organizacionais

A segurança de software não é uma responsabilidade isolada. É **responsabilidade partilhada** entre múltiplos roles, cada um com atividades específicas em cada fase do ciclo de vida.

Este capítulo mapeia os 13 roles do SbD-ToE e as suas responsabilidades ligadas aos 14 capítulos técnicos.

---

## 👥 Os 13 Roles do SbD-ToE

### Execução Técnica

#### 👨‍💻 **Developer** — 25 User Stories
Implementa código seguro, valida segurança, corrige vulnerabilidades.

**Capítulos principais:** 02 (Requisitos), 05 (Dependências), 06 (Dev Seguro), 10 (Testes)

#### 🏗️ **Arquiteto** — 20 User Stories
Desenha arquitetura e componentes, define padrões, revê designs.

**Capítulos principais:** 02 (Requisitos), 03 (Threat Modeling), 04 (Arquitetura), 05 (Dependências)

#### 🔍 **QA / Tester** — 18 User Stories
Testa segurança, valida requisitos, encontra vulnerabilidades.

**Capítulos principais:** 02 (Requisitos), 03 (Threat Modeling), 10 (Testes)

#### ⚙️ **DevOps / SRE** — 22 User Stories
Constrói pipelines, gere infraestrutura, deploy seguro, monitorização.

**Capítulos principais:** 07 (CI/CD), 08 (IaC), 09 (Containers), 11 (Deploy), 12 (Monitorização)

### Segurança & Governação

#### 🔒 **Security Engineer / AppSec** — 25 User Stories
Define políticas, valida implementações, responde a incidentes.

**Capítulos principais:** Todos (visão transversal)

#### 🎯 **CISO / Responsible Officer** — 15 User Stories
Governação, compliance, reportes, accountability.

**Capítulos principais:** 01 (Classificação), 13 (Formação), 14 (Governação)

#### 📋 **GRC / Compliance** — 12 User Stories
Alinhamento regulatório, auditoria, evidência.

**Capítulos principais:** 01 (Classificação), 14 (Governação), + Cross-check Normativo

### Produto & Gestão

#### 📦 **Product Owner / Manager** — 15 User Stories
Define requisitos, prioriza, comunica com stakeholders.

**Capítulos principais:** 01 (Classificação), 02 (Requisitos), 13 (Formação)

#### 🎓 **Scrum Master / Project Manager** — 10 User Stories
Facilita processos, remove bloqueios, comunica progresso.

**Capítulos principais:** 13 (Formação), 14 (Governação)

### Especialidades

#### 🚀 **Security Champion** — 12 User Stories
Advocado de segurança na equipa, formação, mentoring.

**Capítulos principais:** 06 (Dev Seguro), 13 (Formação), 14 (Governação)

#### 🏢 **Gestão Executiva** — 8 User Stories
Aprovações, investimento, suporte estratégico.

**Capítulos principais:** 01 (Classificação), 14 (Governação)

#### 🤝 **Fornecedores / Terceiros** — 10 User Stories
Implementam código/infraestrutura, aderem a políticas.

**Capítulos principais:** 05 (Dependências), 14 (Governação)

#### 👮 **Auditores** — 8 User Stories
Validam compliance, geram evidência, reportam.

**Capítulos principais:** Cross-check Normativo, 14 (Governação)

#### 🔧 **Operações** — 15 User Stories
Mantém sistemas, responde a incidentes, escalas alertas.

**Capítulos principais:** 11 (Deploy), 12 (Monitorização)

---

## 📊 Matriz de Responsabilidades

Cada role tem **User Stories específicas** em cada capítulo, indicando:

- **O que fazer?** (atividade concreta)
- **Quando?** (fase do ciclo de vida)
- **Com quem?** (colaborações)
- **Sucesso?** (critério de aceitação)

### Exemplo: Developer no Cap. 06 (Dev Seguro)

```
US-06-DEV-001: Como Developer, quero aplicar coding guidelines básicas 
para reduzir vulnerabilidades triviais (ex: SQL injection, XSS).
Aceite quando: Code review validou OWASP Top 10.

US-06-DEV-002: Como Developer, quero usar linters e SAST automático
para validar segurança em tempo de commit.
Aceite quando: CI/CD integrou ferramentas e pipeline bloqueia builds unsafe.
```

---

## 🔄 Ciclo de Vida e Responsabilidades

Cada capítulo técnico (01–14) tem um ficheiro "lifecycle" que detalha:

| Fase | Quem? | O quê? |
|------|-------|--------|
| **Design** | Arquiteto, Product Owner | Definir requisitos, threat modeling |
| **Desenvolvimento** | Developer, Security Engineer | Implementar, validar segurança |
| **Teste** | QA, Security Engineer | Testes funcionalidade + segurança |
| **Deployment** | DevOps, CISO | Prepare deploy, valide compliance |
| **Operação** | DevOps, Operações, Security | Monitor, responda a incidentes |

---

## 📚 Detalhes Completos

Para **detalhes de cada role** (User Stories, atividades por capítulo), consulte:

👉 [Roles Detalhados (pasta 06-roles-responsabilidades)](../teory-of-everything/roles-responsabilidades/intro)

Cada role tem um ficheiro dedicado com:
- Visão geral e propósito
- Alinhamento regulatório (NIS2, DORA, ISO 27001, etc.)
- User Stories por capítulo
- Links diretos para os lifecycle files

---

## 🎯 Como Usar Esta Informação

### Como CISO/Gestão
1. Mapeie os 13 roles aos sua organização
2. Use para documentar **responsabilidades e accountability**
3. Refira em reportes de compliance

### Como Equipa de Desenvolvimento
1. Localize seu role (ex. Developer, Arquiteto)
2. Leia as User Stories do seu capítulo
3. Use como **critério de aceitação** para sprints

### Como Auditoria
1. Use a matriz de responsabilidades para **verificar** se roles estão definidos
2. Valide se cada role implementa as User Stories do seu papel
3. Documente **gaps** em governação

---

## 🔗 Próximos Passos

- **Ver roles detalhados?** → [Pasta 06-roles-responsabilidades](../teory-of-everything/roles-responsabilidades/intro)
- **Implementar responsabilidades?** → Consulte cada capítulo técnico (01–14)
- **Documentar governação?** → Veja [Cap. 14 — Governação e Contratação](/docs/sbd-toe/sbd-manual/governanca-contratacao/intro)

---

**Nota:** Os 13 roles cobrem a maioria das organizações modernas. Pode adaptar, combinar ou especializar conforme necessário.
