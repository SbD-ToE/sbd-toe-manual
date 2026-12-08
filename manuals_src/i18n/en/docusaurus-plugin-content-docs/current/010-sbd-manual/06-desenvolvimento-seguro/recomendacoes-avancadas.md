---
id: recomendacoes-avancadas
title: Advanced Recommendations - Secure Development
description: Reinforced practices and optional recommendations for organisations with greater maturity in secure development
tags: [desenvolvimento, maturidade, práticas avançadas, DevSecOps, validação]
sidebar_position: 30
translation:
  source_locale: pt
  source_path: 010-sbd-manual/06-desenvolvimento-seguro/recomendacoes-avancadas.md
  source_sha256: eb70309a618cac40f67a06eee0f421e23a447b2d5a2927b55bbf3083834aa07c
  source_commit: e85d42be15ef0d0cdba7a2f557e7e72ce3fa28d6
  target_sha256: 16c976ade3c1760eb8e6aaabcde28d5a91079d192932803550bf57fb8c2bb2e6
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, esquema_regime, layer, llm, maturity, plain_rag, traceability, validation_evaluation]
  glossary_sha256: 881b8c883523b1ad01d4877bfe05ecf399796d9bfd9bd7b15a4618a505594910
  translated_at: 2026-12-08T12:46:16Z
  stamped_at: 2026-12-08T12:46:16Z
  reviewed_by: null
---

# Advanced Recommendations - Secure Development

This file presents advanced practices that complement the measures prescribed in this chapter. They are relevant above all for organisations with mature pipelines, a DevSecOps culture and teams with a high degree of technical autonomy.

These recommendations add to the essential controls and increase the depth, coverage and automation of security validations during development.

---

## 1. ✅ Custom static analysis rules {#1--regras-semgrep-customizadas}

Adopting organisation-specific rules in a static analysis rule engine (for example, Semgrep) makes it possible to:

- Detect dangerous patterns specific to the application's context (e.g. logic bypasses, exposed sensitive endpoints).
- Implement domain-based security (e.g. rules applied only to critical microservices).
- Create a security baseline specific to each repository or stack.

---

## 2. ✅ Semantic linters {#2--linters-semânticos}

Beyond syntax, use semantic linters that check for:

- Dangerous business logic patterns.
- Inappropriate use of critical APIs (e.g. cryptography, serialisation).
- Missing defensive structures (e.g. fail-safes, timeouts, appropriate try/catch).

---

## 3. ✅ Data flow analysis (Data Flow Analysis) {#3--análise-de-fluxo-de-dados-data-flow-analysis}

Integrate tools that analyse how sensitive data travels through the application, making it possible to:

- Detect unvalidated data paths.
- Trace the use of unsanitised input.
- Identify authorisation flaws caused by propagation.

---

## 4. ✅ Continuous feedback and visibility per pull request {#4--feedback-contínuo-e-visibilidade-por-pull-request}

Implement mechanisms for:

- Security alerts directly in PRs (pull requests).
- Dashboards with findings per project, team and type of flaw.
- Integration with quality tools and engineering metrics.

---

## 5. ✅ AI-assisted analysis (with human validation) {#5--análise-assistida-por-ai-com-validação-humana}

Use tools based on LLMs (Large Language Models) to:

- Suggest remediations for common findings.
- Validate the existence of controls in critical functions.
- Detect non-trivial weaknesses, always with a final human review.

---

## 6. ✅ Semantic security annotation in code {#6--anotação-semântica-de-segurança-no-código}

Adopt lightweight annotation in the code with tags such as:

```js
// @sec:input-validated
// @sec:auth-required
// @sec:logged-contextual
```

This reinforces traceability, speeds up reviews and supports automated validations.

---

## 7. ✅ Automated, context-based triage {#7--triagem-automatizada-e-baseada-em-contexto}

Automate the classification of findings on the basis of:

- Severity (e.g. CVSS, CWE).
- Context of use in the application.
- History of false positives per project.

Triage reduces the overload of findings and focuses attention on those that have an impact.

---

## 8. ✅ Blocking policies by type of flaw {#8--políticas-de-bloqueio-por-tipo-de-falha}

Define automatic rules to block merges or releases with critical flaws:

- E.g. `merge blocked if CWE-078 detected and not justified`
- Integration with lists of blocking flaws defined by the organisation.

---

## 9. ✅ Playbooks and auto-patch {#9--playbooks-e-auto-patch}

