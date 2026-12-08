---
id: appsec-engineer
title: AppSec Engineer
sidebar_label: 🔐 AppSec Engineer
description: Responsabilidades do AppSec Engineer no SbD-ToE
tags: [appsec, seguranca, vulnerabilidades, responsabilidades]
sidebar_position: 5
---

# AppSec Engineer

## Visão Geral {#visão-geral}

O AppSec Engineer liga as normas à execução técnica. Transforma obrigações regulatórias em controlos concretos, auditáveis e proporcionais ao risco, e acompanha a sua aplicação ao longo de todo o ciclo de vida.

### Responsabilidades Principais {#responsabilidades-principais}
- Traduzem normas e regulamentos em requisitos técnicos
- Facilitam sessões de threat modeling e revisão da arquitetura
- Definem guidelines de desenvolvimento seguro
- Acompanham auditorias e produzem evidência de segurança

### Contexto Organizacional {#contexto-organizacional}
Atuam como ponto de ligação entre equipas técnicas e governação, assegurando rastreabilidade exigida por NIS2 e DORA. Sem AppSec, as políticas de segurança ficam desligadas da realidade técnica.

## Enquadramento Regulatório {#enquadramento-regulatório}

Essencial para:
- **NIS2**: Rastreabilidade e gestão de vulnerabilidades
- **DORA**: Governação de fornecedores e resiliência operacional
- **GDPR**: Security by design e privacy by default

---

## Atividades por Capítulo {#atividades-por-capítulo}

### Cap. 01 - Classificação de Aplicações {#cap-01---classificação-de-aplicações}
Rever classificação de criticidade sempre que houver alterações técnicas relevantes ou com cadência fixa (L1 anual, L2 semestral, L3 trimestral). Verificar se ameaças esperadas estão cobertas por controlos aplicados.

