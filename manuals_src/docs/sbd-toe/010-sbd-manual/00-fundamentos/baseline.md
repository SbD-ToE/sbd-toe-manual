---
id: baseline
title: Obrigações Mínimas Transversais
sidebar_label: 🛡️ Baseline Obrigatório
description: O núcleo duro de práticas que todas as aplicações devem cumprir, independentemente do nível de risco
tags: [obrigacoes, baseline, minimo, must, nis2, dora, gdpr]
sidebar_position: 4
---

# Obrigações Mínimas Transversais

A segurança de software precisa de um piso mínimo comum que não dependa da criticidade de cada aplicação. Sem ele, cada equipa decide por si: algumas aplicam práticas robustas, outras nenhuma, e o conjunto fica inconsistente e difícil de auditar.

As **obrigações mínimas transversais** são, por isso, a base do SbD-ToE. Somam-se à proporcionalidade L1–L3 como uma camada uniforme: seja qual for a aplicação, existe sempre um conjunto de controlos elementares implementados.

Estas obrigações aplicam-se ao código e à aplicação, e também aos processos, pipelines, ambientes, automações e integrações externas que participem no ciclo de vida do software.

Deixar de aplicar uma obrigação mínima é uma decisão organizacional formal, que deve ser explicitamente justificada, aprovada e rastreável conforme o modelo de governação do SbD-ToE (Cap. 14).

---

## 🎯 O Núcleo Duro: 8 Obrigações Transversais {#-o-núcleo-duro-8-obrigações-transversais}

Independentemente do nível de risco, **todas as aplicações** devem implementar:

### 1️⃣ **Classificação da Criticidade** (Cap. 01) {#1️⃣-classificação-da-criticidade-cap-01}
**O quê**: Antes de iniciar qualquer desenvolvimento, classificar o nível de risco da aplicação (L1, L2, L3).

**Porquê**: Sem classificação não há como determinar que práticas aplicar, e a decisão de investimento em segurança fica arbitrária.

**Responsável**: Product Owner, Arquiteto, CISO

**Regulamentos**: NIS2 (assessment de risco), DORA (classificação de criticidade)

---

### 2️⃣ **Requisitos Mínimos de Segurança** (Cap. 02) {#2️⃣-requisitos-mínimos-de-segurança-cap-02}
**O quê**: Definir e rastrear um conjunto mínimo de requisitos de segurança que a aplicação deve cumprir.

**Porquê**: Requisitos explícitos permitem que DevOps e QA validem a implementação; sem eles, a segurança fica por definir.

**Responsável**: Product Owner, AppSec, QA

**Regulamentos**: NIS2 (medidas técnicas), GDPR (data protection by design)

---

### 3️⃣ **Gestão Explícita de Dependências** (Cap. 05) {#3️⃣-gestão-explícita-de-dependências-cap-05}
**O quê**: Manter um inventário atualizado de todas as dependências críticas (frameworks, bibliotecas, sistemas). Incluir versões e alertas de vulnerabilidades.

