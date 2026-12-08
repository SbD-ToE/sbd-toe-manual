---
id: exemplo-kpis-targets
title: "Exemplo: KPIs e Targets"
description: Exemplos de KPIs e targets para diferentes perfis organizacionais
tags: [exemplos, kpis, metricas, targets, monitoramento]
---

# Exemplo: KPIs e Targets

## Enquadramento {#enquadramento}

O SbD-ToE prescreve ([Cap. 12](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)):
- ✓ Métricas de segurança
- ✓ Monitorização contínua
- ✓ Melhoria baseada em dados

O SbD-ToE **NÃO prescreve** targets específicos porque contextos variam. Este documento apresenta **exemplos para diferentes tipos de organização**.

---

## Dimensões de KPIs (Todas as Organizações) {#dimensões-de-kpis-todas-as-organizações}

O manual define estas dimensões ([Cap. 12](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)):

1. **Risco Aplicacional** - Cobertura de ameaças
2. **Desenvolvimento** - Qualidade de código
3. **Operações** - Tempo de resposta
4. **Supply Chain** - Gestão de fornecedores
5. **Conformidade** - Evidência de auditoria

Para cada dimensão, apresentamos targets exemplares.

---

## Cenário 1: Fintech de Pagamentos (Startup, `<`50 devs) {#cenário-1-fintech-de-pagamentos-startup-50-devs}

### Contexto {#contexto}
- Serviço crítico: Processamento de pagamentos
- Deadline DORA: Janeiro 2025 (curto)
- Budget: Limitado
- Risk appetite: Baixo (pagamentos = PCI-DSS + DORA)

### KPIs e Targets {#kpis-e-targets}

| Categoria | Métrica | Target | Período | Justificativa |
|-----------|---------|--------|---------|---------------|
| **Risco Aplicacional** | % apps classificadas | 100% | M1 | Urgente: DORA requer classificação |
| | Threat modeling (L3) | 100% | M3 | Antes de TLPT |
| | Vulns críticas não remediadas | 0 | Permanente | Pagamentos: zero tolerance |
| | Vulns altas não remediadas | 0 (ou `<`48h SLA) | Permanente | Impacto direto PCI |
| **Desenvolvimento** | Cobertura de testes | ≥80% | M6 | Progressivo: começar com funções críticas |
| | SAST findings altos | 0 | Permanente | Gate de CI/CD |
| | SCA findings altos | 0 | Permanente | Gate de CI/CD |
| **Operações** | MTTR P1 (Critical) | `<`2h | Permanente | Pagamentos: impacto direto |
| | MTTR P2 (High) | `<`8h | Permanente | Business impacto |
| | Incidents detetados/month | `<`5 | M12 | Reduzir com maturidade |
| **Supply Chain** | Fornecedores no inventário | 100% | M2 | DORA art. 28.º, n.º 3 (modelos: Reg. de Execução (UE) 2024/2956) |
| | % com onboarding completo | 100% | M3 | Antes de acesso |
| | % com security trainning | 100% | M3 | Obrigatório antes acesso |
| **Conformidade** | Política assinada board | ✓ | M1 | DORA Art. 5 |
| | Trilho auditoria (logs) | 3 anos | M0 | Pré-requisito |
| | Staff SbD trainning | 100% devs | M4 | Ramp-up rápido |
| | Readiness inspeção | 95% | M12 | Antes inspeção supervisor |

### Dashboard (Exemplo visual) {#dashboard-exemplo-visual}

Fintech, segurança, Novembro de 2025:

| Área | Indicador | Valor | Target | Estado |
|---|---|---|---|---|
| Risco aplicacional | Apps classificadas | 100% | — | OK |
| | Threat modeling L3 | 95% | 98% | DELAYED |
| | Critical vulns | 0 | — | OK |
| | High vulns | 2 | 0 | CRITICAL |
| Desenvolvimento | Cobertura de testes | 72% | 80% | DELAYED |
| | SAST findings altos | 0 | — | OK |
| | SCA findings altos | 0 | — | OK |
| Operações | MTTR P1 | 1.5h | — | OK |
| | MTTR P2 | 6h | — | OK |
| | Incidents/month | 3 | `<5` | OK |
| Supply chain | Fornecedores inventariados | 100% | — | OK |
| | Com onboarding | 95% | 100% | DELAYED |
| | Com training | 95% | 100% | DELAYED |
| Conformidade | Política board | Assinada | — | OK |
| | Trilho de auditoria | 3 anos | — | OK |
| | Staff training | 85% | 100% | DELAYED |
| | Readiness DORA | 92% | 95% | DELAYED |

---

## Cenário 2: Banco Tradicional (Regional, `>`200 devs) {#cenário-2-banco-tradicional-regional-200-devs}