**User Stories:**
- [US-03: Revisão por alteração relevante (event-based)](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle#us-03---revisão-por-alteração-relevante-event-based) - Manter classificação atualizada
- [US-07: Revisão Periódica Time-Based da Classificação (Cadência Obrigatória)](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle#us-07---revisão-periódica-time-based-da-classificação-cadência-obrigatória) - Cadência fixa por nível
- [US-06: Mapeamento de ameaças por nível de risco](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle#us-06---mapeamento-de-ameaças-por-nível-de-risco) - Validar adequação de controlos

### Cap. 02 - Requisitos de Segurança {#cap-02---requisitos-de-segurança}
Estabelecer e manter catálogo de requisitos de segurança versionado e auditável ao longo do SDLC.

**User Stories:**
- [US-08: Catálogo de requisitos do projeto (criação e manutenção)](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-08---catálogo-de-requisitos-do-projeto-criação-e-manutenção) - Aplicação consistente e rastreável
- [US-22: Avaliação da exposição criptográfica](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-22) - Registo e plano de transição quando a protecção tem de valer para lá do horizonte (`ENC-010`)

### Cap. 03 - Threat Modeling {#cap-03---threat-modeling}
Documentar e aprovar formalmente riscos residuais identificados no threat modeling, garantindo decisões transparentes e auditáveis.

**User Stories:**
- [US-04: Justificação formal de risco aceite](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-04---justificação-formal-de-risco-aceite) - Decisões transparentes
- [US-16: Modelo de ameaças da fábrica de software](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-16) - Modelo de ameaças da fábrica, condição do apetite AP2/AP3 (com DevOps / SRE)

### Cap. 04 - Arquitetura Segura {#cap-04---arquitetura-segura}
Rever designs de arquitetura para garantir conformidade com padrões de segurança estabelecidos.

**User Stories:**
- [US-03: Revisão formal do design arquitetural](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-03---revisão-formal-do-design-arquitetural) - Validar conformidade técnica
- [US-20: Fontes de conhecimento e memória de um agente](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-20) - Fontes de conhecimento e memória dos agentes no *threat model* e na *eval suite* (com Arquitetos de Software)

### Cap. 05 - Dependências e SBOM {#cap-05---dependências-e-sbom}
Executar SCA automático em pipelines e formalizar exceções a CVEs com governação explícita. Auditar bibliotecas copiadas manualmente.

**User Stories:**
- [US-03: SCA automático com gates](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-03---sca-automático-com-gates) - Detetar CVEs antes de produção
- [US-04: Exceções a CVEs formais e temporárias](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-04---exceções-a-cves-formais-e-temporárias) - Governação de risco residual
- [US-09: Auditoria Periódica de Bibliotecas Copiadas Manualmente](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-09---auditoria-periódica-de-bibliotecas-copiadas-manualmente) - Bloqueio em CI/CD

### Cap. 06 - Desenvolvimento Seguro {#cap-06---desenvolvimento-seguro}
Validar dependências externas, registar exceções técnicas, rever guidelines trimestralmente, definir perfis de validação L1-L3, detetar padrões perigosos automaticamente.

**User Stories:**
- [US-03: Gestão de Dependências no Código](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-03---gestão-de-dependências-no-código) - Reduzir supply chain risk
- [US-05: Gestão de Exceções Técnicas](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-05---gestão-de-exceções-técnicas) - Rastreabilidade e revisão
- [US-07: Governação e Curadoria de Guidelines](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-07---governação-e-curadoria-de-guidelines) - Governação formal
- [US-10: Perfis de Validação por Nível de Risco (L1–L3)](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-10---perfis-de-validação-por-nível-de-risco-l1l3) - Adequação ao risco
- [US-13: Validação de Padrões Perigosos e Anti-patterns](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-13---validação-de-padrões-perigosos-e-anti-patterns) - Bloqueio com feedback educativo

### Cap. 07 - CI/CD Seguro {#cap-07---cicd-seguro}
Aplicar gates distintos por L1-L3 e garantir scanners de containers/SBOM em pipelines. Executar DAST em staging.

**User Stories:**
- [US-07: Gates por risco (separação sinal/decisão)](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-07---gates-por-risco-separação-sinaldecisão) - Segurança proporcional
- [US-08: Cobertura ampliada (containers e SBOM)](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-08---cobertura-ampliada-containers-e-sbom) - Containers e SBOM
- [US-11: Testes de segurança dinâmicos (DAST)](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-11---testes-de-segurança-dinâmicos-dast) - Validação comportamental
- [US-24: Agente que altera o pipeline ou os próprios *guardrails*](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-24) - Classe sensível: revisão humana; agente sem escrita directa

### Cap. 08 - IaC e Infraestrutura {#cap-08---iac-e-infraestrutura}
Governar módulos IaC com origem confiável, aplicar enforcement automático de políticas, auditar drift periodicamente.

**User Stories:**
- [US-04: Governança e origem confiável de módulos](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-04---governança-e-origem-confiável-de-módulos) - Reduzir supply chain risk
- [US-08: Enforcement automático de políticas](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-08---enforcement-automático-de-políticas) - Conformidade sistemática
- [US-11: Deteção e correção de drift](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-11---deteção-e-correção-de-drift) - Coerência IaC vs infraestrutura

### Cap. 09 - Containers e Imagens {#cap-09---containers-e-imagens}
Assinar todas as imagens digitalmente com proveniência verificável. Monitorizar comportamento de containers em runtime.

**User Stories:**
- [US-03: Assinatura e verificação de proveniência de imagens](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-03---assinatura-e-verificação-de-proveniência-de-imagens-com-cosign-e-rekor) - Integridade e origem
- [US-05: Monitorização e Resposta a Incidentes em Runtime](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-05---monitorização-e-resposta-a-incidentes-em-runtime) - Deteção de eventos suspeitos

### Cap. 10 - Testes de Segurança {#cap-10---testes-de-segurança}
Definir estratégia de testes por aplicação proporcional ao risco. Centralizar findings numa plataforma unificada e automatizar delivery às equipas.

**User Stories:**
- [US-01: Estratégia formal de testes por aplicação](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-01---estratégia-formal-de-testes-por-aplicação) - Cobertura proporcional ao risco
- [US-10: Gestão Centralizada de Findings com Triagem e SLA](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-10---gestão-centralizada-de-findings-com-triagem-e-sla) - Plataforma unificada
- [US-11: Feedback Automático de Findings às Equipas](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-11---feedback-automático-de-findings-às-equipas) - Delivery contextualizado
- [US-23: Confirmar a deteção durante os testes de segurança](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-23---confirmar-a-deteção-durante-os-testes-de-segurança) - Relatório de deteção com o SecOps

### Cap. 11 - Deploy Seguro {#cap-11---deploy-seguro}
Definir gates automáticos e thresholds no deploy. Executar validações técnicas com gates condicionais por risco.

**User Stories:**
- [US-03: Gates de aprovação no deploy](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-03---gates-de-aprovação-no-deploy) - Bloquear releases inseguras
- [US-11: Validações técnicas pré-deploy com gates condicionais](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-11---validações-técnicas-pré-deploy-com-gates-condicionais) - Validações técnicas proporcionais

### Cap. 12 - Monitorização e Operações {#cap-12---monitorização-e-operações}
Definir eventos e métricas críticas de segurança. Classificar domínios de monitorização, correlacionar eventos multi-fonte, afinar alertas, aplicar controlos proporcionais ao risco.

**User Stories:**
- [US-02: Definição de eventos e métricas críticas](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-02---definição-de-eventos-e-métricas-críticas) - Cobertura de riscos relevantes
- [US-06: Classificação e Cobertura de Domínios de Monitorização](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-06---classificação-e-cobertura-de-domínios-de-monitorização) - Cobertura proporcional
- [US-09: Correlação de Eventos e Deteção Comportamental](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-09---correlação-de-eventos-e-deteção-comportamental) - Deteção de padrões suspeitos
- [US-10: Validação e Tuning de Alertas](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-10---validação-e-tuning-de-alertas) - Reduzir falsos positivos
- [US-11: Proporcionalidade de Controlos por Risco (L1–L3) e Domínios](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-11---proporcionalidade-de-controlos-por-risco-l1l3-e-domínios) - Equilibrar custo e cobertura

### Cap. 13 - Formação e Onboarding {#cap-13---formação-e-onboarding}
Fornecer formação contínua por perfil, executar code clinics, manter trilhos formativos atualizados, aplicar formação proporcional ao risco, implementar quizzes de validação, definir DoD por formato.

**User Stories:**
- [US-02: Formação contínua por perfil](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-02---formação-contínua-por-perfil) - Atualização com práticas recentes
- [US-06: Code Clinics Estruturadas e Recorrentes](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-06---code-clinics-estruturadas-e-recorrentes) - Aprendizagem contínua
- [US-09: Manutenção e Atualização de Trilhos Formativos](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-09---manutenção-e-atualização-de-trilhos-formativos) - Refletir práticas atuais
- [US-10: Trilhos Formativos Proporcionais por Risco (L1–L3)](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-10---trilhos-formativos-proporcionais-por-risco-l1l3) - Adequação ao contexto
- [US-12: Validação de Conhecimento via Quizzes Estruturados](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-12---validação-de-conhecimento-via-quizzes-estruturados) - Registro auditável de competência
- [US-15: Formatos de Entrega e DoD por Formato](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-15---formatos-de-entrega-e-dod-por-formato) - Consistência e qualidade

### Cap. 14 - Governança e Contratação {#cap-14---governança-e-contratação}
Agregar práticas em dashboard organizacional, revisar exceções periodicamente, manter repositório de conformidade, executar validações periódicas, formalizar governação com alçadas, manter checklist centralizado, monitorizar fornecedores.

**User Stories:**
- [US-04: Rastreabilidade organizacional](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-04---rastreabilidade-organizacional) - Visibilidade e medição
- [US-07: Ciclo contínuo de revisão e reavaliação de exceções](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-07---ciclo-contínuo-de-revisão-e-reavaliação-de-exceções) - Validar mitigações
- [US-08: Repositório de conformidade por aplicação (controlo sistemático)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-08---repositório-de-conformidade-por-aplicação-controlo-sistemático) - Facilitar auditorias
- [US-10: Validação periódica de aplicações (ciclo de conformidade)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-10---validação-periódica-de-aplicações-ciclo-de-conformidade) - Detetar desvios
- [US-13: Controlo sistemático e periódico por capítulo SbD-ToE](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-13---controlo-sistemático-e-periódico-por-capítulo-sbd-toe) - Estado real de todas as práticas
- [US-18: Monitorização Contínua de Conformidade de Fornecedores (Alertas e Escalação)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-18---monitorização-contínua-de-conformidade-de-fornecedores-alertas-e-escalação) - Deteção de eventos em tempo real
- [US-23: Divulgação coordenada de vulnerabilidades](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-23---divulgação-coordenada-de-vulnerabilidades) - Canal publicado e relatos externos com prazos
- [US-24: Dependências criptográficas de fornecedores e serviços externos](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-24) - Dono e interface de cada dependência externa; CBOM ou declaração criptográfica do fornecedor em L3

---

## Referências aos Capítulos {#referências-aos-capítulos}

Para contexto e enquadramento completo:

- [Cap. 01 - Classificação de Aplicações](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)
- [Cap. 02 - Requisitos de Segurança](/sbd-toe/sbd-manual/requisitos-seguranca/intro)
- [Cap. 03 - Threat Modeling](/sbd-toe/sbd-manual/threat-modeling/intro)
- [Cap. 04 - Arquitetura Segura](/sbd-toe/sbd-manual/arquitetura-segura/intro)
- [Cap. 05 - Dependências e SBOM](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro)
- [Cap. 06 - Desenvolvimento Seguro](/sbd-toe/sbd-manual/desenvolvimento-seguro/intro)
- [Cap. 07 - CI/CD Seguro](/sbd-toe/sbd-manual/cicd-seguro/intro)
- [Cap. 08 - IaC e Infraestrutura](/sbd-toe/sbd-manual/iac-infraestrutura/intro)
- [Cap. 09 - Containers e Imagens](/sbd-toe/sbd-manual/containers-imagens/intro)
- [Cap. 10 - Testes de Segurança](/sbd-toe/sbd-manual/testes-seguranca/intro)
- [Cap. 11 - Deploy Seguro](/sbd-toe/sbd-manual/deploy-seguro/intro)
- [Cap. 12 - Monitorização e Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)
- [Cap. 13 - Formação e Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)
- [Cap. 14 - Governança e Contratação](/sbd-toe/sbd-manual/governanca-contratacao/intro)
- [Cap. 05 - Dependências e SBOM](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro)
- [Cap. 06 - Desenvolvimento Seguro](/sbd-toe/sbd-manual/desenvolvimento-seguro/intro)
- [Cap. 07 - CI/CD Seguro](/sbd-toe/sbd-manual/cicd-seguro/intro)
- [Cap. 08 - IaC e Infraestrutura](/sbd-toe/sbd-manual/iac-infraestrutura/intro)
- [Cap. 09 - Containers e Imagens](/sbd-toe/sbd-manual/containers-imagens/intro)
- [Cap. 10 - Testes de Segurança](/sbd-toe/sbd-manual/testes-seguranca/intro)
- [Cap. 11 - Deploy Seguro](/sbd-toe/sbd-manual/deploy-seguro/intro)
- [Cap. 12 - Monitorização e Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)
- [Cap. 13 - Formação e Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)
- [Cap. 14 - Governança e Contratação](/sbd-toe/sbd-manual/governanca-contratacao/intro)
