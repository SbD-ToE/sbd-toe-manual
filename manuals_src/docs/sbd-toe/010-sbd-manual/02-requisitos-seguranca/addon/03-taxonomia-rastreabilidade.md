---
id: taxonomia-rastreabilidade
title: Taxonomia de Rastreabilidade de Requisitos
description: Dois sistemas de identificação complementares - o catálogo canónico SbD-ToE e as tags operacionais de projecto - e como articulá-los ao longo do ciclo de vida.
tags: [taxonomia, rastreabilidade, requisitos, domínios, ALM]
---

# Taxonomia e Rastreabilidade de Requisitos de Segurança

O SbD-ToE opera com **dois sistemas de identificação complementares**, cada um com propósito distinto. Compreender a diferença e a relação entre ambos é condição para implementar rastreabilidade efectiva - sem ela, o catálogo de requisitos fica desligado do trabalho real de desenvolvimento.

---

## 1) Dois sistemas, dois propósitos {#1-dois-sistemas-dois-propósitos}

### ID canónico (catálogo SbD-ToE) {#id-canónico-catálogo-sbd-toe}

O catálogo de requisitos do Cap. 02 atribui a cada requisito um **identificador canónico estável**:

```
CATEGORIA-NNN
```

| Componente | Descrição | Exemplo |
|------------|-----------|---------|
| `CATEGORIA` | 2–3 letras maiúsculas, identifica o domínio de segurança | `AUT`, `LOG`, `VAL` |
| `NNN` | Número sequencial de 3 dígitos | `001`, `003`, `012` |

**Exemplos:** `AUT-001` (MFA obrigatório), `LOG-003` (protecção de integridade de logs), `VAL-002` (uso de *whitelists* em vez de *blacklists*)

Este ID é a **referência normativa permanente** - identifica o requisito no manual, nos cross-checks regulatórios, nas matrizes de controlo e em documentação de arquitectura. É independente de qualquer projecto específico.

---

### Tag operacional (instanciação por projecto) {#tag-operacional-instanciação-por-projecto}

Quando um requisito canónico é adoptado por um projecto concreto, é **instanciado** com o contexto desse projecto - nomeadamente o nível de risco - originando uma tag operacional rastreável:

```
SEC-Lx-DOMINIO-CODIGO
```

| Componente | Descrição | Exemplo |
|------------|-----------|---------|
| `SEC` | Prefixo fixo - indica requisito de segurança | `SEC` |
| `Lx` | Nível de risco da aplicação (L1, L2 ou L3) | `L2` |
| `DOMINIO` | Domínio técnico, alinhado com o catálogo | `AUT`, `LOG` |
| `CODIGO` | Código semântico abreviado do requisito | `MFA`, `BRUTE` |

**Exemplo completo:** `SEC-L2-AUT-MFA`

Esta tag é o identificador usado nos artefactos de ciclo de vida do projecto - backlog, código, testes, pipeline, evidência de auditoria.

---

## 2) A relação entre os dois sistemas {#2-a-relação-entre-os-dois-sistemas}

O ID canónico é a **fonte**; a tag operacional é a **instância contextualizada**. O fluxo é sempre descendente:

```
Catálogo SbD-ToE          Projecto concreto
─────────────────          ────────────────────────────────
AUT-001                →   SEC-L2-AUT-MFA   (aplicação pública, risco L2)
AUT-003                →   SEC-L2-AUT-BRUTE (aplicação pública, risco L2)
AUT-003                →   SEC-L1-AUT-BRUTE (ferramenta interna, risco L1)
LOG-003                →   SEC-L2-LOG-INTEG
VAL-004                →   SEC-L3-VAL-SQLI  (app com dados regulados, risco L3)
```

O mesmo requisito canónico pode originar tags distintas em projectos diferentes, porque o `Lx` da tag é o nível da aplicação. A exigência que resulta para cada projecto vem de cruzar esse nível com a coluna do requisito no catálogo: um requisito «✔» em L1 aplica-se em qualquer aplicação, e um requisito «-» em L1 só se aplica a partir do nível em que o catálogo o marca.

