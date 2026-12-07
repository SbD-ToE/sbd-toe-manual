---
id: excecoes-e-aceitacao-risco
title: Excepções e Aceitação de Risco em Vulnerabilidades de Dependências
description: Especificidades da gestão de excepções no contexto de findings SCA/CVE
tags: [dependencias, sbom, sca, exceptions, cve]
---

# Excepções e Aceitação de Risco em Vulnerabilidades de Dependências

> Processo base, alçadas, campos obrigatórios, cadeia de autoridade e lifecycle estão definidos em **Cap. 14 - `addon/12-processo-excecoes.md`**. Este ficheiro define apenas as especificidades deste domínio.
> As alçadas e os prazos das exceções a CVE são os da [Política 12](/sbd-toe/assets/policies/policy-excecoes-cve) (§5.2 e §6.1), com os tectos da Política 05 §7.

---

## Âmbito {#âmbito}

Excepções a findings de análise de composição de software (SCA) - vulnerabilidades em dependências identificadas por scanner, referenciadas por CVE ou equivalente.

---

## Triggers específicos deste domínio {#triggers-específicos-deste-domínio}

Uma excepção SCA exige que se verifique pelo menos uma destas condições, como na [US-04](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-04---exceções-a-cves-formais-e-temporárias):

- a vulnerabilidade não tem impacto directo no contexto de execução da aplicação (ex: dependência usada apenas no build, não no runtime);
- não existe versão corrigida ou alternativa viável com o mesmo comportamento esperado.

Em qualquer dos casos, a análise fica documentada, existem controlos compensatórios eficazes e verificáveis (ex: sandboxing, WAF, isolamento de build), e o risco residual é explicitamente documentado e aceite formalmente.

A ausência de patch disponível não é condição necessária, porque há vulnerabilidades sem impacto no contexto de execução.

---

## Campos adicionais obrigatórios (SCA) {#campos-adicionais-obrigatórios-sca}

| Campo | Obrigatório | Notas |
|---|---|---|
| CVE / ID de vulnerabilidade | Sim | |
| Componente afectado | Sim | Nome e versão exacta (ex: `lib-legacy@1.0.4`) |
| Contexto de uso | Sim | `runtime` / `build-only` / `test-only` |
| Versão corrigida disponível? | Sim | Se sim, justificação para não aplicar |

---

## Template YAML {#template-yaml}

```yaml
- cve: CVE-YYYY-NNNNN
  componente: nome-do-pacote@versao
  contexto: build-only | runtime | test-only
  motivo: "Justificação técnica objectiva"
  controlo_compensatorio: "Controlo alternativo aplicado"
  aprovado_por: "nome@funcao"
  validade: "YYYY-MM-DD"
  revisao_agendada: true
```

Localização sugerida: `/security/excecoes-sca.yaml` no repositório, ou sistema centralizado com equivalência rastreável.

---

## Referências cruzadas {#referências-cruzadas}

| Documento | Relação |
|---|---|
| [`02-analise-sca.md`](./analise-sca) | Origem dos findings que podem originar excepção |
| [`04-integracao-ci-cd.md`](./integracao-ci-cd) | Verificação de validade das excepções no pipeline |
| [`08-rastreabilidade-vulnerabilidades.md`](./rastreabilidade-vulnerabilidades) | Registo da decisão de aceitação de risco como estado final |
| Cap. 14 - `addon/12-processo-excecoes.md` | Processo canónico de gestão de excepções |
