# Resumo de Conteúdo Salvaguardado (.bak)

## Ficheiros Disponíveis para Reutilização

Este diretório contém ficheiros de backup (`.bak`) com conteúdo antigo que pode ser reutilizado ou melhorado.

---

## 1. **01-intro.md.bak** (118 linhas)
**Tema**: Introdução à Theory of Everything - origem, filosofia e contexto

### Secções principais:
- 🌍 **Origem e Motivação** — Fragmentação da segurança, múltiplos frameworks, surgimento de regulamentos (NIS2, DORA, AI Act, GDPR)
- 🧭 **Filosofia Top-Down e Bottom-Up** — Integração de requisitos normativos (top-down) com ameaças conhecidas (bottom-up)
- 🛠️ **Implementação e Autoavaliação** — Sequência lógica de aplicação + alinhamento com SAMM, SSDF, DSOMM, ASVS, SLSA
- 🔬 **Fontes e Referências** — OWASP, NIST, ISO, SLSA, OSC&R, STRIDE, CAPEC, CWE, regulamentos
- 👥 **Papéis e Responsabilidades** — Visão geral dos 13 roles envolvidos
- 📐 **Proporcionalidade por Nível de Risco** — L1, L2, L3 e relação com regulamentos

### Potencial de reutilização:
✅ **ALTA** — Pode enriquecer o `00-index.md` minimalista com mais contexto histórico
✅ Secção "Top-Down e Bottom-Up" pode expandir `prefacio.md`

---

## 2. **03-fundamentos.md.bak** (106 linhas)
**Tema**: Fundamentos filosóficos e científicos do SbD-ToE

### Conteúdo esperado:
Provavelmente contém:
- Pilares filosóficos do modelo
- Princípios de design
- Fundamentação científica e baseada em evidência

### Potencial de reutilização:
✅ **MÉDIA-ALTA** — Pode complementar `prefacio.md` na seção de "Founding Principles"

---

## 3. **04-A-aplicacao-por-level.md.bak** (103 linhas)
**Tema**: Aplicação prática por nível de risco (L1, L2, L3)

### Conteúdo esperado:
- Definição clara de cada nível
- Critérios de classificação
- Práticas esperadas por nível
- Exemplos de aplicações

### Potencial de reutilização:
✅ **ALTA** — Essencial para expandir a secção de Proporcionalidade em `prefacio.md`
✅ Pode alimentar `como-usar.md` com mais detalhes práticos

---

## 4. **08-obrigacoes-minimas.md.bak** (111 linhas)
**Tema**: Obrigações mínimas transversais a todas as aplicações

### Secções principais:
- O núcleo duro das obrigações (classificação, requisitos, dependências, coding, CI/CD, logs, formação, contratos)
- Contexto técnico e científico (Verizon DBIR, ENISA, OWASP Top 10)
- Baseline vs. proporcionalidade
- Pragmatismo e aplicação universal
- Ligação a referenciais: NIS2, DORA, GDPR, PCI-DSS, HIPAA, ISO/IEC

### Potencial de reutilização:
✅ **MUITO ALTA** — Este é conteúdo crítico para `prefacio.md`
✅ Já foi referenciad em múltiplos capítulos do manual
✅ Fornece as 8 obrigações que faltam expandir em Cap. 00

---

## 5. **06-roles-responsabilidades.README.md.bak** (84 linhas)
**Tema**: Overview das responsabilidades dos 13 roles

### Conteúdo:
- Estatísticas globais (13 roles, 216 US, 14 capítulos)
- Roles por categoria: Execução Técnica (9), Governação (2), Validação Externa (2)
- Distribuição de US por role
- Enquadramento regulatório (NIS2, DORA, GDPR, ISO 27001, NIST SSDF)
- Guia de navegação

### Potencial de reutilização:
✅ **MÉDIA** — Pode melhorar a introdução de `roles-responsabilidades.md`
✅ As estatísticas são úteis como contexto

---

## 6. **06-roles-responsabilidades.intro.md.bak** (193 linhas)
**Tema**: Introdução detalhada aos 13 roles (maior ficheiro)

### Conteúdo:
Provavelmente contém:
- Descrição expandida de cada role
- Responsabilidades por ciclo de vida
- Interações entre roles
- Exemplos de User Stories

### Potencial de reutilização:
✅ **ALTA** — Pode expandir significativamente `roles-responsabilidades.md`
✅ Pode servir como base para um futuro documento de "Guia Detalhado de Roles"

---

## 📋 Recomendações de Ação

### Curto Prazo (Imediato)
1. **Revisar `08-obrigacoes-minimas.md.bak`**
   - Extrair as 8 obrigações mínimas
   - Integrar em `prefacio.md` como secção "Baseline Obrigatório"
   - Manter referências a NIS2, DORA, GDPR

2. **Revisar `04-A-aplicacao-por-level.md.bak`**
   - Expandir secção de "Proporcionalidade" em `prefacio.md`
   - Adicionar critérios de classificação a `como-usar.md`

### Médio Prazo (Este ciclo)
3. **Revisar `01-intro.md.bak`**
   - Enriquecer `00-index.md` com secção "Contexto Histórico"
   - Melhorar a secção de "Filosofia Top-Down/Bottom-Up"

4. **Revisar `06-roles-responsabilidades.intro.md.bak`**
   - Expandir descrições individuais de roles em `roles-responsabilidades.md`
   - Adicionar exemplos de ciclo de vida por role

### Longo Prazo (Futuro)
5. **Criar documento complementar**: "03-fundamentos-detalhados.md" com conteúdo de `03-fundamentos.md.bak`

---

## 🔍 Como Navegar os Backups

Todos os ficheiros `.bak` estão no diretório:
```
/docs/sbd-toe/000-teory-of-everything/
```

Para visualizar um ficheiro específico:
```bash
cat 01-intro.md.bak
cat 08-obrigacoes-minimas.md.bak
# etc.
```

---

**Criado em**: 21 November 2025  
**Contexto**: Restructuring fase - preservação de conteúdo para reutilização  
**Status**: ✅ Pronto para reutilização