**Porquê**: Dependências não geridas ou desatualizadas trazem vulnerabilidades conhecidas por corrigir, uma das falhas básicas que os relatórios de incidentes descrevem de forma recorrente (ver [Estudos de Incidentes Reais](#estudos-de-incidentes-reais)). O inventário é também a base da resposta a incidentes.

**Responsável**: DevOps, Developers, AppSec

**Regulamentos**: NIS2 (supply chain risk), DORA (vendor management)

---

### 4️⃣ **Coding Guidelines Básicas e Validação Automática** (Cap. 06) {#4️⃣-coding-guidelines-básicas-e-validação-automática-cap-06}
**O quê**: Aplicar um conjunto mínimo de guidelines de código seguro (ex.: evitar injection, validar inputs, usar hashing seguro). Configurar SAST (Static Application Security Testing) automático em todas as builds.

**Porquê**: Guidelines e SAST combinados detetam cedo uma parte das vulnerabilidades triviais; o custo operacional e os limites da deteção estão descritos em [Pragmatismo e Aplicação Universal](#-pragmatismo-e-aplicação-universal).

**Responsável**: Developers, AppSec, DevOps

**Regulamentos**: GDPR (security by design), NIS2 (medidas técnicas)

---

### 5️⃣ **Pipelines CI/CD com Verificações Mínimas** (Cap. 07) {#5️⃣-pipelines-cicd-com-verificações-mínimas-cap-07}
**O quê**: Executar pipelines CI/CD com gates mínimos de segurança (SAST, dependency scanning, secret scanning). Nunca fazer deploy sem validações.

**Porquê**: Pipelines automáticos aplicam as mesmas verificações a cada alteração, sem depender de um passo manual que pode ser esquecido. Estas verificações podem ser totalmente automatizadas, desde que os critérios de execução e bloqueio sejam objetivos, determinísticos e auditáveis. A validação automática substitui a aprovação humana quando o dono dessa aprovação a aceitou como suficiente e determinística; o que dela se desvia volta a ele como exceção.

**Responsável**: DevOps, AppSec

**Regulamentos**: NIS2 (controlo de alterações), DORA (change management)

---

### 6️⃣ **Registo e Monitorização Essencial** (Cap. 12) {#6️⃣-registo-e-monitorização-essencial-cap-12}
**O quê**: Ativar logging mínimo em todos os serviços (eventos de autenticação, alterações críticas, erros), em formato estruturado e persistido fora da instância (`OPS-001`). A partir de L2, correlacionar logs em ponto central e monitorizar anomalias.

**Porquê**: Logs são o alicerce da deteção de incidentes e da accountability regulatória.

**Responsável**: DevOps, Ops, CISO

**Regulamentos**: NIS2 (logging de incidentes), DORA (monitoring), GDPR (audit trails)

---

### 7️⃣ **Formação Inicial em Segurança** (Cap. 13) {#7️⃣-formação-inicial-em-segurança-cap-13}
**O quê**: Garantir que todos os membros da equipa (Developers, QA, DevOps, etc.) recebem formação inicial obrigatória em segurança de software, alinhada aos papéis.

**Porquê**: Os controlos dos outros capítulos pressupõem pessoas que os conheçam e os saibam aplicar, e a formação inicial dá esse ponto de partida a cada papel.

**Responsável**: CISO, Security Champion, Gestão

**Regulamentos**: NIS2 (competência), DORA (staff training)

---

### 8️⃣ **Cláusulas Mínimas de Segurança em Fornecedores** (Cap. 14) {#8️⃣-cláusulas-mínimas-de-segurança-em-fornecedores-cap-14}
**O quê**: Incluir em contratos com fornecedores/terceiros cláusulas mínimas de segurança (compromisso com responsabilidade de dados, direito de auditoria, notificação de incidentes).

**Porquê**: Fornecedores e terceiros com acesso a dados, código ou sistemas trazem risco que a organização não controla diretamente. Sem cláusulas contratuais, não há forma de exigir o seu cumprimento.

**Responsável**: GRC, CISO, Jurídico

**Regulamentos**: NIS2 (cadeia de fornecimento), DORA (vendor management), GDPR (data processors)

---

## 📊 Mapa de Cobertura {#-mapa-de-cobertura}

| Obrigação | Capítulo | Responsável | Validação |
|-----------|----------|-------------|-----------|
| 1. Classificação | 01 | Product Owner / Arquiteto | Aprovador por nível (`CLA-002`) |
| 2. Requisitos | 02 | AppSec / Product Owner | QA / GRC |
| 3. Dependências | 05 | DevOps / Developers | Ferramentas SCA / AppSec |
| 4. Coding Guidelines | 06 | Developers | Ferramentas SAST / Code review |
| 5. CI/CD Gates | 07 | DevOps | Pipelines automáticos |
| 6. Logging | 12 | DevOps / Ops | Ferramentas de monitorização / Auditores |
| 7. Formação | 13 | CISO / Security Champion | Registo de presenças |
| 8. Contratos | 14 | GRC / Jurídico | Revisão de contratos / Auditores |

---

## 💡 Racional Técnico-Científico {#-racional-técnico-científico}

A definição destas obrigações mínimas baseia-se em:

### Estudos de Incidentes Reais {#estudos-de-incidentes-reais}
Os relatórios de incidentes publicados, como o Verizon DBIR e o ENISA Threat Landscape, descrevem de forma recorrente incidentes com origem em falhas básicas: credenciais comprometidas, vulnerabilidades conhecidas por corrigir, falta de registo. São contexto para a escolha destas obrigações, não prova da sua eficácia; os números de cada edição aplicam-se à população e ao período que essa edição estuda.

### OWASP Top 10 {#owasp-top-10}
As obrigações mínimas tratam as categorias do OWASP Top 10 (edição de 2021), sem garantir que as previnem:
- **A01 Broken Access Control** → Requisitos claros (obrigação 2)
- **A02 Cryptographic Failures** → Requisitos e guidelines de código (2, 4)
- **A03 Injection** → Guidelines de código e SAST no pipeline (4, 5)
- **A04 Insecure Design** → Requisitos e classificação de risco (1, 2); o threat modeling (Cap. 03) aprofunda
- **A05 Security Misconfiguration** → Guidelines e verificações no pipeline (4, 5)
- **A06 Vulnerable and Outdated Components** → Gestão de dependências (3)
- **A07 Identification and Authentication Failures** → Requisitos (2)
- **A08 Software and Data Integrity Failures** → Verificações no pipeline (5)
- **A09 Security Logging and Monitoring Failures** → Registo e monitorização (6)
- **A10 SSRF** → Requisitos e guidelines (2, 4); o threat modeling (Cap. 03) aprofunda

### Modelos de Maturidade {#modelos-de-maturidade}
As práticas destas obrigações correspondem a práticas de base dos modelos de maturidade usados como referência (OWASP SAMM, BSIMM). É uma correspondência de conteúdo, não uma medição: o Manual não afirma que todas as organizações maduras as partilham.

---

## ⚖️ Baseline vs. Proporcionalidade (L1–L3) {#️-baseline-vs-proporcionalidade-l1l3}

As obrigações mínimas não substituem a proporcionalidade L1–L3; somam-se a ela.

```
┌──────────────────────────────────────┐
│   8 Obrigações Mínimas (SEMPRE)      │
├──────────────────────────────────────┤
│  L1 (Baixo Risco)                    │
│  - Mínimos acima + validações básicas│
├──────────────────────────────────────┤
│  L2 (Risco Moderado)                 │
│  - Mínimos + práticas robustas       │
│  - Threat modeling, security reviews │
├──────────────────────────────────────┤
│  L3 (Risco Crítico)                  │
│  - Mínimos + aplicação integral      │
│  - Red teaming, auditorias rigorosas │
└──────────────────────────────────────┘
```

O que muda entre níveis é a intensidade, a profundidade e a formalização; o baseline é transversal e aplica-se em todos.

---

## 🔄 Pragmatismo e Aplicação Universal {#-pragmatismo-e-aplicação-universal}

Há também uma razão de eficiência: em muitos casos, aplicar certas práticas a todas as aplicações dá menos trabalho do que discuti-las caso a caso.

### Exemplos Práticos {#exemplos-práticos}

**SAST em todos os repositórios**  
→ Há ferramentas open source sem custo de licença; o custo operacional (configuração, triagem de resultados, manutenção) existe sempre.  
→ Detecta cedo uma parte dos defeitos triviais; a taxa de falsos positivos depende da ferramenta, da configuração e do código.

**Dependency scanning automático em pipelines**  
→ Um job padrão em todos os projetos simplifica a política.  
→ Evita a discussão, biblioteca a biblioteca, sobre se cada uma é crítica.

**Logging e monitorização por defeito**  
→ A partir de L2, ativar collectors em todos os serviços facilita auditorias.  
→ Dá a base para detectar incidentes; a rapidez da detecção depende da monitorização e da resposta.

**Templates contratuais mínimos**  
→ Aplicar cláusulas iguais a todos os fornecedores reduz a negociação e mantém a posição jurídica consistente.

---

## 📋 Checklist de Implementação {#-checklist-de-implementação}

Para cada aplicação, validar:

- [ ] **Classificação (L1/L2/L3)** documentada e aprovada
- [ ] **Requisitos de segurança mínimos** definidos e rastreados
- [ ] **SBOM/inventário de dependências** atualizado
- [ ] **SAST configurado** e integrado em CI/CD
- [ ] **Dependency scanning ativo** com alertas
- [ ] **Coding guidelines** distribuídas à equipa
- [ ] **CI/CD gates** implementados (SAST, deps, secrets)
- [ ] **Logging mínimo** implementado, estruturado e persistido fora da instância (centralizado a partir de L2)
- [ ] **Monitorização essencial** ativa a partir de L2 (alertas críticos e deteção de anomalias; `OPS-005`, `LOG-007`)
- [ ] **Formação de segurança** completada por todos
- [ ] **Cláusulas contratuais** em vigor com os fornecedores

---

## 🔗 Alinhamento Regulatório {#-alinhamento-regulatório}

As 8 obrigações contribuem para vários regimes; não equivalem a conformidade com nenhum deles. A cobertura obrigação a obrigação, com o que o Manual cobre, as lacunas declaradas e o que fica fora de âmbito, está nas páginas do [cross-check normativo](/sbd-toe/cross-check-normativo/intro).

### NIS2 (Directive on Network and Information Security) {#nis2-directive-on-network-and-information-security}
- Contribuem para as medidas técnicas do art. 21.º (registo, monitorização, gestão de vulnerabilidades, avaliação de risco). Ver o [cross-check NIS2](/sbd-toe/cross-check-normativo/nis2/intro).

### DORA (Digital Operational Resilience Act) {#dora-digital-operational-resilience-act}
- Contribuem sobretudo as obrigações 5 a 8 (pipeline, registo, formação, fornecedores). Ver o [cross-check DORA](/sbd-toe/cross-check-normativo/dora/intro).

### GDPR (General Data Protection Regulation) {#gdpr-general-data-protection-regulation}
- Contribuem sobretudo as obrigações 2, 4 e 6 para a proteção de dados desde a conceção e a segurança do tratamento. Ver o [cross-check RGPD](/sbd-toe/cross-check-normativo/gdpr/intro).

### PCI-DSS (Payment Card Industry) {#pci-dss-payment-card-industry}
- Referência usada, sem cross-check publicado nem mapeamento requisito a requisito. Há sobreposição temática com vários requisitos da norma; isso não é conformidade.

### **ISO/IEC 27001** {#isoiec-27001}
- Referência usada, sem cross-check publicado. Várias obrigações correspondem a controlos do anexo A; a correspondência não está mapeada controlo a controlo.

---

## 📈 Impacto Esperado {#-impacto-esperado}

Com as 8 obrigações implementadas, esperam-se efeitos nesta direcção. São **hipóteses**, sem eficácia demonstrada pelo Manual: dependem do contexto, do ponto de partida e da qualidade da implementação, e cada organização mede-as com os KPIs dos capítulos.

| Área | Efeito esperado (hipótese) |
|---------|---------|
| **Vulnerabilidades triviais** | Menos, por guidelines e SAST |
| **Incidentes por dependências** | Menos, por SCA e inventário |
| **Tempo de detecção (MTTD)** | Menor, por registo e monitorização |
| **Tempo de resposta (MTTR)** | Menor, por registos centralizados |
| **Preparação para auditoria** | Maior, por rastreabilidade |
| **Custo de remediação** | Menor, por detecção mais cedo |

---

## 🎯 Próximos Passos {#-próximos-passos}

1. **Avaliar o estado atual**: que obrigações estão implementadas e quais faltam.
2. **Priorizar as lacunas**, começando, como recomendação, pelas obrigações 1, 2, 5 e 7.
3. **Atribuir responsáveis**: cada obrigação tem um dono.
4. **Fixar o prazo** para implementar as oito obrigações.
5. **Medir** cada obrigação com os KPIs do capítulo correspondente.

---

**Leitura Relacionada**:
- [Papéis e Responsabilidades](./roles-responsabilidades/intro) - Quem implementa cada obrigação
- [Cap. 01 - Classificação](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro) - Como classificar aplicações
- [Cap. 02 - Requisitos](/sbd-toe/sbd-manual/requisitos-seguranca/intro) - Como definir requisitos

---

**Nota final**: o baseline aplica-se sempre, e a forma de o implementar varia com a organização. Uma organização pequena pode cumprir as oito obrigações com ferramentas open source; uma grande organização fá-lo-á com processos formalizados e com a conformidade regulatória que lhe é exigida.
