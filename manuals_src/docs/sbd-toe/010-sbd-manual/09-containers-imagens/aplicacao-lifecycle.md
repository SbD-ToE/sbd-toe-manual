---
id: aplicacao-lifecycle
title: Como Fazer
description: Como aplicar as práticas prescritas de segurança em containers ao longo do ciclo de vida de desenvolvimento e operação
tags: [tipo:aplicacao, ciclo-vida, containers, imagens, seguranca, isolamento, sbom, supply-chain]
genia: us-format-normalization
---

# Aplicação ao Ciclo de Vida - Containers e Execução Isolada

Garantir a segurança de *containers* não é apenas uma preocupação de runtime: envolve decisões desde a seleção da imagem base até ao modo como estas imagens são executadas, monitorizadas e auditadas.  
Este capítulo mostra, de forma prescritiva e integrada, como aplicar controlos técnicos e de governação em cada fase do ciclo de vida.

---

## 🧭 Quando aplicar {#-quando-aplicar}

Os riscos associados a containers surgem em diferentes momentos: na escolha da imagem base, na forma como é construída, nas políticas aplicadas em produção e até na reação a incidentes.  
A tabela seguinte sintetiza **quando cada prática deve ser aplicada** e qual a justificação que suporta a sua necessidade.

| Fase SDLC | Ação | Justificação |
|-----------|------|--------------|
| Design / Planeamento | Definir baseline de segurança para imagens e runtime | Evitar vulnerabilidades desde a conceção |
| Desenvolvimento | Construção de imagens a partir de bases confiáveis e **pinned** | Mitigar risco de supply chain |
| CI/CD | Linters, SCA e scanners de imagens automáticos em pipelines | *Shift-left* de vulnerabilidades e misconfigs |
| Pré-produção | Assinatura de imagens, validação de proveniência, políticas Admission Control | Garantir integridade antes do go-live |
| Produção | Monitorização de execução, runtime enforcement e resposta a incidentes | Minimizar impacto de exploração em execução |

---

## 👥 Quem executa cada ação {#-quem-executa-cada-ação}

A segurança em containers exige uma **responsabilidade partilhada**.  
Cada papel contribui com uma parte da cadeia de confiança, e apenas a colaboração entre equipas garante que o ciclo de vida se mantém íntegro.

| Papel | Responsabilidades principais |
|-------|-------------------------------|
| **Developer** | Especificar dependências, construir imagens seguras, corrigir vulnerabilidades identificadas |
| **DevOps / SRE** | Manter repositórios de imagens confiáveis, configurar pipelines, *enforcing* Admission Control |
| **AppSec Engineer** | Definir políticas, rever alertas críticos, validar conformidade com baseline de segurança |
| **GRC / Compliance** | Validar registos de conformidade, exceções e governação sobre imagens e runtime |

---

## ✅ Gates de decisão humana e evidência mínima {#-gates-de-decisão-humana-e-evidência-mínima}

Neste capítulo, os mecanismos automáticos (scanners, linters, policies, assinaturas, SBOM) produzem **sinais técnicos**.  
A **autorização de uso**, a **promoção entre ambientes** e a **concessão de exceções** são sempre decisões humanas explícitas, rastreáveis e limitadas no tempo.

**Regra canónica:** nenhuma imagem deve chegar a produção, em qualquer nível, sem existir evidência auditável de:
- quem decidiu (role e identidade);
- com base em que sinais (links para logs/relatórios);
- qual o âmbito (imagem/digest, namespace, workload);
- qual a validade (TTL / condição de expiração);
- que medidas compensatórias foram aplicadas (se existir exceção).

Os user stories US-15 a US-17 operacionalizam estes gates.

> Com apetite AP3 declarado e a sua preparação, «quem decidiu» a promoção é quem aprovou os critérios ao abrigo dos quais a pipeline promove, e o registo de cada promoção identifica essa pessoa, o critério e a evidência (`CIC-011`). A autorização de uso e a concessão de exceções continuam a ser decisões humanas caso a caso ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)).

---

## 📖 User Stories Reutilizáveis {#-user-stories-reutilizáveis}

### US-01 - Construção de imagens a partir de bases seguras, minimalistas e pinned por digest {#us-01---construção-de-imagens-a-partir-de-bases-seguras-minimalistas-e-pinned-por-digest}

**Contexto.**  
Imagens construídas sobre bases não confiáveis ou com versões flutuantes herdam vulnerabilidades. O ponto de partida é crítico para toda a cadeia de confiança.

:::userstory
**História.**   
Como **Dev Team**, quero construir imagens a partir de bases confiáveis, versionadas por digest SHA256 e sem componentes desnecessários, para reduzir superfície de ataque e garantir rastreabilidade desde o primeiro byte.

**Critérios de aceitação (BDD).**  
- **Dado** que se inicia a construção de uma imagem de container  
  **Quando** a imagem base é seleccionada  
  **Então** a imagem referida tem origem confiável (repositório oficial) e digest fixo (`sha256:...`)
- **Dado** um Dockerfile novo  
  **Quando** é submetido  
  **Então** o linter (Hadolint) não reporta pacotes desnecessários (`curl`, `bash`, `wget`, `ping`) em runtime
- **Dado** uma imagem construída  
  **Quando** é publicada  
  **Então** contém apenas binários e bibliotecas necessários para a aplicação funcionar

**Checklist.**  
- [ ] Imagem base de repositório oficial confiável (ex: `gcr.io/distroless`, `alpine:3.19` com hash)
- [ ] Digest SHA256 fixo no Dockerfile (sem `latest` ou tags flutuantes)
- [ ] Sem ferramentas interativas instaladas (shells, debug tools)
- [ ] Multi-stage build utilizado para remover resíduos de compilação
- [ ] Utilizador não-root definido na imagem (`USER nobody` ou equivalente)
- [ ] Dockerfile validado por Hadolint

:::

**🧾 Artefactos & evidências.**  
- `Dockerfile` com digest fixo no repositório Git
- Output de `hadolint Dockerfile` sem bloqueios críticos
- Relatório de layers da imagem publicada

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Imagens oficiais de origem aprovada com versão (não `latest`) + sem ferramentas interativas não justificadas |
| L2 | Sim | Digest fixo + validação Hadolint + sem ferramentas interativas |
| L3 | Sim | Digest fixo + Hadolint + multi-stage + Distroless + scanner integrado na build |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Desenvolvimento | Construção inicial da imagem | Developer | Imediato |

**Ligações úteis.**  
[Imagens Base Seguras](/sbd-toe/sbd-manual/containers-imagens/addon/imagens-base)  

---

### US-02 - Validação automática de vulnerabilidades em imagens no pipeline CI/CD {#us-02---validação-automática-de-vulnerabilidades-em-imagens-no-pipeline-cicd}

**Contexto.**  
Vulnerabilidades descobertas tarde no ciclo custam mais a corrigir do que as que se identificam durante a build, antes de a imagem chegar a produção.

:::userstory
**História.**   
Como **DevOps / SRE**, quero que o pipeline execute scanners de vulnerabilidades (SCA) em cada build de imagem e bloqueie automaticamente se o risco exceder o threshold definido, para reduzir risco de supply chain.

**Critérios de aceitação (BDD).**  
- **Dado** que uma imagem é construída no pipeline  
  **Quando** o scanner SCA (ex: Trivy) é executado  
  **Então** gera relatório com CVEs catalogadas por severidade (Critical, High, Medium, Low)
- **Dado** um CVE com severidade acima do threshold (ex: High em L2)  
  **Quando** o scanner identifica  
  **Então** o pipeline falha e o build é bloqueado
- **Dado** uma vulnerability com fix disponível  
  **Quando** é reportada  
  **Então** o relatório inclui versão recomendada para update

**Checklist.**  
- [ ] Scanner SCA (Trivy, Grype, ou similar) integrado no CI/CD
- [ ] Threshold definido por nível de risco (L1: bloqueio Critical; L2: bloqueio High+; L3: bloqueio Medium+)
- [ ] Relatório anexado ao PR ou artefacto de build
- [ ] Bloqueio automático se limiar violado (não apenas aviso)
- [ ] Relatório exportado em formato estruturado (JSON/SARIF) para auditoria

:::

**🧾 Artefactos & evidências.**  
- Logs do scanner no pipeline
- Relatório JSON do Trivy/Grype
- Comentário automático no PR com resultados

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Bloqueio de Critical; aviso de High/Medium |
| L2 | Sim | Bloqueio de High/Critical |
| L3 | Sim | Bloqueio de Medium+ |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| CI/CD | Build da imagem | DevOps / SRE | Automático |

**Ligações úteis.**  
[Vulnerabilidades em Imagens](/sbd-toe/sbd-manual/containers-imagens/addon/vulnerabilidades-imagens)  

---

### US-03 - Assinatura e verificação de proveniência de imagens com Cosign e Rekor {#us-03---assinatura-e-verificação-de-proveniência-de-imagens-com-cosign-e-rekor}

**Contexto.**  
Sem proveniência verificável, imagens podem ser adulteradas ou substituídas. A assinatura é o segundo pilar da confiança (após a construção segura).

:::userstory
**História.**   
Como **AppSec Engineer**, quero que todas as imagens produzidas sejam assinadas digitalmente e tenham proveniência verificável registada em transparency log, para garantir integridade e origem em todo o deploy.

**Critérios de aceitação (BDD).**  
- **Dado** que uma imagem foi construída e publicada  
  **Quando** o pipeline conclui o build  
  **Então** a imagem é assinada com `cosign sign` utilizando identidade federada (OIDC) ou chave privada
- **Dado** uma imagem assinada  
  **Quando** é publicada  
  **Então** a assinatura é registada no transparency log Rekor (public ou private) com timestamp e hash da imagem
