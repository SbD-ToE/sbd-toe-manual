---
id: integracao-iriusrisk
title: Plataformas de Threat Modeling e Rastreabilidade com o Capítulo 2
description: Como substituir o mapeamento manual ameaça → requisito por uma plataforma de threat modeling, mantendo a rastreabilidade com o Capítulo 2
tags: [plataformas, integração, ameaças, requisitos, rastreabilidade, capitulo2]
---

# Plataformas de Threat Modeling e Rastreabilidade com o Capítulo 2

## Objetivo {#-objetivo}

Demonstrar como aplicar os princípios normativos deste capítulo utilizando **plataformas automatizadas de Threat Modeling**, por exemplo o IriusRisk, substituindo os ficheiros manuais e mantendo a rastreabilidade com os requisitos definidos no **Capítulo 2 - Requisitos de Segurança**.

Esta integração visa:

- Automatizar o mapeamento threat → requisito → controlo;
- Eliminar a necessidade de ficheiros manuais (`yaml`, `md`, `csv`);
- Permitir validação contínua via CI/CD, mantendo coerência com o modelo SbD-ToE.

---

## 🧭 O que é substituído pela ferramenta {#-o-que-é-substituído-pela-ferramenta}

| Ficheiro manual (modelo local) | Equivalente em IriusRisk                                    |
| ------------------------------ | ----------------------------------------------------------- |
| `threats.yaml`                 | Threats geradas automaticamente por templates               |
| `requisitos.yaml`              | Security Requirements atribuídos por ameaça                 |
| `mitigations.md`               | Lista de controlos com estado (implemented / planned / n/a) |
| `decisions.md`                 | Risk Decisions documentadas com justificação e data         |
| `mapeamento.md`                | Exportação de mappings threat → requisito → controlo        |

---

## 🔗 Ligação com o Capítulo 2 - Requisitos de Segurança {#-ligação-com-o-capítulo-2---requisitos-de-segurança}

Para manter consistência e rastreabilidade, os requisitos definidos no IriusRisk devem:

- Referenciar os **mesmos códigos de requisito do Cap. 2**, ex: `AUT-003`, `ACC-010`;
- Ser classificados na mesma **categoria funcional** (autenticação, controlo de acesso, privacidade);
- Ter criticidade associada (baixa / média / alta) conforme contexto do risco;
- Indicar o **estado atual** da implementação.

### Exemplo de correspondência: {#exemplo-de-correspondência}

| Ameaça (IriusRisk)               | Requisito derivado (Cap. 2)           | Estado       |
| -------------------------------- | ------------------------------------- | ------------ |
| JWT token não assinado           | `EX-AUT-003`: Assinatura obrigatória | Implementado |
| Endpoint `/admin/config` exposto | `EX-AC-010`: RBAC obrigatório        | Em curso     |
| Claims excessivos no JWT         | `EX-DAT-005`: Claims mínimos         | Justificado  |

*Identificadores ilustrativos (`EX-…`); não correspondem ao Catálogo de Requisitos do Cap. 02.*

---

## 📁 Estrutura de exportação no projeto {#-estrutura-de-exportação-no-projeto}

```
📁 threat-model/
├── iriusrisk-export/
│   ├── threats.json         # Lista de ameaças exportadas via API
│   ├── requirements.csv     # Requisitos de segurança atribuídos por ameaça
│   ├── controls.csv         # Estado de controlos aplicados
│   ├── decisions.csv        # Justificações de risco
├── threat-model.yml         # Metadados (última sincronização, projeto, versão)
```

---

## 🛠️ Como aplicar com IriusRisk no CI/CD {#️-como-aplicar-com-iriusrisk-no-cicd}

A pipeline pode incluir validações como:

- Verificar que todas as ameaças com criticidade alta têm:
  - controlo aplicado **OU**
  - justificação documentada;
- Confirmar que requisitos do Cap. 2 com `estado != implemented` têm ticket associado;
- Exportar relatório resumido com percentagem de ameaças cobertas.

### Exemplo (pseudocódigo bash): {#exemplo-pseudocódigo-bash}

```bash
# Verifica se há threats sem mitigação nem justificação

cat threats.json | jq '.[] | select(.criticality == "High")' |
  while read threat; do
    REQ=$(jq '.requirement_id' <<< "$threat")
    STATUS=$(grep $REQ requirements.csv | cut -d',' -f3)
    if [[ "$STATUS" != "Implemented" && "$STATUS" != "Justified" ]]; then
      echo "❌ Ameaça $REQ sem controlo válido"
      exit 1
    fi
  done
```

---

## ✅ Benefícios da Integração {#-benefícios-da-integração}

| Benefício                          | Impacto                                                   |
| ---------------------------------- | --------------------------------------------------------- |
| Elimina ficheiros manuais          | Reduz risco de desatualização, aumenta confiabilidade     |
| Mantém ligação direta a requisitos | Facilita auditorias e validação cruzada com Cap. 2        |
| Permite validação no CI/CD         | Automatiza segurança por design como requisito de release |
| Suporta decisões de risco formais  | Justificações com responsável, data e contexto            |

---

## ✅ Boas práticas {#-boas-práticas}

- Reutilizar templates de threats e requisitos oferecidos pela ferramenta;
- Manter naming e códigos de requisito sincronizados com o Capítulo 2;
- Incluir a exportação automática no CI/CD para auditoria contínua;
- Utilizar dashboards da ferramenta para medir cobertura e estado;
- Validar exportações com scripts locais e integrar com backlog.

---

## 📎 Referências cruzadas {#-referências-cruzadas}

| Documento                        | Relação com este ficheiro                                 |
|----------------------------------|-----------------------------------------------------------|
| `addon/07-mapeamento-threats-requisitos.md` | Alternativa manual ao mapeamento entre ameaças e requisitos |
| `addon/06-threat-modeling-ci.md` | Validação de threat modeling em pipelines CI/CD           |
| `25-rastreabilidade.md`    | Rastreabilidade formal com frameworks e requisitos         |
| [Aplicação no ciclo de vida](../aplicacao-lifecycle) | Integração com o ciclo de vida do projeto                 |

---

> A adoção de ferramentas como IriusRisk deve ser acompanhada de processos que garantam coerência com a taxonomia e requisitos de segurança definidos no manual SbD-ToE. A ferramenta sistematiza e automatiza a rastreabilidade, e a responsabilidade por ela continua a ser da equipa.
