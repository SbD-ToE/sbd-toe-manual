---
id: intro
title: Dependências, SBOM e SCA
description: Princípios, práticas e controlos para garantir gestão segura de dependências, geração de SBOM e análise automatizada de composição de software
tags: [dependencias, sbom, sca, supply-chain, oss, cicd, governance]
sidebar_position: 0
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="operacional" title="Capítulo Operacional">

Este capítulo é considerado **operacional** no modelo *Security by Design - Theory of Everything (SbD-ToE)*.
A sua função é **aplicar, automatizar e validar** as práticas definidas nos capítulos basilares, garantindo a sua execução contínua e mensurável.

Os capítulos operacionais implementam o SbD-ToE em contextos técnicos específicos. Estes capítulos traduzem as prescrições basilares em práticas de **execução verificável**, promovendo a **integração contínua da segurança** ao longo do ciclo de vida do software.

</ChapterTypeCallout>

# Dependências, SBOM e SCA

O uso de **Open Source Software (OSS)** e bibliotecas de terceiros é comum e recomendado: acelera a entrega e evita reinventar a roda.  
Contudo, sem governação, surgem riscos materiais: componentes abandonados, CVEs conhecidos, pacotes maliciosos e falta de visibilidade da **cadeia de fornecimento**.

Este capítulo estabelece bases operacionais para uma gestão **segura, rastreável e auditável** de dependências, incluindo:
- SBOM atualizado por build,
- SCA integrado no CI/CD com *gates*,
- governação de exceções,
- **proibição de bibliotecas copiadas manualmente para o repositório**, e
- **automação de atualização com avaliação de impacto** (bots que abrem PRs quando a mudança é segura e solicitam intervenção humana quando há impacto no código).

Os requisitos aqui descritos aplicam-se a qualquer stack/língua.  
Focam-se em assegurar que:
- cada dependência é conhecida, aprovada e rastreável,
- cada build produz SBOM completo,
- vulnerabilidades são detetadas e triadas,
- **atualizações são automatizadas com análise de impacto** (semver, *release notes*, *changelogs*, testes e *static call graphs*),  
- nenhuma biblioteca entra “por cópia manual” fora do *package manager*.

> ⚠️ **Nota normativa - Limites do inventário de dependências**  
> O SBOM representa a melhor aproximação possível à composição de um sistema num dado momento, mas **não constitui uma verdade absoluta**.  
> Dependências podem ser introduzidas de forma indireta ou emergente (ex.: tooling, pipelines, code generation, runtime loading).  
> Este capítulo prescreve práticas explícitas para **definir fronteiras de inventário, detetar desvios e governar dependências não-intencionais**, assegurando controlo efetivo da cadeia de fornecimento de software.

Ligação a outros capítulos:
- **Cap. 02 - Requisitos de Segurança** (catálogo base; os requisitos `DEP-*` são deste capítulo),
- **Cap. 07 - CI/CD Seguro** (pipelines e gates),
- **Cap. 09 - Containers** (imagens como artefactos de supply chain),
- **Cap. 14 - Governança** (exigências a fornecedores).

---

## 🧭 O que cobre tecnicamente {#-o-que-cobre-tecnicamente}

