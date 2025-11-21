---
id: como-usar
title: Como Usar Este Manual
description: Guia de leitura, estrutura dos capítulos, símbolos e como adoptar o SbD-ToE
sidebar_label: 📖 Como Usar
sidebar_position: 2
---

# Como Usar Este Manual

## 📋 Estrutura Global

O SbD-ToE está organizado em:

1. **Seção ToE** — Filosofia e fundamentos (o "porquê")
2. **Cap. 00** — Guia de uso e organização (este manual)
3. **Capítulos 01–14** — Conteúdo técnico prescritivo
4. **Cross-check Normativo** — Alinhamento com regulações

## 🎯 Como Começar Conforme o Seu Contexto

### Sou novo no SbD-ToE
1. Leia [Theory of Everything](/docs/sbd-toe/teory-of-everything) — compreenda a filosofia
2. Leia esta página (Como Usar)
3. Explore os [14 capítulos](/docs/sbd-toe/sbd-manual/index) por interesse

### Quero implementar segurança hoje
1. Comece pelo [Cap. 01 — Classificação de Aplicações](/docs/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)
2. Consulte o nível de risco da sua aplicação (L1, L2, L3)
3. Siga os capítulos na ordem recomendada: requisitos → threat modeling → arquitetura → desenvolvimento

### Estou numa auditoria
1. Leia [Prefácio e Enquadramento](./prefacio) — contexto normativo
2. Consulte [Roles & Responsabilidades](./roles-responsabilidades) — documentar governação
3. Use [Cross-check Normativo](/docs/sbd-toe/cross-check-normativo/intro) — verificar compliance

## 📖 Estrutura de Cada Capítulo Técnico

Cada capítulo (01–14) segue o mesmo padrão:

- **Introdução** — Propósito e contexto
- **Lifecycle** — O que fazer em cada fase (design, dev, teste, deploy, operação)
- **Policies** — Links a regulações e normas relevantes
- **Complemento Técnico** — Detalhes aprofundados, exemplos, ferramentas
- **Recomendações Avançadas** — Para nível L3, contextos especializados

## 🏷️ Símbolos e Ícones

- **⭐** — Basilar (obrigatório em todos os níveis)
- **⚙️** — Operacional (depends do nível e contexto)
- **🏛️** — Organizacional (governance e compliance)
- **📚** — Complemento Técnico (aprofundamento opcional)
- **US** — User Story (activity para um role específico)

## 🔄 Proporcionalidade (L1–L3)

O SbD-ToE adapta-se ao risco:

- **L1** — Baixo risco (protótipos, sistemas internos)
- **L2** — Risco moderado (maioria das aplicações em produção)
- **L3** — Crítico (dados sensíveis, infraestrutura crítica)

Cada capítulo indica o que é obrigatório em cada nível.

## 🔗 Como Navegar

- **Índice do Manual** — [/docs/sbd-toe/sbd-manual/index](/docs/sbd-toe/sbd-manual/index) — lista completa dos 14 capítulos
- **Sidebar** — Use o sidebar esquerdo para navegar de forma estruturada
- **Cross-check** — Procure por regulação ou framework específico em [Cross-check Normativo](/docs/sbd-toe/cross-check-normativo/intro)

## 💡 Dicas de Leitura

1. **Não precisa ler tudo de uma vez** — O manual é modular. Leia o que é relevante para o seu contexto.
2. **Links internos** — Siga os links entre capítulos. Cada um referencia os outros quando relevante.
3. **Lifecycle vs. Conteúdo** — O ficheiro "lifecycle" de cada capítulo mostra o que fazer em cada fase. O resto é complemento.
4. **Policies** — Se trabalha com compliance, comece sempre pelo ficheiro "policies" para entender o alinhamento regulatório.

## 📱 Formatos

- Este manual é disponível em **HTML** (leitura online)
- Pode ser **exportado** como PDF ou impressos capítulos individuais
- Toda a estrutura é **versionada em Git** — [GitHub](https://github.com/Shiftleftpt/SbD-ToE-Manual)

---

**Precisa de mais ajuda?** Veja [Roles & Responsabilidades](./roles-responsabilidades) para entender quem faz o quê.
