---
id: exemplo-privacidade-lindunn
title: Exemplo Threat Modeling com LINDDUN
description: Aplicação do modelo LINDDUN para identificar ameaças à privacidade num sistema de autenticação
sidebar_position: 8
tags: [exemplo, linddun, threat-modeling, privacidade, capitulo2]
---

# Exemplo Prático - Threat Modeling com LINDDUN

Este exemplo demonstra como aplicar o modelo **LINDDUN** para identificar ameaças à privacidade numa aplicação que processa dados pessoais e autenticação de utilizadores.

O modelo LINDDUN permite identificar ameaças específicas associadas a:

* *Linking*, *Identifying*, *Non-repudiation*, *Detecting*, *Data Disclosure*, *Unawareness*, *Non-compliance* (nomenclatura atual; ver o [método LINDDUN](./addon/linddun-privacidade))

---

## 🎯 Contexto da aplicação {#-contexto-da-aplicação}

Serviço de autenticação `auth-service` com as seguintes características:

* Login via formulário (`POST /login` com `email` e `password`)
* Geração de JWT com claims: `sub`, `email`, `role`, `iat`, `exp`
* Endpoint `/me` retorna dados do utilizador autenticado
* Endpoint `/admin/audits` retorna logs e ações do utilizador
* Sem consentimento explícito ou informação sobre retenção de dados

---

## 📈 Modelo de dados e fluxos (DFD simplificado) {#-modelo-de-dados-e-fluxos-dfd-simplificado}

```mermaid
flowchart LR
    U["Utilizador"] --> L["POST /login"]
    L --> AS["Auth Service"]
    AS --> DB[("DB Utilizadores")]
    AS --> JG["JWT Generator"]
    JG --> JWT["JWT Token"]
    JWT --> ME["GET /me"]
    JWT --> AD["GET /admin/audits"]
```

---

## 🔍 Ameaças identificadas (modelo LINDDUN) {#-ameaças-identificadas-modelo-linddun}

| Categoria       | Ameaça identificada                                         | Impacto | Requisito associado (Cap. 2)                             |
| --------------- | ----------------------------------------------------------- | ------- | -------------------------------------------------------- |
| Linking         | JWT permite rastrear utilizadores entre sessões e apps      | Alta    | EX-DAT-008: JWT não deve conter IDs rastreáveis         |
| Identifying     | Endpoint `/me` expõe `email` e `role` diretamente           | Média   | EX-DAT-002: Minimizar exposição de dados identificáveis |
| Unawareness     | Utilizador não informado sobre uso dos dados                | Alta    | EX-PRI-001: Política de privacidade obrigatória         |
| Non-compliance  | Sem registo de consentimento ou base legal                  | Alta    | EX-PRI-004: Consentimento explícito e auditável         |
| Data Disclosure | Logs acessíveis via `/admin/audits` contêm emails completos | Alta    | EX-LOG-004: Pseudonimização de dados em logs            |

*Identificadores ilustrativos (`EX-…`); não correspondem ao Catálogo de Requisitos do Cap. 02.*

---

## ✅ Recomendações de controlo {#-recomendações-de-controlo}

* Anonimizar ou pseudonimizar claims sensíveis nos JWT (usar `sub` sem `email`)
* Aplicar RBAC ao endpoint `/admin/audits` e filtrar dados retornados
* Mostrar aviso e link para política de privacidade antes do login
* Implementar registo de consentimento com data, IP e finalidade

---

## 🧭 Validação de requisitos do Cap. 2 {#-validação-de-requisitos-do-cap-2}

Este modelo demonstra a necessidade de aplicar requisitos de segurança e privacidade (Cap. 2) em três domínios:

- **Privacidade e Dados Pessoais** (minimização, pseudonimização, finalidade)
- **Informação e Transparência** (dever de informar, consentimento quando aplicável)
- **Logging e Auditoria** (minimização de dados em logs, controlo de acesso e retenção)

Regras de integração (prescritivas):
- Os requisitos **devem ser registados em backlog** como itens rastreáveis (ex.: `THREAT-*` / `REQ-*` conforme taxonomia em uso no projeto).
- A priorização e aceitação de trade-offs é uma **decisão humana** (PO + Tech Lead + AppSec, conforme o caso).
- A evidência de implementação deve ser verificável (commits, testes, configurações versionadas, registos de revisão).
- O modelo e as decisões devem permanecer **versionados** e referenciáveis por release.

---

> O uso de LINDDUN permite antecipar riscos legais e operacionais associados a dados pessoais e reforçar a cobertura do Capítulo 2 de forma orientada a ameaças.

---
