---
id: policy-gestao-excecoes
title: Política de Gestão de Exceções de Segurança
description: Política organizacional transversal que define o processo formal de submissão, avaliação, aprovação, registo e reavaliação de exceções a controlos de segurança obrigatórios, com alçadas proporcionais ao nível de risco da aplicação. Aplica-se a todos os capítulos SbD-ToE onde existam controlos com obrigatoriedade formal.
tags: [policy, exceções, gestão de exceções, aprovação, alçadas, TTL, mitigação compensatória, cap01, cap02, cap05, cap06, cap07, cap14, L1, L2, L3, governance, transversal]
grupo: risco
sidebar_position: 5
---

# Política de Gestão de Exceções de Segurança

## 1. Objetivo {#1-objetivo}

Esta política define o processo formal e transversal para a gestão de **exceções a controlos de segurança obrigatórios** definidos no modelo SbD-ToE.

Uma exceção ocorre sempre que um controlo obrigatório para o nível de criticidade da aplicação **não pode ser aplicado** dentro do prazo esperado, ou quando existe um desvio deliberado e justificado a uma prática ou requisito de segurança.

A existência de exceções é inevitável em qualquer programa de segurança maduro. O problema não é a exceção em si - é a exceção **informal, não registada, sem prazo e sem mitigação**. Exceções não geridas tornam-se dívida de risco permanente, com controlos em falta de que ninguém acompanha o efeito.

Esta política é **transversal** - aplica-se a todos os domínios e capítulos do manual SbD-ToE onde existam controlos com obrigatoriedade formal.

---

## 2. Âmbito {#2-âmbito}

Esta política aplica-se a toda a organização e cobre exceções originadas em qualquer um dos seguintes contextos:

| Contexto | Exemplos |
|---|---|
| Controlos de requisitos não aplicados | Requisito obrigatório para o nível não implementado (Cap. 02) |
| Dependências com CVEs ativos | Vulnerabilidade sem fix disponível ou com impacto avaliado como aceitável (Cap. 05) |
| Padrões de código inseguros mantidos | Anti-pattern mantido por constrangimento técnico (Cap. 06) |
| Gates de CI/CD contornados | Override de gate de segurança (Cap. 07) |
| Findings de testes não corrigidos | Vulnerabilidade identificada por SAST/DAST/fuzzing sem remediação no SLA (Cap. 10) |
| Exceções arquiteturais | Padrão inseguro mantido por decisão de negócio ou técnica (Cap. 04) |
| Exceções IaC ou de containers | Configuração não conforme com baseline de segurança (Cap. 08, Cap. 09) |
| Controlos de deploy não aplicados | Gate ou validação não executada antes de promoção (Cap. 11) |

---

## 3. Princípios fundamentais {#3-princípios-fundamentais}

- **Toda a exceção é temporária** - não existe exceção permanente; toda a exceção tem data de expiração
- **Toda a exceção é documentada** - sem registo formal, não existe exceção; existe incumprimento
- **Toda a exceção tem owner** - alguém é explicitamente responsável pelo acompanhamento
- **Toda a exceção tem mitigação** - quando tecnicamente viável, existe um controlo compensatório ativo durante o período de exceção
- **A aprovação é proporcional ao risco** - a alçada de aprovação escala com o nível de criticidade e a severidade do controlo excecionado

---

## 4. Tipos de exceção {#4-tipos-de-exceção}

| Tipo | Descrição |
|---|---|
| **Exceção técnica** | Controlo técnico não implementável no prazo; dependência com vulnerabilidade ativa |
| **Exceção de processo** | Passo obrigatório do processo de segurança não executado (ex: gate contornado) |
| **Exceção arquitetural** | Decisão de design que não cumpre os padrões de arquitetura segura definidos |
| **Exceção regulatória** | Desvio a um requisito com implicações de conformidade normativa |

---

## 5. Processo formal de exceção {#5-processo-formal-de-exceção}

### 5.1 Passos obrigatórios {#51-passos-obrigatórios}

