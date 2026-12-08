---
id: metodologia-validacao-claims
title: Claim Validation Methodology
description: Method used to validate claims of traceability, maturity and mitigated threats in the SbD-ToE manual
sidebar_position: 26
tags: [metodologia, rastreabilidade, maturidade, ameacas, ontology, knowledge-graph]
# Proveniência do método: não se mostra ao leitor (extraída do corpo na revisão de 2026-12-07, D20 iv).
sbdtoe_provenance:
  ontology_v2: 'sbd-toe-knowledge-graph/ontology/sbdtoe-ontology.yaml (meta.version: ''2.0'', status current; 15 entity types)'
  validation_artifacts:
  - ontology_discovery_units.jsonl
  - canonical_chunks.jsonl
  - runtime e overlay publicados no knowledge-graph
  external_sources:
  - appsec_core_normalization.json (AppSec Core V1 substrate v7 grounding)
  - AppSec Core V1 ontology @ sbd-toe-ontology tag ontology-v1.1-fair-baseline (84fe8bf)
  - KG runtime @ sbd-toe-knowledge-graph master @ 5550a74 (tag kg-v1-cycle-b-iter-3-aligned-2026-05-11)
  - ExternalSourcesInventory/data/p8_gap_analysis/coverage_v1_to_manual.json + coverage_manual_to_v1.json (Cartographer Phase 1)
  - ExternalSourcesInventory/data/p8_inputs/per_entity_source_map.json (@ aa3c13c)
  - ExternalSourcesInventory/data/p8_gap_analysis/phase2_3/phase2_3_per_entity_classification.json (@ b8cd401)
  pipeline_primitive:
    closure: Cycle B, 2026-05-11
    layers:
    - Manual ontology V2 (sbd-toe-knowledge-graph/ontology/sbdtoe-ontology.yaml)
    - AppSec Core V1 overlay (per_entity_source_map.json; sbd-toe-ontology tag ontology-v1.1-fair-baseline)
    - Substrate v7 (P7 normalization; ExternalSourcesInventory tag cycle-a-frozen-2026-05-08)
    - §26 methodology layer (esta nota)
    future_work: Manual ontology V2 OWL+SHACL formalisation + corpus validation pipeline (P8 §10 future-work register)
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/canon/26-metodologia-validacao-claims.md
  source_sha256: 8f5c359ce9ffa3ddbfe727b720d25e1d5b36a5e85f796f97894a7ed503c59dc7
  source_commit: 36f7e8b138b448a52466485cd98a89ff1e128440
  target_sha256: bd13c2a857b8a54759b334f6fab7bf51d05056c67da5556e81cda08ebcfb0b3b
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, deterministic, discipline, framework_source_corpus, mapping, maturity, practitioner_manual, sbdtoe_sbd, threat, traceability, validation_evaluation]
  glossary_sha256: d5618f3640353d1c80adc2d0ae53695b42856f623769d0adf2833191ff5237d5
  translated_at: 2026-12-08T12:44:14Z
  stamped_at: 2026-12-08T12:44:14Z
  reviewed_by: null
---

# Claim Validation Methodology

This note describes the common method used to underpin the canonical documents of:

- `25-rastreabilidade`
- `achievable-maturity`
- `50-ameacas-mitigadas`

The method makes explicit and auditable how the claims in these documents were reviewed, validated, bounded where necessary and corrected, without replacing the authors' technical judgement.

---

## 1. The authors' empirical baseline {#1-baseline-empírica-dos-autores}

The starting point of the manual is an empirical baseline, built by the authors.

This means that:

- the structure of the chapters was built by the authors on the basis of real AppSec, DevSecOps, governance and operations practice
- the controls, examples, addons and application flows were not generated automatically from external frameworks
- the base semantics of the manual precede and guide the external mapping, not the other way round

For this reason, the canonical documents must not be read as a mere mechanical conversion of frameworks into editorial text.

---

## 2. Validation by semantic chunking and ontological backtrace {#2-validação-por-chunking-semântico-e-backtrace-ontológico}