Mais importante: a rastreabilidade não termina na tag operacional. A tag é o identificador visível do projecto, mas a cadeia mínima esperada deve continuar para montante e para jusante:

```text
classificação / risco → requisito canónico → tag operacional → ameaça / driver de risco
→ critério de validação / teste / revisão → evidência → exceção / decisão de revisão
```

Sem esta cadeia, o requisito fica “presente” no projecto mas deixa de ser governável, auditável e reavaliável quando o contexto muda.

---

## 3) Domínios técnicos suportados {#3-domínios-técnicos-suportados}

| Domínio | Categoria canónica associada |
|---------|------------------------------|
| `AUT` | Autenticação e gestão de identidade |
| `ACC` | Controlo de acesso e autorização |
| `LOG` | Registo, auditoria e monitorização |
| `SES` | Sessões e gestão de estado |
| `VAL` | Validação e sanitização de dados |
| `FIL` | Tratamento de ficheiros |
| `ERR` | Gestão de erros e mensagens |
| `CFG` | Configuração segura e gestão de parâmetros |
| `API` | Segurança de APIs e serviços externos |
| `INT` | Integrações e trocas de mensagens |
| `REQ` | Definição e gestão de requisitos |
| `DST` | Distribuição de artefactos |
| `IDE` | Ferramentas e ambientes de desenvolvimento |
| `ENC` | Dados sensíveis e criptografia |
| `PRI` | Dados pessoais (engenharia) |

---

## 4) Onde aplicar cada sistema {#4-onde-aplicar-cada-sistema}

| Contexto | Sistema a usar | Exemplo |
|----------|---------------|---------|
| Manual SbD-ToE, cross-checks normativos, arquitectura | ID canónico | `LOG-003` |
| Backlog (stories, épicos, tasks) | Tag operacional | `SEC-L2-LOG-INTEG` |
| Comentários no código-fonte | Tag operacional | `// SEC-L3-VAL-SQLI` |
| Gates de CI/CD e validações automáticas | Tag operacional | `SEC-L2-AUT-MFA` |
| Casos de teste e critérios de aceitação | Tag operacional + referência ao ID canónico | `SEC-L2-AUT-MFA` → `AUT-001` |
| Relatórios de auditoria e evidência | Ambos - rastreabilidade completa | `AUT-001` / `SEC-L2-AUT-MFA` |

A presença do ID canónico em relatórios e evidências é o que permite ligar o trabalho do projecto ao catálogo normativo - e, por extensão, a frameworks externos como ASVS, NIST ou requisitos regulatórios.

---

## 5) Verificação e manutenção {#5-verificação-e-manutenção}

As tags operacionais devem ser **validadas periodicamente** contra:
- O [catálogo canónico](./catalogo-requisitos) - para garantir que os IDs referenciados existem e estão actualizados;
- A coluna do nível no catálogo ([aplicação de requisitos por nível de risco](./matriz-controlos-por-risco)) - para confirmar que o nível `Lx` da tag é coerente com a classificação actual da aplicação.

Sempre que exista alteração material de risco, arquitetura, integração, dados tratados ou forma de validação, esta verificação deve ser tratada como **evento de revisão do requisito**. Nesses casos, a organização deve confirmar se:

- o requisito continua aplicável tal como está;
- a tag operacional continua coerente com o nível `Lx` do projecto;
- a ligação ao *Threat Modeling* e à validação continua válida;
- alguma [excepção documentada](./gestao-excecoes) deixou de ser aceitável ou precisa de revalidação.

A organização deve manter um registo com:
- Requisitos adoptados e respectivos IDs canónicos;
- Tags operacionais activas por projecto/aplicação;
- Registos de revisão, alteração ou re-trigger;
- Validações executadas e evidência gerada;
- [Excepções documentadas](./gestao-excecoes).

---

> 📌 A distinção entre ID canónico e tag operacional não é apenas formal - é o mecanismo que permite **governança centralizada do catálogo** com **implementação descentralizada, rastreável e auditável** em cada projecto.