### Contexto {#contexto-1}
- Apps críticas: `>`30 (múltiplas linhas de negócio)
- Deadline DORA: Janeiro 2025
- Budget: Adequado
- Risk appetite: Muito baixo (conformidade histórica)
- Compliance adicional: GDPR, NIS2, regulação local

### KPIs e Targets {#kpis-e-targets-1}

| Categoria | Métrica | Target | Período | Justificativa |
|-----------|---------|--------|---------|---------------|
| **Risco Aplicacional** | % apps classificadas | 100% | M1 | Obrigatório DORA |
| | Threat modeling (L3) | 100% | M4 | Mais apps = tempo |
| | Threat modeling (L2) | 80% | M6 | Progressivo |
| | Vulns críticas não remediadas | 0 | Permanente | DORA + GDPR |
| | Vulns altas (SLA remediação) | `<`30 dias | Permanente | Conforme [Cap. 05](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro) |
| | Vulns médias (SLA remediação) | `<`90 dias | Permanente | Conforme [Cap. 05](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro) |
| **Desenvolvimento** | Cobertura de testes | ≥85% | M12 | Mais rigoroso: banco |
| | SAST findings altos | 0 | Permanente | Zero tolerance |
| | SCA findings altos | 0 | Permanente | Zero tolerance |
| | Code review rate | 100% | Permanente | Segregação duties |
| **Operações** | MTTR P1 (Critical) | `<`1h | Permanente | Impacto sistémico |
| | MTTR P2 (High) | `<`4h | Permanente | Impacto operacional |
| | Disponibilidade core apps | ≥99.95% | Permanente | SLA regulatório |
| | Incidents P1 resolvidos `<`24h | 100% | Permanente | Objetivo interno; a notificação DORA corre em paralelo, nos prazos das RTS (Política 32 §6) |
| **Supply Chain** | Fornecedores no inventário | 100% | M1 | DORA Art. 26 |
| | % auditados (risk assessment) | 100% | M3 | DORA requer |
| | % com contrato atualizado | 100% | M6 | Cláusulas técnicas |
| | % com acesso revogado `<`24h | 100% | Permanente | Offboarding rigoroso |
| **Conformidade** | Política board + encarregado da proteção de dados (EPD/DPO) designado, se aplicável | ✓ | M0 | Pré-requisito |
| | Trilho auditoria (logs) | 5 anos | M0 | Política interna fundamentada em avaliação de risco (DORA: Reg. Delegado (UE) 2024/1774, art. 12.º; RGPD art. 5.º, n.º 1, al. e), se houver dados pessoais) |
| | Staff SbD training | 100% devs | M6 | Maior volume |
| | Staff GRC training | 100% arquitetura | M3 | Entender normativos |
| | TLPT (entidades identificadas pela autoridade TLPT; funções críticas ou importantes) | conforme ciclo ≥ 3 anos | M12 | DORA art. 26.º; Reg. Delegado (UE) 2025/1190 |
| | Attestation TLPT | ✓ | M13 | Evidência board |
| | Readiness inspeção supervisor | 100% | M18 | Completa preparação |

### Novidade: Timeline Diferente {#novidade-timeline-diferente}

Timeline de implementação, Fintech e Banco:

| Fase | Fintech (12 meses) | Banco (18 meses) |
|---|---|---|
| Foundation | Rápida: 60 dias | Mais apps: 90 dias |
| Automatização | 120 dias | Complexa: 180 dias |
| Operação + TLPT | 180 dias | 180 dias |
| Auditoria interna | — | 90 dias |
| Conformidade | Ao fim de 12 meses | Ao fim de 18 meses |

**Diferenças chave:**
- **Fintech:** 12 meses, foundation rápida (M0-M2), foco em velocidade
- **Banco:** 18 meses, foundation mais longa (M0-M3), mais apps e complexidade


---

## Cenário 3: Segurador Digital (PME, 20-50 devs) {#cenário-3-segurador-digital-pme-20-50-devs}

### Contexto {#contexto-2}
- Apps: Subsistemas críticos (10-15 L3)
- Deadline DORA: Janeiro 2025
- Budget: Moderado
- Risk appetite: Baixo (seguros = dados sensíveis + GDPR)
- Compliance adicional: GDPR, regulação de seguros local

### KPIs e Targets {#kpis-e-targets-2}

