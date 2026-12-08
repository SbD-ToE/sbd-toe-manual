---
id: politica-atualizacoes
title: Políticas de Atualização de Dependências
description: Práticas de atualização proativa, TTL, locking e gestão de versões seguras
tags: [dependencias, sbom, sca, supply-chain, policies]
---

# Políticas de Atualização de Dependências

## Objetivo {#-objetivo}

Estabelecer práticas sistemáticas para a **atualização proativa de bibliotecas e dependências de terceiros**, evitando acumulação de dívida técnica e exposição prolongada a riscos conhecidos.

> ⚠️ Uma vulnerabilidade com patch disponível continua explorável enquanto a biblioteca não for atualizada; a política de atualização encurta essa janela.

---

## ⏲ Princípios de atualização segura {#-princípios-de-atualização-segura}

1. Pode ser definido, por dependência, um **TTL (Time To Live)**: prazo máximo até ser revista (prática recomendada, sem requisito no catálogo).
2. Devem ser usados mecanismos de **locking explícito de versões**, para evitar atualizações não auditadas.
3. As atualizações devem ser **automatizadas onde possível**, mas sempre **validadas** antes do deploy.
4. A atualização periódica deve ser tratada como **parte do ciclo de desenvolvimento**, não como exceção.

---

## 🛠️ Mecanismos de controlo por linguagem {#️-mecanismos-de-controlo-por-linguagem}

| Stack       | Lockfile / Mecanismo           | Ferramentas de atualização         |
|-------------|----------------------------------|------------------------------------|
| Node.js     | `package-lock.json`, `npm ci`   | `npm-check-updates`, RenovateBot   |
| Python      | `requirements.txt`, `pip-tools` | `pip-review`, Dependabot           |
| Java (Maven)| `pom.xml`, versão fixa          | Versions Maven Plugin              |
| .NET        | `packages.lock.json`, `*.csproj`| `dotnet outdated`, NuKeeper        |
| Go          | `go.sum`, `go.mod`              | `go get -u`, Dependabot            |

> 🔐 Os lockfiles garantem a reprodutibilidade e a rastreabilidade das versões instaladas.

---

## 🔧 Frequência recomendada de revisão {#-frequência-recomendada-de-revisão}

| Tipo de projeto         | Frequência mínima de revisão automática de dependências (scan) |
|--------------------------|------------------------------------------------|
| Produção crítica (L3)    | Semanal (automática + validação manual)      |
| Backend / API (L2)       | Quinzenal                                     |
| Interno / Ferramentas (L1)| Mensal                                       |

> Findings SCA devem ser tratados **fora deste ciclo**, em regime reativo (ex: CVE com alerta).

---

## 📅 Estratégias de atualização {#-estratégias-de-atualização}

- **Proativa automatizada**: bots que abrem PRs de atualização com testes
- **Agrupada por sprint**: tarefa periódica de "atualização de libs"
- **Controlo semântico**: limites de `^`, `~` e ranges definidos
- **Pinning de todas as versões**, com *lockfile* e integridade por hash (`DEP-003`): ex. `express@4.18.2` em vez de `express@latest`

---

## 📄 Checklist de aplicação de updates {#-checklist-de-aplicação-de-updates}

| Item                                                           | Verificado? |
|----------------------------------------------------------------|-------------|
| Existe lockfile e é versionado?                              | ☐         |
| Atualizações periódicas são feitas de forma rastreável? | ☐         |
| Todas as atualizações passam por CI/CD com testes?           | ☐         |
| As versões são auditadas por SCA após update?                 | ☐         |
| Atualizações críticas são triadas em ≤ 24h e corrigidas dentro do SLA do nível (Política 19 §4.3)? | ☐         |

---

## 🔗 Ligações com outros ficheiros {#-ligações-com-outros-ficheiros}

| Documento                   | Ligação com atualizações                            |
|-----------------------------|-------------------------------------------------------------|
| [`02-analise-sca.md`](./analise-sca) | Detecta vulnerabilidades que podem requerer atualização      |
| [`04-integracao-ci-cd.md`](./integracao-ci-cd) | Automatiza updates e aplica validadores no pipeline         |
| [`03-governanca-libs-terceiros.md`](./governanca-libs-terceiros) | Define quais dependências podem ou não ser atualizadas |

---

> ✅ A atualização de dependências é um processo técnico e de gestão de risco, que não deve ser adiado indefinidamente nem feito sem validação e rastreabilidade.
