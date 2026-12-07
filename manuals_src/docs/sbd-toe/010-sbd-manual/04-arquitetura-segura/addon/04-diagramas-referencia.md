---
id: diagramas-referencia
title: Modelos de Arquitetura Segura Reutilizáveis
description: Modelos prescritivos com ligação a requisitos (ARC), risco e ameaças mitigadas
sidebar_position: 4
---

# Modelos de Arquitetura Segura Reutilizáveis

Este documento apresenta modelos de referência que podem ser usados como base segura para novos projetos.  
Cada modelo está associado a:

- Um **nível de risco típico** (L1, L2 ou L3)
- Os **requisitos ARC aplicáveis**
- As **ameaças mitigadas**
- Os ficheiros `.drawio` ou PlantUML sugeridos

---

## 🧱 Modelo 1 - Monólito Web com Backend Interno (Risco L1) {#-modelo-1---monólito-web-com-backend-interno-risco-l1}

### 📝 Descrição {#-descrição}

- Aplicação tradicional com backend interno e base de dados local
- Sem APIs públicas
- Acesso controlado via rede privada

### ✔️ Requisitos aplicáveis {#️-requisitos-aplicáveis}

- `ARC-001` (Zonas de confiança identificadas e documentadas)
- `ARC-002` (Exposição externa minimizada e justificada)
- `ARC-006` (Controlos técnicos de isolamento entre domínios sensíveis)
- `ARC-008` (Fluxos de dados entre zonas de confiança protegidos)
- `ARC-010` (Diagramas de arquitectura versionados e acessíveis)

O uso de padrões aprovados (`ARC-007`) é recomendado em L1 e exigido a partir de L2.

### 🔑 Ameaças mitigadas {#-ameaças-mitigadas}

- STRIDE: Tampering, Information Disclosure

### 🖼️ Diagrama sugerido {#️-diagrama-sugerido}

```plaintext
[UI] --> [Web Server] --> [Database]
```

> ⚠️ Neste modelo, o controlo é garantido sobretudo pela **simplicidade** e **restrição de exposição**.

---

## ☁️ Modelo 2 - Microserviços com APIs Externas (Risco L2) {#️-modelo-2---microserviços-com-apis-externas-risco-l2}

### 📝 Descrição {#-descrição-1}

- APIs expostas via Gateway autenticado
- Microserviços com segmentação lógica
- mTLS na comunicação interna

### ✔️ Requisitos aplicáveis {#️-requisitos-aplicáveis-1}

- `ARC-001`, `ARC-002`, `ARC-003`, `ARC-004`, `ARC-005`, `ARC-006`
- `ARC-007`, `ARC-008`, `ARC-009`, `ARC-010`

### 🔑 Ameaças mitigadas {#-ameaças-mitigadas-1}

- STRIDE: Elevation of Privilege, Spoofing, Repudiation

### 🖼️ Diagrama sugerido {#️-diagrama-sugerido-1}

```plaintext
[API Gateway] <--> [Service A] <--> [Service B] <--> [DB]
                      |
                 [Auth Service]
```

> ✅ Requer revisão de arquitetura formal (ARC-003) e threat modeling dos fluxos críticos (ARC-005).

---

## 🧐 Modelo 3 - Plataforma Crítica Regulada (Risco L3) {#-modelo-3---plataforma-crítica-regulada-risco-l3}

### 📝 Descrição {#-descrição-2}

- Aplicação sujeita a regulação (ex: saúde, financeiro)
- Controlo estrito de fronteiras
- Segmentação física e lógica (Kubernetes namespaces, DMZs)

### ✔️ Requisitos aplicáveis {#️-requisitos-aplicáveis-2}

- Todos os requisitos ARC-001 a ARC-013, e ARC-014 e ARC-015 quando há componentes de IA ou agentes

### 🔑 Ameaças mitigadas {#-ameaças-mitigadas-2}

- STRIDE: Todas

### 🖼️ Diagrama sugerido {#️-diagrama-sugerido-2}

```plaintext
[Client] --> [Web Gateway] --> [Frontend Pod]
                            --> [Backend Pod] --> [Data Services]
```

> ✅ Este modelo exige aplicação completa do capítulo, incluindo segmentação entre ambientes (ARC-011), aprovação formal (ARC-012), validação automática de topologia (ARC-013) e fluxos protegidos em cada fronteira de confiança (ARC-008).

---

## 📁 Sugestões de reutilização {#-sugestões-de-reutilização}

- Disponibilizar modelos em `.drawio` ou `.puml` no repositório interno
- Atribuir owner técnico por modelo
- Validar anualmente e associar a projetos reais como referência
- Incluir no catálogo os padrões transversais que não dependem da topologia, como o [Ponto de troca criptográfico](../recomendacoes-avancadas#ponto-de-troca-criptografico) para a agilidade criptográfica

> Estes modelos não substituem o design específico de cada aplicação, mas constituem **padrões de referência a validar**, com os requisitos que o nível de risco da aplicação exige.

---
