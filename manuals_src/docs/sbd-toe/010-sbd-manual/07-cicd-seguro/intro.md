---
id: intro
title: CI/CD Seguro
description: Práticas de segurança para pipelines de integração e entrega contínua, com foco em automação, rastreabilidade e controlo proporcional ao risco
tags: [cicd, segurança, pipelines, automação, proveniência, devsecops, risco]
sidebar_position: 0
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="operacional" title="Capítulo Operacional">

Este capítulo é considerado **operacional** no modelo *Security by Design - Theory of Everything (SbD-ToE)*.
A sua função é **aplicar, automatizar e validar** as práticas definidas nos capítulos basilares, garantindo a sua execução contínua e mensurável.

Os capítulos operacionais implementam o SbD-ToE em contextos técnicos específicos. Estes capítulos traduzem as prescrições basilares em práticas de **execução verificável**, promovendo a **integração contínua da segurança** ao longo do ciclo de vida do software.

</ChapterTypeCallout>

# CI/CD Seguro

Os pipelines de integração e entrega contínua (CI/CD) são o caminho por onde passa o código, onde se constroem os artefactos e se aplicam as validações, e por onde as versões são promovidas a produção. Se um pipeline for comprometido, todas as aplicações e serviços que dele dependem herdam esse risco.

Por isso, a segurança do pipeline faz parte da segurança do produto: proteger o código-fonte e o runtime da aplicação não chega, porque é o pipeline que leva o resto a produção, e tem de o fazer de forma íntegra e auditável.

O SbD-ToE estabelece aqui um corpo prescritivo para pipelines: como devem ser concebidos, governados e auditados para resistirem a ataques e prevenirem falhas.

> **Nota canónica.**  
> Um pipeline pode automatizar execução e produzir sinais (resultados, scores, recomendações), mas não substitui decisão humana em ações irreversíveis (promoção, deploy, bypass de gate). Com apetite AP3 declarado e a sua preparação, a decisão humana numa promoção ou num deploy que o *rollback* automático testado desfaz é a aprovação dos critérios ao abrigo dos quais a pipeline promove; o bypass de gate e o irreversível de facto ficam sempre humanos ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)).  
> Do mesmo modo, um output plausível não é evidência empírica: evidência significa execução observável (logs, *run ids*, *exit codes*, artefactos) e rastreabilidade verificável.

---

## 🧭 O que cobre tecnicamente {#-o-que-cobre-tecnicamente}

A segurança de CI/CD abrange domínios técnicos e organizacionais:

- **Definição e versionamento de pipelines** (YAML, scripts, templates)  
- **Ambientes de execução**: runners, agentes e containers de build  
- **Gestão de segredos e credenciais** utilizadas nos jobs  
- **Integração de scanners de segurança** (SAST, IaC, secrets, containers, SBOM)  
- **Assinatura e proveniência de artefactos** para garantir integridade  
- **Políticas de promoção e gates proporcionais ao risco**  
- **Rastreabilidade ponta-a-ponta** commit → pipeline → release  
- **Reprodutibilidade e determinismo operacional** suficientes para auditoria e investigação de incidentes (incluindo registo da configuração efetiva usada na execução, sem expor dados sensíveis)

---

## 📌 O que deve ser feito {#-o-que-deve-ser-feito}

Para que os pipelines CI/CD sejam confiáveis e auditáveis, a organização deve:

1. **Endurecer e isolar runners** por projeto, aplicação ou nível de risco.  
2. **Integrar scanners automáticos** em fases proporcionais ao impacto esperado, garantindo que os resultados correspondem a execução real e observável.  
3. **Proibir segredos estáticos** no código e no pipeline, com injeção a partir de cofre ou de variáveis protegidas da plataforma (`CIC-003`) e logs mascarados; OIDC e tokens de curta duração por nível, conforme a Política 18.  
4. **Verificar a integridade e registar a proveniência** dos artefactos e releases antes da promoção: hash verificado em L1, assinatura obrigatória a partir de L2 (Política 17 §4.2).  
5. **Impor gates de promoção** configurados por classificação de risco (L1, L2, L3), mantendo separação explícita entre *sinal automático* e *decisão de promoção*.  
6. **Registar exceções** de forma formal, temporária e auditável, com dono, prazo e compensações definidas.  
7. **Garantir rastreabilidade completa** para suportar auditorias e resposta a incidentes (commit → execução do pipeline → artefacto → release).  
8. **Minimizar exposição de contexto** em logs, artefactos intermédios e integrações externas, tratando qualquer sistema fora do controlo direto da organização como dependência e potencial canal de exfiltração.

