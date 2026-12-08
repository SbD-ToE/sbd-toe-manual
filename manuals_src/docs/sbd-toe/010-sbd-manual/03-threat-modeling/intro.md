---
id: intro
title: Capítulo 3 - Threat Modeling
description: Identificação, análise e mitigação estruturada de ameaças durante o ciclo de desenvolvimento
tags: [threat-modeling, stride, linddun, requisitos, mitigacao, risco, arquitetura, SAMM, SSDF, SLSA, DSOMM]
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="basilar" title="Capítulo Basilar">

Este capítulo é considerado **basilar** no modelo *Security by Design - Theory of Everything (SbD-ToE)*.
A sua aplicação é **obrigatória** para garantir a coerência, rastreabilidade e eficácia das restantes práticas de segurança: em L2 e L3 na forma completa, e em L1 na análise LINDDUN leve quando a aplicação trata dados pessoais (`THR-003`).

A ausência ou aplicação parcial do Threat Modeling compromete a **ligação formal entre risco, arquitetura e requisitos**, tornando inviável uma adoção consistente do SbD-ToE.

</ChapterTypeCallout>

# Capítulo 3 - Threat Modeling

## 1. 🧭 O que cobre tecnicamente {#1--o-que-cobre-tecnicamente}

O **Threat Modeling** é a prática que permite antecipar ameaças reais antes da implementação, a partir da arquitetura, dos fluxos de dados e do contexto de risco da aplicação. É tratado como um processo de decisão estruturado, sujeito a validação humana e com produção de evidência verificável. A ausência de uma ameaça num modelo não prova que ela não exista, e por isso os riscos de omissão e de enviesamento devem ser assumidos e mitigados de forma explícita.

No SbD-ToE, o Threat Modeling constitui a **origem formal dos requisitos de mitigação**, ligando diretamente:
- a classificação de risco (Cap. 1),
- os requisitos de segurança (Cap. 2),
- e as decisões de arquitetura (Cap. 4).

Este capítulo cobre:

- A integração sistemática do threat modeling no ciclo de desenvolvimento
- Métodos estruturados de análise de ameaças (STRIDE, LINDDUN, PASTA)
- Criação e manutenção de modelos de ameaça baseados em arquitetura (DFDs, trust boundaries)
- Identificação de ameaças técnicas e de negócio relevantes
- Derivação explícita de requisitos e controlos a partir das ameaças identificadas
- Rastreabilidade entre ameaça → requisito → mitigação → validação
- Reutilização controlada de modelos em arquiteturas padronizadas
- **Extensão a sistemas AI/ML** — sistemas com componentes de inteligência artificial (LLMs, modelos preditivos, RAG, agentes autónomos) requerem threat modeling estendido com ameaças adversariais específicas (model poisoning, prompt injection, data exfiltration, AI supply chain compromise) catalogadas em MITRE ATLAS e NIST AI 100-2; ver [Metodologias — §AI/ML](./addon/metodologias-e-ferramentas#ai-ml) e requisito [THR-008](./addon/catalogo-requisitos-threat-modeling)
- **O ciclo de desenvolvimento com agentes e o atacante que usa IA** — quando são agentes a construir o software, a própria fábrica modela-se como sistema ([modelo da fábrica](./addon/metodologias-e-ferramentas#fabrica), US-16); a IA usada pelos atacantes muda os pressupostos do exercício ([o atacante que usa IA](./addon/metodologias-e-ferramentas#atacante-com-ia))

---

## 2. 🧪 Prescrição prática: o quê, quem, como, quando, porquê e para quê {#2--prescrição-prática-o-quê-quem-como-quando-porquê-e-para-quê}

### 🔐 Threat Modeling como elo entre risco, arquitetura e controlo {#-threat-modeling-como-elo-entre-risco-arquitetura-e-controlo}

O threat modeling liga a classificação de risco, a arquitetura e os controlos: é dele que os requisitos de segurança recebem o contexto, e os controlos aplicados a justificação da sua origem.

### 📌 O que deve ser feito {#-o-que-deve-ser-feito}

- Realizar threat modeling com base no **nível de risco da aplicação**
- Modelar fluxos de dados e limites de confiança com base em artefactos de arquitetura
- Identificar ameaças relevantes usando modelos reconhecidos
- Associar cada ameaça a:
  - um ou mais requisitos de mitigação,
  - controlos técnicos ou organizacionais,
  - e critérios de validação
- Documentar decisões, riscos aceites e ações futuras
- Validar o modelo de ameaças como parte da revisão de arquitetura

### ⚙️ Como deve ser feito {#️-como-deve-ser-feito}

- Utilizar diagramas claros e versionados (DFDs, context diagrams)
- Aplicar metodologias como STRIDE, LINDDUN ou PASTA de forma proporcional
- Integrar o exercício em rituais existentes (design review, refinamento técnico)
- Criar itens rastreáveis no backlog para cada mitigação relevante
- Alinhar requisitos derivados com o Catálogo de Requisitos (Cap. 2)
- Reutilizar modelos apenas quando a arquitetura e o contexto forem equivalentes

> As ferramentas especializadas apoiam o processo, sem substituir a análise humana nem a validação técnica.

### 📆 Quando aplicar {#-quando-aplicar}

- No início de projetos ou épicos relevantes
- Antes de integrações externas, exposições ou mudanças arquiteturais
- Sempre que a aplicação seja classificada como **L2 ou L3**
- Sempre que ocorram alterações que possam modificar o perfil de ameaça

### 👥 Quem está envolvido {#-quem-está-envolvido}

| Papel/Função              | Responsabilidades principais                                   |
|---------------------------|----------------------------------------------------------------|
| Arquitetos de Software / DevOps / SRE   | Facilitar o processo e manter os modelos atualizados           |
| Equipa de Desenvolvimento | Explicar fluxos, lógica e superfícies de ataque                |
| Segurança / AppSec        | Identificar ameaças, vetores e técnicas de ataque relevantes   |
| Product Owner / Negócio   | Validar impacto, prioridade e aceitabilidade do risco          |

---

## 3. ⚠️ Caveats e limitações {#3-️-caveats-e-limitações}

Um modelo demasiado abstrato deixa de servir para decidir, e a documentação que não é versionada perde valor operacional. As ferramentas automatizadas não capturam o contexto de negócio, e um exercício sem ligação a requisitos e ao backlog não produz efeito no que se constrói.

---

## 4. 💡 Exemplos e reutilização {#4--exemplos-e-reutilização}

- Exemplos de aplicação de STRIDE por tipo de arquitetura
- Exemplos de threat modeling focado em privacidade (LINDDUN)
- Exemplos de integração com ferramentas de suporte (ex.: IriusRisk)

---

## 5. 🔍 O que pode ser feito mais (e porquê) {#5--o-que-pode-ser-feito-mais-e-porquê}

- Criar bibliotecas internas de ameaças reutilizáveis por tipo de sistema
- Integrar o threat modeling com pipelines de validação e gates de arquitetura
- Usar o histórico de incidentes e findings para enriquecer os modelos
- Formar facilitadores técnicos para sessões iterativas e leves

---

## 🧩 Ligações a outros capítulos {#-ligações-a-outros-capítulos}

| Capítulo | Relação técnica |
|---------|-----------------|
| Cap. 1 – Classificação da Criticidade Aplicacional | Determina quando o threat modeling é obrigatório |
| Cap. 2 – Requisitos de Segurança | Recebe requisitos derivados das ameaças |
| Cap. 4 – Arquitetura Segura | Fonte primária dos artefactos modelados |
| Cap. 7 – CI/CD Seguro | Suporta rastreabilidade e validação |
| Cap. 10 – Testes de Segurança | Valida requisitos derivados |

---

> 📌 Este capítulo é obrigatório para aplicações L2 e L3, e em L1 na análise LINDDUN leve quando há dados pessoais (`THR-003`). É o mecanismo que garante que os requisitos de segurança respondem a ameaças reais e que a arquitetura é avaliada antes de a aplicação chegar a produção.

---

## 📜 Políticas Organizacionais Relevantes {#-políticas-organizacionais-relevantes}

| Política | Obrigatória? | Aplicação | Conteúdo mínimo |
|----------|--------------|-----------|------------------|
| [Política de Threat Modeling](/sbd-toe/assets/policies/policy-threat-modeling) | ✅ Sim (L2–L3; em L1, LINDDUN leve quando há dados pessoais) | AppSec, Arquitetura | Metodologia obrigatória, âmbito, artefactos mínimos, rastreabilidade e cadência |

[📎 Ver detalhe das políticas recomendadas para este capítulo](./policies-relevantes)  
Na versão impressa, consultar o **Anexo de Políticas Organizacionais do manual**.
