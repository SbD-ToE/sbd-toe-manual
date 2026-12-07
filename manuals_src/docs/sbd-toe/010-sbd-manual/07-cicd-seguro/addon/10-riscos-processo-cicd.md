---
id: riscos-processo-cicd
title: Riscos de Processo no CI/CD Moderno
description: Riscos introduzidos pela automação pervasiva no pipeline de CI/CD e respetivas medidas de controlo, validação e evidência
tags: [cicd, processo, automacao, risco, evidencias]
genia: process-risk-normalization
---

# Riscos de Processo no CI/CD Moderno

O pipeline de CI/CD é hoje um dos **ativos mais críticos** de qualquer organização que desenvolva software de forma contínua.  
Tudo o que chega a produção - código, configuração, infraestrutura, artefactos - passa inevitavelmente por este mecanismo.

Durante muito tempo, o CI/CD foi visto apenas como uma **ferramenta de automação**: compilar, testar, empacotar, distribuir.  
Essa visão já não é suficiente.

No contexto atual, o CI/CD é um **sistema de decisão operacional**, onde se determina, de forma automática ou semi-automática:

- o que pode avançar;
- o que deve ser bloqueado;
- quando uma versão é considerada aceitável;
- quem assume responsabilidade por uma promoção.

A adoção pervasiva de automação avançada - independentemente da tecnologia concreta - **não altera esta realidade**, mas **acentua os riscos de processo** associados ao pipeline.

Este documento identifica esses riscos e estabelece **prescrições claras de mitigação, validação e evidência**, assegurando que o CI/CD permanece:

- determinístico,
- auditável,
- reprodutível,
- governável,
- e com responsabilidade humana explícita.

---

## 🎯 Princípio fundamental {#-princípio-fundamental}

O CI/CD **pode executar ações**,  
**pode produzir sinais**,  
**pode gerar recomendações**.

Mas **não pode assumir responsabilidade**.

A decisão final sobre qualquer ação irreversível - promoção, deploy, rollback, exposição a utilizadores - é sempre humana, atribuída a um papel explícito e sustentada por evidência verificável. Com apetite AP3 declarado, a promoção e o deploy que o *rollback* automático testado desfaz não são irreversíveis para este efeito: decide-os o critério pré-aprovado, e responde quem o aprovou ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)).

---

## 🧭 CI/CD como sistema crítico de decisão {#-cicd-como-sistema-crítico-de-decisão}

Tratar o CI/CD como simples automação conduz a erros sistémicos.

Na prática, o pipeline:

- substitui antigos comités de release;
- codifica políticas organizacionais;
- materializa requisitos de segurança;
- cria ou destrói evidência de conformidade.

Qualquer falha conceptual neste ponto **propaga-se para todo o ciclo de vida**.

Por isso, os riscos associados à automação no CI/CD devem ser tratados **como riscos de processo**, e não como problemas técnicos isolados.

---

## ⚠️ Risco R1 - Não-determinismo do pipeline {#️-risco-r1---não-determinismo-do-pipeline}

### Descrição {#descrição}

Um pipeline torna-se não determinístico quando **execuções idênticas não produzem resultados equivalentes**, sem alteração explícita do código ou da configuração versionada.

Neste cenário, o resultado deixa de depender apenas de:

- código fonte;
- definição do pipeline;

e passa a depender de **contexto implícito**, muitas vezes não versionado nem controlado.

### Como surge {#como-surge}

- Configurações resolvidas dinamicamente em tempo de execução;
- Steps gerados ou alterados sem registo explícito;
- Dependências externas voláteis;
- Contexto ambiental não fixado.

### Impacto {#impacto}

- Impossibilidade de reproduzir builds históricos;
- Auditorias inconclusivas;
- Incidentes impossíveis de analisar retroativamente;
- Falsa confiança em resultados anteriores.

### Mitigações prescritas {#mitigações-prescritas}

- O pipeline deve ser tratado como **artefacto versionado**;
- A definição do pipeline deve ser **explícita e declarativa**;
- Separação clara entre:
  - definição do pipeline;
  - execução do pipeline;
  - resultados produzidos.

### Evidência mínima exigida {#evidência-mínima-exigida}

- Definição do pipeline versionada (ex.: YAML/DSL);
- Identificação inequívoca da versão executada;
- Logs completos de execução;
- Associação clara a commit/hash.

**Relaciona.** Viola `CIC-001`; materializa `MT-130`.

---

## ⚠️ Risco R2 - Confusão entre sugestão automática e decisão efetiva {#️-risco-r2---confusão-entre-sugestão-automática-e-decisão-efetiva}

### Descrição {#descrição-1}

Resultados apresentados como *scores*, *ratings*, *prioridades* ou *recomendações* são frequentemente interpretados, na prática, como **decisões finais**.

Esta confusão é subtil, mas perigosa:  
um *soft gate* mal definido transforma-se num *hard bypass*.

### Como surge {#como-surge-1}

- Linguagem ambígua nos outputs;
- Pressão operacional por velocidade;
- Automatização progressiva sem redefinição de responsabilidades.

### Impacto {#impacto-1}

- Promoções indevidas;
- Bypass silencioso de controlos de segurança;
- Dificuldade em atribuir responsabilidade após incidente.

### Mitigações prescritas {#mitigações-prescritas-1}

