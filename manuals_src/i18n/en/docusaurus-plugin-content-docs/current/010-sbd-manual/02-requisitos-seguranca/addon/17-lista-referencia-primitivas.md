---
id: lista-referencia-primitivas
title: Reference list of cryptographic primitives
sidebar_position: 17
description: Dated reference list of cryptographic primitives by security function, which the organisation adopts or replaces as the approved list of ENC-003; distinction between use with and without a security function; temporal exposure and planning horizon for the post-quantum transition (ENC-010).
tags: [criptografia, ENC-003, ENC-010, primitivas, algoritmos, pós-quântica, agilidade criptográfica, CBOM, L1, L2, L3]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/02-requisitos-seguranca/addon/17-lista-referencia-primitivas.md
  source_sha256: 435cf298bce4881e1e9a34c7cc33043ed37c2ca7bcdbc92de612b736ec62a42e
  source_commit: 1859b923f6fcd88feceb1d91d9e3b07fed66d6e5
  target_sha256: 5a6b50a58d66c87f51b4596159d6913bb8d58b63f859ff9eac199fe895d14109
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, framework_source_corpus, practitioner_manual, threat]
  glossary_sha256: c733945675c639721793fc7b5bb558606441e3f92459e16c1b6baf6e2bb2e09c
  translated_at: 2026-12-07T11:27:31Z
  stamped_at: 2026-12-07T11:27:31Z
  reviewed_by: null
---

<!--template: sbdtoe-addon -->

# Reference list of cryptographic primitives

**Reviewed on:** 2026-12-06. **Next review:** by 2027-12-06, or earlier if a cryptanalysis advisory or a change in the reference sources calls for it.

## What this list is for {#para-que-serve-esta-lista}

[`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) asks for a documented list of approved primitives. Many organisations do not have one, and a team should not have to invent it. This page provides a starting point: the organisation adopts it as it stands, or replaces it with its own, and states which of the two it uses.

The Manual is not an authority on algorithms: this list summarises, at a given date, what the reference sources listed at the end of the page say, and where the sources diverge from it, the sources prevail. The list is reviewed at least once a year and whenever a cryptanalysis advisory affects it, as `ENC-003` requires.

## Classify by function, not only by algorithm {#classificar-por-função}

The same primitive can be prohibited in one function and acceptable in another: for example, MD5 is no good for checking whether a file has been tampered with by someone, but it serves as a *cache* key. For each security function, the list states what is approved, what is being phased out and what is prohibited.

A **security function** is one of the following:
- confidentiality;
- integrity against an adversary;
- authentication;
- signature;
- key exchange and derivation;
- password *hashing*;
- generation of values that must be unpredictable (*tokens*, session identifiers, *nonces*).

## The list {#a-lista}

«Being phased out» means accepted today in existing systems, with a replacement plan; it is not chosen for new design, unless the row says that interoperability requires it. The primitives marked «quantum-vulnerable» are in «Approved»: they are chosen today, in new design as well, and the obligation to migrate them comes from [`ENC-010`](#exposição-temporal-e-horizonte-de-planeamento), when its condition is met, not from this list.

| Function | Approved | Being phased out | Prohibited |
|---|---|---|---|
| Symmetric encryption | AES (128, 192 or 256 bits) in an authenticated mode (GCM, CCM) or ChaCha20-Poly1305, preferred; AES in CBC or CTR mode with authentication after encryption (*encrypt-then-MAC*); AES-256 when confidentiality must last many years | — | DES, 3DES, RC4, Blowfish; ECB mode; encryption without authentication |
| *Hash* with a security function | SHA-256, SHA-384, SHA-512, SHA-3 family | — | MD5, SHA-1 |
| Message authentication code | HMAC with SHA-256 or stronger; KMAC | HMAC-SHA-1, accepted where interoperability requires it, in new design as well (for example, TOTP one-time codes, RFC 6238, whose default algorithm is HMAC-SHA-1 and which authenticator apps expect) | MAC over MD5 |
| Digital signature | ML-DSA (FIPS 204), SLH-DSA (FIPS 205); LMS and XMSS (NIST SP 800-208), for *firmware* signing and similar cases — stateful signatures: each one-time key signs only once, and the state is managed in the hardware module; not suitable for general use; ECDSA (P-256 or stronger), EdDSA (Ed25519, Ed448), RSA with 2048 bits or more (3072 in new design) — these three quantum-vulnerable: see `ENC-010` | — | RSA with fewer than 2048 bits, DSA, signatures over MD5 or SHA-1 |
| Key exchange and establishment | ML-KEM (FIPS 203), preferably combined with ECDH in a hybrid exchange; ECDH (P-256 or stronger, X25519), Diffie-Hellman with 2048 bits or more (3072 in new design), RSA key transport — these three quantum-vulnerable: see `ENC-010` | — | Diffie-Hellman or RSA with fewer than 2048 bits; exchanges without forward secrecy in new protocols |
| Key derivation | HKDF; derivation functions from the reference recommendations | — | Deriving keys with a plain *hash* of a password |
| Password *hashing* | See [`ENC-004`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc): Argon2id, bcrypt, scrypt, PBKDF2 with adequate cost | — | Fast *hash* (MD5, SHA-1, plain SHA-256), with or without *salt*; reversible encryption |
| Unpredictable values | Cryptographic generator of the operating system or of the cryptographic library | — | Non-cryptographic generators (the general-purpose `random` of programming languages) |
| Transport protocol | TLS 1.3; TLS 1.2 only with AEAD suites and ephemeral exchange (ECDHE) | TLS 1.2 with other suites | SSL, TLS 1.0 and 1.1 (see [`ENC-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc)) |