- **Dado** um cluster Kubernetes  
  **Quando** um pod tenta usar imagem não assinada (em L2/L3)  
  **Então** a Admission Control (Kyverno/OPA) rejeita a criação

**Checklist.**  
- [ ] Assinatura Cosign ativa no pipeline
- [ ] OIDC federado configurado (ex: GitHub Actions, GitLab CI) para emitir tokens sem chaves estáticas
- [ ] Transparency log (Rekor) integrado
- [ ] Verificação automática antes de deploy
- [ ] Policy de Admission Control configurada (OPA/Kyverno) para rejeitar não-assinadas em L2/L3

:::

**🧾 Artefactos & evidências.**  
- Assinatura Cosign anexada à imagem no registry
- Entrada no Rekor com proveniência
- Logs de verificação Cosign no pipeline

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Assinatura opcional, aviso se não assinada |
| L2 | Sim | Assinatura obrigatória, verificação em Admission Control com rejeição de imagens sem assinatura válida |
| L3 | Sim | Assinatura obrigatória, verificação bloqueante |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Pré-produção | Publicação em registry | AppSec Engineer + DevOps / SRE | Antes do deploy |

**Ligações úteis.**  
[Assinatura e Cadeia de Trust](/sbd-toe/sbd-manual/containers-imagens/addon/assinatura-cadeia-trust)  

> **Padrão Comum:** Assinatura e verificação de proveniência ocorrem em **múltiplos contextos** 
> (CI/CD, IaC, imagens container, deploy). Este US foca o contexto de **imagens container** com 
> *Cosign* e *Rekor*; ver também [Cap 07-US-06: Assinatura e proveniência em artefactos CI/CD] 
> e [Cap 08-US-09: Assinatura e proveniência de artefactos IaC]. Todos aplicam o **mesmo princípio** (sign → validate → use).

---

### US-04 - Aplicação de políticas formais de segurança no runtime com OPA/Kyverno {#us-04---aplicação-de-políticas-formais-de-segurança-no-runtime-com-opakyverno}

**Contexto.**  
Um container sem restrições de execução alarga a superfície de ataque. Políticas formais garantem conformidade automática com baseline de segurança.

:::userstory
**História.**   
Como **DevOps / SRE**, quero que todas as execuções de containers em Kubernetes sejam validadas por políticas formais (OPA/Kyverno), para garantir que apenas workloads conformes com baseline de segurança são permitidos.

**Critérios de aceitação (BDD).**  
- **Dado** que um pod é criado no cluster de uma aplicação L1  
  **Quando** a política de admissão valida  
  **Então** rejeita o pod que corra como root (`runAsNonRoot: true`) e regista em modo `audit` as restantes violações
- **Dado** que um pod é criado no cluster de uma aplicação L2/L3  
  **Quando** a política de admissão valida  
  **Então** rejeita qualquer pod que não cumpra: `runAsNonRoot: true`, `allowPrivilegeEscalation: false`, `readOnlyRootFilesystem: true`, `capabilities: drop: ["ALL"]`
- **Dado** um pod de uma aplicação L2/L3 que monta `hostPath` ou um volume sensível não autorizado (ex.: socket do runtime)  
  **Quando** a política de admissão valida  
  **Então** rejeita o pod e regista a rejeição (CNT-009)
- **Dado** um pod que viola a política  
  **Quando** tenta ser criado  
  **Então** é bloqueado e o evento é auditado
- **Dado** uma tentativa de *bypass* (ex: `privileged: true`)  
  **Quando** é detetada  
  **Então** a tentativa é registada e gera alerta

**Checklist.**  
- [ ] OPA/Kyverno instalado no cluster
- [ ] Políticas escritas em Rego (OPA) ou YAML (Kyverno) e versionadas
- [ ] Modo `audit` primeiro (logging sem bloqueio), depois `enforce` (bloqueio ativo)
- [ ] Regras específicas por namespace ou label (ex: `tier=production` mais restritivo)
- [ ] Documentação clara das políticas e exemplos de conformidade
- [ ] Em L2/L3: volumes graváveis (`emptyDir`/PVC) limitados ao necessário, declarados e justificados no manifesto (CNT-005)
- [ ] Em L2/L3: política de admissão rejeita `hostPath` e montagens de volumes sensíveis não autorizados, com log de rejeição (CNT-009)

:::

**🧾 Artefactos & evidências.**  
- Manifests de políticas OPA/Kyverno no repositório
- Logs de rejeições e aceitações de pods
- Relatório de auditoria de tentativas violadas

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Non-root com enforcement activo (containers como root rejeitados); restantes policies em modo audit |
| L2 | Sim | Policies restritivas em modo enforce; volumes graváveis declarados; `hostPath` e volumes sensíveis não autorizados rejeitados |
| L3 | Sim | Policies completas + auditoria detalhada + revisão periódica |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Produção | Criação de pod | DevOps / SRE | Imediato |

**Ligações úteis.**  
[Hardening de Containers](/sbd-toe/sbd-manual/containers-imagens/addon/hardening-containers), [Policies de Runtime OPA](/sbd-toe/sbd-manual/containers-imagens/addon/policies-runtime-opa)  

---

### US-05 - Monitorização e Resposta a Incidentes em Runtime {#us-05---monitorização-e-resposta-a-incidentes-em-runtime}

**Contexto.**  
Ataques de runtime só são detetados com monitorização ativa contínua. Ausência de alertas permite persistência silenciosa de comprometimentos.

:::userstory
**História.**   
Como **SecOps (SOC) + AppSec Engineer**, quero monitorizar comportamento de containers em execução e gerar alertas para eventos suspeitos, para permitir deteção e resposta rápida a incidentes de segurança.

**Critérios de aceitação (BDD).**  
- **Dado** que um container está em execução em produção  
  **Quando** ocorre comportamento suspeito (ex: acesso a ficheiros críticos, alteração de binários, tentativa de escape)  
  **Então** o evento deve ser registado em log centralizado e gerar alerta imediato
- **Dado** um incidente crítico detetado  
  **Quando** ocorre  
  **Então** alertas são enviados a canais configurados (Slack, PagerDuty, etc.) com contexto completo
- **Dado** uma investigação de incidente  
  **Quando** é necessário rastreabilidade  
  **Então** logs completos incluem: timestamp, pod, namespace, container, processo, actor, ação, resultado

**Checklist.**  
- [ ] Tool de monitorização runtime (ex: Falco, Sysdig, AppArmor) instalada
- [ ] Policies de detecção baseadas em comportamento anómalo
- [ ] Alertas para eventos críticos (escalada de privilégios, file modifications, network escape)
- [ ] Integração com sistema de alertas (SIEM, Prometheus, webhooks)
- [ ] Playbook de resposta a incidentes documentado e testado
- [ ] Retenção de logs conforme a Política 29 (logs de segurança: 1 ano em L2, 2 anos em L3), verificada pelo GRC / Compliance com a conformidade das runtime policies (Política 23 §11)
- [ ] Escalonamento ao GRC / Compliance quando há indício de trilho regulatório (Política 31 §5)
- [ ] Dashboard de eventos em tempo real

:::

**🧾 Artefactos & evidências.**  
- Configuração do runtime monitor versionada em Git
- Logs estruturados (JSON) centralizados
- Alertas configurados no SIEM
- Playbook de resposta a incidentes
- Relatório de incidentes detetados/investigados

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Monitorização básica, alertas críticos |
| L2 | Sim | Alertas críticos configurados, playbook documentado |
| L3 | Sim | Cobertura total e investigação correlacionada; resposta automática recomendada, com guardrails (acções que param serviços ou isolam workloads exigem confirmação humana ou limites definidos) |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Produção | Execução de containers | SecOps + AppSec Engineer | Contínuo, resposta em minutos |
| Operação | Retenção de logs e conformidade das runtime policies | GRC / Compliance | Conforme as Políticas 29 e 23 §11 |
| Incidente | Indício de trilho regulatório | GRC / Compliance | Escalonamento ≤ 1 h (Política 31 §5); notificação conforme a Política 32 §6 |