After the empirical baseline, the claims were reviewed with the support of the SbD-ToE Knowledge Graph. The Knowledge Graph represents the Manual in an ontology with entity types such as requirements, controls, practices, artefacts, threats, roles, SDLC phases and user stories, and declares for each entity the authority class (normative, editorial, semantic, operational or external), the origin mode (explicit, derived, scored, heuristic or runtime) and the trust model (deterministic, bounded or probabilistic).

Validation relies on canonical units and excerpts of the Manual, on semantic indexes derived from the full text and on the published regulatory overlay.

In practice, this makes it possible to:

- locate relevant normative units by chapter
- check whether an editorial claim has a backtrace to concrete headings, addons, lifecycle stories or catalogues
- distinguish between explicit presence, semantic presence, partial presence and real absence

---

## 3. Comparison with mapped external sources {#3-comparação-com-fontes-externas-mapeadas}

The manual's claims were also checked against a normalised inventory of external sources (practice frameworks, threat catalogues and regulations), with coverage classified per entity in both directions, from the Manual to the sources and from the sources to the Manual. Comparisons of threat surfaces and the published regulatory overlays (DORA, NIS2, CRA and GDPR) are also included.

The comparison with the sources serves to:

- validate whether the editorial claim is materially supported
- identify `claim gaps`
- identify `cross-reference gaps`
- separate a real `content gap` from a `scope boundary`

---

## 4. Reading rule by document type {#4-regra-de-leitura-por-tipo-de-documento}

### `25-rastreabilidade` {#25-rastreabilidade}

Here the main question is:

- which frameworks or external sources this chapter supports
- and with what type of coverage

Claims must be classified explicitly, for example as:

- `Explícito`
- `Semântico`
- `Parcial`
- `Reparação`
- `Gap`
- `Scope boundary`, where applicable

### `achievable-maturity` {#achievable-maturity}

Here the main question is:

- if this chapter is implemented as written, what maturity posture is it credible to reach

The reading must be bounded and explicit. In particular:

- `SAMM` and `DSOMM` are primary sources
- `SLSA` should only be used where it makes sense as a build/integrity progression
- regulatory alignment must not be treated as a maturity score

### `50-ameacas-mitigadas` {#50-ameacas-mitigadas}

Here the main question is:

- which threat families or attack patterns this chapter mitigates
- and whether the mitigation is strong, partial or dependent on other chapters

The reading must be based above all on:

- the manual's own threat surfaces
- `CAPEC`
- `CWE` only as limited support, not as a substitute for a threat taxonomy

---

## 5. What the method avoids {#5-o-que-o-método-evita}

The method avoids four frequent editorial errors:

1. promoting weak semantic presence to full coverage
2. confusing regulatory alignment with maturity
3. confusing practice frameworks with threat catalogues
4. erasing the authors' empirical baseline in favour of a purely framework-driven reconstruction

---

## 6. Editorial formula in brief {#6-fórmula-editorial-resumida}

The rule used should be read as follows:

1. the authors' empirical baseline
2. review by semantic chunking and ontology backtrace
3. confrontation with pilots and mapped external sources
4. explicit exposure of claims that are bounded, partial or under repair

---

## 7. Short rule for use in the canonical documents {#7-regra-curta-para-usar-nos-documentos-canónicos}

Whenever a `25-rastreabilidade`, `achievable-maturity` or
`50-ameacas-mitigadas` document makes a material claim, the correct reading must be:

1. there is an empirical baseline in the manual
2. the claim was confronted with the semantic indexes of the `knowledge-graph`
3. the claim was reviewed against the external sources relevant to that document type
4. the claim is exposed as explicit, semantic, partial, under repair or out of scope

---

## 8. Conclusion {#8-conclusão}

The `25-rastreabilidade`, `achievable-maturity` and `50-ameacas-mitigadas` documents must be read as editorial artefacts validated by this method.

The method combines:

- empirical authorship of the manual
- factual validation through semantic indexes
- structured comparison with external sources
- explicit discipline of boundary and claim calibration
