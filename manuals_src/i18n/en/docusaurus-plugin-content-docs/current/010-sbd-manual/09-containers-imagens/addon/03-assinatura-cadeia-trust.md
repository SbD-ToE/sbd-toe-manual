---
id: assinatura-cadeia-trust
title: Image Signing and Chain of Trust
description: Validation of the provenance and integrity of container images as technical evidence, not as an execution decision
tags: [containers, assinatura, trust, notary, cosign, rekor, supply-chain]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/09-containers-imagens/addon/03-assinatura-cadeia-trust.md
  source_sha256: 810801ccd73d417903ba185d513f42fb5d5daaae2591d512b20597225045afe4
  source_commit: 4c92d953839c57ebe1d33f1fb1e14fff92e0ca14
  target_sha256: cc7dd869e05045e1416177e587fc957765046968975b8e77f709651b36eb03bb
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, avaliacao, framework_source_corpus, practitioner_manual, provenance, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: bf5d32939e588b640dbc5ab01140b0720abc99f9b02eeb7ca81f1cbcffe23c73
  translated_at: 2026-12-08T12:46:51Z
  stamped_at: 2026-12-08T12:46:51Z
  reviewed_by: null
---

# Image Signing and Chain of Trust

## Objective {#-objetivo}

Ensure that all container images used in pipelines, execution environments and production have technically verifiable provenance and integrity, through digital signing mechanisms and an auditable record.

Signing and the chain of trust do not grant authorisation to execute.  
They provide objective evidence that supports human decisions on the acceptance, promotion and execution of images.

This file defines how to produce and verify that evidence consistently.

---

## 🧬 What the chain of trust in images is {#-o-que-é-a-cadeia-de-confiança-em-imagens}

The chain of trust applied to container images makes it possible to answer, verifiably, fundamental questions:

- Who produced this image?
- In what context was it built?
- Was the image modified after the build?
- Is there continuity between build, signing and execution?

Technically, the chain of trust includes:

- Digital signing of the image at build time;
- Verification of the signature before its use;
- Immutable record of the signature (e.g. transparency log);
- Association between image, pipeline and producing entity.

Signing guarantees integrity and provenance. The decision to run the image depends on risk, context and governance criteria, addressed elsewhere in the manual.

---

## ⚠️ Signing and authorisation {#️-assinatura-não-é-autorização}

A signed image has proven integrity, but that does not make it approved for execution.

An image may be:
- technically intact,
- from a legitimate source,
- correctly signed,

and still not be suitable for the context in which it is intended to run.

The acceptance decision must consider:
- the environment (DEV, QA, PROD);
- the criticality of the application (L1–L3);
- the data processed;
- the residual risk identified in other controls.

This separation is fundamental to avoid implicit trust induced by automation.

---

## 📘 Recommended tools and mechanisms {#-ferramentas-e-mecanismos-recomendados}

| Component          | Tool / Standard | Technical function                                             |
|--------------------|---------------------|-------------------------------------------------------------|
| Signing         | Cosign              | Sign images with a key or federated identity (OIDC)     |
| Transparency Log   | Rekor               | Immutable and auditable record of signatures                 |
| Verification        | Cosign + controllers| Technical verification before execution                       |
| OCI alternative    | Notary v2           | Native signing of OCI artefacts                         |

These tools produce cryptographic evidence, not decisions.

---

## 🛠️ How to apply signing and verification {#️-como-aplicar-assinatura-e-verificação}

Correct application of the chain of trust must follow a clear sequence:

1. Sign the image at build time, using a private key or federated identity;
2. Publish the signature together with the image, as OCI metadata;
3. Record the signature in a transparency log, ensuring immutability;
4. Technically verify the signature before any use;
5. Associate verification with technical policies, without replacing governance;
6. Make the evidence available to support human decision;
7. Protect the keys and identities used for signing.

Automatic verification does not eliminate the need for contextual assessment.

---

## 📂 Storage, versioning and traceability {#-armazenamento-versionamento-e-rastreabilidade}

- Signatures must reside alongside the image in the registry;
- Use digests and stable identifiers;
- Correlate the signature with:
  - commit,
  - pipeline,
  - build ID;
- Optionally reference the signature in the SBOM.

Traceability must make it possible to reconstruct the complete path of the image.

---

## ✅ Good practices {#-boas-práticas}

- Prefer OIDC identities to reduce manual key management;
- Prohibit execution of unsigned images at L2/L3;
- Clearly separate:
  - technical verification (automatic),
  - risk acceptance (human);
- Use execution policies to block the absence of evidence, not to grant implicit trust;
- Review signatures and acceptance criteria in the event of an incident or a change of context.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                         | Relation to the chain of trust              |
|----------------------------------|------------------------------------------------|
| `01-imagens-base.md`             | Signing after approval of the base image       |
| `05-policies-runtime-opa.md`    | Technical enforcement of verification             |
| `06-inventario-sbom.md`         | Link between composition and integrity         |
| [`09-risco-processo-imagens.md`](/sbd-toe/sbd-manual/containers-imagens/addon/riscos-processo-imagens) | Separation between evidence and decision            |
| `25-rastreabilidade.md`         | Auditable demonstration of integrity          |
