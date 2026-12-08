---
id: exemplo-pipeline-container
title: Caso Prático - Pipeline Containerizado com Execução Segura
description: Exemplo completo de pipeline CI/CD com execução de *containers* em ambiente seguro e validado
tags: [exemplo, pipeline, containers, cicd, segurança, execucao]
---

# Caso Prático - Pipeline Containerizado com Execução Segura

Este exemplo ilustra a aplicação prática das prescrições do Capítulo 09 - desde a construção segura da imagem base, até à sua execução controlada num pipeline CI/CD e em Kubernetes.

O pipeline em causa compila, testa, assina e publica um microserviço Node.js, com execução inteiramente containerizada e alinhada com as práticas do SbD-ToE.

---

## 📦 Estrutura da pipeline {#-estrutura-da-pipeline}

```text
.
├── /.github/workflows/build.yml
├── /Dockerfile
├── /.sbom/
├── /k8s/deployment.yaml
└── /policies/
```

---

## 🔐 Passos principais implementados {#-passos-principais-implementados}

| Etapa                         | Implementação real                           | Documentação associada                    |
|-------------------------------|-----------------------------------------------|-------------------------------------------|
| Imagem base segura            | `FROM node:22-alpine@sha256:<digest>` + `USER node` | `01-imagens-base.md`                      |
| Assinatura da imagem          | `cosign sign` keyless (OIDC) sobre o digest, depois do push | `03-assinatura-cadeia-trust.md`           |
| Geração de SBOM               | `syft docker:<imagem> -o cyclonedx-json > sbom.json`, anexado por `cosign attest` | `06-inventario-sbom.md`               |
| Scanner de vulnerabilidades   | `trivy image` com bloqueio de High e Critical (L2, Política 23 §4) | `07-vulnerabilidades-imagens.md`          |
| Runners isolados              | `runs-on: [self-hosted, ephemeral]`           | `02-runners-isolamento.md`                |
| Execução com enforcement      | Kyverno `validate` para labels, UID, origem   | `05-policies-runtime-opa.md`              |
| Deploy controlado em K8s      | Pod com `securityContext` e PSA: `restricted` | `08-kubernetes-execucao.md`               |

---

## 📜 Exemplo resumido do pipeline (GitHub Actions) {#-exemplo-resumido-do-pipeline-github-actions}

```yaml
jobs:
  build-and-push:
    runs-on: [self-hosted, ephemeral]
    permissions:
      contents: read
      id-token: write   # identidade OIDC para a assinatura keyless, sem chave estática
    steps:
      - uses: actions/checkout@<sha-do-commit>  # v4; em L2/L3, actions fixadas por hash (Política 17 §9)
      - name: Build Docker image
        run: docker build -t registry/project/app:1.0.0 .
      - name: Scan for CVEs
        run: trivy image --exit-code 1 --severity HIGH,CRITICAL registry/project/app:1.0.0
      - name: Generate SBOM
        run: syft docker:registry/project/app:1.0.0 -o cyclonedx-json > sbom.json
      - name: Push image and capture digest
        run: |
          docker push registry/project/app:1.0.0
          echo "IMAGE_DIGEST=$(docker inspect --format='{{index .RepoDigests 0}}' registry/project/app:1.0.0)" >> "$GITHUB_ENV"
      - name: Sign image by digest
        run: cosign sign --yes "$IMAGE_DIGEST"
      - name: Attach SBOM as attestation
        run: cosign attest --yes --type cyclonedx --predicate sbom.json "$IMAGE_DIGEST"
```

---

## ☸️ Execução controlada no Kubernetes {#️-execução-controlada-no-kubernetes}

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: microservico
  labels:
    app: microservico
    sbom: "true"
spec:
  securityContext:
    runAsNonRoot: true
    runAsUser: 1000   # UID do utilizador node; sem UID numérico o kubelet não consegue verificar o non-root
    seccompProfile:
      type: RuntimeDefault
  containers:
    - name: app
      image: registry/project/app@sha256:<digest>
      ports: [ { containerPort: 3000 } ]
      securityContext:
        allowPrivilegeEscalation: false
        readOnlyRootFilesystem: true
        capabilities:
          drop: ["ALL"]
```

> 🔐 Este pod só será aceite em clusters com Pod Security Admission (`restricted`) + policies Kyverno a validar origem e UID.

---

## ✅ Resultados obtidos {#-resultados-obtidos}

- Execução de pipeline rastreável de ponta a ponta e alinhada com as políticas;
- Imagem final com SBOM, CVE scan e assinatura verificável;
- Deploy em Kubernetes com enforcement de segurança à entrada;
- Processo auditável, versionado e reaplicável a outros projetos.

---

## 🧹 Lições aprendidas {#-lições-aprendidas}

- A utilização de *containers* exige disciplina e automatização contínua;
- O enforcement no runtime é tão importante quanto o build seguro;
- A validação da origem da imagem e do seu conteúdo deve ser feita antes da execução;
- A separação clara entre build, validação e execução reduz a superfície de ataque.

---

## 📎 Referências cruzadas {#-referências-cruzadas}

- Capítulo 07 - [Isolamento de runners](/sbd-toe/sbd-manual/cicd-seguro/addon/isolamento-runners) e [Integridade e proveniência](/sbd-toe/sbd-manual/cicd-seguro/addon/integridade-proveniencia)
- Capítulo 05 - [Integração SCA em CI/CD](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/integracao-ci-cd)
- Capítulo 10 - `intro.md` (testes de execução containerizada)