**Ligações úteis.**  
[Monitorização & Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

### US-06 - Geração e Rastreabilidade de SBOM em Imagens {#us-06---geração-e-rastreabilidade-de-sbom-em-imagens}

**Contexto.**  
Sem SBOM, não há visibilidade sobre componentes presentes nem análise rápida de impacto de CVEs. SBOM é prerequisito para supply chain integrity.

:::userstory
**História.**   
Como **DevOps / SRE**, quero gerar SBOM (Software Bill of Materials) automaticamente a cada build de imagem e armazená-lo versionado, para permitir rastreabilidade de componentes, análise de vulnerabilidades e compliance auditável.

**Critérios de aceitação (BDD).**  
- **Dado** que uma imagem é construída no pipeline  
  **Quando** o build conclui  
  **Então** é gerado SBOM em formato CycloneDX/SPDX JSON com todas as camadas e dependências
- **Dado** um SBOM gerado  
  **Quando** é armazenado  
  **Então** é versionado com a imagem (tag, digest, timestamp) e acessível para auditoria
- **Dado** uma análise de vulnerabilidades  
  **Quando** é executada  
  **Então** usa SBOM como input e correlaciona CVEs a componentes específicos

**Checklist.**  
- [ ] SBOM gerado automaticamente (Syft, Trivy, ou similar)
- [ ] Formato CycloneDX ou SPDX JSON (compatível com ecosistema)
- [ ] SBOM anexado ao artefacto de build (registry label, armazenamento separado)
- [ ] Incluem todas as dependências diretas e transitivas
- [ ] Versionado com hash da imagem e identificador de build
- [ ] Retenção conforme o nível (Política 11: 1 ano em L2, 2 anos em L3; em produtos no âmbito do CRA, pelo menos 10 anos ou o período de apoio, se for mais longo)
- [ ] Consulta disponível para auditoria e compliance

:::

**🧾 Artefactos & evidências.**  
- Ficheiro `sbom.json` (ou similar) versionado por imagem
- Metadata no registry (labels/annotations com SBOM reference)
- SBOM correlacionado com build ID e pipeline logs

> **Referência:** Este US especializa [Cap 05-US-02: SBOM em cada build]
> para o contexto de imagens e containers. SBOM de imagens deve incluir todas as camadas e dependências de sistema, complementando SBOM de dependências de aplicação.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | SBOM básico, formato Syft JSON |
| L2 | Sim | SBOM completo em CycloneDX, retenção 1 ano |
| L3 | Sim | SBOM em CycloneDX, integração com proveniência (assinado), retenção 2+ anos |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| CI/CD | Build de imagem | DevOps / SRE | Em cada build |

**Ligações úteis.**  
[Inventário e SBOM](/sbd-toe/sbd-manual/containers-imagens/addon/sbom-containers),[Dependências, SBOM e SCA](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro)  

---

### US-07 - Governação de Registries com Allowlist e Digest-Only {#us-07---governação-de-registries-com-allowlist-e-digest-only}

**Contexto.**  
Pulls de registries não confiáveis ou com tags mutáveis expõem a cadeia de fornecimento a ataques de typosquatting e image tampering. Governance forma é imperativa.

:::userstory
**História.**   
Como **DevOps + AppSec**, quero impor allowlist de registries confiáveis e ***enforce* referências por digest SHA256** (nunca por tag), para impedir uso de imagens não verificadas ou adulteradas.

**Critérios de aceitação (BDD).**  
- **Dado** que um workload referencia uma imagem  
  **Quando** a política de Admission Control verifica a origem  
  **Então** rejeita se a imagem não estiver em allowlist ou se for referenciada por tag (aceita apenas digest `sha256:...`)
- **Dado** uma tentativa de pull de registry não confiável  
  **Quando** é executada  
  **Então** é bloqueada com mensagem clara de policy violation
- **Dado** um tag flutuante (ex: `latest`, `v1`)  
  **Quando** é referenciado em workload  
  **Então** é rejeitado; exigir digest fixo
- **Dado** um push ou pull sem autenticação no registry  
  **Quando** é tentado  
  **Então** é recusado, e o acesso fica registado nos logs do registry
- **Dado** uma imagem a publicar num registry público  
  **Quando** não existe aprovação explícita  
  **Então** a publicação não ocorre

**Checklist.**  
- [ ] Allowlist de registries confiáveis documentada e publicada
- [ ] Política OPA/Kyverno obrigando referências por digest
- [ ] Bloqueio de tags mutáveis (latest, stable, master, v1.x, etc.)
- [ ] Exceções formalizadas e auditadas (com prazo)
- [ ] Validação de integridade (ex: verificação de assinatura, SBOM)
- [ ] Rejeição automática de imagens não assinadas em L2/L3
- [ ] Relatorios mensais de tentativas bloqueadas
- [ ] Push e pull no registry com autenticação; credenciais de registry com âmbito mínimo e rotação definida (CNT-011)
- [ ] Logs de acesso ao registry retidos pelo período definido (CNT-011)
- [ ] Publicação em registry público só com aprovação explícita (CNT-011)

:::

**🧾 Artefactos & evidências.**  
- `registry-allowlist.yaml` versionado no repositório
- Policy OPA/Kyverno aplicada e auditada
- Logs de Admission Controller com rejeições
- Exceções registadas com justificativa e prazo

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Allowlist de origens aprovadas para imagens base, com rejeição de origem não aprovada; aviso para restantes registries não confiáveis; acesso ao registry autenticado e rastreado (CNT-011) |
| L2 | Sim | Allowlist com bloqueio por origem; referência por digest obrigatória (Política 23 §3.1 para a imagem base; Política 25 §3 para o artefacto a implantar) |
| L3 | Sim | Allowlist restritivo + digest-only obrigatório + assinatura verificada |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Deploy | Definição de workload | DevOps / SRE + AppSec Engineer | Antes do go-live |

**Ligações úteis.**  
[Assinatura e Cadeia de Trust](/sbd-toe/sbd-manual/containers-imagens/addon/assinatura-cadeia-trust), [Policies de Runtime OPA](/sbd-toe/sbd-manual/containers-imagens/addon/policies-runtime-opa)

---

### US-08 - Gestão de Segredos Fora da Imagem com OIDC e Workload Identity {#us-08---gestão-de-segredos-fora-da-imagem-com-oidc-e-workload-identity}

**Contexto.**  
Segredos embebidos em imagens criam exposição difícil de revogar. Credenciais long-lived em pipelines são vulneráveis a comprometimento. Workload identity efémera é o padrão moderno.

:::userstory
**História.**   
Como **DevOps / SRE**, quero proibir credenciais estáticas em imagens e usar identidades efémeras via OIDC/Workload Identity, para eliminar exposição de segredos de longa duração.

**Critérios de aceitação (BDD).**  
- **Dado** que uma imagem é construída  
  **Quando** o pipeline analisa camadas  
  **Então** falha se encontrar credenciais (AWS keys, GCP tokens, DB passwords, API keys) embebidas
- **Dado** um container em execução  
  **Quando** necessita aceder recursos (AWS, GCP, Kubernetes API)  
  **Então** recebe token efémero via OIDC (TTL ≤ 1h) sem credenciais armazenadas
- **Dado** que a sessão do container termina  
  **Quando** o token expira  
  **Então** o container não pode reutilizar a credencial nem escalar privilégios

**Checklist.**  
- [ ] Secret scanning em camadas (ex: TruffleHog, Gitleaks)
- [ ] Falha automática do build se credencial for detectada
- [ ] OIDC/Workload Identity configurado (ex: GitHub OIDC, Kubernetes SA OIDC)
- [ ] TTL de token configurado para ≤ 1h
- [ ] `imagePullSecrets` auditados (nenhum secret hardcoded)
- [ ] Acesso a resources via role/service account dedicado (não default)
- [ ] Nenhuma credencial em variáveis de ambiente (usar mounted secrets no máximo)
- [ ] Rotação automática de credenciais long-lived se necessário

:::

**🧾 Artefactos & evidências.**  
- Relatórios de secret scanning no pipeline
- Configuração OIDC e Workload Identity
- Políticas IAM/RBAC mostrando acesso restritivo
- Logs de token issuance

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Secret scanning ativo no pipeline; credenciais não embebidas na imagem nem em env vars |
| L2 | Sim | Secret scanning obrigatório; OIDC/workload identity obrigatório onde a plataforma o suporta (caso contrário, segredo de vida curta com rotação); TTL curto |
| L3 | Sim | Secret scanning + OIDC + rotação automática + auditoria contínua |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Build/Deploy | Build e deploy | DevOps / SRE | Em cada execução |

**Ligações úteis.**  
[Runners e Isolamento](/sbd-toe/sbd-manual/containers-imagens/addon/runners-isolamento)

---

### US-09 - RBAC Mínimo e ServiceAccounts Dedicadas {#us-09---rbac-mínimo-e-serviceaccounts-dedicadas}

**Contexto.**  
Workloads com permissões excessivas ou usando default ServiceAccount ampliam impacto de compromisso. RBAC mínimo reduz "blast radius" de falhas de segurança.

:::userstory
**História.**   
Como **DevOps + AppSec**, quero ***enforce* uso de ServiceAccounts dedicadas com RBAC mínimo por workload**, para reduzir impacto de credenciais comprometidas e isolar blast radius.

**Critérios de aceitação (BDD).**  
- **Dado** que um workload L2/L3 é definido  
  **Quando** a ServiceAccount é especificada  
  **Então** uma SA dedicada é criada (não default) com permissões mínimas exigidas
- **Dado** um workload em L2/L3  
  **Quando** tenta usar default ServiceAccount  
  **Então** é rejeitado por política de Admission Control
- **Dado** uma SA dedicada  
  **Quando** é configurada  
  **Então** inclui apenas permissões necessárias (ex: read-only a configmaps específicos, sem escalada de privilégios)

**Checklist.**  
- [ ] ServiceAccount dedicada por workload (não reutilizada entre aplicações)
- [ ] Role/RoleBinding com permissões mínimas (principle of least privilege)
- [ ] Default SA proibido em L2/L3 por Admission Control
- [ ] Auditoria de permissões documentada (o que cada workload pode fazer)
- [ ] Nenhuma role com `*` wildcard em L2/L3
- [ ] Revisão periódica de permissões (quadrimestralmente)
- [ ] Métricas de SA usage (quais foram usadas, quais nunca)

:::

**🧾 Artefactos & evidências.**  
- Manifests ServiceAccount/Role/RoleBinding versionados
- Auditoria de permissões por SA
- Política OPA/Kyverno bloqueando default SA
- Dashboard de RBAC coverage

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | SA dedicada (não default) recomendada; em qualquer caso, sem permissões desnecessárias (`ACC-002`) |
| L2 | Sim | SA dedicada por workload e RBAC mínimo validado (`ACC-001`, `ACC-002`, `ACC-004`); default SA rejeitada por admission control |
| L3 | Sim | L2 + revisão periódica de permissões (`ACC-010`) + sem permissões com wildcard |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Deploy | Definição de workload | Arquitetos de Software (aprovação) + DevOps / SRE (execução) | Antes do go-live |

**Ligações úteis.**  
[Kubernetes e Execução](/sbd-toe/sbd-manual/containers-imagens/addon/kubernetes-execucao)

---

### US-10 - Segmentação de Rede e NetworkPolicy {#us-10---segmentação-de-rede-e-networkpolicy}

**Contexto.**  
Sem segmentação de rede, workloads comprometidos exfiltram dados e propagam ataques lateralmente. NetworkPolicy implementa zero-trust de rede, bloqueando fluxos não-autorizados.

:::userstory
**História.**   
Como **DevOps / SRE + Arquitetos de Software**, quero aplicar NetworkPolicy com ingress/egress explícito em cada namespace, para limitar comunicações ao estritamente necessário e detetar anomalias.

**Critérios de aceitação (BDD).**  
- **Dado** que um workload tenta contactar um serviço não-autorizado  
  **Quando** o fluxo não está em NetworkPolicy  
  **Então** a conexão é bloqueada e registada em logs de auditoria
- **Dado** que um novo namespace é criado numa aplicação L2/L3  
  **Quando** não existe NetworkPolicy por omissão  
  **Então** deny-all é aplicado automaticamente e só o ingress declarado é permitido (`CNT-012`)
- **Dado** um workload crítico numa aplicação L3  
  **Quando** é implantado  
  **Então** corre num namespace dedicado, com políticas de rede explícitas entre workloads (microssegmentação, `CNT-012`)
- **Dado** que tráfego DNS é observado  
  **Quando** nome não é resolvível  
  **Então** a tentativa é bloqueada e alertada em SIEM

**Checklist.**  
- [ ] NetworkPolicy deny-all default por namespace, com ingress explícito (L2+, `CNT-012`)
- [ ] Microssegmentação entre workloads e namespaces dedicados para workloads críticos (L3, `CNT-012`)
- [ ] Whitelist de ingress por serviço/port (Ex: `from:\n  - podSelector: {app: payment}` port 443)
- [ ] Egress controlado para APIs externas (L3: digest-only registry, NTP, auditoria + SIEM)
- [ ] Exceções documentadas com expiração (Ex: manutenção, vencimento 30d)
- [ ] Validação em admission controller (Gatekeeper/Kyverno)
- [ ] Relatórios de fluxo bloqueado (10x/dia se volumoso → agregado)
- [ ] Teste de falhas: `nsenter` em pod, validar bloqueios

:::

**🧾 Artefactos & evidências.**  
- `networkpolicy/*.yaml` (organizados por namespace e tipo: deny-default, ingress, egress)
- Logs de rejeição em SIEM (volume de pacotes bloqueados, top 10 destinos não-autorizados)
- Métricas de Prometheus: `calico_denied_packets`, `cilium_policy_drop`
- Relatório de auditoria trimestral: conectividade vs prescrições
- Exceções documentadas com TTL e revisões

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Fluxos documentados a partir do tráfego observado; deny-all por namespace recomendado (`CNT-012`); validação trimestral |
| L2 | Sim | Deny-all por defeito em cada namespace, com ingress explícito (`CNT-012`); egress controlado para o registry e o DNS; validação mensal e auditoria anual |
| L3 | Sim | L2 + microssegmentação entre workloads e namespaces dedicados para workloads críticos (`CNT-012`); egress em lista de permitidos por serviço; excepções só com aprovação do GRC; validação semanal e alertas em menos de 1 h |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Design | Levantamento de dependências | Developer | Antes de especificar pods |
| Deploy | Aplicação de manifesto | DevOps / SRE + Admission Controller | Antes de workload scheduling |
| Operação | Auditoria de fluxos | DevOps / SRE + AppSec Engineer | Retenção do audit log conforme a Política 29 |
| GRC | Exceções vs conformidade | GRC / Compliance | Revisão trimestral |

**Ligações úteis.**  
[Kubernetes e Execução](/sbd-toe/sbd-manual/containers-imagens/addon/kubernetes-execucao)

---

### US-11 - Golden Base Images com Patching Automático {#us-11---golden-base-images-com-patching-automático}

**Contexto.**  
Bases heterogéneas aumentam custo operacional e risco de configuração. SLA de patching assegura que vulnerabilidades não se propagam.

:::userstory
**História.**   
Como **DevOps + AppSec**, quero manter catálogo de Golden Base Images com versionamento semântico e SLA de patching, para padronizar segurança e reduzir configuração drift.

**Critérios de aceitação (BDD).**  
- **Dado** que uma base Ubuntu 22.04 recebe CVE crítico (CVSS≥9) **Quando** o patch está disponível **Então** nova tag é cut (Ex: ubuntu-22.04:v1.2.3→v1.2.4) e propagada em ≤ 3 dias (L3) ou ≤ 7 dias (L2), conforme a Política 24
- **Dado** que um microsserviço constrói com base descontinuada **Quando** validação do pipeline executa **Então** build falha com mensagem clara do end-of-life
- **Dado** que base node:20 é atualizada **Quando** nova release é publicada **Então** changelog é adicionado a `golden-images-catalog.md` com SBOM diff

**Checklist.**  
- [ ] Catálogo `golden-images-catalog.md` com versionamento semântico (ubuntu-22.04:v1.2.3, alpine:v3.19.1)
- [ ] Assinatura de cada golden image (Cosign + OIDC via Rekor)
- [ ] SLA de patching definido por criticidade (Política 24: crítico 7 dias em L2, 3 dias em L3; L1 recomendado)
- [ ] Integração com CVE feed (ex: Trivy API, Red Hat advisories)
- [ ] Deprecation policy com aviso na data de depreciação e remoção da tag ≤ 60 dias depois (Política 24)
- [ ] Registo de cada push com SBOM (CycloneDX JSON no `image:tag@digest.sbom.json`)
- [ ] Dashboard: time-to-patch por criticidade, adoption rate de imagens antigas

:::

**🧾 Artefactos & evidências.**  
- `golden-images-catalog.md` (tabela: base, latest tag, release date, EOL date, SBOM, assinatura status)
- Changelog de segurança (Ex: "ubuntu-22.04:v1.2.4 - patch CVE-2024-12345 expat")
- SBOM de cada golden image (formato CycloneDX, armazenado em registry via tag `.sbom.json` ou atributo custom)
- Logs de patching: data/hora, criticidade, autor, link para upstream advisory
- Métricas de adoção (% aplicações usando latest, % usando deprecated)

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Renovação periódica (`CNT-010`), com política de renovação definida (rebuild periódico ou por *trigger* da base); catálogo informal; depreciação manual; revisão do catálogo anual |
| L2 | Sim | Para produção: catálogo publicado; patch crítico em ≤ 7 dias; imagens assinadas; aviso na depreciação e remoção da tag em ≤ 60 dias; revisão do catálogo semestral |
| L3 | Sim | Patch crítico em ≤ 3 dias; assinatura com identidade OIDC; aviso na depreciação e remoção em ≤ 60 dias, com validação; revisão do catálogo mensal |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Catalogação | Submissão de base | AppSec Engineer | Revisão em 5d |
| Patching | CVE publicado | DevOps / SRE (automático se via Dependabot) | Per SLA |
| Validação | Nova tag | Pipeline CI/CD | `<2h` para aprovação |
| Sunsetting | EOL atingido | DevOps / SRE + GRC / Compliance | Aviso na depreciação; remoção ≤ 60d |

**Ligações úteis.**  
[Imagens Base Seguras](/sbd-toe/sbd-manual/containers-imagens/addon/imagens-base)

---

### US-12 - Builders e Runners Ephemerais, Assinados e com Auditoria {#us-12---builders-e-runners-ephemerais-assinados-e-com-auditoria}

**Contexto.**  
Builders comprometidos comprometem todas as releases. Runners partilhados ou persistentes são pontos críticos de ataque na supply chain. Rastreabilidade é essencial para investigação pós-incidente.

:::userstory
**História.**   
Como **DevOps/AppSec**, quero que builders e runners sejam mínimos, ephemerais (destruídos após cada execução), assinados e auditados, para proteger o pipeline CI/CD e garantir rastreabilidade criptográfica de todas as execuções.

**Critérios de aceitação (BDD).**  
- **Dado** que o pipeline arranca **Quando** um runner executa jobs **Então** usa builder assinado (Cosign), mínimo, é destruído após conclusão e todas as operações são registadas com timestamp/actor
- **Dado** um runner em execução **Quando** tenta aceder a `/var/run/docker.sock`, privilégios elevados (CAP_SYS_ADMIN) ou rede não-autorizada **Então** é bloqueado pela configuração de segurança + gerado alerta
- **Dado** uma ferramenta necessária no runner **Quando** tenta ser instalada dinamicamente **Então** verifica contra allowlist antes de instalar e regista (sha256, source, timestamp)
- **Dado** um builder destroy event **Quando** ocorre **Então** regista: pod ID, exit status, duração, logs consolidados com hash de conteúdo

**Checklist.**  
- [ ] Runner ephemeral: criado por job, destruído obrigatoriamente após conclusão (max 24h TTL mesmo se bug)
- [ ] Runner com utilizador não-root (Ex: `runAsUser: 1000`, `runAsNonRoot: true`)
- [ ] Builder image assinada com Cosign + OIDC, versionada e imutável (digest-only)
- [ ] Builder image minimizada, só com as ferramentas necessárias, com Dockerfile linting
- [ ] Allowlist de ferramentas aprovadas (ex: `curl`, `git`, `gcc` apenas se necessário), bloqueio de shells interativas
- [ ] Nenhum acesso a Docker socket (`/var/run/docker.sock` blocked), nenhum `privileged: true`, nenhum `hostPath` mount
- [ ] Logs de builder assinados (gravidade ≥DEBUG, consolidados em journald ou stdout com JSON structuring)
- [ ] Cache de builder controlado e isolado por job (ex: cache key = `${CI_COMMIT_SHA}`, expiração 7d)
- [ ] Métricas: duração média, taxa de falha por tipo, volume de logs (alertar se >1GB)

:::

**🧾 Artefactos & evidências.**  
- Configuração de runners (YAML/HCL versionado em Git, signed tag para cada release)
- Manifest de builder image com assinatura Cosign (Ex: `builder:v2.1.0@sha256:abc123...`)
- Logs de criação e destruição de runners (retention 1+ anos, indexados em ELK/Splunk)
- Allowlist de ferramentas publicada (`tools-allowlist.yaml` com versionamento semântico)
- SBOM de builder image (CycloneDX JSON com dependências de build)
- Dashboard: tempo de build, falhas, logs volume, cache hit rate
- Auditoria trimestral: compliance vs política, incidentes de builders, recomendações de hardening

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Runners efémeros; imagem de builder pública; logs básicos de execução |
| L2 | Sim | Runners efémeros e non-root; imagem do builder minimizada, versionada e assinada; logs centralizados; auditoria semestral |
| L3 | Sim | Runners efémeros com TTL máximo de 24 h, segmentados por equipa; imagem do builder minimizada, com allowlist rigorosa e assinada com identidade OIDC; logs estruturados; auditoria mensal e alertas em menos de 1 h |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Definição | Criação de pipeline | Developer | Antes do go-live |
| Implementação | Configuração de runners | DevOps / SRE | Validação por AppSec |
| CI/CD | Cada job do pipeline | Runner (automático) | `<2h` para destruction cleanup |
| Auditoria | Revisão periódica | DevOps / SRE + GRC / Compliance | Trimestral; alertas imediatos para violações |

**Ligações úteis.**  
[Runners e Isolamento](/sbd-toe/sbd-manual/containers-imagens/addon/runners-isolamento)

---

### US-13 - Enforcement Centralizado e Auditável de Políticas no Runtime {#us-13---enforcement-centralizado-e-auditável-de-políticas-no-runtime}

**Contexto.**  
Para garantir que políticas são aplicadas de forma sistemática e que violações são rastreadas, é necessário enforcement formal com logs centralizados e revisão periódica.

:::userstory
**História.**  
Como **DevOps/AppSec**, quero que o enforcement de políticas de segurança seja **central, auditável e periódico**, para garantir que nenhuma execução escapa aos controlos e que todas as tentativas violadas são registadas e revisadas.

**Critérios de aceitação (BDD).**  
- **Dado** que políticas de runtime estão ativas  
  **Quando** um workload é criado  
  **Então** a política é avaliada, o resultado é registado em log centralizado e não pode ser ignorado
- **Dado** uma violação de política  
  **Quando** ocorre  
  **Então** é bloqueada, auditada com timestamp/actor/pod details e gera alerta
- **Dado** uma revisão periódica (ex: mensal)  
  **Quando** é executada  
  **Então** produz relatório de tentativas bloqueadas, taxa de conformidade e recomendações de ajuste

**Checklist.**  
- [ ] Logs centralizados de Admission Controller (ex: Prometheus, ELK, Datadog)
- [ ] Alertas automáticos para violações críticas
- [ ] Relatório mensal/trimestral de enforcement com métricas
- [ ] Rastreabilidade completa: pod, namespace, imagem, timestamp, actor
- [ ] Integração com SIEM ou plataforma de auditoria
- [ ] Políticas versionadas em Git, revisão por PR antes de aplicação
- [ ] Dashboard de conformidade público/acessível a auditores

:::

**🧾 Artefactos & evidências.**  
- Dashboard de Prometheus/Grafana com métricas de enforcement
- Logs estruturados de rejeições (JSON)
- Relatório mensal de conformidade
- Alertas configurados no sistema de notificações

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Logging básico, sem alertas automáticos |
| L2 | Sim | Logging + alertas para críticos |
| L3 | Sim | Logging + alertas + dashboard + revisão mensal |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Deploy/Produção | Criação de workload | DevOps / SRE + AppSec Engineer + GRC / Compliance | Contínuo |

**Ligações úteis.**  
[Policies de Runtime OPA](/sbd-toe/sbd-manual/containers-imagens/addon/policies-runtime-opa), [Monitorização & Operações](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)


---

### US-14 - Sandboxing Avançado com gVisor/Kata para Workloads Críticas {#us-14---sandboxing-avançado-com-gvisorkata-para-workloads-críticas}

**Contexto.**  
Aplicações que processam dados críticos (por exemplo, pagamentos, dados de saúde ou outros dados pessoais) exigem isolamento reforçado para proteção contra escalada de privilégios ou acesso ao host.

:::userstory
**História.**  
Como **DevOps / SRE + AppSec Engineer + Arquitetos de Software**, quero configurar uma sandbox de kernel dedicada (ex.: gVisor, Kata Containers, Firecracker) via RuntimeClass nos workloads que executam código não confiável, e onde o risco o justifique, para garantir isolamento reforçado de syscalls e proteção contra escalada de privilégios.

**Critérios de aceitação (BDD).**  
- **Dado** que é criado um pod que executa código não confiável (ex.: código submetido por utilizadores, *plugins* de terceiros, código gerado por agentes), marcado com `sandbox=required`  
  **Quando** é agendado no cluster  
  **Então** usa uma RuntimeClass com sandbox de kernel dedicada
- **Dado** um workload em sandbox  
  **Quando** tenta fazer syscall perigosa (ex: `ptrace`, `mount`)  
  **Então** é bloqueada pelo sandbox, não pelo host
- **Dado** um ataque de escape de container  
  **Quando** é tentado  
  **Então** o isolamento de sandbox rejeita, mesmo que securityContext deixe passar

**Checklist.**  
- [ ] RuntimeClass gVisor/Kata instalado no cluster
- [ ] Pods sensíveis label com `sandbox=required`
- [ ] CPU/memória extra alocada para overhead de sandbox
- [ ] Auditoria de pods que usam sandbox
- [ ] Performance testada e aprovada (overhead aceitável)
- [ ] Documentação de workloads que requerem sandbox (ex: processamento de pagamentos ou de dados de saúde)

:::

**🧾 Artefactos & evidências.**  
- Manifests com `runtimeClassName: gvisor` ou `kata`
- Logs de sandbox de syscalls bloqueadas
- Testes de performance e escape
- Relatório de workloads em sandbox

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Não | Opcional, investigativo |
| L2 | Recomendado | Para workloads que executam código não confiável |
| L3 | Recomendado | Recomendado para workloads críticas (por exemplo, pagamentos, dados de saúde, outros dados pessoais); obrigatório para workloads que executam código não confiável, pelo custo operacional e porque é aí que o risco de escape se concentra |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Deploy | Criação de pod sensível | DevOps / SRE + AppSec Engineer | Antes do deploy em produção |

**Ligações úteis.**  
[Kubernetes e Execução](/sbd-toe/sbd-manual/containers-imagens/addon/kubernetes-execucao)

---

### US-15 - Aprovação, depreciação e revogação de Golden Base Images (catálogo organizacional) {#us-15---aprovação-depreciação-e-revogação-de-golden-base-images-catálogo-organizacional}

**Contexto.**  
Imagens base aprovadas são **ativos de confiança organizacional**. A aprovação não é permanente: exige critérios, registo de decisão, cadência de revisão e mecanismo de revogação rápida.

:::userstory
**História.**  
Como **DevOps / SRE + AppSec Engineer**, quero gerir um catálogo de Golden Base Images com processo formal de **aprovação**, **revisão periódica**, **depreciação** e **revogação**, para garantir que a organização só constrói sobre bases com risco conhecido e governado.

**Critérios de aceitação (BDD).**  
- **Dado** que uma nova imagem base é proposta  
  **Quando** é avaliada para entrada no catálogo  
  **Então** existe decisão humana explícita (aprovada/rejeitada) com evidência associada
- **Dado** uma imagem base aprovada  
  **Quando** entra em depreciação (EOL, CVE crítico recorrente, mudança de critérios)  
  **Então** existe registo de depreciação com prazo e alternativa recomendada
- **Dado** um evento crítico (compromisso upstream, CVE explorável sem mitigação)  
  **Quando** é decidido revogar  
  **Então** a imagem é marcada como revogada e o uso é bloqueado por policy (L2/L3)

**Checklist.**  
- [ ] Catálogo versionado em Git (imagem, digest/tag, owner, data aprovação, revisão, estado: active/deprecated/revoked)
- [ ] Critérios mínimos de aprovação documentados (SBOM, scan, proveniência quando aplicável, EOL conhecido)
- [ ] Cadência de revisão definida (L1: anual; L2: semestral; L3: mensal ou por evento), como na US-11
- [ ] Processo de revogação com gatilhos e comunicação (inclui rollback/patch plan)
- [ ] Bloqueio automático em L2/L3 para bases revogadas (admission/pipeline gate)

:::

**🧾 Artefactos & evidências.**  
- `golden-images-catalog.md` (ou equivalente) com histórico e estados  
- PR de aprovação/depreciação/revogação com reviewers identificados  
- Evidências anexas: SBOM, scan report, decisão (motivo + TTL se aplicável)

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Catálogo simples de imagens base aprovadas, mantido, com decisão de seleção documentada + revisão anual |
| L2 | Sim | Aprovação formal + revisão semestral + depreciação com prazos |
| L3 | Sim | Aprovação formal + revisão mensal/event-driven + revogação rápida bloqueante |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Design/Plataforma | Proposta de nova base | AppSec Engineer + DevOps / SRE (aprovação, Política 24 §4) + DevOps / SRE (execução) | 5 dias úteis |
| Operação | CVE/EOL/incidente | DevOps / SRE + AppSec Engineer + GRC / Compliance | conforme severidade |

---

### US-16 - Promoção por estágios com aprovação explícita e revalidação por ambiente {#us-16---promoção-por-estágios-com-aprovação-explícita-e-revalidação-por-ambiente}

**Contexto.**  
Promoções automáticas DEV→QA→PROD criam aceitação implícita de risco quando não há preparação. Com apetite AP3 declarado e a preparação exigida, a aceitação é explícita, porque está na própria declaração, e a aprovação humana é a dos critérios de promoção ([«Apetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)). Sem isso, a promoção para produção é sempre uma decisão humana suportada por evidência; em L2/L3, a promoção entre ambientes não produtivos é atribuível a um responsável (`CIC-011`) e só dispensa aprovação quando os *gates* passam e o ambiente de destino não tem dados de produção (Política 25 §4.1); a validação deve considerar o **contexto do ambiente**.

:::userstory
**História.**  
Como **Release Manager/DevOps + AppSec**, quero que a promoção de uma imagem entre ambientes seja um gate explícito (com aprovação humana) e que revalide proveniência/policies no contexto do ambiente destino, para evitar propagação automática de risco.

**Critérios de aceitação (BDD).**  
- **Dado** uma imagem candidata a promoção  
  **Quando** promove para PROD (todos os níveis) ou, em L2/L3, entre ambientes não produtivos fora das condições de dispensa da Política 25 §4.1  
  **Então** existe aprovação explícita registada, referenciando digest, sinais e justificativa
- **Dado** o ambiente destino (QA/PROD)  
  **Quando** a promoção é pedida em L2/L3  
  **Então** a pipeline reexecuta validações mínimas (policy compliance, assinatura/proveniência quando aplicável, thresholds de CVE definidos)
- **Dado** uma promoção aprovada  
  **Quando** ocorre deploy  
  **Então** a execução é bloqueada se o digest divergir do aprovado ou se as policies de destino falharem

**Checklist.**  
- [ ] Gate de aprovação (manual step) antes de produção em todos os níveis, e entre ambientes não produtivos em L2/L3 quando não se verificam as condições de dispensa da Política 25 §4.1, com identidade do aprovador e comentário obrigatório
- [ ] Promoção sempre por digest (imutável) e não por tag flutuante
- [ ] Revalidação por ambiente (L2/L3): policies, allowlist, thresholds, proveniência quando aplicável
- [ ] Evidência consolidada (links para logs, reports, entradas de policy/admission)
- [ ] TTL da aprovação (ex.: 30 dias) e necessidade de reaprovação após alterações relevantes

:::

**🧾 Artefactos & evidências.**  
- Registo de promoção (pipeline run + approval metadata + digest)  
- Relatórios de validação por ambiente (scan/policy/proveniência)  
- Manifest de deploy referenciando o digest aprovado

> **Referência:** Quem aprova a promoção para produção em cada nível está na [US-03 do Cap. 11](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-03---gates-de-aprovação-no-deploy), conforme as Políticas 25 §4 e 26 §4.1.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Aprovação explícita antes de produção; promoção automatizada entre ambientes não produtivos com logging e rastreabilidade |
| L2 | Sim | Aprovação explícita + revalidação mínima por ambiente |
| L3 | Sim | Aprovação explícita + revalidação reforçada + TTL curto + auditoria |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Pré-prod/Release | Pedido de promoção | DevOps / SRE + AppSec Engineer | Antes do go-live |

---

### US-17 - Exceções temporárias a findings/policies com TTL, compensações e revalidação {#us-17---exceções-temporárias-a-findingspolicies-com-ttl-compensações-e-revalidação}

**Contexto.**  
Exceções são inevitáveis (false positives, constraints operacionais, janela de patch), mas são também um dos maiores vetores de falha de governação. Exceção sem TTL e sem evidência é aceitação implícita de risco.

:::userstory
**História.**  
Como **AppSec + GRC**, quero gerir exceções a findings/policies como decisões formais, temporárias e auditáveis (TTL + compensações + revalidação), para permitir continuidade operacional sem perder controlo do risco.

**Critérios de aceitação (BDD).**  
- **Dado** um finding ou violação de policy que bloqueia release  
  **Quando** é pedida exceção  
  **Então** existe registo com: motivo, âmbito (imagem/digest/workload), severidade, risco, compensações e TTL
- **Dado** uma exceção aprovada  
  **Quando** TTL expira ou muda o contexto (novo CVE, alteração de exposição, incidente)  
  **Então** a exceção é automaticamente invalidada e requer reaprovação
- **Dado** uma exceção ativa  
  **Quando** existe alternativa de mitigação (patch/config)  
  **Então** existe plano e owner com prazos e evidência de execução

**Checklist.**  
- [ ] Registo de exceção versionado (ticket/PR) com owner e aprovador  
- [ ] TTL conforme a Política 05 §7 (Critical não aceitável em L3)  
- [ ] Medidas compensatórias documentadas (ex.: restrição de egress, runtime sandbox, monitorização reforçada)  
- [ ] Revalidação por evento (CVE novo, incidente, alteração de arquitetura/runtime)  
- [ ] Relatório periódico de exceções ativas (inventário + risco agregado)

:::

**🧾 Artefactos & evidências.**  
- Registo/ticket de exceção com TTL e assinatura de aprovação  
- Evidência das compensações aplicadas (policies, alerts, configs)  
- Plano de remediação e prova de execução (PRs, logs, releases)

**Exceção neste domínio.**
| Campo | Neste domínio |
|---|---|
| Gatilho | CVE numa imagem base sem patch, imagem legacy, assinatura ainda indisponível, workload incompatível com o admission controller (`CNT-001`, `CNT-002`, `CNT-006`, `CNT-007`, `CNT-009`) |
| Mecanismo técnico | Objeto de exceção no admission controller (`PolicyException` em Kyverno, exclusão em OPA/Gatekeeper), limitado ao digest `sha256:…`; nunca desativar a política |
| Mitigação compensatória típica | Restrição de egress, runtime sandbox, monitorização reforçada |
| Evidência | Ticket/PR com TTL e assinatura, objeto de exceção, prova de remediação |
| Regras | Alçada (§6), TTL e alerta (§7) e reavaliação (§8) da [Política 05](/sbd-toe/assets/policies/policy-gestao-excecoes); processo em [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco). Critical não é aceitável em L3. |
| Mais restritivo neste domínio | Revisão mensal em L2 e semanal/mensal em L3; invalidação automática por novo CVE, incidente ou mudança de exposição |

Especificidades: [Exceções em containers](/sbd-toe/sbd-manual/containers-imagens/addon/excecoes-containers).

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Exceções registadas com justificação, compensação, aprovador e prazo |
| L2 | Sim | TTL obrigatório + compensações mínimas + revisão mensal |
| L3 | Sim | TTL curto + compensações reforçadas + revisão semanal/mensal + auditoria |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| CI/CD/Release | Bloqueio por finding/policy | AppSec Engineer + GRC / Compliance + DevOps / SRE | Antes do go-live |


---

### US-18 - Pesos de modelo AI self-hosted tratados como ativo crítico {#us-18---pesos-de-modelo-ai-self-hosted-tratados-como-ativo-crítico}

**Contexto.**  
Em inferência AI *self-hosted* (vLLM, TGI, Ollama, Triton, llama.cpp), os ficheiros de pesos (`.safetensors`, `.gguf`, `.onnx`, *checkpoints*) vivem *at-rest* na infraestrutura e recebem o mesmo tratamento que segredos em runtime. Sem encriptação, verificação de integridade e controlo de acesso, um modelo trocado no *storage* compromete a inferência silenciosamente (`AML.T0109` *Supply Chain Rug Pull* local).  

:::userstory
**História.**   
Como **DevOps / SRE + AppSec Engineer**, quero que os pesos de modelos *self-hosted* sejam encriptados *at-rest*, verificados por hash no *startup* e servidos por um *artifact registry* com acesso restrito e auditado, para garantir confidencialidade, integridade e rastreabilidade do ativo central do produto.  

**Critérios de aceitação (BDD).**  
- **Dado** um ficheiro de pesos no *volume* ou *object store*  
  **Quando** é armazenado  
  **Então** está encriptado *at-rest* com chave gerida no cofre da organização  
- **Dado** o arranque de um *inference runtime* numa aplicação L2/L3  
  **Quando** carrega os pesos  
  **Então** valida o hash SHA-256 declarado no AI BOM e recusa carregar se divergir (recomendado em L1)  
- **Dado** pesos a servir em produção numa aplicação L3  
  **Quando** o *inference runtime* os carrega  
  **Então** recomenda-se que verifique a assinatura ou a proveniência dos pesos e registe o resultado (prática recomendada, não bloqueante)  
- **Dado** um *download* de pesos do *artifact registry*  
  **Quando** ocorre  
  **Então** é limitado a *service accounts* dos runtimes e operadores autorizados, com registo de quem/quando/ambiente  

**Checklist.**  
- [ ] Pesos encriptados *at-rest* com chave no cofre (não em claro no *volume*)  
- [ ] Em L2/L3: hash SHA-256 declarado no AI BOM (`DEP-012`) e validado no *startup* do runtime (recomendado em L1)  
- [ ] Em L3 (recomendado): assinatura ou proveniência dos pesos verificada antes de servir  
- [ ] Acesso ao *artifact registry* de pesos restrito a *service accounts* + operadores (não toda a equipa)  
- [ ] Auditoria de *download* (quem, quando, que ambiente) — obrigatória em L3 e para modelos sob licença com restrições  

:::

**🧾 Artefactos & evidências.** AI BOM com hash/provider/licença/versão *pinned*; logs de validação de integridade no *startup*; política de acesso do *artifact registry*; trilho de auditoria de *downloads*.  

> **Referência:** Quando os pesos são promovidos a produção como artefacto do pipeline de *deploy*, a verificação no *deploy* segue a [US-01 do Cap. 11](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-01---deploy-apenas-de-artefactos-assinados) (em L1, *hash* verificado; assinatura a partir de L2; Política 25 §3). Esta história trata da verificação no *startup* do *runtime*.

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Encriptação e hash no *startup* recomendados; acesso restrito básico |
| L2 | Sim | Encriptação *at-rest* e hash no *startup*; acesso por *service account* |
| L3 | Sim | L2 + auditoria de *download* + revogação rápida de acesso; verificação da assinatura ou da proveniência dos pesos recomendada |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Build/Provisionamento | Publicação/atualização de pesos no registry | DevOps / SRE + AppSec Engineer | Antes de servir |
| Produção | *Startup* do runtime | Runtime (automático) | Em L2/L3: bloqueante se o hash divergir; em L3, verificação de assinatura ou proveniência recomendada (não bloqueante) |

**Ligações úteis.** [Inferência AI Self-Hosted](/sbd-toe/sbd-manual/containers-imagens/addon/self-hosted-inference)

---

### US-19 - Isolamento de GPU e separação de workloads de inferência sensíveis {#us-19---isolamento-de-gpu-e-separação-de-workloads-de-inferência-sensíveis}

**Contexto.**  
A inferência corre tipicamente em GPU, e GPUs partilhadas têm uma postura de isolamento ainda em maturação (*side-channels cross-tenant* são área de investigação ativa). Misturar inferência sensível com workloads de utilizador no mesmo nó cria adversário co-localizado; ausência de limites de recursos permite DoS por `max_tokens` extremo.  

:::userstory
**História.**   
Como **DevOps / SRE + AppSec Engineer + Arquitetos de Software**, quero isolar o workload de inferência ao nível da GPU e separar inferência sensível de workloads de utilizador, para impedir interferência *cross-tenant* e degradação de serviço.  

**Critérios de aceitação (BDD).**  
- **Dado** um pod de inferência sensível  
  **Quando** é agendado  
  **Então** recebe GPU dedicada via *MIG* (ou equivalente AMD/Intel) ou, quando inviável, isolamento *process-level* (*MPS* + cgroup limits + namespaces)  
- **Dado** um nó que corre inferência sensível  
  **Quando** se agendam workloads  
  **Então** não partilha o nó com workloads onde o utilizador final executa código (ex.: *JupyterHub*)  
- **Dado** um *prompt* com consumo extremo  
  **Quando** é processado  
  **Então** limites explícitos (`--gpu-memory-utilization`, *quota* de VRAM e de *batch size*) impedem degradação do serviço  

**Checklist.**  
- [ ] *Hard isolation* (GPU dedicada via MIG/equivalente) para workloads sensíveis quando viável  
- [ ] *Process-level isolation* (MPS + cgroup + namespaces) como defesa em profundidade quando *hard isolation* não é possível  
- [ ] Inferência sensível separada de nós com workloads de utilizador co-localizados  
- [ ] Limites explícitos de VRAM, *batch size* e *GPU memory utilization* configurados  

:::

**🧾 Artefactos & evidências.** Manifests com `RuntimeClass`/GPU Operator e *resource limits*; configuração de MIG/MPS; política de *node affinity*/*taints* que separa inferência sensível; documentação dos limites operacionais por modelo.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Isolamento não exigido; limites de recursos recomendados |
| L2 | Sim | Separação de nós e limites de recursos; *hard* ou *process-level isolation* recomendado |
| L3 | Sim | *Hard isolation* quando workloads sensíveis partilham hardware; separação total |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Design/Plataforma | Provisionamento do cluster de inferência | Arquitetos de Software (aprovação) + DevOps / SRE + AppSec Engineer (execução) | Antes do go-live |
| Produção | Agendamento de pod sensível | DevOps / SRE (automático) | Imediato |

**Ligações úteis.** [Inferência AI Self-Hosted](/sbd-toe/sbd-manual/containers-imagens/addon/self-hosted-inference)

---

### US-20 - Hardening da API e do container de inferência AI {#us-20---hardening-da-api-e-do-container-de-inferência-ai}

**Contexto.**  
Vários runtimes (Ollama clássico, *llama.cpp server*) iniciam **sem autenticação** por defeito, e várias imagens *upstream* correm como root. As APIs de inferência expõem semântica de consumo nova (*chat completions*, *embeddings*, *streaming* SSE/WebSocket) que o *rate-limiting* HTTP convencional não cobre — um `max_tokens` confiado apenas ao cliente é DoS pronto a usar.  

:::userstory
**História.**   
Como **DevOps + AppSec**, quero que o container e a API de inferência apliquem *hardening* específico — *non-root*, *read-only FS*, *drop capabilities*, *network policy* restritiva, autenticação obrigatória, *rate limiting* por consumo e limites servidor de `max_tokens`/prompt/timeout — para reduzir a superfície de ataque e impedir abuso de consumo.  

**Critérios de aceitação (BDD).**  
- **Dado** o container do runtime  
  **Quando** é executado  
  **Então** corre *non-root*, com *read-only root filesystem* (exceto *paths* exigidos), `cap_drop: ALL` e *network policy* que só aceita o *gateway* consumidor e só faz egress para *artifact registry*, telemetria e cofre (sem *registries* públicos em runtime)  
- **Dado** qualquer *endpoint* da API de inferência  
  **Quando** recebe um pedido  
  **Então** exige autenticação (mesmo em rede "interna") e aplica *rate limiting* por tokens/janela e tempo de inferência, cruzado com *token budget* (`OPS-013`)  
- **Dado** um pedido com `max_tokens` ou *prompt* excessivo, ou conexão *streaming* longa  
  **Quando** é processado  
  **Então** o servidor impõe limite de `max_tokens`, limite de tamanho de *prompt* e *timeout*/limite de conexões concorrentes por *principal*  

**Checklist.**  
- [ ] Container *non-root* + *read-only FS* + `cap_drop: ALL` (override de imagens *upstream* root quando necessário)  
- [ ] *Network policy* restritiva: ingress só do *gateway*; egress só para *artifact registry*/telemetria/cofre  
- [ ] Autenticação obrigatória em todos os *endpoints* (configurada antes de expor)  
- [ ] *Rate limiting* por consumo (tokens/janela, tempo de inferência) + limite servidor de `max_tokens` e *prompt size*  
- [ ] *Streaming endpoints* com *timeout* máximo e limite de conexões concorrentes por *principal*  
- [ ] Auditoria de consumo por *principal* (quem, tamanho de prompt, `max_tokens`, modelo/versão) → `OPS-011..014`  
- [ ] Versão do runtime *pinned* (`DEP-003`) com SCA ativo nas imagens base  

:::

**🧾 Artefactos & evidências.** `securityContext` e *network policy* versionados; configuração de auth e *rate limiting* do runtime; logs de auditoria de consumo por *principal*; manifest do runtime com versão *pinned* por digest e relatório SCA.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Autenticação, *non-root*, versão do runtime *pinned* e SCA; o restante *hardening* e os limites são recomendados |
| L2 | Sim | Container *hardening* + *network policy* + *rate limit*/`max_tokens` + *pinning* e SCA |
| L3 | Sim | L2 + auditoria por *principal* reforçada e revisão periódica |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Build/Deploy | Construção e deploy do runtime | DevOps / SRE + AppSec Engineer | Antes de expor |
| Produção | Invocação da API | Runtime (automático) | Contínuo |

**Ligações úteis.** [Inferência AI Self-Hosted](/sbd-toe/sbd-manual/containers-imagens/addon/self-hosted-inference), [Hardening de Containers](/sbd-toe/sbd-manual/containers-imagens/addon/hardening-containers)

---

### US-21 - Perfis seccomp/AppArmor e verificação de drift de hardening {#us-21---perfis-seccompapparmor-e-verificação-de-drift-de-hardening}

**Contexto.**  
O `CNT-006` exige `drop: ALL` mais um perfil seccomp/AppArmor ativo e o bloqueio de `--privileged`/`hostPID`/`hostNetwork`. Sem confinamento de syscalls, capabilities mínimas são insuficientes contra escape; e sem verificação de *drift*, o estado efetivo de runtime pode divergir silenciosamente do declarado após alterações manuais ou *upgrades*.  

:::userstory
**História.**   
Como **DevOps + AppSec**, quero impor perfis seccomp/AppArmor em todos os workloads e verificar periodicamente o estado efetivo de hardening contra o declarado (drift), para garantir confinamento de syscalls e detetar divergências antes de serem exploradas.  

**Critérios de aceitação (BDD).**  
- **Dado** um pod em L2/L3  
  **Quando** é criado  
  **Então** tem perfil seccomp ativo (runtime default ou personalizado) e/ou AppArmor, com `cap_drop: ALL` e adições justificadas  
- **Dado** uma tentativa de `--privileged`, `hostPID` ou `hostNetwork` não justificada  
  **Quando** é submetida  
  **Então** o admission controller rejeita e audita  
- **Dado** o estado efetivo de hardening em runtime  
  **Quando** a verificação periódica de *drift* corre  
  **Então** compara com o *baseline* declarado e sinaliza qualquer divergência para revisão  

**Checklist.**  
- [ ] Perfil seccomp ativo (default ou custom) por workload em L2/L3  
- [ ] AppArmor/SELinux configurado quando aplicável ao runtime/distro  
- [ ] `--privileged`, `hostPID`, `hostNetwork` e Docker socket bloqueados por admission  
- [ ] Verificação periódica de *drift* do estado efetivo vs. *baseline* declarado, com sinalização  

:::

**🧾 Artefactos & evidências.** Perfis seccomp/AppArmor versionados; políticas de admission que exigem o perfil e bloqueiam privilégio; relatório periódico de *drift* (efetivo vs. declarado) com divergências e ações.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Recomendado | Seccomp default; verificação de *drift* ad-hoc |
| L2 | Sim | Seccomp + bloqueio de privilégio + verificação de *drift* |
| L3 | Sim | L2 + perfis personalizados + verificação de *drift* contínua e automatizada |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Produção | Criação de pod | DevOps / SRE + Admission Controller | Imediato |
| Operação | Verificação de *drift* | AppSec Engineer + DevOps / SRE | Periódica (L3: contínua) |

**Ligações úteis.** [Hardening de Containers](/sbd-toe/sbd-manual/containers-imagens/addon/hardening-containers), [Policies de Runtime OPA](/sbd-toe/sbd-manual/containers-imagens/addon/policies-runtime-opa)

---

### US-22 - Retenção e limpeza de imagens com renovação periódica por SLA {#us-22---retenção-e-limpeza-de-imagens-com-renovação-periódica-por-sla}

**Contexto.**  
O `CNT-010` exige rebuild periódico (ou trigger por atualização da base) para incorporar patches, com sinalização de imagens sem rebuild há mais de X dias. Sem política de retenção/limpeza, o registry acumula tags vulneráveis reutilizáveis e dilui a rastreabilidade da cadeia commit → pipeline → imagem → execução.  

:::userstory
**História.**   
Como **DevOps / SRE**, quero uma política de retenção/limpeza de imagens com renovação periódica por SLA de patching e sinalização de imagens estagnadas, para evitar acumulação de artefactos vulneráveis e manter o registry auditável.  

**Critérios de aceitação (BDD).**  
- **Dado** uma imagem base com patch de segurança disponível  
  **Quando** o SLA de renovação se aplica  
  **Então** ocorre rebuild (ou trigger automático) dentro do prazo (L3: ≤30 dias; L2: ≤60 dias; L1: ≤90 dias)  
- **Dado** uma imagem sem rebuild há mais do que o limite definido  
  **Quando** a verificação periódica corre  
  **Então** é sinalizada e sujeita a renovação ou depreciação  
- **Dado** uma tag obsoleta ou superada no registry  
  **Quando** a política de retenção é aplicada  
  **Então** é removida/arquivada preservando a rastreabilidade (digest → build → decisão)  

**Checklist.**  
- [ ] SLA de renovação por nível de risco documentado e cumprido (`CNT-010`)  
- [ ] Sinalização automática de imagens sem rebuild além do limite  
- [ ] Política de retenção/limpeza de tags obsoletas no registry (com critério e arquivo)  
- [ ] Rastreabilidade preservada após limpeza (digest → pipeline → decisão de promoção)  

:::

**🧾 Artefactos & evidências.** Política de retenção/renovação versionada; relatório de imagens estagnadas sinalizadas; logs de limpeza/arquivo do registry; matriz de rastreabilidade preservada por digest.  

**⚖️ Proporcionalidade.**  
| Nível | Obrigatório? | Ajustes |
|---|---:|---|
| L1 | Sim | Renovação periódica (≤ 90 dias ou por *trigger* da base), com sinalização de imagens desatualizadas; limpeza ad-hoc |
| L2 | Sim | Renovação (≤ 60 dias) + sinalização + retenção definida |
| L3 | Sim | Renovação em ≤ 30 dias + limpeza automatizada + rastreabilidade preservada e auditada |

**Integração no SDLC.**  
| Fase | Trigger | Responsável | SLA |
|------|---------|-------------|-----|
| Operação | Patch de base / janela de renovação | DevOps / SRE | Per SLA (L1 ≤90d; L2 ≤60d; L3 ≤30d) |
| GRC | Auditoria de retenção | GRC / Compliance | Periódica |

**Ligações úteis.** [Imagens Base Seguras](/sbd-toe/sbd-manual/containers-imagens/addon/imagens-base), [Inventário e SBOM](/sbd-toe/sbd-manual/containers-imagens/addon/sbom-containers)

---
## 📦 Artefactos esperados {#-artefactos-esperados}

Cada prática deixa uma pegada verificável - os artefactos.  
Sem eles, não há como provar conformidade nem realizar auditorias eficazes.  
A tabela seguinte consolida os principais outputs que devem estar presentes em qualquer projeto containerizado.

| Artefacto | Responsável | Evidência |
|-----------|-------------|-----------|
| `Dockerfile` com digest fixo | Developer | Repo Git |
| Relatórios de scanner SCA | DevOps / SRE | Pipeline logs |
| Proveniência + assinatura Cosign | AppSec Engineer | Metadata em registry, entrada Rekor |
| Policies OPA/Kyverno versionadas | DevOps / SRE | Repositório Git, manifests validados |
| Logs de Admission Controller | GRC / Compliance | Relatórios de rejeições e aceitações |
| **SBOM da imagem (CycloneDX/SPDX)** | DevOps / SRE | Ficheiro anexo ao artefacto |
| **registry-allowlist.yaml** | DevOps / SRE | Policy de admissão aplicada |
| **Relatórios de secret scan** | DevOps / SRE | CI logs + bloqueios de secrets |
| **RBAC/SA manifests** | DevOps / SRE | Auditoria de permissões |
| **networkpolicy/*.yaml** | DevOps / SRE | Auditoria de fluxos intra-cluster |
| **golden-images-catalog.md** | DevOps / SRE / AppSec Engineer | SLA de patching + changelog |
| **Config de runners/builders** | DevOps / SRE | Assinatura + ephemeral logs |
| **Dashboard de enforcement** | DevOps / SRE / AppSec Engineer | Prometheus/Grafana com métricas |
| **Relatório mensal de conformidade** | GRC / Compliance | Tentativas bloqueadas, taxa de conformidade |
| **Manifests RuntimeClass (gVisor/Kata)** | DevOps / SRE | Pod specs com sandbox configurado |
| **Auditoria de workloads sensíveis** | DevOps / SRE / GRC / Compliance | Relatório de pods em sandbox |

---

## ⚖️ Matriz de proporcionalidade L1–L3 {#️-matriz-de-proporcionalidade-l1l3}

A proporcionalidade garante que os controlos não são uniformes, mas sim ajustados ao risco real de cada aplicação.  
Uma aplicação L1 não exige o mesmo investimento que uma aplicação crítica (L3).  
A tabela seguinte mostra como escalar cada prática.

| Prática | L1 | L2 | L3 |
|---------|----|----|----|
| Imagens base confiáveis | Sim | Sim | Sim |
| Pinagem por digest | Recomendado | Obrigatório | Obrigatório |
| Scanning de imagens | Bloqueio Critical | Bloqueio High/Critical | Bloqueio Medium+ |
| Assinatura & proveniência | Opcional | Obrigatório | Obrigatório |
| Políticas de runtime | Non-root com enforcement activo | Restritivas | Completo + auditoria |
| Monitorização runtime | Básico | Crítico | Total; resposta automática recomendada, com guardrails |
| **SBOM por imagem** | Recomendado | Obrigatório | Obrigatório (+ com proveniência) |
| **Allowlist de registries/digest-only** | Bloqueio por origem (imagens base) | Bloqueio por origem + digest obrigatório | Bloqueio + digest-only |
| **Acesso autenticado e rastreado ao registry** | Obrigatório (CNT-011) | Obrigatório | Obrigatório |
| **Segredos fora da imagem / OIDC** | Obrigatório (secret scanning; sem credenciais na imagem) | Obrigatório | Obrigatório + rotação automática |
| **RBAC mínimo / SA dedicada** | Recomendado (SA dedicada); menor privilégio obrigatório (`ACC-002`) | Obrigatório | Obrigatório + revisão periódica |
| **NetworkPolicy (ingress/egress)** | Recomendado | Obrigatório: deny-all por namespace com ingress explícito (`CNT-012`) | Obrigatório: L2 + microssegmentação e namespaces dedicados + auditoria |
| **Golden base + SLA patch** | Obrigatório (renovação periódica) | Obrigatório | Obrigatório + rollout acelerado |
| **Builders/runners ephemerais/assinados** | Recomendado | Obrigatório | Obrigatório + segmentação rede |
| **Enforcement centralizado com auditoria** | Recomendado | Sim (logging + alertas) | Sim (logging + alertas + dashboard + revisão) |
| **Sandbox de kernel dedicada (ex.: gVisor/Kata)** | Opcional | Recomendado (código não confiável) | Recomendado; obrigatório para workloads que executam código não confiável |

---

## 🏁 Recomendações finais {#-recomendações-finais}

A segurança de containers deve ser entendida como um **ciclo contínuo** e não como uma lista de verificações isoladas.  
Mais importante do que aplicar controlos dispersos é garantir que estão integrados entre si, desde a seleção da imagem base até à resposta a incidentes em produção.

- **Containers são artefactos de software críticos**: devem ser tratados com SBOM, proveniência, políticas de execução e auditoria como qualquer código de negócio.
- **Shift-left**: a integração de scanners, linters e policies em CI/CD deteta problemas quando ainda são baratos de corrigir.
- **Assinatura e proveniência (SLSA, Sigstore)** são obrigatórias a partir de L2 (`CNT-007`) e devem ser previstas desde o início em novos projetos.
- **Enforcement formal com auditoria** garante que nenhuma execução escapa aos controlos; métricas centralizadas permitem revisão periódica e compliance reporting.
- **Isolamento reforçado** (sandbox de kernel dedicada, por exemplo gVisor ou Kata) é obrigatório em L3 para os workloads que executam código não confiável, e recomendado para os restantes workloads críticos (por exemplo, pagamentos, dados de saúde ou outros dados pessoais), porque o custo operacional é alto e o risco de escape concentra-se nesse caso.
- **Prevenção + deteção coexistem**: políticas restrictivas no cluster são essenciais, mas monitorização em runtime é igualmente crítica para resposta rápida.
- **Governação deve incluir métricas claras**: % imagens assinadas, % pipelines com scanners ativos, % incidentes detetados/resolvidos, taxa de conformidade com policies.
- **Golden base images + allowlist + builders ephemerais e assinados** são o tripé de segurança - padronização reduz risco de supply chain.

Em síntese: **containers são facilitadores de agilidade e portabilidade, mas apenas quando tratados com a mesma disciplina científica aplicada a qualquer outro artefacto crítico de software**. Segurança de containers não é apenas responsabilidade de DevOps: é uma preocupação transversal de Dev Team, AppSec, Plataforma e GRC.

---
