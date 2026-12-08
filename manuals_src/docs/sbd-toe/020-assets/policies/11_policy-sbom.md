---
id: policy-sbom
title: Política de SBOM (Software Bill of Materials)
description: Política organizacional que define os requisitos de geração, formato, assinatura, proveniência, arquivamento e retenção de SBOMs (Software Bill of Materials) em builds de software, contentor e IaC, proporcional ao nível de criticidade da aplicação (L1, L2, L3).
tags: [policy, SBOM, CycloneDX, SPDX, proveniência, assinatura, supply chain, cap05, cap07, cap09, L1, L2, L3, governance, rastreabilidade]
grupo: supply-chain
sidebar_position: 11
---

# Política de SBOM (Software Bill of Materials)

## 1. Objetivo {#1-objetivo}

Esta política define os requisitos para a **geração, assinatura, arquivamento e retenção de Software Bills of Materials (SBOM)** em todos os builds de software produzidos ou operados pela organização.

Um SBOM é o inventário completo e verificável dos componentes que compõem um artefacto de software: dependências diretas e transitivas, versões, licenças e hashes. Sem SBOM, a resposta a um CVE requer pesquisa manual, a auditoria de supply chain é especulativa e a demonstração de conformidade regulatória fica sem evidência.

O objetivo desta política é garantir que:

- Cada build produz um SBOM completo, em formato normalizado, assinado e rastreável
- O SBOM está associado ao artefacto que inventaria e é verificável antes do deploy
- O inventário de componentes em produção é correlacionável com SBOMs de build
- Os SBOMs são retidos conforme os prazos definidos e acessíveis para auditoria

---

## 2. Âmbito {#2-âmbito}

Esta política aplica-se a todos os builds que produzam artefactos destinados a ambientes de teste, homologação ou produção, incluindo:

- Artefactos de software (binários, packages, JARs, wheels, npm packages, etc.)
- Imagens de container (Docker/OCI)
- Artefactos IaC quando incluam dependências de terceiros (módulos Terraform, Helm charts, etc.)

---

## 3. Formato e conteúdo mínimo {#3-formato-e-conteúdo-mínimo}

### 3.1 Formatos aceites {#31-formatos-aceites}

| Formato | Versão mínima | Notas |
|---|---|---|
| **CycloneDX** | 1.4 (1.6 quando o documento inclui o CBOM, §12, ou o AI BOM, §11) | Formato preferido; suporte nativo em Trivy, Syft, cdxgen |
| **SPDX** | 2.3 | Aceite; interoperável com ferramentas de auditoria |

Os SBOMs devem ser produzidos em formato JSON ou XML. Formatos proprietários não são aceites como substitutos.

### 3.2 Conteúdo mínimo obrigatório {#32-conteúdo-mínimo-obrigatório}

- [ ] Metadados do artefacto: nome, versão, hash do build (SHA-256 ou superior)
- [ ] Referência ao commit SHA que originou o build
- [ ] Lista completa de componentes diretos e transitivos com nome, versão e hash
- [ ] Licença de cada componente (quando disponível)
- [ ] Relações de dependência entre componentes
- [ ] Timestamp de geração e identificador do pipeline

### 3.3 Conteúdo adicional obrigatório em L3 {#33-conteúdo-adicional-obrigatório-em-l3}

- [ ] Proveniência completa: quem construiu, quando, a partir de que commit, em que pipeline
- [ ] Assinatura criptográfica do SBOM (obrigatória já em L2; ver secção 5)
- [ ] Attestation do pipeline (SLSA-like) associada ao SBOM

---

## 4. Obrigatoriedade de geração {#4-obrigatoriedade-de-geração}

| Requisito | L1 | L2 | L3 |
|---|---|---|---|
| SBOM gerado em cada build | Obrigatório (básico) | Obrigatório (completo + assinado) | Obrigatório (completo + assinado) |
| SBOM inclui dependências transitivas | Obrigatório | Obrigatório | Obrigatório |
| SBOM associado ao artefacto de release | Obrigatório | Obrigatório | Obrigatório |
| SBOM para imagens de container | Obrigatório (básico) quando o artefacto entregue é a imagem | Obrigatório | Obrigatório |
| SBOM arquivado como artefacto do pipeline | Obrigatório | Obrigatório | Obrigatório |

