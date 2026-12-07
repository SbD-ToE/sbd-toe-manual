---
id: catalogo-requisitos-arquitetura
title: Catálogo de Requisitos de Arquitectura Segura
description: Catálogo canónico de requisitos de segurança estruturais e de design (ARC-001 a ARC-013), organizados por nível de risco, com critérios de aceitação para revisão de arquitectura, ADRs e auditorias técnicas.
requirement_class: dominio
tags: [tipo:catalogo, classe:dominio, tema:arquitetura, ARC, rastreabilidade, L1, L2, L3, threat-modeling, zonas-de-confianca, ADR, auditoria]
sidebar_position: 1
---

<!--template: sbdtoe-addon -->

# Catálogo de Requisitos de Arquitectura Segura

## Âmbito: requisitos estruturais e de design {#âmbito-requisitos-estruturais-e-de-design}

Este catálogo cobre **requisitos de segurança que se aplicam à concepção, documentação e revisão da arquitectura do sistema** - as propriedades estruturais que devem estar garantidas antes e independentemente da implementação. Incluem-se: definição de zonas de confiança, minimização da superfície de exposição, documentação de decisões de design, integração de threat modeling no processo de arquitectura, padrões reutilizáveis aprovados e versionamento de diagramas.

Para o mapeamento completo de todos os catálogos de requisitos do SbD-ToE por domínio técnico, prefixo canónico e responsável, consultar [Cap. 02 - Mapeamento de Catálogos](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#mapeamento-de-catalogos).

Os requisitos aqui definidos são avaliados em **revisões de arquitectura**, na aprovação de decisões estruturais e em auditorias técnicas - não em testes de runtime nem em pipelines de CI/CD.

> **Sobre a curadoria:** Este catálogo foi consolidado a partir de práticas reconhecidas - NIST SSDF, OWASP SAMM, ISO/IEC 27001, threat modeling frameworks (STRIDE, PASTA) e práticas de arquitectura segura. Deve ser adaptado ao contexto organizacional e revisto com cada ciclo de arquitectura significativo.

Para a instanciação em projecto e a nomenclatura operacional de rastreabilidade (`SEC-Lx-ARC-CODIGO`), ver [Taxonomia e Rastreabilidade](/sbd-toe/sbd-manual/requisitos-seguranca/addon/taxonomia-rastreabilidade).

---

## Convenções {#convenções}

| Símbolo | Significado |
|---------|-------------|
| ✔ | Requisito obrigatório para este nível |
| - | Não aplicável ou não obrigatório a este nível |

Os níveis são cumulativos: L3 inclui todos os requisitos de L1 e L2; L2 inclui todos os de L1.

---

## Catálogo ARC - Arquitectura Segura {#catálogo-arc---arquitectura-segura}

Requisitos que garantem que o sistema é concebido, documentado e revisto com controlos estruturais proporcionais ao seu nível de risco.

| ID | Nome | L1 | L2 | L3 | Critério de aceitação |
|----|------|:--:|:--:|:--:|----------------------|
| ARC-001 | Zonas de confiança identificadas e documentadas | ✔ | ✔ | ✔ | Diagrama com zonas de confiança delimitadas, identificadas e justificadas; versionado em repositório; revisto na última revisão de arquitectura. |
| ARC-002 | Exposição externa minimizada e justificada | ✔ | ✔ | ✔ | Inventário de componentes expostos externamente; cada exposição acompanhada de justificação técnica e controlo associado (gateway, proxy, WAF, ACL). |
| ARC-003 | Revisão de arquitectura com foco em segurança | - | ✔ | ✔ | Registo formal de revisão (ata, checklist ou relatório AppSec) com data, participantes e decisões; proporcional ao nível de risco da aplicação. |
| ARC-004 | Decisões de arquitectura documentadas | - | ✔ | ✔ | ADR (Architecture Decision Record) ou equivalente para cada decisão estrutural significativa; campos: responsável, data, alternativas consideradas e justificação. |
| ARC-005 | Threat modeling integrado nos fluxos críticos | - | ✔ | ✔ | Resultado de threat modeling disponível com ameaças identificadas, fluxos de dados críticos cobertos e mitigações registadas; ligado ao diagrama de arquitectura. |
| ARC-006 | Controlos técnicos de isolamento entre domínios sensíveis | ✔ | ✔ | ✔ | Evidência de isolamento activo entre domínios sensíveis: políticas de rede, firewalls lógicos ou segmentação de APIs; testável e auditável. As regras de filtragem de rede que protegem a aplicação (*security groups*, *network policies*, regras de firewall e de WAF) estão definidas como código, cada uma justificada, com dono e aprovada; a criação, a alteração e a remoção ficam registadas; as regras são revistas anualmente em L1 e L2 e semestralmente em L3, e as obsoletas removidas (cadência: escolha do Manual). A firewall da rede da organização fica fora do âmbito. |
| ARC-007 | Padrões de arquitectura reutilizáveis e aprovados | - | ✔ | ✔ | Repositório de padrões aprovados com data de última revisão; evidência de uso de padrão aprovado registada em revisão de arquitectura. |
| ARC-008 | Fluxos de dados entre zonas de confiança protegidos | ✔ | ✔ | ✔ | Diagrama de fluxo de dados (DFD) com controlos explícitos em cada fronteira de confiança; actualizado e versionado. |
| ARC-009 | Alterações significativas desencadeiam nova revisão | - | ✔ | ✔ | Processo documentado que define o limiar de "alteração significativa"; evidência de revisão executada após a última alteração que atingiu esse limiar. |
| ARC-010 | Diagramas de arquitectura versionados e acessíveis | ✔ | ✔ | ✔ | Diagrama no repositório com histórico de versões; acessível às equipas relevantes; revisto pelo menos anualmente ou por release significativo. |
| ARC-011 | Segmentação lógica e física entre ambientes | - | - | ✔ | Evidência de segregação de rede, permissões e identidade entre dev, staging e prod; documentada e verificável. |
| ARC-012 | Critérios formais de aprovação para aplicações de risco elevado | - | - | ✔ | Checklist formal de aprovação preenchido e assinado por responsável de segurança; registo de aprovação anterior ao deploy em produção. A aprovação assinada vale para a entrada em produção (*go-live*) e para as releases que mudam a arquitectura, não para cada release; as alterações das classes sensíveis do apetite ficam, além disso, em AP1. |
| ARC-013 | Validação automática de topologia em CI/CD ou como código | - | - | ✔ | Job de CI com output de validação de topologia (ex: Cartography, diagramas-como-código, checkov para topologia); logs de execução disponíveis. |
| ARC-014 | Padrões arquitetónicos específicos para sistemas com componentes AI/ML | - | ✔ | ✔ | Sistemas que integram componentes AI/ML (LLMs, modelos preditivos, RAG, agentes autónomos) têm padrões arquitetónicos dedicados: trust boundaries explícitas entre training data / model artifacts / inference endpoints / tool invocations agenticas; controlos de input sanitization e output filtering específicos para prompt injection directa e indirecta (LLM01-2025, `AML.T0051.001`); rate limiting e isolamento de chamadas a LLM; aprovação de tool invocations agenticas com escopo limitado (`AML.T0086`); proveniência de modelos e datasets documentada (`AML.T0010`, LLM03-2025); arquitectura considera scenarios de model theft (ML05-2023) e training data poisoning (`AML.T0020`); zonas de confiança incluem componentes AI como participantes distintos (não como bibliotecas opacas). Supervisão humana mínima, proporcional à autonomia: quem supervisiona pode ignorar ou anular o *output* do componente, parar o componente em estado seguro ou passar a um *fallback* sem IA, e recebe sinais de anomalia (degradação, *drift*, respostas fora do esperado). Em sistemas que geram ou manipulam imagem, vídeo ou áudio realistas: filtros e classificadores de segurança de conteúdo na entrada e na saída, que bloqueiam a geração de imagens íntimas não consentidas de pessoas identificáveis e de material de abuso sexual de crianças; a utilização indevida detectada é bloqueada, registada e corrigida. Quando um agente guarda memória entre sessões, a memória é tratada como um armazém de dados do sistema: está definido quem pode escrever nela e o quê, e cada entrada guarda a sua origem; o acesso está isolado por utilizador, por tarefa e por cliente; a retenção e o apagamento estão definidos, e os dados pessoais que lá ficam seguem as regras de tratamento da aplicação; o que se lê da memória entra no contexto do modelo como conteúdo não confiável ([fontes de conhecimento do agente](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#rag-patterns)). |
| ARC-015 | Agentes AI operam como *principals* isolados com mandate e least privilege | - | ✔ | ✔ | Quando o sistema inclui agentes autónomos que invocam *tools* (criar PR, ler segredos, deploy, escrever em sistemas externos), cada agente é tratado como um **principal não-humano distinto**, com identidade própria (workload identity efémera via OIDC), *scope* mínimo necessário por *tool* e por ambiente, e nunca reutiliza credenciais humanas. Em níveis de autonomia A2+ (ver Cap. 02 — [níveis de autonomia](../../requisitos-seguranca/addon/governanca-automatismos#niveis-autonomia)), a arquitectura inclui adicionalmente: (1) **intent declaration** estruturada antes de cada *tool call* destrutivo, registada em audit ([`REQ-AGN-004`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)); (2) **aprovação humana out-of-band** para acções com efeito destrutivo ou em sistemas externos críticos (LLM06-2025 — Excessive Agency); (3) **kill-switch operacional** que revoga credenciais e termina sessões em segundos ([`REQ-AGN-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)); (4) **audit completo por tool invocation** (timestamp, agent identity, scope, intent declarado, acção real, outcome) integrado com observabilidade do Cap. 12 (`AML.M0024` AI Telemetry Logging). A aprovação *out-of-band* segue o grau de autonomia, como na [Política 16 §11.2](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#112-regras-operacionais-para-a2): em A3 é substituída por *revert* automático e notificação, em A4 por auditoria periódica. Nos agentes de um sistema de IA de risco elevado, a supervisão humana que o AI Act exige não é retirada pelo apetite ([invariante 2](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-invariantes)). |

---

## Notas explicativas {#notas-explicativas}

- **ARC-003**: A revisão pode ser feita com checklist estruturado, peer review de arquitectura ou workshop de AppSec; o formato é proporcional à complexidade da aplicação.
- **ARC-005**: O threat modeling neste contexto é aplicado como instrumento de revisão de arquitectura - complementar ao processo autónomo de threat modeling descrito no Cap. 03.
- **ARC-009**: Define-se "alteração significativa" como qualquer mudança que afecte fronteiras de confiança, fluxos de dados críticos, exposição externa ou decisões de isolamento documentadas.
- **ARC-011**: Aplica-se tanto a isolamento de rede (VLANs, namespaces, peering policies) como a isolamento de identidade (IAM policies, service accounts distintas, sem cross-env credentials).
- **ARC-013**: Ferramentas de exemplo: validação de diagramas `.drawio` como código, Cartography para análise de grafo de infra, ou verificações de topologia em pipelines Terraform/Pulumi.
- **Saúde operacional em arquitectura**: Para serviços L2/L3, a revisão de arquitectura deve verificar que componentes críticos em runtime têm um sinal observável de saúde/prontidão, ou equivalente nativo da plataforma, representado no modelo de monitorização operacional (`OPS-015`). A preocupação arquitectural é desenhabilidade e controlo de exposição; a obrigação operacional permanece em `OPS-015`.

### Nota detalhada — ARC-014 {#arc-014}

Componentes AI/ML introduzem três classes de trust boundaries que não existem em arquitecturas tradicionais — (1) **training-time boundary** entre datasets externos e pipeline de treino (alvo de data poisoning); (2) **inference-time boundary** entre input do utilizador e contexto do modelo (alvo de prompt injection directa e indirecta); (3) **agentic boundary** entre output do modelo e tool invocations executadas (alvo de exfiltration via AI agent tools, `AML.T0086`). A arquitectura deve marcar estas boundaries explicitamente em DFDs e definir controlos de fronteira proporcionais ao risco. A análise de threat modeling associada usa MITRE ATLAS como catálogo complementar a STRIDE (ver Cap. 03 — [Metodologias AI/ML](../../threat-modeling/addon/metodologias-e-ferramentas#ai-ml)).
### Nota detalhada — ARC-015 {#arc-015}

ARC-014 cobre *componentes AI/ML em geral*; ARC-015 especializa-se no caso em que esses componentes **executam acções** com efeito em sistemas externos via *tool invocation*. A diferença importa porque a superfície de ataque deixa de ser apenas o modelo e passa a incluir o conjunto fechado de *tools* que o agente pode invocar, a identidade com que opera e a fronteira `agentic → tool` (ver Cap. 03 — [Playbook agentic](../../threat-modeling/addon/metodologias-e-ferramentas#playbook-agentic)). O alinhamento com Zero Trust (NIST SP 800-207) é directo: o agente é mais um *principal* não-humano sujeito aos mesmos princípios de identidade efémera, *scope* mínimo e auditoria contínua aplicados a *workload identities* tradicionais. Em A2+ exige-se adicionalmente *intent declaration* e *kill-switch* — não como controlos cosméticos, mas como mecanismos que tornam visível e reversível aquilo que o agente fez no mundo real.

---

> Para critérios de validação por requisito, método e papel responsável, consultar o [Plano de Validação Arquitetural](./validacao-arquitetural).
> Para rastreabilidade entre requisitos, decisões e evidência, consultar [Rastreabilidade Arquitetural](./rastreabilidade-arquitetural).
> Para gestão de excepções a estes requisitos, consultar [Gestão de Excepções](./excecoes).