The primitives marked «quantum-vulnerable» are secure today against classical computers, and the sources accept them in new design. The transition timetable is the one the sources set:
- NIST deprecates them after 2030 and disallows them in its standards after 2035 (NIST IR 8547);
- the BSI recommends classical signatures until the end of 2035 and classical key exchange on its own until the end of 2031 (2030 with very high protection requirements), and recommends hybrid key exchange for long-term confidentiality (TR-02102-1);
- the EU coordinated roadmap completes the transition for high-risk use cases by the end of 2030 and for medium-risk ones by the end of 2035.

So the list does not require replacing them now. When the information they protect must stay protected beyond the planning horizon, [`ENC-010`](#exposição-temporal-e-horizonte-de-planeamento) applies, and it asks for the assessment and the plan.

The sources diverge on some points. For Diffie-Hellman and RSA, NIST accepts 2048 bits (112 bits of security) and the BSI asks for at least 3000. The list follows NIST as the minimum and asks for 3072 bits in new design, which also meets the BSI. For SHA-1, the list is stricter than NIST: it prohibits it as a digest function in any security function. For AES in CBC or CTR, it follows the BSI and NIST, which accept them with authentication.

## Use without a security function {#uso-sem-função-de-segurança}

Outside a security function, the prohibition does not apply. The common cases are the *checksum* against accidental corruption (transfer, disk), the *cache* key, deduplication, the ETag and content identifiers used by tools.

So that review and SAST can tell it apart from a mistake, the use is marked in the code: by a parameter, where the library allows it (for example, the argument some libraries offer to declare that the *hash* has no security use), and in other cases by a comment next to the call, giving the reason.

SAST treats the mark as an approved false positive, with no need for a formal exception under [Policy 05](/sbd-toe/assets/policies/policy-gestao-excecoes), because the mark is a statement that can be verified in code review.

A use marked as having no security function loses that status the moment it comes to support a security decision. The typical case is an MD5 *checksum* published alongside a file to detect corrupted downloads. If the code starts using that *checksum* to decide whether the file is trusted before running it, MD5 is now protecting against an adversary, and falls under the prohibition. Code review asks, for each marked use, whether this still holds.

## Readiness, agility and resilience {#preparação-agilidade-e-resiliência}

The post-quantum transition is the most visible case of a change in cryptography. In every case, it helps to distinguish three capabilities:
- **Post-quantum readiness.** What the application does about a known threat, with a public timetable. It is the assessment and the plan of [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc), described in the next section.
- **Cryptographic agility.** How much it costs to swap an algorithm or a parameter, whatever the reason. It is the swap point of [`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) and of the [«Cryptographic swap point»](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#ponto-de-troca-criptografico) pattern.
- **Cryptographic resilience.** What the application does on the day a mechanism in use falls without warning: a broken algorithm, a flaw in a library, a weak random value generator. It includes dealing with the exposure that has already happened. It is the incident of [Policy 32 §5.1](/sbd-toe/assets/policies/policy-irp#51-mecanismo-criptográfico-comprometido).

The three are linked to one another. Readiness deals with a known threat, with time to plan, and agility is what makes it possible to respond quickly when there is no such time: an application that swaps the algorithm by configuration responds to an incident in hours, and one that has it scattered through the code needs a project. Neither of the two undoes past exposure, because post-quantum cryptography does not protect what has already been captured, nor does it protect against the next discovery. That is why resilience includes assessing what was exposed and reviewing the trust decisions taken with the mechanism that fell.

## Temporal exposure and planning horizon {#exposição-temporal-e-horizonte-de-planeamento}

Part of the information an application protects today must remain protected for many years, such as health data, trade secrets or signed documents that must be verifiable in the future.

Whoever intercepts traffic encrypted with classical key exchange today can store it and decrypt it once there is a quantum computer capable of doing so. This is the «harvest now, decrypt later» risk. The period during which confidentiality must hold is not the retention period: the data may be deleted from the application after a year and remain sensitive, in the interceptor's copy, for decades.

A simple model helps to think about this, Mosca's inequality:

> **X + Y > Z**

- **X** is the period during which the protection must hold;
- **Y** is the time the migration takes;
- **Z** is the time until the threat becomes practical.

If the sum exceeds Z, the application is already late. Since nobody knows the value of Z for certain, the Manual does not fix it and uses it only to explain why migration begins before the threat exists.

To make the decision workable, [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) uses a **planning horizon** instead of Z. The organisation declares its own and, if it has not declared one, the end of 2030 applies, the date the EU coordinated roadmap sets for completing the transition in high-risk use cases.

The known public milestones, as of this review:

| Source | Milestone |
|---|---|
| EU coordinated roadmap (NIS Cooperation Group, June 2025) | By 31.12.2026, first steps, including cryptographic inventories, dependency maps and quantum risk analysis; by the end of 2030, transition completed in high-risk use cases; by 31.12.2035, completed in medium-risk ones and, as far as possible, in low-risk ones |
| NCSC (United Kingdom, March 2025) | By 2028, objectives, full discovery and initial plan; by 2031, priority migrations; by 2035, migration completed in all systems |
| NIST IR 8547 (final version, October 2026) | Quantum-vulnerable public-key algorithms deprecated after 2030 and disallowed in NIST standards after 2035 |

These milestones are for planning and do not say when the threat becomes practical. Using RSA or elliptic curves does not, by itself, raise the application's level: what triggers `ENC-010` is that the protected information must hold beyond the horizon.

## Reference sources {#fontes-de-referência}

| Source | What for |
|---|---|
| NIST FIPS 203, 204 and 205 (August 2024) | ML-KEM, ML-DSA and SLH-DSA |
| NIST IR 8547, *Transition to Post-Quantum Cryptography Standards* (October 2026) | Deprecation timetable for vulnerable algorithms |
| NIST SP 800-131A | Transition of algorithms and key sizes |
| NIST SP 800-208, *Recommendation for Stateful Hash-Based Signature Schemes* (October 2020) | LMS and XMSS, stateful *hash*-based signatures, for long-lived *firmware* |
| BSI TR-02102-1 | Recommendations on algorithms and key sizes, including hybrid key exchange |
| NIS Cooperation Group, *A Coordinated Implementation Roadmap for the Transition to Post-Quantum Cryptography* (2025) | European timetable, cryptographic inventories and CBOM |
| Commission Recommendation of 11 April 2024, C(2024) 2393 | Origin of the European coordinated roadmap |
| NCSC, *Timelines for migration to post-quantum cryptography* (2025) | United Kingdom timetable |

> For the cryptographic inventory (CBOM), see [Policy 11 §12](/sbd-toe/assets/policies/policy-sbom#12-cbom-inventário-criptográfico).