| Categoria | Métrica | Target | Período | Justificativa |
|-----------|---------|--------|---------|---------------|
| **Risco Aplicacional** | % apps classificadas | 100% | M1 | Obrigatório DORA |
| | Threat modeling (L3) | 100% | M3 | Menos apps = rápido |
| | Vulns críticas não remediadas | 0 | Permanente | GDPR + dados |
| | Vulns altas (SLA) | `<`15 dias | Permanente | Dados sensíveis |
| **Desenvolvimento** | Cobertura de testes | ≥75% | M6 | Pragmático para PME |
| | SAST findings altos | 0 | Permanente | Gate CI/CD |
| | SCA findings altos | 0 | Permanente | Gate CI/CD |
| **Operações** | MTTR P1 | `<`4h | Permanente | Seguros: impacto operacional |
| | MTTR P2 | `<`24h | Permanente | Menos crítico que banco |
| | Disponibilidade | ≥99.5% | Permanente | SLA comercial |
| **Supply Chain** | Fornecedores no inventário | 100% | M2 | DORA requer |
| | % com onboarding | 100% | M3 | Antes acesso |
| | % com training | 100% | M3 | Obrigatório |
| **Conformidade** | Política board | ✓ | M1 | DORA Art. 5 |
| | Trilho auditoria | 3 anos (política interna) | M0 | |
| | Staff training | 100% | M4 | PME: todos conhecem |
| | TLPT readiness | Piloto L3 critical | M10 | Menos apps = pode fazer |
| | Readiness inspeção | 90% | M12 | Antes deadline DORA |

---

## Cenário 4: Empresa de Outsourcing/Serviços Financeiros {#cenário-4-empresa-de-outsourcingserviços-financeiros}

### Contexto {#contexto-3}
- Apps: Múltiplas soluções SaaS/On-prem
- Clientes: Diferentes perfis de risco
- Deadline DORA: Depende cliente
- Budget: Variável (por cliente)
- Desafio: Diferentes níveis de maturidade por cliente

### Approach: Targets por Tier {#approach-targets-por-tier}

| Tier | Cliente | RTO | Vulns Altas SLA | TLPT | Training |
|------|---------|-----|-----------------|------|----------|
| **Essencial** | Banco pequeno | `<`4h | `<`30d | Sim | 100% |
| **Padrão** | PME financeira | `<`8h | `<`45d | Sim | 80% |
| **Básico** | Startup fintech | `<`24h | `<`60d | Piloto | 60% |

### Gestão de Clientes {#gestão-de-clientes}

**👤 Cada cliente tem:**
- Classificação apps (L1-L3)
- Policy própria (assinada)
- SLA customizado
- Timeline DORA específica
- KPIs rastreados em dashboard
- Relatório trimestral

**📊 Consolidação interna:**
- KPI agregado: % clientes compliant
- Risco agregado: Clientes em risco
- Training: Cobertura por região/cliente
- Alertas: Clientes que vão falhar deadline

---

## Componentes de Qualquer Dashboard {#componentes-de-qualquer-dashboard}

Independentemente do cenário, o dashboard deve ter:

### 📊 Dashboard Unificado {#-dashboard-unificado}

Dashboard trimestral, 92% on-track:

| Área | Indicador | Valor | Estado |
|---|---|---|---|
| Risco | Critical | 0 (target: 0) | OK |
| | High | 3 (target: `<5`) | OK |
| | Medium | 12 (target: `<20`) | WATCH |
| Conformidade | Apps classificadas | 95% (target: 100%) | DELAYED |
| | Policy signed | YES | OK |
| | Trilho de logs | 3 years | OK |
| | Staff trained | 80% (target: 100%) | DELAYED |
| Tendência, últimos 6 meses | Critical vulns | ↓ | melhorando |
| | High vulns | → | estável |
| | Training | ↑ | melhorando |
| Alertas críticos | 2 fornecedores sem training | Deadline: M3 | — |
| | 1 app L3 sem threat modeling | Status: atrasado | — |

---

## Cadência de Revisão {#cadência-de-revisão}

### Mensal (Quick-check) {#mensal-quick-check}
- Critical/High vulns
- Incidentes abertos
- Fornecedores sem onboarding

### Trimestral (Formal Review) {#trimestral-formal-review}
- KPIs contra targets
- Trends últimos 3 meses
- Ajustes de targets se needed
- Board reporting

### Anual (Strategic) {#anual-strategic}
- Revisão de targets conforme DORA evolução
- Lições aprendidas vs. targets
- Projeção para próximo ano

---

## Processo de Definição de Targets (Por Fazer) {#processo-de-definição-de-targets-por-fazer}

1. **Baseline:** Auditar estado atual
2. **Benchmarking:** Comparar com indústria (cuidado: contextos variam)
3. **Risk Assessment:** Definir risk appetite
4. **Proposal:** Apresentar ao management
5. **Aprovação:** Board sign-off
6. **Comunicação:** Publicar targets, comunicar timeline
7. **Monitorização:** Rastrear progresso
8. **Revisão:** Trimestral + anual

---

## Importante {#importante}

**Não existem "targets certos"** - cada organização deve:

- Começar conservador (melhor exceder que falhar)
- Iterar conforme capacidade
- Alinhar com os requisitos do DORA
- Comunicar trade-offs
- Documentar decisões

Targets são **propósito prático**, não teórico - servem para orientar ação, não para parecer bem numa auditoria.

---

**Versão:** 1.0  
**Data:** Novembro 2025  
**Review:** Trimestral conforme DORA evolução
