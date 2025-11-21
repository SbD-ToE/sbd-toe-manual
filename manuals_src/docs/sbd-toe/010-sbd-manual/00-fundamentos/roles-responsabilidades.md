---
id: sbd-manual-roles-responsabilidades
title: Papéis e Responsabilidades Organizacionais
sidebar_label: 🎭 Roles & Responsabilidades
description: Os 13 roles que intervêm na implementação do SbD-ToE, com responsabilidades mapeadas aos capítulos técnicos e regulamentos
tags: [roles, responsabilidades, governance, organizacao, nis2, dora]
sidebar_position: 1
---

# Papéis e Responsabilidades Organizacionais

A segurança de software não é apenas técnica; é sobretudo **organizacional e cultural**.  
O que distingue uma organização madura não é apenas a qualidade das ferramentas que utiliza, mas a clareza com que os papéis são definidos e assumidos.

No SbD-ToE, cada papel é descrito de forma prática e concreta, com responsabilidades ligadas às práticas prescritas em cada capítulo e às obrigações impostas por regulamentos como **NIS2** e **DORA**, que exigem governação explícita, responsabilidades documentadas e capacidade de demonstração perante autoridades competentes.

---

## 📊 Visão Global dos 13 Roles

| Grupo | Role | Tipo | Capitulos | US |
|-------|------|------|-----------|-----|
| **Execução Técnica** | Developer | Implementação | 01, 02, 06, 10, 13 | 25 |
| | QA / Tester | Validação | 02, 10 | 13 |
| | DevOps / SRE | Automação & Infra | 05, 07, 08, 09, 12 | 50 |
| | AppSec Engineer | Especialista | 02, 03, 04, 06, 10 | 44 |
| | Arquiteto de Software | Design | 01, 02, 03, 04 | 16 |
| | Operações (Ops) | Runtime & Incident | 12 | 4 |
| **Gestão & Governação** | Product Owner | Priorização | 01, 02, 05 | 6 |
| | Scrum Master | Facilitação | 13, 14 | 3 |
| | CISO / Gestão Executiva | Direção | 01, 13, 14 | 14 |
| | GRC / Compliance | Rastreabilidade | 01, 14 | 17 |
| **Advocacy & Evangelização** | Security Champion | Advocacy Local | 06, 13 | 6 |
| **Validação Externa** | Fornecedores / Terceiros | Cadeia | 14 | 7 req |
| | Auditores | Validação Independente | Todos | 11 req |

**Total**: 13 roles, 216 User Stories mapeadas, cobertura integral dos 14 capítulos.

---

## 🎯 Os Papéis por Categoria

### 👨‍💻 Execução Técnica

#### Developer — Implementação Segura
**Responsabilidade Principal**: Escrever código em conformidade com guidelines de segurança, corrigir vulnerabilidades, contribuir para threat modeling.

**Capítulos Principais**: 01 (classificação), 02 (requisitos), 06 (desenvolvimento), 10 (testes), 13 (formação)

**User Stories**:
- US-Dev-01: Revisar código com checklist de segurança
- US-Dev-02: Implementar requisitos de segurança no design
- US-Dev-03: Corrigir vulnerabilidades encontradas em SAST/DAST
- US-Dev-04: Participar em threat modeling
- US-Dev-05: Documentar decisões de segurança

**Regulamentos**: NIS2 (medidas técnicas), DORA (resiliência), GDPR (privacy by design)

---

#### QA / Tester — Validação de Segurança
**Responsabilidade Principal**: Transformar requisitos de segurança em critérios de aceitação, executar testes funcionais e de segurança, confirmar que correções não introduzem regressões.

**Capítulos Principais**: 02 (requisitos), 10 (testes)

**User Stories**:
- US-QA-01: Derivar critérios de aceitação de segurança
- US-QA-02: Executar testes de validação de requisitos
- US-QA-03: Validar correções de vulnerabilidades
- US-QA-04: Executar testes de regressão

