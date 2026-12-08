---
id: devops-sre
title: DevOps / SRE
sidebar_label: ⚙️ DevOps / SRE
description: Responsabilidades de DevOps/SRE no SbD-ToE
tags: [devops, sre, cicd, responsabilidades]
sidebar_position: 4
---

# DevOps / SRE

## Visão Geral {#visão-geral}

DevOps / SRE automatizam a entrega e operam a infraestrutura. Integram a segurança nos pipelines e no runtime desde o início, com verificações que validam e bloqueiam código inseguro antes de chegar a produção.

### Responsabilidades Principais {#responsabilidades-principais}
- Integram verificações de segurança em pipelines (Cap. 07)
- Automatizam criação de SBOM e scans de dependências (Cap. 05)
- Garantem execução segura de IaC e containers (Cap. 08-09)
- Mantêm monitorização contínua em produção (Cap. 12)

### Contexto Organizacional {#contexto-organizacional}
Respondem diretamente a requisitos de DORA (resiliência operacional digital) e NIS2 (medidas técnicas adequadas). São a ponte entre desenvolvimento e operações seguras.

## Enquadramento Regulatório {#enquadramento-regulatório}

Essenciais para:
- **DORA**: Resiliência operacional digital
- **NIS2**: Implementação de medidas técnicas adequadas

---

## Atividades por Capítulo {#atividades-por-capítulo}

### Cap. 01 - Classificação de Aplicações {#cap-01---classificação-de-aplicações}
Classificar artefactos técnicos (Dockerfile, pipeline, IaC, imagens) com a mesma criticidade da aplicação, garantindo que controlos de segurança acompanham a integridade da entrega.

**User Stories:**
- [Classificação de artefactos técnicos](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle) - Rastreabilidade de segurança em artefactos

### Cap. 02 - Requisitos de Segurança {#cap-02---requisitos-de-segurança}
Garantir que pipeline CI/CD verifica automaticamente requisitos de segurança (SAST, SCA, DAST, SBOM, assinaturas), bloqueando merges e releases não conformes.

**User Stories:**
- [US-10: Gates automáticos em CI/CD para requisitos de segurança](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-10---gates-automáticos-em-cicd-para-requisitos-de-segurança) - Verificação automática de requisitos
- [US-11: Geração de SBOM e assinatura de artefactos de build](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-11---geração-de-sbom-e-assinatura-de-artefactos-de-build) - SBOM e assinaturas no pipeline
- [US-20: Revogação de artefacto comprometido](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-20---revogação-de-artefacto-comprometido) - Versão comprometida removida e dependentes notificados (com AppSec Engineer)

### Cap. 03 - Threat Modeling {#cap-03---threat-modeling}
Atualizar modelo de ameaça em alterações significativas e integrar validações no pipeline para revisão automática.

**User Stories:**
- [US-03: Atualização do modelo após alteração técnica](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-03---atualização-do-modelo-após-alteração-técnica) - Manter modelo atualizado
- [US-05: Gate de controlo de consistência no CI/CD](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-05---gate-de-controlo-de-consistência-no-cicd) - Validações automáticas
- [US-07: Reutilização controlada e revisão de modelos anteriores](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-07---reutilização-controlada-e-revisão-de-modelos-anteriores) - Ferramentas para consistência
- [US-16: Modelo de ameaças da fábrica de software](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-16) - Diagrama e inventário da plataforma para o modelo de ameaças da fábrica (com AppSec Engineer)

### Cap. 04 - Arquitetura Segura {#cap-04---arquitetura-segura}
Validar controlos de arquitetura no pipeline (topologia, IaC, policies). Implementar segregação de ambientes (dev, QA, stage, prod) com isolamento lógico e físico.

**User Stories:**
- [US-07: Validação arquitetural automatizável no CI/CD (quando aplicável)](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-07---validação-arquitetural-automatizável-no-cicd-quando-aplicável) - Garantir conformidade automática
- [US-17: Segmentação de ambientes e validação de topologia como código (L3)](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-17---segmentação-de-ambientes-e-validação-de-topologia-como-código-l3) - Isolamento com permissões mínimas

### Cap. 05 - Dependências e SBOM {#cap-05---dependências-e-sbom}
Automatizar geração e gestão de SBOM, integrando análise de vulnerabilidades em dependências no pipeline.

