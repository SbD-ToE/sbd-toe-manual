---
id: grc-compliance
title: GRC / Compliance
sidebar_label: 📑 GRC / Compliance
description: Responsabilidades de GRC/Compliance no SbD-ToE
tags: [grc, compliance, governance, responsabilidades]
sidebar_position: 11
---

# GRC / Compliance

## Visão Geral {#visão-geral}

GRC assegura que **práticas internas estão alinhadas com normas e regulamentos externos**.  
Coordena auditorias, mantém documentação de risco residual, gere exceções e fornece prova documental exigida por NIS2, DORA, GDPR.

### Responsabilidades Principais {#responsabilidades-principais}
- Asseguram rastreabilidade com normas (SSDF, ISO) e regulamentos (NIS2, DORA, GDPR, AI Act)
- Monitorizam exceções e garantem documentação de risco residual
- Coordenam auditorias internas e externas
- Ligam requisitos técnicos a obrigações legais

### Contexto Organizacional {#contexto-organizacional}
É o garante da **prova documental** exigida por NIS2 (auditoria, reporte) e DORA (resiliência operacional e gestão de terceiros). Sem GRC, não há demonstração de conformidade.

## Enquadramento Regulatório {#enquadramento-regulatório}

Fornece prova documental exigida em:
- **NIS2**: Auditorias, reporting, rastreabilidade
- **DORA**: Resiliência, governação de terceiros, testes
- **GDPR**: Demonstração de conformidade (*accountability*)

---

## Atividades por Capítulo {#atividades-por-capítulo}

### Cap. 01 - Classificação de Aplicações {#cap-01---classificação-de-aplicações}
Registar **risco residual** após aplicar controlos, registar aceitações com TTL explícito, consolidar KPIs mensais/trimestrais sobre classificação e exceções.

**User Stories:**
- [US-04: Análise de risco residual](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle#us-04---análise-de-risco-residual) - Fundamentar decisões de aceitação
- [US-08: Aceitação de risco residual proporcional à classificação](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle#us-08---aceitação-de-risco-com-ttl-e-revalidação-obrigatória) - Evitar exceções permanentes
- [KPIs de governação da classificação](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle) - Demonstrar maturidade

### Cap. 02 - Requisitos de Segurança {#cap-02---requisitos-de-segurança}
Publicar política de aplicação e providenciar formação (com Gestão Executiva / CISO).

**User Stories:**
- [US-13: Política, Formação e Procedimentos Operacionais](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-13---política-formação-e-procedimentos-operacionais) - Procedimentos claros (com Gestão Executiva / CISO)

### Cap. 07 - CI/CD Seguro {#cap-07---cicd-seguro}
Rastrear **commit → pipeline → release** para suportar auditorias. Garantir exceções registadas, aprovadas e temporárias.

**User Stories:**
- [US-09: Rastreabilidade ponta-a-ponta (commit→pipeline→release)](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-09---rastreabilidade-ponta-a-ponta-commitpipelinerelease) - Suportar auditorias
- [US-10: Gestão de exceções (bypass controlado)](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-10---gestão-de-exceções-bypass-controlado) - Evitar dívida técnica

### Cap. 08 - IaC e Infraestrutura {#cap-08---iac-e-infraestrutura}
Mapear **ficheiro IaC → recurso → ambiente** para validar impacto e rastreabilidade. Garantir janelas de mudança e aprovações por papel. Registar exceções com prazo e contramedidas.

**User Stories:**
- [US-07: Rastreabilidade ficheiro → recurso → ambiente](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-07---rastreabilidade-ficheiro--recurso--ambiente) - Validar impacto (com Auditores)
- [US-13: Janela de mudança e aprovações por papel](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-13---janela-de-mudança-e-aprovações-por-papel) - Reduzir risco operacional (com Auditores)
- [US-14: Exceções formais em IaC](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-14---exceções-formais-em-iac) - Evitar dívida estrutural (com AppSec Engineer)

### Cap. 12 - Monitorização e Operações {#cap-12---monitorização-e-operações}
Medir **MTTD e MTTR de incidentes**. Documentar conformidade entre controlos e requisitos regulatórios (SSDF, NIS2, ISO 27001).

**User Stories:**
- [US-05: Métricas de eficácia (MTTD/MTTR)](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-05---métricas-de-eficácia-mttdmttr) - Avaliar eficácia
- [US-12: Rastreabilidade e Conformidade com Regulações (SSDF, NIS2, ISO 27001)](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-12---rastreabilidade-e-conformidade-com-regulações-ssdf-nis2-iso-27001) - Demonstrar alinhamento (com Auditores)
- [US-20: Post-mortem de incidente](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-20---post-mortem-de-incidente) - Causa raiz e revisão dos artefactos afetados

### Cap. 13 - Formação e Onboarding {#cap-13---formação-e-onboarding}
Medir **KPIs de capacitação**, executar simulações de incidentes, garantir formação mínima para terceiros, definir e recolher KPIs.

**User Stories:**
- [US-05: Medição de eficácia da formação](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-05---medição-de-eficácia-da-formação) - Avaliar impacto em auditoria
- [US-08: War Room e Simulações de Incidentes](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-08---war-room-e-simulações-de-incidentes) - Validar processos (com Gestão Executiva)
- [US-14: KPIs de Capacitação e Reporte (GRC)](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-14---kpis-de-capacitação-e-reporte-grc) - Reportar conformidade (com Gestão Executiva)
- [US-13: Operacionalização de Formação de Terceiros](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-13---operacionalização-de-formação-de-terceiros) - NIS2/DORA (com Gestão Executiva)

### Cap. 14 - Governança e Contratação {#cap-14---governança-e-contratação}
Validar **fornecedores de forma contínua**, executar validações periódicas de conformidade, validar formalmente onboarding de colaboradores.

**User Stories:**
- [US-03: Validação contínua de fornecedores](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-03---validação-contínua-de-fornecedores) - Conformidade contratual
- [US-10: Validação periódica de aplicações (ciclo de conformidade)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-10---validação-periódica-de-aplicações-ciclo-de-conformidade) - Detetar desvios (com AppSec Engineer)

### Transversal - Todos os Capítulos {#transversal---todos-os-capítulos}
Ligar **requisitos técnicos a obrigações legais** (NIS2, DORA, GDPR, AI Act). Coordenar auditorias e manter rastreabilidade documental.

---

## Referências aos Capítulos {#referências-aos-capítulos}

Para contexto e enquadramento completo:

- [Cap. 01 - Classificação de Aplicações](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)
- [Cap. 02 - Requisitos de Segurança](/sbd-toe/sbd-manual/requisitos-seguranca/intro)
- [Cap. 04 - Arquitetura Segura](/sbd-toe/sbd-manual/arquitetura-segura/intro)
- [Cap. 07 - CI/CD Seguro](/sbd-toe/sbd-manual/cicd-seguro/intro)
- [Cap. 08 - IaC e Infraestrutura](/sbd-toe/sbd-manual/iac-infraestrutura/intro)
- [Cap. 09 - Containers e Imagens](/sbd-toe/sbd-manual/containers-imagens/intro)
- [Cap. 12 - Monitorização e Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)
- [Cap. 13 - Formação e Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)
- [Cap. 14 - Governança e Contratação](/sbd-toe/sbd-manual/governanca-contratacao/intro)