---

## ⚙️ Como deve ser feito {#️-como-deve-ser-feito}

Os mecanismos técnicos que permitem implementar estas práticas incluem:

- Versionamento de pipelines em repositórios Git com revisão por PR  
- Uso de runners efémeros, não privilegiados e segregados  
- Integração de scanners de código, de dependências, de IaC e de containers, e de ferramentas de assinatura de artefactos  
- Configuração de OIDC e TTL curto para segredos, eliminando chaves *long-lived*  
- Assinatura automática de artefactos e proveniência conforme SLSA  
- Retenção estruturada de logs, metadados e correlações commit→pipeline→release  
- Registo controlado da configuração efetiva de execução (sem dados sensíveis), suportando reprodutibilidade e auditoria  
- Controlo de logging e *debug* (ativação temporária e auditável), prevenindo exposição de segredos, dados sensíveis ou propriedade intelectual

---

## 📆 Quando aplicar {#-quando-aplicar}

A disciplina de CI/CD Seguro acompanha toda a vida do projeto e deve ser aplicada:

- **Desde o arranque de um novo pipeline**, mesmo em MVPs  
- **Sempre que há promoção de releases** para ambientes superiores (em particular quando a ação é irreversível)  
- **Quando se alteram runners, tooling, gates ou segredos**  
- **Quando se integra qualquer dependência externa** no pipeline (scanners, serviços, repos, registries, etc.)  
- **Em auditorias regulares**, para garantir rastreabilidade, reprodutibilidade e conformidade  

---

## 👥 Quem está envolvido {#-quem-está-envolvido}

A segurança de CI/CD depende de papéis complementares:

| Papel/Função              | Contributo principal |
|---------------------------|----------------------|
| **Developer**             | Desenvolver pipelines, reagir a findings e manter qualidade do código |
| **DevOps / SRE**          | Endurecer runners, gerir automação e aplicar controlos operacionais |
| **AppSec Engineer**       | Definir políticas, thresholds de scanners e gates por risco |
| **GRC / Compliance** + **Auditores** | Verificar rastreabilidade, exceções e conformidade organizacional |

---

## 🎯 Para quê {#-para-quê}

- **Prevenir ataques à supply chain** explorando pipelines ou runners inseguros  
- **Proteger artefactos críticos**, garantindo que apenas código confiável é promovido  
- **Dar confiança organizacional**, demonstrando rastreabilidade a gestores, auditores e reguladores  
- **Permitir releases rápidas e seguras**, sem comprometer integridade nem conformidade  

---

## 📜 Políticas Organizacionais Relevantes {#-políticas-organizacionais-relevantes}

| Política organizacional         | Obrigatória | Aplicação | Conteúdo mínimo |
|---------------------------------|-------------|-----------|-----------------|
| [Política de CI/CD Seguro](/sbd-toe/assets/policies/policy-cicd-seguro)        | Sim         | Todos os projetos | Revisão por PR, runners seguros, scanners obrigatórios, gestão de segredos, assinatura/proveniência |
| [Política de Gestão de Segredos](/sbd-toe/assets/policies/policy-gestao-segredos)  | Sim         | DevOps / SRE, AppSec Engineer | OIDC/TTL curto, proibição de segredos estáticos, rotação periódica |
| [Política de Rastreabilidade e Auditoria](/sbd-toe/assets/policies/policy-rastreabilidade)     | Sim         | GRC / Compliance, Auditores | Logs correlacionados commit→pipeline→release, retenção mínima, export imutável |
| [Política de Gestão de Exceções de Segurança](/sbd-toe/assets/policies/policy-gestao-excecoes)      | Sim         | AppSec Engineer, GRC / Compliance | Registo formal, aprovações, prazo e compensações |
| [Política de Classificação de Risco Aplicacional](/sbd-toe/assets/policies/policy-classificacao-risco) | Sim         | Todas as aplicações classificadas (`CLA-001`) | Mapeamento entre nível de risco e controlos mínimos exigidos no pipeline |

As políticas organizacionais relevantes encontram-se descritas no Anexo de Políticas do Manual, incluindo: CI/CD Seguro, Gestão de Segredos, Rastreabilidade e Exceções.

---
