---
id: intro
title: Containers and Isolated Execution
description: Principles, practices and controls for building, validating and running images in a secure, auditable and traceable way
tags:
  [containers, imagens, supply-chain, proveniencia, assinatura, slsa, ssdf,
   registry, runtime-hardening, admission-control, kubernetes, cicd, dSOMM]
sidebar_position: 0
translation:
  source_locale: pt
  source_path: 010-sbd-manual/09-containers-imagens/intro.md
  source_sha256: 29181101ba58e6638ce0de5ca6784a5340f0c8b283a00fbf9c6cb0374ff7f8e2
  source_commit: 94f492f5fbb143d7d84cbfa5a80c47faf8e5bff0
  target_sha256: ddf2a28021711204f77232df4f34902a2fb1f9aeefae115a6a70aa531b935cad
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, basilar, chapter_role, cycle_iteration, discipline, papel_suporte, provenance, sbdtoe_sbd, traceability, transversal, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 855fad3feb18e4ab4c0f258285e9e08ece188014987b04a5acfcebaf47904d37
  translated_at: 2026-12-08T12:47:06Z
  stamped_at: 2026-12-08T12:47:06Z
  reviewed_by: null
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="operacional" title="Capítulo Operacional">

This chapter is considered **operational** in the *Security by Design – Theory of Everything (SbD-ToE)* model.
Its function is to **apply, automate and validate** the practices defined in the foundational chapters, guaranteeing their continuous, measurable and auditable execution.

The operational chapters explicitly assume the extensive use of automation in the modern SSDLC and address the **risks introduced by the execution process itself**, not only by the technology used.

</ChapterTypeCallout>


# Containers and Isolated Execution

Execution in containers is the norm in CI/CD pipelines and in production. It has brought gains in agility and portability, but also process risks of its own, because the building, validation and promotion of images come to be mediated by automated pipelines.

Images are often derived, generated, recombined or promoted automatically, without direct human intervention. In this context, governance failures become a vector of compromise, alongside technical failures.

Real cases illustrate this risk: *typosquatting* attacks on public registries, cloud credentials exposed in a Kubernetes cluster whose administration console did not require authentication (the Tesla case, 2018), and supply chain incidents such as SolarWinds show that apparently valid artefacts can be operationally insecure.

This chapter therefore establishes the foundations for trustworthy, traceable and auditable execution, and treats containers as complete software artefacts, subject to explicit human decision, independent validation and verifiable evidence throughout the entire cycle. Where the application has declared AP2 or AP3 appetite, the human promotion decision may be the approval of the criteria under which the pipeline promotes ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)).

The objective is that each container runs by conscious decision, with known risk and sufficient evidence.


The requirements prescribed here apply both to:
- pipeline images (*builders*, *runners*, technical jobs),
- and to application images executed at runtime (services, workloads, batch jobs).

In both cases, automation produces signals that support the decision. Risk acceptance, promotion between environments and the authorisation of execution are non-delegable human responsibilities.

This chapter is directly linked with:
- **Ch. 05 - Dependencies, SBOM and SCA**, treating images as *supply chain artefacts* with verifiable provenance;
- **Ch. 07 - Secure CI/CD**, where the pipeline is recognised as a critical risk actor;
- **Ch. 12 - Monitoring and Operations**, which ensures detection and response at runtime.

---

## 🧭 What it covers technically {#-o-que-cobre-tecnicamente}

Container security depends on a continuous chain of controls, from the design of the pipeline to execution in production, and a break in any link compromises trust in the whole.

This chapter covers, in an integrated way:

- Selection, validation and deterministic pinning of base images.
- Execution in controlled environments (builders, runners, clusters).
- Signing and verification of provenance (e.g. SLSA, Sigstore).
- Runtime hardening (non-root, minimal capabilities, read-only FS).
- Execution and admission policies (OPA, Kyverno).
- Secure integration with Kubernetes (RBAC, dedicated ServiceAccounts, NetworkPolicy).
- Generation of SBOM and commit → pipeline → image → execution traceability.

These practices provide the technical evidence that supports the human decision, without replacing it.

---

## 🧪 Governance pillars {#-pilares-de-governação}

Without explicit governance, automation degrades into implicit trust. This chapter defines the minimum pillars of operational discipline:

1. **Registry allowlist and execution by digest**, preventing silent substitutions.
2. **Secrets management outside the image**, with ephemeral and auditable credentials.
3. **Minimal RBAC and dedicated ServiceAccounts**, never the *default SA* at L2/L3.
4. **NetworkPolicies with deny-all per namespace from L2** and controlled egress, limiting the *blast radius*.
5. **Golden Base Images per stack**, with a patching and discontinuation SLA.
6. **Ephemeral, minimal and signed builders and runners**, protecting the build chain.

🔬 In L3 contexts, reinforced controls also apply, such as the **dedicated kernel sandbox** (e.g. gVisor, Kata, Firecracker) for workloads that execute untrusted code, network micro-segmentation, *drift* detection and **staged promotion with explicit approval** (under appetite AP3, approval of the promotion criteria).