- Gestão segura de dependências (OSS, comerciais, internas).
- Geração e manutenção de **SBOM** (CycloneDX/SPDX).
- Integração de **SCA** automatizado no CI/CD.
- Processo formal de **exceções** e aceitação de risco.
- **Repositórios internos** como fonte única de confiança.
- **Proibição de dependências copiadas localmente** (JS, PHP, DLLs, JARs, etc.).
- **Automação da atualização com avaliação de impacto** (Renovate/Dependabot/afins):
  - PRs automáticos quando o impacto é nulo/baixo (semver *patch*/*minor* compatível, testes verdes),
  - *handoff* para intervenção humana quando há impacto (major/breaking, APIs alteradas); com apetite AP2 ou AP3 declarado, nos termos da Política 13 §4.

---

## 🧪 Pilares de governação {#pilares-de-governação}

1. **Repositórios internos aprovados** como fonte única.  
2. **Política de dependências** com critérios de aprovação e *pinning*.  
3. **SBOM por build**, versionado e acessível.  
4. **SCA automático com gates** por severidade e criticidade (L1–L3).  
5. **Exceções formais** com prazo e mitigação compensatória.  
6. **Auditorias periódicas** para impedir bibliotecas copiadas manualmente.  
7. **Automação de atualização com avaliação de impacto** e integração nos testes/gates.

---

## ⚙️ Como deve ser feito {#️-como-deve-ser-feito}

- Configurar *package managers* para usarem **apenas** repositórios internos.  
- Gerar **SBOM** em cada build (CycloneDX/SPDX); arquivar.  
- Integrar **SCA** com bloqueio automático para CVEs de severidade crítica e elevada em todos os níveis, e também média em L3 (`DEP-002`).  
- Formalizar **exceções** (ex.: `excecoes.yaml`) e rever periodicamente.  
- Ativar **bots de atualização** com:
  - análise de *semver*, *release notes* e *diffs*,
  - execução de testes e validações (CI),
  - **PRs com *auto-merge*** condicionado a *no-impact* comprovado, só para *patch* e segurança em L2; em L3, com o apetite por omissão (AP1), revisão humana acelerada antes do *merge*; com apetite AP2 ou AP3 declarado, nos termos da Política 13 §4 (o *major* fica sempre com revisão humana),
  - marcação “requires-human” quando há impacto no código (*breaking*).  
- Remover bibliotecas copiadas manualmente e substituí-las por dependências declaradas.

---

## 📆 Quando aplicar {#-quando-aplicar}

- **Início**: política e configuração de repositórios internos.  
- **Nova dependência**: revisão de origem/licença/manutenção/CVEs.  
- **Build**: gerar SBOM + executar SCA.  
- **Release**: validar findings e exceções.  
- **Ciclo regular**: atualizar dependências (bots) e rever findings.  
- **CVE crítico**: avaliar impacto e remediar versões afetadas.

---

## 👥 Quem está envolvido {#-quem-está-envolvido}

| Papel/Função       | Contributo principal |
|--------------------|----------------------|
| **Developer / Lead** | Incluir dependências, triagem inicial, *pinning*, correções |
| **AppSec Engineer**           | Políticas, *tuning*, *gates*, exceções e revisão de risco |
| **DevOps / CI/CD**   | SBOM, SCA, repositórios internos, bots de atualização |
| **QA** | Evidências, testes de regressão, validação de PRs de bots |
| **Product Owner**    | Critérios de aceitação da release perante findings/risco residual; o *go/no-go* é aprovado conforme a Política 26 §4.1 |
| **GRC / Gestão**     | Auditoria, conformidade, retenção de evidências |

---

## 🎯 Para quê {#-para-quê}

- Reduzir risco de componentes vulneráveis/abandonados.  
- Garantir rastreabilidade e resposta rápida a CVEs.  
- **Acelerar *time‑to‑fix*** com bots que **avaliam impacto**, automatizam PRs seguros e solicitam intervenção humana quando necessário.  
- Evitar riscos ocultos (bibliotecas copiadas manualmente).  
- Cumprir SSDF, SLSA, NIS2 e boas práticas de mercado.

---

## 🧮 Aplicação proporcional L1–L3 {#-aplicação-proporcional-l1l3}

| Prática                       | L1 (baixo)                 | L2 (médio)                                 | L3 (alto/crit.)                                  |
|-------------------------------|----------------------------|--------------------------------------------|--------------------------------------------------|
| SBOM                          | Básico por build           | Completo por release, assinado (Política 11 §5.1) | Assinado + verificação de integridade            |
| SCA                           | Bloqueio High/Critical     | Bloqueio High/Critical                      | Bloqueio Medium+                                 |
| Pinning                       | Obrigatório                | Obrigatório                                 | Obrigatório + proveniência verificada            |
| Exceções                      | Registo simples: dono, prazo ≤ 90 dias, aprovador da Política 05 §6 | Formais + revisão periódica                 | Formais + validação executiva                    |
| Repositório interno           | Recomendado                | Obrigatório                                 | Obrigatório + assinatura/verificação              |
| Bibliotecas copiadas locais   | Proibidas (política)       | Auditoria periódica                         | Enforcement em CI/CD                              |
| **Bots de atualização**       | Recomendado                | Ativos com auto‑PR e *auto-merge* de *patch*/segurança *no‑impact* | Ativos + *impact analysis* + *canary* + *gates*; sem *auto-merge* em AP1 (revisão humana acelerada) |

---

## 📜 Políticas Organizacionais Relevantes {#-políticas-organizacionais-relevantes}

| Política                          | Obrigatória | Aplicação              | Conteúdo mínimo esperado                                  |
|----------------------------------|-------------|------------------------|-----------------------------------------------------------|
| [Política de Gestão de Dependências](/sbd-toe/assets/policies/policy-dependencias)         | Sim         | Todos os projetos      | Critérios de aprovação, *pinning*, bloqueio externo       |
| [Política de SBOM](/sbd-toe/assets/policies/policy-sbom)                 | Sim         | Todos os builds        | CycloneDX/SPDX, versionamento, retenção                   |
| [Política de Exceções a CVEs](/sbd-toe/assets/policies/policy-excecoes-cve)      | Sim         | Todos os projetos, com alçadas por nível desde L1 | Justificação, prazo, mitigação compensatória              |
| [Política de Gestão de Dependências, §5 — Proibição de bibliotecas locais](/sbd-toe/assets/policies/policy-dependencias#5-proibição-de-bibliotecas-locais)   | Sim         | Todos os repositórios  | Proibição de JS/PHP/DLL/JAR locais fora de *package manager* |
| [Política de Atualização Automática de Dependências](/sbd-toe/assets/policies/policy-atualizacao-automatica) | Sim   | L2–L3                   | Bots ativos, *impact analysis*, critérios de *auto‑merge*, *handoff* humano |
| [Política de Gestão de Exceções de Segurança](/sbd-toe/assets/policies/policy-gestao-excecoes) | Sim | Todos os projetos, sempre que há exceção | Processo formal de exceção a requisitos de supply chain: justificação, prazo e aprovação |

Na versão impressa, consultar o **Anexo de Políticas do Manual**, onde estas políticas estão consolidadas transversalmente.