- Gates devem ser **explícitos, binários e inequívocos**;
- A decisão final deve exigir **aprovação humana nominal**; em AP3, a aprovação nominal é a dos critérios;
- Deve existir distinção formal entre:
  - sinal automático;
  - decisão de promoção.

### Evidência mínima exigida {#evidência-mínima-exigida-1}

- Registo da decisão;
- Identidade do responsável;
- Timestamp e contexto da aprovação;
- Referência à evidência considerada.

**Relaciona.** Viola `CIC-004`; materializa `MT-126`.

---

## ⚠️ Risco R3 - Evidência plausível sem execução empírica {#️-risco-r3---evidência-plausível-sem-execução-empírica}

### Descrição {#descrição-2}

Outputs bem estruturados, convincentes ou completos **não constituem evidência**, se não estiverem associados a execução real observável.

No CI/CD moderno, a aparência de rigor pode mascarar a ausência de validação efetiva.

### Como surge {#como-surge-2}

- Relatórios agregados sem ligação a execução concreta;
- Outputs sintetizados ou derivados;
- Abstração excessiva sobre testes ou scans.

### Impacto {#impacto-2}

- Auditorias falhadas;
- Falsa perceção de cobertura;
- Decisões baseadas em aparência, não em factos.

### Mitigações prescritas {#mitigações-prescritas-2}

- Evidência deve derivar sempre de **execução observável**;
- Cada resultado relevante deve ser rastreável a:
  - teste;
  - scan;
  - validação efetivamente executada;
- Outputs não verificáveis não devem ser aceites como evidência.

### Evidência mínima exigida {#evidência-mínima-exigida-2}

- Logs de execução;
- Artefactos produzidos;
- Códigos de retorno;
- Referência explícita à ação executada.

**Relaciona.** Viola `CIC-005`; materializa `MT-129`.

---

## ⚠️ Risco R4 - Exfiltração de segredos e contexto sensível {#️-risco-r4---exfiltração-de-segredos-e-contexto-sensível}

### Descrição {#descrição-3}

O pipeline manipula informação altamente sensível:

- código proprietário;
- segredos;
- configuração;
- artefactos intermédios;
- logs ricos em contexto.

Qualquer dependência externa ou mecanismo de exportação implícita constitui um vetor potencial de fuga.

### Como surge {#como-surge-3}

- Logging excessivo;
- Debug ativo em produção;
- Upload implícito de contexto;
- Falta de segregação de dados.

### Impacto {#impacto-3}

- Exposição de segredos;
- Fuga de propriedade intelectual;
- Incumprimento legal ou contratual.

### Mitigações prescritas {#mitigações-prescritas-3}

- Princípio do mínimo contexto necessário;
- Redução sistemática de logging sensível;
- Políticas explícitas de uso de sistemas externos;
- Revisão regular de configuração e outputs.

### Evidência mínima exigida {#evidência-mínima-exigida-3}

- Políticas aplicáveis;
- Configuração validada;
- Revisões documentadas;
- Evidência de controlo de logs.

**Relaciona.** Viola `CIC-003`; materializa `MT-120`, `MT-131`.

---

## ⚠️ Risco R5 - Diluição de responsabilidade operacional {#️-risco-r5---diluição-de-responsabilidade-operacional}

### Descrição {#descrição-4}

Quando o pipeline “decide”, ninguém decide.

A ausência de um responsável humano explícito destrói a noção de não-repúdio e compromete a governação do processo.

### Como surge {#como-surge-4}

- Automatização sem redefinição de papéis;
- Falta de ownership claro por ambiente;
- Ambiguidade organizacional.

### Impacto {#impacto-4}

- Incidentes sem responsável;
- Escaladas ineficazes;
- Falhas de governação e auditoria.

### Mitigações prescritas {#mitigações-prescritas-4}

- Cada promoção deve ter um **owner humano explícito**; em AP3, quem aprovou os critérios ao abrigo dos quais promove;
- Responsabilidades devem estar associadas a papéis claros;
- Ações irreversíveis exigem decisão nominativa.

### Evidência mínima exigida {#evidência-mínima-exigida-4}

- Mapping papel → ação;
- Registos de promoção;
- Histórico completo de decisões.

**Relaciona.** Viola `CIC-011`; materializa `MT-128`.

---

## 📊 Síntese operacional dos riscos {#-síntese-operacional-dos-riscos}

| Risco | Onde ocorre | Mitigação chave | Evidência exigida |
|-----|------------|----------------|------------------|
| R1 | Definição do pipeline | Versionamento explícito | YAML + logs |
| R2 | Gates de decisão | Aprovação humana (em apetite AP3, dos critérios) | Registo nominal |
| R3 | Outputs | Execução observável | Artefactos |
| R4 | Execução | Contenção de contexto | Políticas |
| R5 | Promoção | Responsabilidade clara | Audit trail |

---

## 🧩 Conclusão {#-conclusão}

A automação no CI/CD **não é o problema**.  
O problema surge quando a automação **substitui implicitamente decisão, responsabilidade ou evidência**.

Um pipeline bem desenhado:

- acelera o processo;
- reforça a segurança;
- melhora a qualidade;
- e **aumenta**, em vez de reduzir, a capacidade de governação.

Este documento estabelece os invariantes necessários para que o CI/CD continue a ser um **instrumento de controlo confiável**, mesmo num contexto de automação pervasiva e crescente complexidade.

