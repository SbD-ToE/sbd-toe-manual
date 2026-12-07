---
id: intro
title: Containers e Execução Isolada
description: Princípios, práticas e controlos para construir, validar e executar imagens de forma segura, auditável e rastreável
tags:
  [containers, imagens, supply-chain, proveniencia, assinatura, slsa, ssdf,
   registry, runtime-hardening, admission-control, kubernetes, cicd, dSOMM]
sidebar_position: 0
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="operacional" title="Capítulo Operacional">

Este capítulo é considerado **operacional** no modelo *Security by Design – Theory of Everything (SbD-ToE)*.
A sua função é **aplicar, automatizar e validar** as práticas definidas nos capítulos basilares, garantindo a sua execução contínua, mensurável e auditável.

Os capítulos operacionais assumem explicitamente o uso extensivo de automação no SSDLC moderno e tratam os **riscos introduzidos pelo próprio processo de execução**, não apenas pela tecnologia utilizada.

</ChapterTypeCallout>


# Containers e Execução Isolada

A execução em containers tornou-se a norma em pipelines de CI/CD e em produção.  
Esta ubiquidade trouxe ganhos significativos de agilidade e portabilidade, mas introduziu **novos riscos de processo** quando a construção, validação e promoção de imagens passam a ser fortemente mediadas por pipelines automatizados.

Hoje, imagens são frequentemente **derivadas, geradas, recombinadas ou promovidas automaticamente**, muitas vezes sem intervenção humana direta.  
Neste contexto, falhas de governação - e não apenas falhas técnicas - tornam-se o vetor dominante de compromisso.

Casos reais ilustram este risco: ataques por *typosquatting* em registries públicos, credenciais de cloud expostas num cluster Kubernetes cuja consola de administração não exigia autenticação (caso Tesla, 2018), e incidentes de cadeia de fornecimento como o **SolarWinds** demonstram que **artefactos aparentemente válidos podem ser operacionalmente inseguros**.

Este capítulo estabelece, por isso, as bases para uma execução **confiável, rastreável e auditável**, tratando containers como **artefactos de software completos**, sujeitos a decisão humana explícita, validação independente e evidência verificável ao longo de todo o ciclo. Onde a aplicação declarou apetite AP2 ou AP3, a decisão humana de promoção pode ser a aprovação dos critérios ao abrigo dos quais a pipeline promove ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)).

👉 O objetivo não é apenas garantir que “o container corre”, mas assegurar que **corre por decisão consciente, com risco conhecido e evidência suficiente**.


Os requisitos aqui prescritos aplicam-se tanto a:
- imagens de pipeline (*builders*, *runners*, jobs técnicos),
- como a imagens aplicacionais executadas em runtime (serviços, workloads, batch jobs).

Em ambos os casos, a automação **produz sinais**, não decisões.  
A aceitação do risco, a promoção entre ambientes e a autorização de execução são **responsabilidades humanas não delegáveis**.

Este capítulo articula-se diretamente com:
- **Cap. 05 - Dependências, SBOM e SCA**, tratando imagens como *supply chain artifacts* com proveniência verificável;
- **Cap. 07 - CI/CD Seguro**, onde o pipeline é reconhecido como ator crítico de risco;
- **Cap. 12 - Monitorização & Operações**, que assegura deteção e resposta em runtime.

---

## 🧭 O que cobre tecnicamente {#-o-que-cobre-tecnicamente}

A segurança de containers depende de uma **cadeia contínua de controlos**, desde o desenho da pipeline até à execução em produção.  
Qualquer quebra nesta cadeia compromete a confiança global.

Este capítulo cobre, de forma integrada:

- Seleção, validação e **fixação determinística** de imagens base.
- Execução em ambientes controlados (builders, runners, clusters).
- Assinatura e verificação de proveniência (ex.: SLSA, Sigstore).
- Hardening de runtime (non-root, capacidades mínimas, FS read-only).
- Políticas de execução e admissão (OPA, Kyverno).
- Integração segura com Kubernetes (RBAC, ServiceAccounts dedicadas, NetworkPolicy).
- Geração de SBOM e rastreabilidade **commit → pipeline → imagem → execução**.

Estas práticas não substituem decisão humana; fornecem **evidência técnica** que suporta essa decisão.

---

## 🧪 Pilares de governação {#-pilares-de-governação}

Sem governação explícita, a automação degrada-se rapidamente em confiança implícita.  
Este capítulo define pilares mínimos que garantem **disciplina operacional contínua**:

1. **Allowlist de registries e execução por digest**, prevenindo substituições silenciosas.
2. **Gestão de segredos fora da imagem**, com credenciais efémeras e auditáveis.
3. **RBAC mínimo e ServiceAccounts dedicadas**, nunca o *default SA* em L2/L3.
4. **NetworkPolicies com deny-all por namespace a partir de L2** e egress controlado, limitando o *blast radius*.
5. **Golden Base Images por stack**, com SLA de patching e descontinuação.
6. **Builders e runners efémeros, mínimos e assinados**, protegendo a cadeia de build.

🔬 Em contextos L3, aplicam-se ainda controlos reforçados como a **sandbox de kernel dedicada** (ex.: gVisor, Kata, Firecracker) para os workloads que executam código não confiável, a microssegmentação de rede, a deteção de *drift* e **promoção por estágios com aprovação explícita** (em apetite AP3, a dos critérios de promoção).

---

## ⚙️ Como deve ser feito {#️-como-deve-ser-feito}

A prática segura exige mecanismos **formais, repetíveis e auditáveis**.  
Resultados “plausíveis” ou “verdes” não substituem validação empírica.