**User Stories:**
- [US-02: SBOM em cada build](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-02---sbom-em-cada-build) - Rastreabilidade completa de componentes
- [US-06: Repositórios internos como fonte única](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-06---repositórios-internos-como-fonte-única) - Proveniência e consistência
- [US-08: Automação da atualização com avaliação de impacto](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-08---automação-da-atualização-com-avaliação-de-impacto) - PRs seguros automatizados
- [US-10: Inventário e SBOM por Build](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-10---inventário-e-sbom-por-build) - SBOM assinado por artefacto
- [US-11: Alertas sobre Vulnerabilidades em Componentes Usados](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-11---alertas-sobre-vulnerabilidades-em-componentes-usados) - Notificações proativas
- [US-17: Dependências criptográficas identificadas e CBOM por versão](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-17) - Bibliotecas e serviços criptográficos identificados; CBOM ligado ao SBOM a partir de L2

### Cap. 06 - Desenvolvimento Seguro {#cap-06---desenvolvimento-seguro}
Integrar linters e SAST no pipeline para detetar falhas precocemente e gerar evidência contínua de conformidade.

**User Stories:**
- [US-04: Automatização em CI/CD (Linters & SAST)](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-04---automatização-em-cicd-linters--sast) - Linters e SAST automáticos
- [US-09: Gate de Segurança Pré-release](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-09---gate-de-segurança-pré-release) - Consolidação de evidências
- [US-12: Validações Locais Obrigatórias (Pre-commit)](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-12---validações-locais-obrigatórias-pre-commit) - Pre-commit hooks

### Cap. 07 - CI/CD Seguro {#cap-07---cicd-seguro}
Desenhar pipelines com scanners, gates e assinaturas de release, garantindo que apenas artefactos validados avançam entre fases.

**User Stories:**
- [US-02: Design seguro dos pipelines (versionamento, determinismo e revisão)](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-02---design-seguro-dos-pipelines-versionamento-determinismo-e-revisão) - Pipelines versionados e auditáveis
- [US-04: Gestão de segredos](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-04---gestão-de-segredos) - OIDC com TTL curto
- [US-05: Isolamento de runners](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-05---isolamento-de-runners) - Runners ephemerais e segregados
- [US-06: Assinatura e proveniência](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-06---assinatura-e-proveniência) - Confiança em artefactos
- [US-13: Validação de integridade de imagens base](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-13---validação-de-integridade-de-imagens-base) - Proteção contra supply chain
- [US-24: Agente que altera o pipeline ou os próprios *guardrails*](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-24) - Classe sensível: revisão humana; agente sem escrita directa

### Cap. 08 - IaC {#cap-08---iac}
Aplicar enforcement de políticas em IaC com *policy-as-code*, validando conformidade antes do deployment.

**User Stories:**
- [US-01: Backend remoto, locking e rastreabilidade](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-01---backend-remoto-locking-e-rastreabilidade) - Estado seguro e sem drift
- [US-02: Segregação de ambientes, tagging e permissões mínimas](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-02---segregação-de-ambientes-tagging-e-permissões-mínimas) - Isolamento e rastreabilidade
- [US-05: Rastreabilidade, versionamento e naming](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-05---rastreabilidade-versionamento-e-naming) - Histórico completo com rollback
- [US-06: Revisão formal de plan antes de apply](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-06---revisão-formal-de-plan-antes-de-apply) - Validação de impacto
- [US-09: Assinatura e Proveniência de artefactos IaC](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-09---assinatura-e-proveniência-de-artefactos-iac) - Integridade ponta-a-ponta
- [US-10: Gestão de segredos e identidades para IaC](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-10---gestão-de-segredos-e-identidades-para-iac) - OIDC com permissões mínimas
- [US-12: Rollback e salvaguarda de destroy](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-12---rollback-e-salvaguarda-de-destroy) - Pontos de restauração
- [US-20: Agente que aplica IaC](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-20) - `apply` só pelo pipeline; IAM, rede e `destroy` sempre com aprovação humana

### Cap. 09 - Containers e Imagens {#cap-09---containers-e-imagens}
Executar scanners de vulnerabilidades em cada build, validar execuções com políticas formais (OPA/Kyverno), gerar SBOM automaticamente, impor allowlist de registries e digest SHA256, proibir credenciais estáticas, aplicar RBAC mínimo e NetworkPolicy, manter catálogo de Golden Images.

