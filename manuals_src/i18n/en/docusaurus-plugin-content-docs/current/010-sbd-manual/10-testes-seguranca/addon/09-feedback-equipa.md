---
id: feedback-equipa
title: Integrating Findings with the Teams
description: Mechanisms for continuous feedback of security test results to development and product teams.
tags: [feedback, findings, comunicação, equipas, segurança]
sidebar_position: 10
translation:
  source_locale: pt
  source_path: 010-sbd-manual/10-testes-seguranca/addon/09-feedback-equipa.md
  source_sha256: 76eeb3ff8d39fab6ff1e70c16992bd9fca179e3511db3b1ac00d6ae45a1a0143
  source_commit: 4389828ccf146ce79414025464b803f6a3e2212b
  target_sha256: f4f1841e59863c1732550441bbe5718ac471bc6286e76dead1f6a0f70630256d
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, lifecycle_phase, maturity]
  glossary_sha256: e359a6ded9090ff45ccb28683b641dd77cf04bf0a414c4427a626b8e56ecab78
  translated_at: 2026-12-08T12:47:17Z
  stamped_at: 2026-12-08T12:47:17Z
  reviewed_by: null
---


# Feedback to the Team on Security Results

## Objective {#-objetivo}

To ensure that security test results are delivered to the teams in a clear, contextualised and actionable way, promoting:

- Technical and functional understanding of the findings;
- Accountability for fixes and improvements;
- Integration of security into the team's workflow and culture;
- Reduced response time and friction between AppSec and Dev.

A finding is only addressed when the responsible team understands it, accepts it and prioritises it.

---

## 🔍 What “giving feedback to the team” means {#-o-que-significa-dar-feedback-à-equipa}

Giving feedback to the team involves:

- Making findings available with context and impact, not just tool IDs;
- Avoiding noise, false positives and redundancies;
- Communicating in the channels where the team already operates (e.g. PR, backlog, Slack);
- Establishing mechanisms for continuous improvement and visibility;
- Fostering ownership and a constructive culture.

---

## ⚙️ How to apply {#️-como-aplicar}

1. Automate the delivery of findings at the team's points of contact:
   - Automatic comments on pull requests (e.g. via Semgrep, SonarQube, GitHub Actions);
   - Contextual alerts (Slack, Teams, IDE notifications);
   - Security dashboards per project or release;
2. Classify findings by severity and expected action (e.g. “Fix now”, “Accept with justification”);
3. Include technical and functional context in the communication (e.g. CWE, stack trace, affected code);
4. Integrate findings in the technical backlog with defined tags and owners;
5. Hold regular collaborative triage sessions with AppSec and Dev;
6. Ask the teams for feedback on the clarity and usefulness of the reports.

---

## ✅ Good practices {#-boas-práticas}

- Use inline comments on PRs for SAST findings with clear context;
- Avoid PDF reports or manual exports - use live, integrated channels;
- Bring security into sprint review or refinement meetings;
- Establish tagging conventions in the backlog (e.g. `#security`, `#review-required`);
- Measure the average reaction and resolution time (lead time) per team or type of finding;
- Celebrate quick fixes, zero regressions and coverage milestones.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                       | Strategic relevance                           |
|--------------------------------|---------------------------------------------------|
| `08-gestao-findings.md`        | Ensures the lifecycle of findings with technical context |
| Chapter 06 - Development  | Brings security closer to agile cycles and code ownership |
| Chapter 07 - Secure CI/CD     | Feedback delivery integrated in the pipeline         |
| Chapter 14 - Governance       | Management and maturity KPIs                      |
