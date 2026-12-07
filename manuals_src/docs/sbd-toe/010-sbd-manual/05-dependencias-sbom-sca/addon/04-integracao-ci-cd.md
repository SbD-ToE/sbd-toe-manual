---
id: integracao-ci-cd
title: Integração com Pipelines CI/CD
description: Integração automatizada de SBOM, SCA e controlo de exceções no ciclo de build e release
tags: [dependencias, sbom, sca, supply-chain, ci-cd]
---

# Integração com Pipelines CI/CD

## 🌟 Objetivo {#-objetivo}

Garantir que as práticas de SBOM, SCA e governaça de dependências são aplicadas de forma **automatizada e rastreável** nos pipelines de build, teste e release das aplicações.

> 🚀 A automação destas práticas assegura aplicação consistente, deteção precoce de riscos e bloqueio controlado de releases com findings graves.

---

## 🛠️ Ações esperadas em pipelines CI/CD {#️-ações-esperadas-em-pipelines-cicd}

| Fase CI/CD        | Ação esperada                                           | Resultado                              |
|-------------------|---------------------------------------------------------------|----------------------------------------|
| Build             | Geração automática de SBOM (ex: Syft, CycloneDX)           | Artefacto `.json` ou `.xml` versionado |
| Análise de segurança | Execução de SCA com scanner open source ou comercial       | Relatório de findings (SARIF/JSON/HTML) |
| Validação         | Verifica severidade dos findings e aplica policies         | Blocker ou aviso + registo              |
| Release           | Anexa SBOM e findings ao artefacto final                     | Rastreabilidade por versião            |

---

## 💡 Exemplos de integração (pseudocódigo) {#-exemplos-de-integração-pseudocódigo}

```yaml
steps:
  - name: Generate SBOM
    run: syft . -o cyclonedx-json > sbom.json

  - name: Run SCA
    run: grype sbom:sbom.json -o sarif > results.sarif

  - name: Validate findings
    run: ./scripts/validate-findings.sh results.sarif
```

> Pode ser integrado em GitHub Actions, Azure DevOps, GitLab CI, Jenkins, etc.

---

## 🔐 Políticas de bloqueio (exemplos) {#-políticas-de-bloqueio-exemplos}

| Critério                              | Ação              |
|----------------------------------------|----------------------|
| Severidade crítica ou elevada (CVSS ≥ 7,0) não mitigada, em qualquer nível | Bloqueia pipeline (`DEP-002`) |
| Severidade média (CVSS 4,0–6,9) não mitigada, em L3 | Bloqueia pipeline (`DEP-002`) |
| Vulnerabilidade com exploit conhecido | Requer aprovação formal |
| Finding "medium" com patch disponível, em L1/L2 | Gera aviso + tarefa  |

> As regras podem ser mantidas num ficheiro versionado (`policy.yaml`) ou num sistema central.

---

## 🔧 Integração com backlog e rastreabilidade {#-integração-com-backlog-e-rastreabilidade}

- Findings devem gerar automaticamente:
  - Tarefa em Jira/Azure DevOps
  - Associação ao commit/PR
  - Referência cruzada ao SBOM e artefacto de release

> 📄 Sugere-se uso de formatos como SARIF para permitir importação automática por IDEs e plataformas ALM.

---

## 🔒 Práticas recomendadas por risco {#-práticas-recomendadas-por-risco}

| Risco da aplicação | Prática CI/CD obrigatória                                |
|---------------------|-------------------------------------------------------------|
| L1 (baixo)          | Geração de SBOM + SCA leve (ex: `npm audit`), com bloqueio de findings High/Critical |
| L2 (médio)          | SCA formal + bloqueio de findings High/Critical            |
| L3 (elevado)        | SBOM completo, SCA automatizado com bloqueio de findings Medium/High/Critical, registo e aprovação de exceções |

---

## 🔗 Ligações com outros ficheiros {#-ligações-com-outros-ficheiros}

| Documento                   | Relação com o pipeline                              |
|-----------------------------|---------------------------------------------------------|
| [`01-inventario-sbom.md`](./inventario-sbom) | Fonte de input obrigatória                            |
| [`02-analise-sca.md`](./analise-sca) | Scanner e validação integrados                       |
| [`09-excecoes-e-aceitacao-risco.md`](./excecoes-e-aceitacao-risco) | Controlo de findings com justificação documentada |

---

> 🚀 A integração de SBOM e SCA em pipelines é a ponte entre teoria e execução. Assegura que as políticas definidas pela equipa de segurança são efetivamente aplicadas, auditáveis e repetíveis.