1. **Identificar o controlo excecionado** - qual o requisito, controlo ou prática que não está a ser cumprido
2. **Justificar tecnicamente** - por que razão o controlo não pode ser aplicado (constrangimento técnico, dependência externa, prazo, custo de implementação)
3. **Avaliar o impacto** - qual o risco adicional introduzido pela exceção no contexto da aplicação
4. **Definir mitigação compensatória** - que controlo alternativo fica ativo durante o período de exceção
5. **Definir prazo de expiração (TTL)** - data até à qual a exceção é válida; não existe renovação automática
6. **Submeter para aprovação** - pela alçada adequada ao nível de risco (ver secção 6)
7. **Registar formalmente** - no repositório de exceções da aplicação ou plataforma GRC
8. **Comunicar** - ao Security Champion e à equipa responsável

### 5.2 Checklist por registo de exceção {#52-checklist-por-registo-de-exceção}

- [ ] Identificador único da exceção
- [ ] Controlo excecionado (ID do requisito ou controlo SbD-ToE, quando aplicável)
- [ ] Tipo de exceção (técnica / processo / arquitetural / regulatória)
- [ ] Descrição técnica do desvio e da sua origem
- [ ] Severidade do risco introduzido pela exceção (Critical / High / Medium / Low)
- [ ] Justificação técnica e de negócio
- [ ] Mitigação compensatória definida e verificável
- [ ] Owner da exceção (responsável pelo acompanhamento)
- [ ] Data de início da exceção
- [ ] Data de expiração (TTL)
- [ ] Aprovação formal (nome, role, data)
- [ ] Data de reavaliação agendada

Em L1, o registo pode ter a forma simples: uma linha com o controlo excecionado, o owner, a justificação, a data de expiração (no máximo 90 dias, §7) e o aprovador da §6. A forma simples não dispensa o registo nem a aprovação.

---

## 6. Alçadas de aprovação por nível e severidade {#6-alçadas-de-aprovação-por-nível-e-severidade}

Esta tabela é a referência única de alçadas de aprovação de exceções no Manual. As Políticas 01, 12, 14 e 26 e os capítulos remetem para ela.

| Severidade do risco introduzido | L1 | L2 | L3 |
|---|---|---|---|
| Low | Tech Lead | AppSec Engineer | AppSec Engineer |
| Medium | AppSec Engineer | AppSec Engineer | AppSec Engineer + GRC |
| High | AppSec Engineer | AppSec Engineer + Product Owner | CISO |
| Critical | AppSec Engineer + CISO | CISO | Não aceitável como exceção |

:::warning
Exceções a controlos com impacto de risco **Critical** não são aceitáveis em L3. Em L1 requerem aprovação de AppSec Engineer e de CISO, e em L2 aprovação de CISO; em ambos os casos, com plano de remediação ativo e prazo máximo de 7 dias. A aceitação de risco Critical é sempre uma medida de último recurso.
:::

---

## 7. Prazos máximos de validade (TTL) {#7-prazos-máximos-de-validade-ttl}

| Nível | Severidade | TTL máximo |
|---|---|---|
| L1 | Low / Medium / High | 90 dias |
| L2 | Low / Medium | 60 dias |
| L2 | High | 30 dias |
| L3 | Low / Medium | 30 dias |
| L3 | High | 14 dias |
| L1 | Critical | 7 dias (com plano de remediação obrigatório) |
| L2 | Critical | 7 dias (aprovação de CISO e plano de remediação obrigatório) |
| L3 | Critical | Não aceitável |

Esta tabela é a master dos prazos de validade de exceções: as Políticas 03 e 12 e os capítulos remetem para ela, e 90 dias é o tecto absoluto. A revalidação faz-se na data de expiração, com alerta ao owner 15 dias antes (ou a meio do TTL, se este for inferior a 30 dias).

A renovação de uma exceção exige **nova aprovação explícita** com reavaliação documentada. A renovação por omissão ou por timeout não é válida.

---

## 8. Reavaliação e encerramento {#8-reavaliação-e-encerramento}

Cada exceção deve ser reavaliada na data de expiração. A equipa responsável deve:

1. **Reavaliar o risco** - o contexto mudou? A mitigação compensatória continua eficaz?
2. **Verificar se o controlo pode agora ser aplicado**
3. **Decidir**: encerrar (controlo aplicado) / renovar (nova aprovação) / escalar

Exceções expiradas sem reavaliação são tratadas como **incumprimento ativo** e devem ser escaladas para AppSec Engineer.

