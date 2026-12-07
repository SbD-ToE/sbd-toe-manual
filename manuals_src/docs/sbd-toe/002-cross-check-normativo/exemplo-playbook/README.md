---
id: indice
title: Exemplos de Suporte aos Playbooks
description: Templates e exemplos práticos reutilizáveis para implementar princípios do SbD-ToE em qualquer framework normativo
tags: [playbook, exemplos, dora, nis2, iso27001, cra, gdpr, templates]
---

# Exemplos de Suporte aos Playbooks

## 📚 Estrutura de Ficheiros {#-estrutura-de-ficheiros}

Esta pasta (`exemplo-playbook`) contém **ficheiros exemplares** que demonstram como implementar os princípios que o SbD-ToE prescreve.

**Importante:** 
- Estes são exemplos, não prescrições
- Cada organização deve adaptar ao seu contexto
- Exemplos são **reutilizáveis para múltiplos normativos** (DORA, NIS2, ISO 27001, etc.)

---

## 📖 Ficheiros Disponíveis {#-ficheiros-disponíveis}

### 1. **README.md** (Este ficheiro) {#1-readmemd-este-ficheiro}
Visão geral, estrutura e instruções de uso

---

### 2. **[Opções de Toolchain](exemplo-toolchain-options)** {#2-opções-de-toolchain}
**O que aborda:** Ferramentas para implementar princípios de IaC, logs, SCA/SAST

