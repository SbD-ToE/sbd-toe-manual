---
id: quiz-terceiros
title: Validation Quiz - Training for Third Parties
sidebar_position: 22
description: Minimum questionnaire to validate the knowledge of external staff with technical permissions
tags: [formacao, terceiros, quiz, validacao, onboarding, contratados, segurança]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/addon/22-template-quiz-terceiros.md
  source_sha256: ba1608c5643bb7c5892eb98632ab5519c9332729f3c46f73b53355c41ceb86df
  source_commit: fe2447ea8fa84456ab35d12f124cbe42d55a1d0a
  target_sha256: 260db035000aa1021806f8602a0702b7ed963ca50f4c071eb9e36792b874f907
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, papel_suporte, validation_evaluation]
  glossary_sha256: edf732e059ccc796c6bba209e0644e6ecf4e575fd9be139616030058fdb2a625
  translated_at: 2026-12-08T12:48:11Z
  stamped_at: 2026-12-08T12:48:11Z
  reviewed_by: null
---


# Validation Quiz - Training for Third Parties

This questionnaire is intended to validate whether third parties (suppliers, contractors or external teams) **have understood the minimum mandatory content** before receiving technical permissions.

> 📌 Minimum score of 80%, mandatory at L2/L3 and recommended at L1 ([Policy 33 §5.1](/sbd-toe/assets/policies/policy-contratacao-segura#51-processo-de-onboarding)), with a formal record of the results.

---

## 🧪 Validation questions (base example) {#-perguntas-de-validação-exemplo-base}

1. **When may a third party receive access to repositories or pipelines?**
   - a) As soon as the contract is signed  
   - b) After validation of the training and a formal record  
   - c) When the PO so decides  
   - d) If it is read-only access  

   > ✅ Correct answer: **b)**

---

2. **What should be done on finding a secret (e.g. token, password) in a `.env` file committed to the repository?**
   - a) Ignore it, since it is in an ordinary file  
   - b) Delete it locally only  
   - c) Notify the team and follow the secret rotation process  
   - d) Note in the README that it is temporary  

   > ✅ Correct answer: **c)**

---

3. **Which of these behaviours is considered secure in a PR?**
   - a) Adding libraries without prior analysis  
   - b) Leaving security comments without context  
   - c) Using a PR template with a complete checklist  
   - d) Merging even with failures in the validators  

   > ✅ Correct answer: **c)**

---

4. **Who should be contacted in case of doubts about permissions or secure practices?**
   - a) Another third party on the same project  
   - b) GitHub directly  
   - c) The SPOC or internal channel indicated by the organisation  
   - d) Nobody, so as not to delay the work  

   > ✅ Correct answer: **c)**

---

## 📋 Record of result (template) {#-registo-de-resultado-modelo}

- Name: __________________________  
- Company / Entity: __________________________  
- Email: __________________________  
- Date: __________________________  
- Result (%): _________  
- Internal validator (name): __________________________  
- Access granted: ✅ / ❌  

---

## 🧭 Notes on use {#-notas-de-utilização}

- The quiz may be applied on paper, as a digital form, or embedded in the LMS
- It is recommended to keep the record per project or contract, with the date and the internal owner
- The training may be repeated in the event of failure or after contract renewal

> This quiz is part of the formal third-party onboarding process and may be adjusted by role or level of access, keeping the basic validation principles.
