---
id: lista-referencia-primitivas
title: Reference list of cryptographic primitives
sidebar_position: 17
description: Dated reference list of cryptographic primitives by security function, which the organisation adopts or replaces as the approved list of ENC-003; distinction between use with and without a security function; temporal exposure and planning horizon for the post-quantum transition (ENC-010).
tags: [criptografia, ENC-003, ENC-010, primitivas, algoritmos, pós-quântica, agilidade criptográfica, CBOM, L1, L2, L3]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/02-requisitos-seguranca/addon/17-lista-referencia-primitivas.md
  source_sha256: b37f5926da1abf0d994026eed7632b2270794172cbca03df904d18065cb59d85
  source_commit: 69dcc3578b0650f2d999604b2be62f387ef1c78d
  target_sha256: a63ec65f3f1eceb416366be9bbd0a7d57fe7729d7be95f678c8e4fa2308519b4
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [framework_source_corpus, practitioner_manual, threat]
  glossary_sha256: c8999686b22e629dc824a6a4464ec349c2e55e67bbf0d258cfcd3737f4ce7e8c
  translated_at: 2026-12-06T16:36:27Z
  stamped_at: 2026-12-06T16:36:27Z
  reviewed_by: null
---

<!--template: sbdtoe-addon -->

# Reference list of cryptographic primitives

**Reviewed on:** 2026-12-06. **Next review:** by 2027-12-06, or earlier if a cryptanalysis advisory or a change in the reference sources calls for it.

## What this list is for {#para-que-serve-esta-lista}

[`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) asks for a documented list of approved primitives. Many organisations do not have one, and a team should not have to invent it. This page provides a starting point: the organisation adopts it as it stands, or replaces it with its own, and states which of the two it uses.

The Manual is not an authority on algorithms. This list summarises, at a given date, what the reference sources at the end of the page say. Where they diverge from this page, the sources prevail. The list is reviewed at least once a year and whenever a cryptanalysis advisory affects it, as `ENC-003` requires.

## Classify by function, not only by algorithm {#classificar-por-função}

The same primitive can be prohibited in one function and acceptable in another. MD5 is no good for checking whether a file has been tampered with by someone, but it serves as a *cache* key. For each security function, the list states what is approved, what is being phased out and what is prohibited.

A **security function** is one of the following:
- confidentiality;
- integrity against an adversary;
- authentication;
- signature;
- key exchange and derivation;
- password *hashing*;
- generation of values that must be unpredictable (*tokens*, session identifiers, *nonces*).

## The list {#a-lista}

«Being phased out» means accepted today in existing systems, with a replacement plan; it is not chosen for new design.

| Function | Approved | Being phased out | Prohibited |
|---|---|---|---|
| Symmetric encryption | AES (128, 192 or 256 bits) in an authenticated mode (GCM, CCM) or ChaCha20-Poly1305; AES-256 when confidentiality must last many years | AES in CBC or CTR mode with a separate MAC | DES, 3DES, RC4, Blowfish; ECB mode; encryption without authentication |
| *Hash* with a security function | SHA-256, SHA-384, SHA-512, SHA-3 family | — | MD5, SHA-1 |
| Message authentication code | HMAC with SHA-256 or stronger; KMAC | HMAC-SHA-1 | MAC over MD5 |
| Digital signature | ML-DSA (FIPS 204), SLH-DSA (FIPS 205) | ECDSA (P-256 or stronger), EdDSA (Ed25519, Ed448), RSA with 2048 bits or more (3072 in new design) — quantum-vulnerable | RSA with fewer than 2048 bits, DSA, signatures over MD5 or SHA-1 |
| Key exchange and establishment | ML-KEM (FIPS 203), preferably combined with ECDH in a hybrid exchange | ECDH (P-256 or stronger, X25519), Diffie-Hellman with 2048 bits or more, RSA key transport — quantum-vulnerable | Diffie-Hellman or RSA with fewer than 2048 bits; exchanges without forward secrecy in new protocols |
| Key derivation | HKDF; derivation functions from the reference recommendations | — | Deriving keys with a plain *hash* of a password |
| Password *hashing* | See [`ENC-004`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc): Argon2id, bcrypt, scrypt, PBKDF2 with adequate cost | — | Fast *hash* (MD5, SHA-1, plain SHA-256), with or without *salt*; reversible encryption |
| Unpredictable values | Cryptographic generator of the operating system or of the cryptographic library | — | Non-cryptographic generators (the general-purpose `random` of programming languages) |
| Transport protocol | TLS 1.3; TLS 1.2 only with AEAD suites and ephemeral exchange (ECDHE) | TLS 1.2 with other suites | SSL, TLS 1.0 and 1.1 (see [`ENC-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc)) |