Maintain playbooks for frequent flaws with:

- Technical explanation.
- Fix template.
- Scripts or links for patch automation.

Integrate them as automatic actions on repeated findings.

---

## 10. ✅ Adaptive training driven by findings {#10--formação-adaptativa-orientada-por-findings}

Use the team's real findings as the basis for:

- Individualised microlearning.
- Training reinforcement adapted to the stack and technical profile.
- Records of continuous improvement.

---

## 11. ✅ Defence against prompt injection in LLM applications {#11--defesa-contra-prompt-injection-em-aplicações-llm}

Applications that integrate LLMs (conversational interfaces, RAG, agents with tool invocation) have a specific attack surface, which traditional input validation does not cover. Section 5 (AI-assisted analysis) deals with the LLM as a static analysis tool; this section deals with the opposite case, in which the application in production uses LLMs and processes input that may contain malicious prompts.

### Principles {#princípios}

- **Treat all input that reaches the model's context as untrusted** — this includes direct user input, retrieval-augmented content (RAG retrievals), uploaded files, web content obtained by the agent and the outputs of tools called by the agent.
- **Separate the system prompt channel from user input** — use APIs with structured messages (`system` / `user` / `assistant` roles) instead of string concatenation; in RAG pipelines, explicitly mark the "start and end of retrieval context" so that the model can tell them apart.
- **Output filtering** — detect and block system prompt exfiltration patterns (`AML.T0069.002`), command patterns that indicate a successful jailbreak, and content that exceeds the scope of the original question.

### Operational practices {#práticas-operacionais}

- **Pre-model input validation**: maximum prompt size, known patterns of jailbreak attempts (DAN, malicious role-playing prompts), encoding tricks (Base64, Unicode obfuscation). It is useful as a defence-in-depth layer, but it is not enough as a single control.
- **Output sanitisation for the rendering destination** — LLM outputs placed in HTML are a vector for persistent XSS; apply VAL-008 (contextual encoding; see Ch. 02 §VAL) to the model's output as if it were untrusted user input.
- **Aggressive per-session rate limiting** — prompt injection requires multiple iterations in many cases; thresholds must distinguish normal use from exploitation attempts.
- **Complete logging of model inputs and outputs** — with PII sanitisation; see Ch. 12 §OPS-011 for the observability framing.
- **Out-of-band human approval for tool calls with critical impact** — in autonomous agents, any write/mutating action (delete, transfer, send, deploy) must require explicit confirmation, according to the autonomy level (at A3, automatic *revert* and notification; at A4, periodic audit; [Policy 16 §11.2](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#112-regras-operacionais-para-a2)); the associated architecture is in Ch. 04 §AI/ML.

### Relevant catalogues {#catálogos-relevantes}

- **OWASP LLM Top 10 (2025)** — particularly LLM01 (Prompt Injection) and LLM02 (Sensitive Information Disclosure); referenced in Ch. 03 §AI/ML.
- Relevant **MITRE ATLAS** techniques: `AML.T0051.001` Indirect Prompt Injection, `AML.T0086` Exfiltration via AI Agent Tool Invocation, `AML.T0069.002` System Prompt extraction.

> These practices complement the VAL- requirements of Ch. 02 (input validation and output encoding). In particular, VAL-008 (output encoding at rendering, against XSS) applies to LLM outputs placed on rendered surfaces (HTML, terminal, logs).

## 12. ✅ Cryptography in the code {#12--criptografia-no-código}

- **Do not invent primitives.** Use the approved cryptographic libraries and their high-level APIs; never implement algorithms, modes or signature schemes by hand.
- **Algorithms in configuration.** The algorithm is chosen at a swap point ([Ch. 04 — Cryptographic swap point pattern](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#ponto-de-troca-criptografico)), and not in constants scattered through the code.
- **Never let the data choose the algorithm.** The `alg` field of a *token* or the algorithm identifier in a message is validated against an allowlist.
- **Mark use without a security function.** An MD5 used as a *cache* key or as a *checksum* against accidental corruption is marked in the code, through the library parameter or a comment, so that SAST and review can tell it apart from a mistake ([`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc); [reference list](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-referencia-primitivas#uso-sem-função-de-segurança)).

---

> 💡 Many of these practices are supported by existing tools, commercial or open source, that cover SAST, SCA, semantic tagging, policy enforcement and feedback in pipelines and PRs. What matters is to guarantee the security function, whatever the tool chosen.