**Regulamentos**: NIS2 (verificação de medidas), DORA (testes periódicos)

---

#### DevOps / SRE — Automação, Pipelines & Infraestrutura
**Responsabilidade Principal**: Construir e manter pipelines CI/CD com verificações automáticas, gerir infraestrutura segura, orquestrar deployments, monitorizar operações.

**Capítulos Principais**: 05 (dependências), 07 (CI/CD), 08 (IaC), 09 (containers), 12 (monitorização)

**User Stories**: 50+ US cobrindo automação, scanning, deploy gates, logging, monitorização.

**Regulamentos**: NIS2 (infraestrutura segura), DORA (resiliência operacional, testes periódicos)

---

#### AppSec Engineer — Especialista em Segurança de Aplicações
**Responsabilidade Principal**: Definir padrões de segurança, revisar arquitetura, configurar ferramentas de análise, auditar implementações, evangelizar práticas.

**Capítulos Principais**: 02 (requisitos), 03 (threat modeling), 04 (arquitetura), 06 (desenvolvimento), 10 (testes)

**User Stories**: 44+ US cobrindo design review, threat modeling, SAST/DAST, architecture validation.

**Regulamentos**: NIS2 (assessments de risco), DORA (testes de resiliência)

---

#### Arquiteto de Software — Design Seguro
**Responsabilidade Principal**: Desenhar arquiteturas resilientes, avaliar trade-offs de segurança, garantir que padrões de design reduzem attack surface.

**Capítulos Principais**: 01 (classificação), 02 (requisitos), 03 (threat modeling), 04 (arquitetura)

**User Stories**: 16+ US cobrendo design patterns, security architecture, component validation.

**Regulamentos**: NIS2 (design técnico), DORA (arquitetura resiliente)

---

#### Operações (Ops) — Runtime & Incident Response
**Responsabilidade Principal**: Manter sistemas em funcionamento, responder a incidentes, gerir alertas, executar runbooks.

**Capítulos Principais**: 12 (monitorização)

**User Stories**: 4 US essenciais + participação em incident response.

**Regulamentos**: NIS2 (gestão de incidentes), DORA (planos de resposta)

---

### 📋 Gestão & Governação

#### Product Owner — Priorização & Go/No-Go
**Responsabilidade Principal**: Priorizar requisitos de segurança face a requirements funcionais, validar critérios de aceitação de segurança, aprovar go/no-go para produção.

**Capítulos Principais**: 01 (classificação), 02 (requisitos), 05 (dependências)

**User Stories**: 6 US cobrindo priorização, critérios de aceição, aprovação de release.

**Regulamentos**: NIS2 (priorização de riscos)

---

#### Scrum Master — Facilitação Ágil
**Responsabilidade Principal**: Garantir que práticas de segurança são integradas no processo ágil, remover impedimentos, facilitar cerimónias.

**Capítulos Principais**: 13 (formação), 14 (governança)

**User Stories**: 3 US cobrindo retrospectives de segurança, roadmap planning.

**Regulamentos**: DORA (processos estruturados)

---

#### CISO / Gestão Executiva — Direção Estratégica
**Responsabilidade Principal**: Definir política de segurança, alocar orçamento, validar conformidade, reportar a board sobre postura de risco.

**Capítulos Principais**: 01 (classificação), 13 (formação), 14 (governança)

**User Stories**: 14 US cobrindo política, investimento, reporting, auditorias.

**Regulamentos**: NIS2 (requisitos de governança), DORA (estrutura de governação)

---

#### GRC / Compliance Officer — Rastreabilidade & Conformidade
**Responsabilidade Principal**: Mapear implementações a requisitos normativos, manter rastreabilidade, preparar auditorias, documentar compliance.

**Capítulos Principais**: 01 (classificação), 14 (governança)

**User Stories**: 17 US cobrindo mapping, traceability, audit preparation.