---

## ⚙️ How it must be done {#️-como-deve-ser-feito}

Secure practice requires formal, repeatable and auditable mechanisms, and a «green» result in a scanner does not dispense with empirical validation.

In a non-exhaustive way:

- Use minimalist, maintained and verified base images.
- Sign images and verify provenance before execution.
- Integrate scanners into CI/CD as a signal, with gates defined by policy.
- Run containers with minimum privileges.
- Apply admission policies on origin, digest, identity and context.
- Generate an SBOM at every build and link the results to the pipeline.
- Keep auditable records of the acceptance and promotion decision.

These steps are mandatory because they reduce uncertainty, even though they do not eliminate risk.

---

## 📆 When to apply {#-quando-aplicar}

The controls must exist from the design of the pipeline and be maintained throughout the cycle:

- Design and evolution of CI/CD.
- Selection and maintenance of base images.
- Every build and release.
- Before any promotion or deploy.
- After critical CVEs or structural changes.

Continuous application prevents risk from accumulating unseen.

---

## 👥 Who is involved {#-quem-está-envolvido}

Container security is cross-cutting:

| Role                   | Main responsibility |
|-------------------------|----------------------------|
| **DevOps / SRE** | Define approved images, secure runners and enforcement; ensure isolation and policies in the cluster |
| **Developer**       | Use validated images and integrate controls into manifests |
| **AppSec Engineer**  | Validate the chain of trust and analyse technical signals |
| **GRC / Compliance** | Maintain evidence, traceability and policies |

If any one of these roles is missing, the chain is incomplete.

---

## 🎯 What for {#-para-quê}

This chapter makes it possible to:
- Prevent the execution of tampered code.
- Reduce the attack surface in the pipeline and in production.
- Support audits with verifiable evidence.
- Meet requirements such as NIS2, SSDF and SLSA.
- Respond quickly to incidents at runtime.

---

## 🧮 Proportional application L1–L3 {#-aplicação-proporcional-l1l3}

The level of control follows the risk of the application, and even an L1 application has mandatory controls:

| Practice                  | L1 (low) | L2 (medium) | L3 (high/crit.) |
|---------------------------|------------|------------|-----------------|
| Image scanner        | Blocking Critical | Blocking High/Critical | Blocking Medium+ |
| Signing + SLSA         | Recommended| Mandatory| Mandatory |
| Digest-only / allowlist   | Blocking by origin (base images) | Blocking by origin + mandatory digest | Blocking + digest-only |
| Secrets outside the image   | Mandatory| Mandatory| Mandatory + automatic rotation |
| Dedicated RBAC/SA         | Recommended (least privilege mandatory, `ACC-002`) | Mandatory | Mandatory + periodic review |
| NetworkPolicy (`CNT-012`) | Recommended | Mandatory: deny-all per namespace, with explicit ingress; critical egress controlled | Mandatory: L2 + micro-segmentation and dedicated namespaces; full egress + audit |
| Periodic renewal of base images | Mandatory (≤ 90 days) | Mandatory (≤ 60 days) | Mandatory (≤ 30 days) |
| Formal catalogue of golden base images | Recommended (the list of approved origins suffices) | Mandatory | Mandatory + accelerated rollout |
| Ephemeral builders       | Recommended| Mandatory| Mandatory + network segmentation |
| Dedicated kernel sandbox (e.g. gVisor/Kata) | -          | Recommended for untrusted code | Mandatory for untrusted code; recommended for sensitive data |
| Drift & staged promotion | -          | -          | Mandatory in regulated environments |

---

## 📜 Relevant Organisational Policies {#-políticas-organizacionais-relevantes}

Formal policies support these practices with collective and auditable rules, which do not depend solely on individual discipline.

| Organisational policy         | Mandatory | Application | Minimum content |
|---------------------------------|-------------|-----------|-----------------|
| [Secure Containers Policy](/sbd-toe/assets/policies/policy-containers-seguros)  | Yes         | All projects | Allowlist of origins (digest-only from L2), scanners, signing/provenance, RBAC/SA, NetworkPolicy |
| [Secrets Management Policy](/sbd-toe/assets/policies/policy-gestao-segredos)  | Yes         | DevOps / SRE, AppSec Engineer | OIDC/short TTL, prohibition of secrets in the image, rotation |
| [Traceability and Audit Policy](/sbd-toe/assets/policies/policy-rastreabilidade)     | Yes | GRC / Compliance | commit→pipeline→deploy logs, retention, immutable export |
| [Golden Base Images Policy](/sbd-toe/assets/policies/policy-golden-base-images)  | Yes         | DevOps / SRE, AppSec Engineer | Catalogue, patching SLA, deprecation |
| [Secure CI/CD Policy](/sbd-toe/assets/policies/policy-cicd-seguro)    | Yes | DevOps / SRE | Pipeline as code, security gates, dedicated pipeline identity, artefact signing (L2/L3, §4.2), pinned pipeline dependencies (§9); runner isolation follows the `CIC-006` (Ch. 07) |

---