A geração do SBOM deve ser automatizada no pipeline, e a geração manual ou ad-hoc não é aceite como substituto do SBOM de build.

---

## 5. Assinatura e verificação de integridade {#5-assinatura-e-verificação-de-integridade}

### 5.1 Assinatura do SBOM {#51-assinatura-do-sbom}

Em L2 e L3, o SBOM deve ser assinado com uma chave gerida centralmente:

- [ ] SBOM assinado com chave privada gerida pelo DevOps/SRE (ex: Cosign, GPG)
- [ ] Chave pública de verificação publicada e acessível
- [ ] Procedimento de rotação de chaves documentado e executado periodicamente
- [ ] Assinatura armazenada junto ao SBOM ou no registo de artefactos

### 5.2 Verificação antes do deploy {#52-verificação-antes-do-deploy}

Em L2 e L3, o pipeline de deploy deve verificar a assinatura do SBOM e do artefacto antes de proceder à promoção:

- [ ] Job de verificação de assinatura executado antes do deploy
- [ ] Deploy bloqueado se assinatura ausente ou inválida (L2 e L3)
- [ ] Resultado da verificação registado no log do pipeline

---

## 6. Proveniência {#6-proveniência}

O SBOM deve ser acompanhado de metadados de proveniência que permitam responder a:

- **Quem construiu**: identidade do sistema de CI (não de uma pessoa individual)
- **Quando**: timestamp com precisão de segundo, em UTC
- **A partir de quê**: commit SHA, repositório, branch/tag de release
- **Como**: pipeline, job e versão das ferramentas de build utilizadas

Em L3, a proveniência deve ser registada em `attestation-<build>.json` em formato SLSA ou equivalente, assinada e arquivada com o SBOM.

---

## 7. Inventário em produção {#7-inventário-em-produção}

O SBOM de build não é suficiente para garantir visibilidade completa em produção. É necessário manter um **inventário de componentes efetivamente implantados** por serviço e ambiente:

- [ ] `inventario-runtime-<servico>-<ambiente>.json` gerado e atualizado por cada deploy
- [ ] Correlação entre SBOM de build e inventário de runtime para deteção de drift
- [ ] Alertas configurados quando CVE publicado afeta componente presente no inventário de runtime

O inventário de runtime é a base para a correlação de alertas de CVE pós-deploy (ver Política de Dependências e Política de Exceções a CVEs).

| Controlo | L1 | L2 | L3 |
|---|---|---|---|
| Inventário de runtime por serviço e ambiente | Obrigatório (forma básica: o SBOM do artefacto implantado, registado por ambiente em cada deploy) | Obrigatório | Obrigatório |
| Alerta quando um CVE publicado afeta um componente do inventário | Obrigatório (por feed de vulnerabilidades) | Obrigatório | Obrigatório |
| Correlação SBOM de build × inventário de runtime para deteção de drift | Recomendado | Obrigatório | Obrigatório |

Em L1, o inventário reaproveita o SBOM que o `DEP-001` e o `DST-004` já obrigam a gerar; o que exige infraestrutura própria é a deteção de drift, que fica para L2/L3.

---

## 8. Arquivamento e retenção {#8-arquivamento-e-retenção}

### 8.1 Localização {#81-localização}

Os SBOMs devem ser arquivados como artefactos do pipeline CI/CD ou em repositório dedicado de evidências, com controlo de acesso adequado:

- Não devem ser armazenados apenas localmente na máquina de build
- Devem ser acessíveis para auditoria sem dependência de ambientes efémeros

### 8.2 Prazos de retenção mínimos {#82-prazos-de-retenção-mínimos}

| Artefacto | L1 | L2 | L3 |
|---|---|---|---|
| SBOM por build | Por release | 1 ano | 2 anos |
| SBOM da versão em produção (ativo) | Enquanto em produção | Enquanto em produção | Enquanto em produção |
| Attestation de proveniência | Por release | 1 ano | 2 anos |

Em L1, «por release» quer dizer que o SBOM e a attestation de cada release se retêm enquanto essa release estiver em produção ou em suporte (escolha do Manual).

