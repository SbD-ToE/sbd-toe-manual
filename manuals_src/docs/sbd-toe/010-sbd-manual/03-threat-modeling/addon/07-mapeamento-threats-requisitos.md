---
id: mapeamento-threats-requisitos
title: Mapeamento de Ameaças para Requisitos de Segurança
description: Como ligar ameaças identificadas a requisitos formais definidos no Capítulo 2
tags: [mapeamento, requisitos, threats, stride, capitulo2, rastreabilidade]
---

# Mapeamento de Ameaças para Requisitos de Segurança

## 🌟 Objetivo {#-objetivo}

Estabelecer uma abordagem sistemática para mapear ameaças identificadas no *Threat Modeling* com os **requisitos de segurança** definidos no Capítulo 2 do manual SbD-ToE, assegurando que:

- Cada ameaça origina pelo menos um requisito técnico ou organizacional;
- A derivação de requisitos é rastreável, auditável e documentada;
- A ligação entre ameaça → requisito → controlo está explícita.

---

## 🧭 Como mapear ameaças a requisitos {#-como-mapear-ameaças-a-requisitos}

O mapeamento deve ser feito com base em identificadores únicos e formatos consistentes:

| Threat ID | Descrição da Ameaça                                | Requisito Gerado                             | Categoria Cap. 2       | Estado       |
| --------- | -------------------------------------------------- | -------------------------------------------- | ---------------------- | ------------ |
| THREAT-001 | JWT com `alg: none` permite falsificação de sessão | EX-AUT-003: Assinatura JWT obrigatória      | Autenticação e Sessões | Mitigado     |
| THREAT-002 | Endpoint `/admin/config` acessível a todos         | EX-AC-010: RBAC obrigatório por endpoint    | Controlo de Acesso     | Em validação |
| THREAT-003 | Claims excessivos no JWT expõem dados sensíveis    | EX-DAT-005: Minimizar claims por contexto   | Privacidade e Dados    | Justificado  |
| THREAT-004 | Falta de logging de ações administrativas          | EX-LOG-001: Logging estruturado obrigatório | Logging e Auditoria    | Em curso     |

*Identificadores ilustrativos (`EX-…`); não correspondem ao Catálogo de Requisitos do Cap. 02.*

> ⚠️ Cada linha do mapeamento deve estar documentada no repositório ou no ficheiro `mitigations.md`.

---

## ✅ Exemplos de requisitos derivados {#-exemplos-de-requisitos-derivados}

| Categoria de Requisito (Cap. 2) | Tipo de ameaça típica                           | Exemplo de requisito derivado                                      |
| ------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------ |
| Autenticação e Sessões          | Reutilização de JWTs não expirados              | EX-AUT-004: TTL máximo de 15min nos tokens                        |
| Controlo de Acesso              | Acesso não controlado a funções administrativas | EX-AC-012: Verificação explícita de `role` no backend             |
| Privacidade e Dados             | Claims desnecessários em tokens                 | EX-DAT-006: Scoping dinâmico de claims por operação               |
| Logging e Auditoria             | Ações sem registo estruturado                   | EX-LOG-002: Registo de todas ações sensíveis com ID de utilizador |
| Proteção contra DoS             | Abuse de endpoints públicos (ex: `/login`)      | EX-DOS-001: Rate limiting + CAPTCHA                               |

*Identificadores ilustrativos (`EX-…`); não correspondem ao Catálogo de Requisitos do Cap. 02.*

---

## 🔐 Ameaças criptográficas e os requisitos que as tratam {#-ameaças-criptográficas}

Algumas ameaças à criptografia não se vêem num diagrama de fluxo de dados, porque dependem do tempo ou de decisões tomadas fora da aplicação. Convém percorrê-las sempre que o modelo inclui dados cifrados ou assinados:

| Ameaça | O que acontece | Requisitos |
|---|---|---|
| Recolher agora, decifrar depois | Tráfego ou dados cifrados hoje com troca de chaves clássica são guardados por um adversário e decifrados quando a computação quântica o permitir | [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc), `ENC-003` |
| Forja futura de assinaturas | Documentos ou artefactos assinados hoje deixam de ser fiáveis quando a assinatura puder ser forjada, se tiverem de ser verificáveis durante muitos anos | `ENC-010`, `ENC-009` |
| *Downgrade* criptográfico | Um atacante força a negociação de um mecanismo mais fraco, ou a aplicação recua sozinha quando o preferido falha | `ENC-003`, `ENC-001` |
| Algoritmo escolhido pelo atacante | O algoritmo vem nos dados recebidos (por exemplo, o campo `alg` de um *token*) | `ENC-003` |
| Migração falhada | Uma troca de algoritmo interrompida deixa dados ilegíveis, ou cópias antigas ficam protegidas por um mecanismo retirado | `ENC-007`, `ENC-002` ([Cap. 12 US-22](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-22)) |
| Dependência criptográfica sem dono | Um serviço externo (gestão de chaves, autoridade de certificação, fornecedor de identidade) muda de mecanismo, ou não muda, sem que a equipa saiba | `ENC-003`, `GOV-007` ([Cap. 14 US-24](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-24)) |

---

## 🔗 Integração com o processo de validação {#-integração-com-o-processo-de-validação}

Durante a fase de validação de segurança de cada projeto, este mapeamento deve ser usado para:

- Confirmar se cada ameaça identificada tem uma resposta (requisito ou justificação);
- Verificar se o requisito está implementado, testado ou em exceção formal;
- Rastrear a origem do requisito (de onde surgiu a necessidade real).

---

## 📁 Organização sugerida {#-organização-sugerida}

```
📁 threat-model/
├── threats.yaml        # Lista de ameaças com threat_id, descrição, requisito associado
├── requisitos.yaml     # Requisitos com id, descrição, categoria, estado
└── mitigations.md      # Estado e histórico das decisões de segurança
```

---

## ✅ Boas práticas {#-boas-práticas}

- Utilizar sempre identificadores únicos e rastreáveis (ex: `THREAT-001`, `EX-AC-010` — identificadores ilustrativos; não correspondem ao Catálogo de Requisitos do Cap. 02);
- Garantir consistência entre os ficheiros `threats.yaml`, `requisitos.yaml` e `mitigations.md`;
- Atualizar o mapeamento sempre que novas ameaças forem introduzidas ou requisitos alterados;
- Usar o mapeamento como input obrigatório em validações de segurança e auditorias técnicas;
- Integrar este processo com ferramentas de ALM, CI/CD ou GRC sempre que possível.

---

## 📎 Referências cruzadas {#-referências-cruzadas}

| Documento                        | Relação com este ficheiro                            |
|----------------------------------|------------------------------------------------------|
| [threat-modeling-ci](./threat-modeling-ci) | Validação automatizada do modelo em pipelines CI/CD |
| [metodo base](./metodologias-e-ferramentas)  | Princípios gerais de threat modeling no SbD-ToE     |

---

> Este mapeamento permite consolidar a ligação entre *análise de ameaças* e *exigências formais de segurança*, tornando o processo verificável, justificável e auditável.