A reavaliação faz-se na data de expiração. Como os TTL da §7 são de 90 dias no máximo, cada renovação é também a reavaliação periódica da exceção. Uma exceção renovada várias vezes deve ser revista na revisão de classificação de risco da aplicação (Política 04).

---

## 9. Integração com o ciclo de desenvolvimento {#9-integração-com-o-ciclo-de-desenvolvimento}

| Momento | Ação esperada |
|---|---|
| Release / go-live | Verificar todas as exceções ativas; confirmar que estão dentro do TTL e com mitigação ativa |
| Sprint review (L3) | Rever o estado das exceções associadas à aplicação |
| Revisão de classificação de risco | Verificar se exceções ativas continuam compatíveis com o nível |
| Incidente de segurança | Verificar se alguma exceção ativa contribuiu para o incidente; forçar reavaliação imediata |
| Auditoria | Disponibilizar registo completo de exceções ativas e históricas |

---

## 10. Bypass de controlos sem registo formal {#10-bypass-de-controlos-sem-registo-formal}

O contorno de um controlo de segurança obrigatório **sem registo formal de exceção** é tratado como:

- Não-conformidade com esta política
- Escalada obrigatória para AppSec Engineer
- Registo no sistema GRC como desvio não autorizado
- Em contextos regulados (L3), potencial não-conformidade com obrigações normativas

O pipeline CI/CD e os processos de release devem, sempre que possível, impedir tecnicamente o contorno de gates sem registo formal.

---

## 11. Artefactos {#11-artefactos}

| Artefacto | Localização sugerida | Retenção |
|---|---|---|
| Registo de exceção | `docs/security/exceptions/` ou plataforma GRC | 1 ano (L1), 2 anos (L2), 3 anos (L3) após encerramento |
| Evidência de mitigação compensatória | Associada ao registo | Enquanto a exceção estiver ativa |
| Aprovações formais | Associadas ao registo | 1 ano (L1), 2 anos (L2), 3 anos (L3) após encerramento |
| Relatório de exceções ativas | GRC / dashboard de conformidade | Atualizado continuamente |

---

## 12. Responsabilidades {#12-responsabilidades}

| Role | Responsabilidade |
|---|---|
| Developer / Tech Lead | Identificar e reportar necessidade de exceção; iniciar o processo |
| Security Champion | Primeiro ponto de contacto para exceções na equipa; verificar completude do registo |
| AppSec Engineer | Avaliar, aprovar e monitorizar exceções; garantir mitigação eficaz |
| GRC / Compliance | Manter o registo centralizado; emitir relatórios periódicos; alertar sobre TTLs próximos |
| CISO | Aprovar exceções de alto risco; supervisionar o programa de gestão de exceções |
| Product Owner | Participar nas decisões com impacto no negócio; assinar exceções que impliquem trade-offs de entrega |

---

## 13. Revisão e auditoria desta política {#13-revisão-e-auditoria-desta-política}

Esta política deve ser **revista anualmente** ou após qualquer um dos seguintes eventos:

- Incidente de segurança originado numa exceção mal gerida ou não registada
- Alteração dos limiares de tolerância ao risco da organização
- Alteração regulatória com impacto nos requisitos de gestão de exceções

O registo de exceções deve ser disponibilizado integralmente em auditorias internas e externas.

---

## 14. Referências normativas e técnicas {#14-referências-normativas-e-técnicas}

| Referência | Relevância |
|---|---|
| SbD-ToE Cap. 01 - Classificação de Aplicações | Proporcionalidade de exceções por nível |
| SbD-ToE Cap. 02 - Requisitos de Segurança | Exceções a requisitos com TTL curto em L3 |
| SbD-ToE Cap. 05 - Dependências, SBOM e SCA | Política de exceções a CVEs |
| SbD-ToE Cap. 06 - Desenvolvimento Seguro | Gestão de exceções técnicas |
| SbD-ToE Cap. 07 - CI/CD Seguro | Exceções e bypass controlado de gates |
| SbD-ToE Cap. 14 - Governança e Contratação | Processo formal de exceções com alçadas por nível |
| ISO/IEC 27001 - Cláusula 6.1.3 | Tratamento do risco - opção de aceitação |
| NIST SP 800-53 - CA-7 | Monitorização contínua e gestão de desvios |
| SSDF RV.2 | Avaliação, priorização e correção de vulnerabilidades, incluindo a resposta ao risco |