De forma não exaustiva:

- Usar imagens base minimalistas, mantidas e verificadas.
- Assinar imagens e verificar proveniência antes da execução.
- Integrar scanners no CI/CD como **sinal**, com gates definidos por política.
- Executar containers com privilégios mínimos.
- Aplicar políticas de admissão sobre origem, digest, identidade e contexto.
- Gerar SBOM em cada build e ligar resultados ao pipeline.
- Manter registos auditáveis da decisão de aceitação e promoção.

Estes passos são obrigatórios porque **reduzem incerteza**, não porque eliminam risco.

---

## 📆 Quando aplicar {#-quando-aplicar}

Os controlos devem existir desde o desenho da pipeline e manter-se ao longo do ciclo:

- Design e evolução do CI/CD.
- Seleção e manutenção de imagens base.
- Cada build e release.
- Antes de qualquer promoção ou deploy.
- Após CVEs críticos ou alterações estruturais.

A aplicação contínua evita acumulação silenciosa de risco.

---

## 👥 Quem está envolvido {#-quem-está-envolvido}

A segurança de containers é transversal:

| Papel                   | Responsabilidade principal |
|-------------------------|----------------------------|
| **DevOps / SRE** | Definir imagens aprovadas, runners seguros e enforcement; garantir isolamento e políticas no cluster |
| **Developer**       | Usar imagens validadas e integrar controlos nos manifests |
| **AppSec Engineer**  | Validar cadeia de confiança e analisar sinais técnicos |
| **GRC / Compliance** | Manter evidência, rastreabilidade e políticas |

A ausência de um destes papéis compromete toda a cadeia.

---

## 🎯 Para quê {#-para-quê}

Containers inseguros comprometem diretamente a integridade organizacional.

Este capítulo permite:
- Evitar execução de código adulterado.
- Reduzir superfície de ataque em pipeline e produção.
- Sustentar auditorias com evidência verificável.
- Cumprir requisitos como NIS2, SSDF e SLSA.
- Responder rapidamente a incidentes em runtime.

Agilidade só é vantagem quando acompanhada de **confiança operacional**.

---

## 🧮 Aplicação proporcional L1–L3 {#-aplicação-proporcional-l1l3}

Nem todas as aplicações precisam do mesmo nível de controlo, mas todas precisam de algum.  
A proporcionalidade permite balancear custo, risco e complexidade:

| Prática                  | L1 (baixo) | L2 (médio) | L3 (alto/crit.) |
|---------------------------|------------|------------|-----------------|
| Scanner de imagens        | Bloqueio Critical | Bloqueio High/Critical | Bloqueio Medium+ |
| Assinatura + SLSA         | Recomendado| Obrigatório| Obrigatório |
| Digest-only / allowlist   | Bloqueio por origem (imagens base) | Bloqueio por origem + digest obrigatório | Bloqueio + digest-only |
| Segredos fora da imagem   | Obrigatório| Obrigatório| Obrigatório + rotação automática |
| RBAC/SA dedicadas         | Recomendado (menor privilégio obrigatório, `ACC-002`) | Obrigatório | Obrigatório + revisão periódica |
| NetworkPolicy (`CNT-012`) | Recomendado | Obrigatório: deny-all por namespace, com ingress explícito; egress crítico controlado | Obrigatório: L2 + microssegmentação e namespaces dedicados; egress total + auditoria |
| Renovação periódica de imagens base | Obrigatório (≤ 90 dias) | Obrigatório (≤ 60 dias) | Obrigatório (≤ 30 dias) |
| Catálogo formal de golden base images | Recomendado (basta a lista de origens aprovadas) | Obrigatório | Obrigatório + rollout acelerado |
| Builders ephemerais       | Recomendado| Obrigatório| Obrigatório + segmentação rede |
| Sandbox de kernel dedicada (ex.: gVisor/Kata) | -          | Recomendado p/ código não confiável | Obrigatório p/ código não confiável; recomendado p/ dados sensíveis |
| Drift & promoção estágios | -          | -          | Obrigatório em ambientes regulados |

---

## 📜 Políticas Organizacionais Relevantes {#-políticas-organizacionais-relevantes}

Políticas formais dão sustentabilidade a estas práticas.  
Elas garantem que não dependemos apenas da disciplina individual, mas de regras coletivas e auditáveis.

| Política organizacional         | Obrigatória | Aplicação | Conteúdo mínimo |
|---------------------------------|-------------|-----------|-----------------|
| [Política de Containers Seguros](/sbd-toe/assets/policies/policy-containers-seguros)  | Sim         | Todos os projetos | Allowlist de origens (digest-only a partir de L2), scanners, assinatura/proveniência, RBAC/SA, NetworkPolicy |
| [Política de Gestão de Segredos](/sbd-toe/assets/policies/policy-gestao-segredos)  | Sim         | DevOps / SRE, AppSec Engineer | OIDC/TTL curto, proibição de segredos na imagem, rotação |
| [Política de Rastreabilidade e Auditoria](/sbd-toe/assets/policies/policy-rastreabilidade)     | Sim | GRC / Compliance | Logs commit→pipeline→deploy, retenção, export imutável |
| [Política de Golden Base Images](/sbd-toe/assets/policies/policy-golden-base-images)  | Sim         | DevOps / SRE, AppSec Engineer | Catálogo, SLA de patching, depreciação |
| [Política de CI/CD Seguro](/sbd-toe/assets/policies/policy-cicd-seguro)    | Sim (builders efémeros a partir de L2) | DevOps / SRE | Builders efémeros, mínimos e assinados, cache controlada |

---