**User Stories:**
- [US-02: Validação automática de vulnerabilidades em imagens no pipeline CI/CD](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-02---validação-automática-de-vulnerabilidades-em-imagens-no-pipeline-cicd) - SCA com bloqueio automático
- [US-04: Aplicação de políticas formais de segurança no runtime por policy-as-code](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-04---aplicação-de-políticas-formais-de-segurança-no-runtime-com-opakyverno) - OPA/Kyverno para validação
- [US-06: Geração e Rastreabilidade de SBOM em Imagens](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-06---geração-e-rastreabilidade-de-sbom-em-imagens) - SBOM versionado por build
- [US-07: Governação de Registries com Allowlist e Digest-Only](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-07---governação-de-registries-com-allowlist-e-digest-only) - Allowlist + digest SHA256
- [US-08: Gestão de Segredos Fora da Imagem com OIDC e Workload Identity](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-08---gestão-de-segredos-fora-da-imagem-com-oidc-e-workload-identity) - Identidades efémeras
- [US-09: RBAC Mínimo e ServiceAccounts Dedicadas](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-09---rbac-mínimo-e-serviceaccounts-dedicadas) - Isolamento por workload
- [US-10: Segmentação de Rede e NetworkPolicy](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-10---segmentação-de-rede-e-networkpolicy) - NetworkPolicy por namespace
- [US-11: Golden Base Images com Patching Automático](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-11---golden-base-images-com-patching-automático) - Catálogo padronizado com SLA
- [US-12: Builders e Runners Ephemerais, Assinados e com Auditoria](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-12---builders-e-runners-ephemerais-assinados-e-com-auditoria) - Proteção do pipeline CI/CD

### Cap. 10 - Testes de Segurança {#cap-10---testes-de-segurança}
Integrar gates automáticos no pipeline (SAST/SCA/IAST) com thresholds por Lx. Centralizar findings numa plataforma unificada e automatizar delivery às equipas.

**User Stories:**
- [US-04: Gates de segurança no CI/CD](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-04---gates-de-segurança-no-cicd) - Thresholds por nível de criticidade
- [US-10: Gestão Centralizada de Findings com Triagem e SLA](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-10---gestão-centralizada-de-findings-com-triagem-e-sla) - Plataforma unificada
- [US-11: Feedback Automático de Findings às Equipas](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-11---feedback-automático-de-findings-às-equipas) - Delivery contextualizado
- [US-24: Critérios que um agente não consegue contornar](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24) - Detecção no pipeline de testes alterados ou enfraquecidos (com QA)

### Cap. 11 - Deploy Seguro {#cap-11---deploy-seguro}
Executar deploy apenas de artefactos assinados e versionados. Implementar rollback rápido testado periodicamente, ativar monitorização pós-deploy, implementar feature flags com metadados, garantir que segredos nunca são embebidos, implementar deploy progressivo (canary/blue-green).

**User Stories:**
- [US-01: Deploy apenas de artefactos assinados](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-01---deploy-apenas-de-artefactos-assinados) - Integridade criptográfica
- [US-04: Rollback rápido e testado](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-04---rollback-rápido-e-testado) - Documentado e validado
- [US-06: Monitorização pós-deploy](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-06---monitorização-pós-deploy) - Deteção de anomalias
- [US-07: Controlo de execução com feature flags](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-07---controlo-de-execução-com-feature-flags) - Metadados e expiração
- [US-08: Gestão segura de segredos no deploy](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-08---gestão-segura-de-segredos-no-deploy) - Zero segredos em artefactos
- [US-10: Deploy progressivo com estratégias canary/blue-green](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-10---deploy-progressivo-com-estratégias-canaryblue-green) - Canary/Blue-Green
- [US-12: Rollback estruturado por tipo (binário, configuração, BD, infra)](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-12---rollback-estruturado-por-tipo-binário-configuração-bd-infra) - Procedimentos de rollback testados

### Cap. 12 - Monitorização e Operações {#cap-12---monitorização-e-operações}
Configurar ambientes de produção com monitorização contínua e coordenar resposta a alertas. Garantir segurança e integridade de logs (retenção WORM), integrar com SIEM.

**User Stories:**
- [US-06: Classificação e Cobertura de Domínios de Monitorização](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-06---classificação-e-cobertura-de-domínios-de-monitorização) - Cobertura proporcional ao risco
- [US-07: Segurança e Integridade de Logs](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-07---segurança-e-integridade-de-logs) - Retenção WORM + acesso restrito
- [US-08: Integração com SIEM e Normalização de Eventos](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-08---integração-com-siem-e-normalização-de-eventos) - Parsing e normalização
- [US-19: Cópias de segurança com restauro testado e objetivos de recuperação](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-19---cópias-de-segurança-com-restauro-testado-e-objetivos-de-recuperação) - Restauro testado face ao RTO e ao RPO
- [US-22: Migração de dados protegidos por criptografia](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-22) - Plano para os dados guardados quando muda o algoritmo, incluindo cópias de segurança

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