:::note
Os prazos desta tabela são o mínimo recomendado pelo Manual (escolha do Manual); prevalece o regime aplicável mais exigente — ver a [cláusula de precedência da Política 29 §7](/sbd-toe/assets/policies/policy-logging-estruturado#7-retenção-de-logs). Em produtos com elementos digitais no âmbito do CRA, a SBOM faz parte da documentação técnica (anexo VII), que o fabricante mantém à disposição das autoridades de fiscalização do mercado «por, pelo menos, 10 anos após a data de colocação no mercado do produto com elementos digitais ou pelo período de apoio, consoante o que for mais longo» (CRA, art. 13.º, n.º 13); esse prazo prevalece sobre o nível. Quando os registos contêm dados pessoais, a conservação não excede o necessário para a finalidade (RGPD, art. 5.º, n.º 1, al. e)).
:::

---

## 9. Ferramentas de referência {#9-ferramentas-de-referência}

| Ferramenta | Uso principal |
|---|---|
| **Syft** | Geração de SBOM a partir de imagens, sistemas de ficheiros, packages |
| **Trivy** | Geração de SBOM + SCA integrado |
| **cdxgen** | Geração de SBOM CycloneDX por ecossistema |
| **Cosign** | Assinatura e verificação de imagens e SBOMs |
| **SLSA** | Framework de proveniência e integridade de build |
| **Grype** | Análise SCA sobre SBOM existente |

A organização pode adotar ferramentas alternativas desde que suportem os formatos CycloneDX ou SPDX e permitam assinatura verificável.

---

## 10. Responsabilidades {#10-responsabilidades}

| Role | Responsabilidade |
|---|---|
| Developer | Garantir que o manifesto de dependências está atualizado e completo antes do build |
| DevOps / SRE | Integrar geração de SBOM no pipeline; gerir chaves de assinatura; configurar arquivo e retenção |
| AppSec Engineer | Definir requisitos de conteúdo e formato; verificar completude em auditorias; calibrar alertas de CVE |
| GRC / Compliance | Verificar conformidade com prazos de retenção; disponibilizar SBOMs em auditorias |

---

## 11. Anexo — AI BOM (Bill of Materials para componentes AI) {#11-anexo--ai-bom-bill-of-materials-para-componentes-ai}

Quando o sistema inclui componentes AI (modelos, datasets, MCP servers/tools, prompts embebidos), gera-se por *build* um **AI BOM** em formato standardizado, ligado ao SBOM principal. O AI BOM é uma extensão do SBOM principal, com campos próprios para os componentes opacos da supply chain AI.

### 11.1 Formato preferido {#111-formato-preferido}

**CycloneDX v1.6 ou posterior, com os componentes ML-BOM** (o ML-BOM faz parte do esquema CycloneDX desde a v1.5, de 2023). Alternativas reconhecidas: SPDX 3.0 AI Profile; formatos proprietários do fornecedor de serviços de IA quando consumíveis pelo *pipeline* de governação da organização.

### 11.2 Conteúdo mínimo {#112-conteúdo-mínimo}

Para além dos campos comuns a todos os componentes:

- **Modelos**: `model_id`, `version` (fixa), `sha256`, `provider`, `capabilities`, `license`, `provenance`
- **Datasets**: `dataset_id`, `version`, `source`, `hash`, `curation_process`
- **MCP servers/tools**: `server_id`, `version`, `scopes`, `source`, `audit_log_sink`
- **Prompts embebidos**: `prompt_id`, `version` (commit SHA), `owner`, tipo (`system|rag|skill`)
- **Fornecedores de serviços de IA**: lista com `name`, `risk_classification`, `contract_ref`, cláusulas críticas

### 11.3 Obrigatoriedade {#113-obrigatoriedade}

| Nível | Geração do AI BOM | Notas |
|---|---|---|
| L1 | Obrigatório quando há componentes AI | Lista declarada de modelos, fornecedores e MCP servers, com versão, em formato livre (`DEP-011`, `DEP-012`) |
| L2 | Obrigatório | Formato standard por *build* (CycloneDX 1.6 `ml-bom` preferido), com prompts embebidos, *hash* e curadoria de datasets |
| L3 | Obrigatório + revisão GRC | Cláusulas contratuais detalhadas no campo `providers`; cross-link com cross-check AI Act quando aplicável |

### 11.4 Operação detalhada {#114-operação-detalhada}

A operação completa do AI BOM (geração, *pinning*, lista de fornecedores de serviços de IA aprovados e resposta a incidentes *upstream*) está na [Política 39 — AI BOM e Supply Chain](./policy-ai-bom-supply-chain). Esta política é a referência da disciplina SBOM em geral, e a Política 39 trata das particularidades dos componentes AI.

> O SBOM cobre o que vem do *package manager*, e o AI BOM o que vem de *model registries*, *dataset hubs* e MCP servers, com disciplina equivalente e formato compatível.

---

## 12. Anexo — CBOM (inventário criptográfico) {#12-cbom-inventário-criptográfico}

O CBOM (*Cryptography Bill of Materials*) é o inventário dos activos criptográficos de uma aplicação: algoritmos, protocolos, certificados e material criptográfico relacionado, com o sítio onde cada um é usado. Responde a uma pergunta que o SBOM não responde: o SBOM diz que a biblioteca criptográfica está presente, e o CBOM diz que algoritmo a aplicação usa, para quê e onde. É o inventário que o `ENC-003` pede em L2 e L3 e é a base da avaliação de exposição do `ENC-010`.

Tal como o AI BOM, o CBOM liga-se ao SBOM da mesma versão e acompanha-a, sem formar um inventário paralelo.

### 12.1 Formato {#121-formato}

CycloneDX 1.6 ou posterior, com componentes do tipo `cryptographic-asset`. Outros formatos aceitam-se se cobrirem os mesmos campos e forem consumíveis pelo *pipeline* de governação da organização. Em L1, onde o CBOM é recomendado, uma lista simples ligada à versão é aceitável.

### 12.2 Superfícies a inventariar {#122-superfícies-a-inventariar}

| Superfície | O que se regista |
|---|---|
| Código próprio | Chamadas a APIs criptográficas: algoritmo, modo, tamanho de chave, finalidade |
| Bibliotecas, *runtime* e imagem | Bibliotecas e fornecedores criptográficos presentes (do SBOM), configuração criptográfica do *runtime* e da imagem |
| Configuração | Versões e cifras TLS, algoritmos de *tokens* (JWS/JWE), *trust stores*, parâmetros escolhidos por configuração |
| Interfaces e serviços externos | Gestão de chaves, HSM, fornecedor de identidade, autoridade de certificação, SaaS: interface usada e dono do serviço |
| Dados guardados | Que mecanismo e que chave protegem cada conjunto de dados, incluindo cópias de segurança |
| Cadeia de fornecimento | Algoritmo e raiz de confiança das assinaturas de artefactos, imagens e actualizações |

A criptografia do ambiente de *build* (assinatura do *pipeline*, credenciais do CI) regista-se à parte da criptografia da aplicação entregue.

### 12.3 Atributos mínimos {#123-atributos-mínimos}

Para cada activo: identificação (algoritmo, protocolo ou certificado, com parâmetros), componente e localização, finalidade, dono, fonte da evidência (análise de código, análise de imagem, configuração, declaração do fornecedor), estado (declarado, observado, inferido ou **desconhecido**) e data.

«Desconhecido» é um valor legítimo e preferível a uma suposição, porque um inventário que não declara o que não viu dá uma falsa sensação de completude.

O inventário não contém segredos: regista onde está cada chave e nunca inclui a chave. O próprio CBOM é informação sensível, porque mostra onde a aplicação é mais fraca, e guarda-se com o acesso restrito do SBOM.

### 12.4 Fronteira de descoberta {#124-fronteira-de-descoberta}

As ferramentas de hoje cobrem bem algumas linguagens e bibliotecas, mal outras, e não vêem o que só existe em *runtime*: parâmetros negociados, serviços externos, algoritmos escolhidos por configuração, dados cifrados antes do inventário existir. Por isso o CBOM declara a sua fronteira: que superfícies cobriu, com que técnica, e o que ficou de fora. O CBOM distingue também presença de uso, porque uma biblioteca que oferece um algoritmo fraco não quer dizer que a aplicação o use.

O inventário gerado por ferramenta completa-se à mão onde a ferramenta não chega. Esta política não impõe nenhuma ferramenta.

### 12.5 Obrigatoriedade {#125-obrigatoriedade}

| Nível | CBOM | Notas |
|---|---|---|
| L1 | Recomendado | Lista simples. O `ENC-003` já pede, em L1, as bibliotecas e os serviços criptográficos identificados |
| L2 | Obrigatório | Ligado à versão, com fronteira de descoberta declarada; actualizado quando muda o código criptográfico, uma dependência, a configuração, um serviço externo ou a lista de primitivas |
| L3 | Obrigatório, gerado no *pipeline* | Gerado por *build* onde a linguagem o permita e comparado com o da versão anterior; a diferença é revista. Só bloqueia o que o `ENC-003` proíbe; um inventário incompleto regista-se, não bloqueia |

### 12.6 O que o CBOM serve fora da equipa {#126-o-que-o-cbom-serve-fora-da-equipa}

O CBOM e a avaliação do `ENC-010` são o contributo da aplicação para o programa de migração criptográfica da organização. O roteiro coordenado da UE recomenda um formato normalizado como o CBOM para os inventários criptográficos. A política criptográfica da organização, a sua PKI e os seus HSM ficam fora do âmbito deste Manual: a aplicação identifica do que depende e quem é o dono, e não assume a gestão dessas infraestruturas.

---

## 13. Revisão e auditoria desta política {#13-revisão-e-auditoria-desta-política}

Esta política deve ser revista anualmente ou após qualquer um dos seguintes eventos:

- Publicação de nova versão major do formato CycloneDX ou SPDX
- Publicação de nova versão da especificação CycloneDX `ml-bom` ou SPDX AI Profile
- Publicação de nova versão das especificações de inventário criptográfico (CBOM)
- Alteração regulatória que imponha requisitos adicionais de SBOM (ex.: CRA, Anexo I, Parte II, ponto 1; atos de execução do art. 13.º, n.º 24, do CRA)
- Incidente com origem em componente não inventariado (SBOM ou AI BOM)

---

## 14. Referências normativas e técnicas {#14-referências-normativas-e-técnicas}

| Referência | Relevância |
|---|---|
| SbD-ToE Cap. 05 - Dependências, SBOM e SCA | Geração, correlação com SCA, inventário de runtime; **DEP-012 AI BOM**; **US-14** |
| SbD-ToE Cap. 02 - Requisitos de Segurança | **ENC-003** (inventário criptográfico e lista de primitivas); **ENC-010** (exposição criptográfica) |
| SbD-ToE Cap. 07 - CI/CD Seguro | Integração SBOM no pipeline de build e release |
| SbD-ToE Cap. 09 - Containers e Imagens | SBOM por camada de imagem |
| Política de Dependências (`10_policy-dependencias.md`) | Aprovação e rastreabilidade de componentes; anexo Fornecedores de serviços de IA |
| Política de AI BOM (`39_policy-ai-bom-supply-chain.md`) | Tratamento específico de modelos, datasets, MCP, prompts |
| Política de Rastreabilidade (`06_policy-rastreabilidade.md`) | Arquivo e retenção de artefactos de build |
| CycloneDX v1.6 ou posterior, com ML-BOM (introduzido na v1.5, 2023) | Formato preferido para AI BOM |
| SPDX 3.0 AI Profile | Formato alternativo para AI BOM |
| CycloneDX 1.6 ou posterior, activos criptográficos (CBOM) | Formato preferido para o CBOM |
| NIS Cooperation Group, *A Coordinated Implementation Roadmap for the Transition to Post-Quantum Cryptography* (2025) | Inventários criptográficos e CBOM como primeiro passo da transição |
| CycloneDX Specification | Formato SBOM preferido |
| SPDX Specification (SPDX 2.3) | Formato SBOM alternativo aceite |
| SLSA Framework | Proveniência e integridade de build |
| NIST SP 800-161 | Supply Chain Risk Management |
| EU Cyber Resilience Act | Requisitos de SBOM para produtos com elementos digitais |
| SSDF PS.3 | Archive and protect each software release |