The primitives marked «quantum-vulnerable» are secure today against classical computers. They are «being phased out» because of the transition timetable: NIST deprecates them after 2030 and disallows them in its standards after 2035 (NIST IR 8547). When the information they protect must hold beyond the planning horizon, [`ENC-010`](#exposição-temporal-e-horizonte-de-planeamento) applies.

## Use without a security function {#uso-sem-função-de-segurança}

Outside a security function, the prohibition does not apply. The common cases are:
- *checksum* against accidental corruption (transfer, disk);
- *cache* key;
- deduplication;
- ETag;
- content identifiers used by tools.

So that review and SAST can tell it apart from a mistake, the use is marked in the code:
- **Where the library allows it, by a parameter.** For example, the argument some libraries offer to declare that the *hash* has no security use.
- **In other cases, by a comment** next to the call, giving the reason.

SAST treats the mark as an approved false positive. No formal exception under [Policy 05](/sbd-toe/assets/policies/policy-gestao-excecoes) is needed: the mark is a statement that can be verified in code review.

**When the use changes in nature.** A use marked as having no security function loses that status the moment it comes to support a security decision. The typical case is an MD5 *checksum* published alongside a file to detect corrupted downloads. If the code starts using that *checksum* to decide whether the file is trusted before running it, MD5 is now protecting against an adversary, and falls under the prohibition. Code review asks, for each marked use, whether this still holds.

## Temporal exposure and planning horizon {#exposição-temporal-e-horizonte-de-planeamento}

Part of the information an application protects today must remain protected for many years. Examples:
- health data;
- trade secrets;
- signed documents that must be verifiable in the future.

Whoever intercepts traffic encrypted with classical key exchange today can store it and decrypt it once there is a quantum computer capable of doing so. This is the «harvest now, decrypt later» risk. The period during which confidentiality must hold is not the retention period: the data may be deleted from the application after a year and remain sensitive, in the interceptor's copy, for decades.

A simple model helps to think about this, Mosca's inequality:

> **X + Y > Z**

- **X** is the period during which the protection must hold;
- **Y** is the time the migration takes;
- **Z** is the time until the threat becomes practical.

If the sum exceeds Z, the application is already late. Z is uncertain and nobody knows it. That is why the Manual does not fix it: it uses it only to explain why migration begins before the threat exists.

To make the decision workable, [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) uses a **planning horizon** instead of Z. The organisation declares its own. If it has not declared one, the end of 2030 applies. That is the date the EU coordinated roadmap sets for completing the transition in high-risk use cases.

The known public milestones, as of this review:

| Source | Milestone |
|---|---|
| EU coordinated roadmap (NIS Cooperation Group, June 2025) | By 31.12.2026, first steps, including cryptographic inventories, dependency maps and quantum risk analysis; by the end of 2030, transition completed in high-risk use cases; by 31.12.2035, completed in medium-risk ones and, as far as possible, in low-risk ones |
| NCSC (United Kingdom, March 2025) | By 2028, objectives, full discovery and initial plan; by 2031, priority migrations; by 2035, migration completed in all systems |
| NIST IR 8547 (final version, October 2026) | Quantum-vulnerable public-key algorithms deprecated after 2030 and disallowed in NIST standards after 2035 |

These milestones are planning facts, not predictions of the threat. Using RSA or elliptic curves does not, by itself, raise the application's level: what triggers `ENC-010` is that the protected information must hold beyond the horizon.

## Reference sources {#fontes-de-referência}

| Source | What for |
|---|---|
| NIST FIPS 203, 204 and 205 (August 2024) | ML-KEM, ML-DSA and SLH-DSA |
| NIST IR 8547, *Transition to Post-Quantum Cryptography Standards* (October 2026) | Deprecation timetable for vulnerable algorithms |
| NIST SP 800-131A | Transition of algorithms and key sizes |
| BSI TR-02102-1 | Recommendations on algorithms and key sizes, including hybrid key exchange |
| NIS Cooperation Group, *A Coordinated Implementation Roadmap for the Transition to Post-Quantum Cryptography* (2025) | European timetable, cryptographic inventories and CBOM |
| Commission Recommendation of 11 April 2024, C(2024) 2393 | Origin of the European coordinated roadmap |
| NCSC, *Timelines for migration to post-quantum cryptography* (2025) | United Kingdom timetable |

> For the cryptographic inventory (CBOM), see [Policy 11 §12](/sbd-toe/assets/policies/policy-sbom#12-cbom-inventário-criptográfico).