**Regulamentos**: NIS2 (documentação), DORA (auditoria externa), GDPR (accountability)

---

### 💡 Advocacy & Evangelização

#### Security Champion — Advocacy Local
**Responsabilidade Principal**: Evangelizar práticas de segurança na equipa, servir como ponto focal para perguntas de segurança, contribuir para upskilling local.

**Capítulos Principais**: 06 (desenvolvimento), 13 (formação)

**User Stories**: 6 US cobrindo evangelização, formação peer-to-peer, threat modeling workshops.

**Regulamentos**: DORA (capacitação interna)

---

### ✅ Validação Externa

#### Fornecedores / Terceiros
**Responsabilidade Principal**: Cumprir requisitos de segurança definidos em contrato, responder a assessments, manter conformidade de dependências críticas.

**Capítulos Principais**: 14 (governança)

**Requisitos**: 7 requisitos mapeados relativos a contratos, segurança de código, conformidade.

**Regulamentos**: NIS2 (cadeia de fornecimento), DORA (gestão de fornecedores críticos)

---

#### Auditores — Validação Independente
**Responsabilidade Principal**: Auditar conformidade a requisitos normativos, validar evidência de implementação, reportar findings.

**Capítulos Principais**: Todos (visão transversal)

**Requisitos**: 11 requisitos mapeados relativos a audit trails, documentação, validação de práticas.

**Regulamentos**: NIS2 (auditorias obrigatórias), DORA (auditorias periódicas externas)

---

## 🔗 Mapeamento Regulatório

### NIS2 (Diretiva de Segurança de Redes e Sistemas)
- **Requisitos de Governação**: Roles de CISO, GRC, Gestão Executiva
- **Medidas Técnicas**: Roles de Developers, DevOps, AppSec
- **Testes e Validação**: Roles de QA, AppSec, Auditores
- **Gestão de Risco**: Roles de Arquitetos, Product Owner

### DORA (Digital Operational Resilience Act)
- **Resiliência Operacional**: DevOps, Ops, CISO
- **Testes Periódicos**: AppSec, QA, Auditores
- **Gestão de Fornecedores Críticos**: GRC, CISO, Fornecedores
- **Capacitação**: Security Champion, Formação (Cap. 13)

### GDPR
- **Privacy by Design**: Developers, Arquitetos, AppSec
- **Data Governance**: GRC, CISO
- **Incident Response**: Ops, CISO, Auditores

---

## 📈 Distribuição de Responsabilidades

```
Equipas Técnicas (65% do esforço):
├─ Developers: 25 US
├─ QA: 13 US
├─ DevOps: 50 US
├─ AppSec: 44 US
└─ Arquitetos: 16 US

Gestão & Governação (20% do esforço):
├─ CISO: 14 US
├─ GRC: 17 US
├─ Product Owner: 6 US
├─ Scrum Master: 3 US
└─ Operações: 4 US

Advocacy & Validação (15% do esforço):
├─ Security Champion: 6 US
├─ Fornecedores: 7 requisitos
└─ Auditores: 11 requisitos
```

---

## 🎯 Como Usar Esta Secção

1. **Identifica o teu role** na tabela acima
2. **Lê a descrição detalhada** da tua secção
3. **Consulta os capítulos mapeados** para entender o que é esperado
4. **Alinha com o teu gestor** sobre as responsabilidades específicas no teu contexto

---

## 📚 Próximos Passos

- Lê [Obrigações Mínimas](./obrigacoes-minimas.md) para entender o baseline transversal
- Consulta os 14 capítulos técnicos para detalhe sobre cada prática
- Trabalha com a tua equipa para atribuir roles e responsabilidades explicitamente

---

**Nota**: Os roles não são exclusivos — Um developer pode ser também Security Champion; um DevOps pode ter responsabilidades de compliance. A clareza vem de documentar quem faz o quê, mesmo que um indivíduo assuma múltiplos papéis.
