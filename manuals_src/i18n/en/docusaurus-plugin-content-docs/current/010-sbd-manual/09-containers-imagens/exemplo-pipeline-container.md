---
id: exemplo-pipeline-container
title: Practical Case - Containerised Pipeline with Secure Execution
description: Complete example of a CI/CD pipeline with execution of *containers* in a secure and validated environment
tags: [exemplo, pipeline, containers, cicd, segurança, execucao]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/09-containers-imagens/exemplo-pipeline-container.md
  source_sha256: f795d5beb1b8556fee70f4169dbb8dd025570308496586e9a4bdda7437a9488a
  source_commit: 94f492f5fbb143d7d84cbfa5a80c47faf8e5bff0
  target_sha256: 101844df295b3aced225cd5e587751aebdfdc0251513a64a870ed39b0fdfd367
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, discipline, provenance, sbdtoe_sbd, validation_evaluation]
  glossary_sha256: cc861ce49709f3d2b9228270ceb3157ba097b1fdc9a1198e2bce0cdde4c851c8
  translated_at: 2026-12-08T12:47:05Z
  stamped_at: 2026-12-08T12:47:05Z
  reviewed_by: null
---

# Practical Case - Containerised Pipeline with Secure Execution

This example illustrates the practical application of the prescriptions of Chapter 09 - from the secure building of the base image to its controlled execution in a CI/CD pipeline and in Kubernetes.

The pipeline in question compiles, tests, signs and publishes a Node.js microservice, with fully containerised execution aligned with the practices of the SbD-ToE.

---

## 📦 Pipeline structure {#-estrutura-da-pipeline}

```text
.
├── /.github/workflows/build.yml
├── /Dockerfile
├── /.sbom/
├── /k8s/deployment.yaml
└── /policies/
```

---

## 🔐 Main steps implemented {#-passos-principais-implementados}

| Step                         | Actual implementation                           | Associated documentation                    |
|-------------------------------|-----------------------------------------------|-------------------------------------------|
| Secure base image            | `FROM node:22-alpine@sha256:<digest>` + `USER node` | `01-imagens-base.md`                      |
| Image signing          | `cosign sign` keyless (OIDC) over the digest, after the push | `03-assinatura-cadeia-trust.md`           |
| SBOM generation               | `syft docker:<imagem> -o cyclonedx-json > sbom.json`, attached by `cosign attest` | `06-inventario-sbom.md`               |
| Vulnerability scanner   | `trivy image` with blocking of High and Critical (L2, Policy 23 §4) | `07-vulnerabilidades-imagens.md`          |
| Isolated runners              | `runs-on: [self-hosted, ephemeral]`           | `02-runners-isolamento.md`                |
| Execution with enforcement      | Kyverno `validate` for labels, UID, origin   | `05-policies-runtime-opa.md`              |
| Controlled deploy on K8s      | Pod with `securityContext` and PSA: `restricted` | `08-kubernetes-execucao.md`               |

---

## 📜 Summarised example of the pipeline (GitHub Actions) {#-exemplo-resumido-do-pipeline-github-actions}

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

## ☸️ Controlled execution in Kubernetes {#️-execução-controlada-no-kubernetes}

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

> 🔐 This pod will only be accepted in clusters with Pod Security Admission (`restricted`) + Kyverno policies validating origin and UID.

---

## ✅ Results obtained {#-resultados-obtidos}

- Pipeline execution that is traceable end to end and aligned with the policies;
- Final image with SBOM, CVE scan and verifiable signature;
- Deploy to Kubernetes with security enforcement at admission;
- Auditable, versioned process that can be reapplied to other projects.

---

## 🧹 Lessons learned {#-lições-aprendidas}

- The use of *containers* requires discipline and continuous automation;
- Enforcement at runtime is as important as the secure build;
- The validation of the image's origin and content must be done before execution;
- A clear separation between build, validation and execution reduces the attack surface.

---

## 📎 Cross-references {#-referências-cruzadas}

- Chapter 07 - [Runner isolation](/sbd-toe/sbd-manual/cicd-seguro/addon/isolamento-runners) and [Integrity and provenance](/sbd-toe/sbd-manual/cicd-seguro/addon/integridade-proveniencia)
- Chapter 05 - [SCA integration in CI/CD](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/integracao-ci-cd)
- Chapter 10 - `intro.md` (tests of containerised execution)