**Relacionado com (SbD-ToE):**
- [Cap. 08 - IaC e Infraestrutura](/sbd-toe/sbd-manual/iac-infraestrutura/intro)
- [Cap. 12 - Monitorização e Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

**Abstenção deliberada coberta:**
- ❌ O manual NÃO prescreve "Usar Terraform" ou "Usar Splunk"
- ✓ Exemplo: Como implementar "IaC" com Terraform, CloudFormation ou Helm
- ✓ Exemplo: Como centralizar logs com ELK, Datadog ou Azure Sentinel

**Quando usar:**
- Avaliando qual stack technológico
- Comparando opções de ferramentas
- Validando que escolha implementa princípios SbD-ToE

**Entregáveis:**
- Comparação 3 opções por dimensão (IaC, Logs, SCA, SAST, CI/CD)
- Exemplos de código
- Trilho de auditoria para cada opção

---

### 3. **[KPIs e Targets](exemplo-kpis-targets)** {#3-kpis-e-targets}
**O que aborda:** KPIs e targets para diferentes perfis organizacionais

**Relacionado com (SbD-ToE):**
- [Cap. 12 - Monitorização e Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

**Abstenção deliberada coberta:**
- ❌ O manual NÃO prescreve "Target: Zero critical vulns"
- ✓ Exemplo: Fintech (pequena) - targets agressivos, timeline curta
- ✓ Exemplo: Banco (grande) - targets conservadores, timeline longa
- ✓ Exemplo: PME (distribuída) - targets pragmáticos

**Quando usar:**
- Definindo targets para sua organização
- Comunicando com executivos ("Por que não 100%?")
- Ajustando conforme maturidade

**Entregáveis:**
- KPI dashboards visuais (por cenário)
- Tabelas de targets (por dimensão)
- Processo de definição de targets

---

### 4. **[RACI e Governance](exemplo-raci-governance)** {#4-raci-e-governance}
**O que aborda:** RACI e estrutura de governança

**Relacionado com (SbD-ToE):**
- [Cap. 14 - Governança e Contratação](/sbd-toe/sbd-manual/governanca-contratacao/intro)

**Abstenção deliberada coberta:**
- ❌ O manual NÃO prescreve "CISO reporta a CTO" ou "7 reuniões/semana"
- ✓ Exemplo: Fintech (pequena) - RACI enxuta, reuniões quinzenais
- ✓ Exemplo: Banco (grande) - RACI estruturada, múltiplos níveis
- ✓ Exemplo: PME (distribuída) - RACI híbrida, comunicação remota

**Quando usar:**
- Desenhando estrutura de governança
- Definindo responsabilidades
- Estruturando comunicação/reuniões

**Entregáveis:**
- Organogramas (por cenário)
- Matrizes RACI (por atividade)
- Calendários de reuniões
- Procedimentos de aprovação

---

### 5. **[Relatório de Incidentes](exemplo-relatorio-incidentes)** {#5-relatório-de-incidentes}
**O que aborda:** Template de reporte de incidentes

**Relacionado com (SbD-ToE):**
- [Cap. 12 - Monitorização e Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

**Abstenção deliberada coberta:**
- ❌ O manual NÃO prescreve "Template ITS oficial DORA"
- ✓ Exemplo: Como estruturar reporte (o quê, quando, como, quem, impacto, ação)
- ✓ Exemplo: Campos para rastreabilidade

**Quando usar:**
- Configurando ferramenta de incidentes (Jira, ServiceNow, etc.)
- Alinhando equipa em definição de incidente
- Preparando para auditoria DORA

---

### 6. **[Agentic SDLC ponta-a-ponta](exemplo-agentic-sdlc)** {#6-agentic-sdlc-ponta-a-ponta}
**O que aborda:** O processo de desenvolvimento seguro quando agentes de IA executam acções, do mandato ao *kill-switch*; os graus de agentificação do SDLC; o apetite ao risco (onde está o humano) e a fábrica sem intervenção humana por alteração

**Relacionado com (SbD-ToE):**
- [Cap. 02 - Governação de automatismos, níveis A0–A4 e apetite ao risco](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos)
- [Política 38 - Mandatos de agentes](/sbd-toe/assets/policies/policy-mandates-agentes)

**Abstenção deliberada coberta:**
- ❌ O manual NÃO prescreve ferramentas, *frameworks* de orquestração nem um grau de apetite
- ✓ Exemplo: Paragens por capítulo para um agente de auditoria de PR (A2)
- ✓ Exemplo: Que regras se aplicam em cada grau de agentificação, e que preparação pede cada grau de apetite

**Quando usar:**
- Adoptando um agente no SDLC ou no produto
- Decidindo quanto do processo entregar a agentes

---

### 7. **[Um sprint com agentes](exemplo-sprint-com-agentes)** {#7-um-sprint-com-agentes}
**O que aborda:** Uma história de produto seguida ao longo de um sprint, do refinamento à operação, com a IA em cada momento, corrida em AP1, AP2 e AP3; o que acontece quando uma alteração toca a troca de cartão SIM e quando o agente enfraquece um teste; cenário fictício de um operador de telecomunicações

**Relacionado com (SbD-ToE):**
- [Cap. 02 - Apetite ao risco e especificação para implementação por agente](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)
- [Cap. 10 - Critérios que um agente não consegue contornar](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24)

**Abstenção deliberada coberta:**
- ❌ O manual NÃO prescreve ferramentas de *backlog*, de repositório ou de *pipeline*, nem um grau de apetite
- ✓ Exemplo: Quem revê, quando revê e que evidência fica, em cada momento do sprint e em cada grau

**Quando usar:**
- Preparando uma equipa para trabalhar com agentes no sprint
- Decidindo que grau de apetite declarar e que preparação ele pede

---

### 8. **07-exemplo-rto-rpo.md** *(próximo a criar)* {#8-07-exemplo-rto-rpomd-próximo-a-criar}
**O que aborda:** Definição de RTO/RPO por app

**Relacionado com (SbD-ToE):**
- [Cap. 01 - Classificação de Aplicações](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)
- [Cap. 08 - IaC e Infraestrutura](/sbd-toe/sbd-manual/iac-infraestrutura/intro)

**Abstenção deliberada coberta:**
- ❌ O manual NÃO prescreve "RTO: `<1h`" ou "RPO: `<15min`"
- ✓ Exemplo: Como definir por app L1/L2/L3
- ✓ Exemplo: Como implementar (backups, replicas, failover)

**Quando usar:**
- Desenhando arquitetura de disponibilidade
- Comunicando criticidade interna

---

### 9. **08-exemplo-roadmap-adaptado.md** *(próximo a criar)* {#9-08-exemplo-roadmap-adaptadomd-próximo-a-criar}
**O que aborda:** Roadmaps adaptados a diferentes cenários

**Relacionado com (SbD-ToE):**
- [Playbook DORA](../dora/playbook) - Fases 0-5

**Abstenção deliberada coberta:**
- ❌ O manual NÃO prescreve "Fase 0 sempre 2 meses"
- ✓ Exemplo: Timeline curta (Fintech: urgência DORA)
- ✓ Exemplo: Timeline longa (Banco: complexidade + governance)
- ✓ Exemplo: Timeline pragmática (PME: recursos)

**Quando usar:**
- Planeando implementação
- Comunicando timeline executiva
- Adaptando ao contexto real

---

### 10. **09-exemplo-politica-seguranca.md** *(próximo a criar)* {#10-09-exemplo-politica-segurancamd-próximo-a-criar}
**O que aborda:** Template de Política de Segurança

**Relacionado com (SbD-ToE):**
- [Cap. 02 - Requisitos de Segurança](/sbd-toe/sbd-manual/requisitos-seguranca/intro)
- [Cap. 14 - Governança e Contratação](/sbd-toe/sbd-manual/governanca-contratacao/intro)

**Abstenção deliberada coberta:**
- ❌ O manual NÃO prescreve "Política de Segurança genérica"
- ✓ Exemplo: Estrutura, conteúdo mínimo, assinatura
- ✓ Exemplo: Referência a SbD-ToE e DORA

**Quando usar:**
- Redigindo política interno
- Validando conteúdo essencial
- Preparando para aprovação Board

---

### 11. **10-exemplo-contrato-fornecedor.md** *(próximo a criar)* {#11-10-exemplo-contrato-fornecedormd-próximo-a-criar}
**O que aborda:** Cláusulas técnicas de segurança em contratos

**Relacionado com (SbD-ToE):**
- [Cap. 14 - Governança e Contratação](/sbd-toe/sbd-manual/governanca-contratacao/intro)
- [Cap. 05 - Dependências, SBOM e SCA](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro)

**Abstenção deliberada coberta:**
- ❌ O manual NÃO prescreve "Cláusulas jurídicas específicas"
- ✓ Exemplo: Requisitos técnicos (SbD compliance, formação, etc.)
- ✓ Exemplo: SLAs de resposta (incidentes, remediação, etc.)

**Quando usar:**
- Negociando com fornecedores
- Incluindo security requirements
- Alinhando com DORA Art. 28–30

---

## 🔍 Como Encontrar o que Procura {#-como-encontrar-o-que-procura}

### "Preciso escolher ferramentas" {#preciso-escolher-ferramentas}
→ **[Opções de Toolchain](exemplo-toolchain-options)**

### "Como defino targets de segurança?" {#como-defino-targets-de-segurança}
→ **[KPIs e Targets](exemplo-kpis-targets)**

### "Como estruturo governança?" {#como-estruturo-governança}
→ **[RACI e Governance](exemplo-raci-governance)**

### "Como reporto incidentes?" {#como-reporto-incidentes}
→ **[Relatório de Incidentes](exemplo-relatorio-incidentes)**

### "Como trabalha uma equipa com agentes num sprint?" {#como-trabalha-uma-equipa-com-agentes-num-sprint}
→ **[Um sprint com agentes](exemplo-sprint-com-agentes)**

### "Como defino RTO/RPO?" {#como-defino-rtorpo}
→ **Exemplo RTO/RPO** *(a criar)*

### "Como planejo a implementação?" {#como-planejo-a-implementação}
→ **Exemplo Roadmap Adaptado** *(a criar)* + [**Playbook DORA**](../dora/playbook)

### "Como escrevo a política?" {#como-escrevo-a-política}
→ **Exemplo Política de Segurança** *(a criar)*

### "Como fecho um contrato seguro?" {#como-fecho-um-contrato-seguro}
→ **Exemplo Contrato com Fornecedor** *(a criar)*

---

## 📋 Checklist de Uso {#-checklist-de-uso}

Ao usar estes exemplos:

- [ ] **Ler README** - Entender propósito
- [ ] **Selecionar exemplo relevante** - Por contexto/abstenção
- [ ] **Adaptar ao seu contexto** - Não copiar direto
- [ ] **Validar com stakeholders** - GRC, Jurídico, Compliance
- [ ] **Testar antes de implementar** - Validar trilho auditoria
- [ ] **Documentar decisões** - Porquê escolheu X vs Y
- [ ] **Iterar** - Ajustar conforme lições

---

## 🔗 Relação com Capítulos do Manual {#-relação-com-capítulos-do-manual}

```
SbD-ToE Manual
├─ [Cap. 01](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro) - Classificação de Aplicações
│  └─ Exemplo: 07-rto-rpo.md, 08-roadmap.md
├─ [Cap. 02](/sbd-toe/sbd-manual/requisitos-seguranca/intro) - Requisitos de Segurança
│  └─ Exemplo: 05-agentic-sdlc, 06-sprint-com-agentes, 09-politica-seguranca.md
├─ [Cap. 05](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro) - Dependências, SBOM e SCA
│  └─ Exemplo: 01-toolchain (SCA)
├─ [Cap. 08](/sbd-toe/sbd-manual/iac-infraestrutura/intro) - IaC e Infraestrutura
│  └─ Exemplo: 01-toolchain (IaC options)
├─ [Cap. 12](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro) - Monitorização e Operações
│  └─ Exemplo: 01-toolchain (logs), 02-kpis, 04-incidentes
├─ [Cap. 14](/sbd-toe/sbd-manual/governanca-contratacao/intro) - Governança e Contratação
│  └─ Exemplo: 03-raci-governance.md, 09-politica.md, 10-contrato.md
└─ Playbook DORA
   └─ Exemplo: Todos (implementar princípios)
```

---

## ⚠️ Avisos Importantes {#️-avisos-importantes}

1. **Estes exemplos são ilustrativos**
   - Não copie diretamente
   - Adapte ao seu contexto legal, regulatório, operacional

2. **Consulte especialistas**
   - GRC/Compliance para políticas
   - Jurídico para contratos
   - Segurança para arquitetura

3. **Teste antes de usar em produção**
   - Validar trilho auditoria
   - Verificar conformidade com DORA
   - Confirmar integração

4. **Atualize regularmente**
   - DORA evolui (RTS/ITS)
   - Ferramentas evoluem
   - Best practices evoluem

---

## 🔄 Processo de Atualização {#-processo-de-atualização}

Estes exemplos serão atualizados quando:
- DORA RTS/ITS mudam
- Novo major version SbD-ToE
- Feedback de implementações reais
- Mudanças em best practices

**Próxima revisão:** quando se verificar uma das condições acima.

---

## 📞 Feedback {#-feedback}

Se encontrar:
- ❓ Ambiguidade nos exemplos
- 🐛 Erro técnico
- ✨ Sugestão de melhoria
- 🔄 Novo exemplo needed

**Contacte:** [guardaremos para future releases]

---

**Versão:** 1.0  
**Data:** Novembro 2025  
**Próxima atualização:** com a próxima revisão da matriz de cobertura regulatória.
