---
id: validacao-codigo
title: Validação de Código como Controlo de Risco de Processo
description: Porque a validação de código é um mecanismo central de controlo de risco no desenvolvimento moderno
---

# Validação de Código como Controlo de Risco de Processo

Além da complexidade do código, o risco está também na forma como o código é introduzido no sistema. Com reutilização extensiva, automação, geração assistida e refatorações frequentes, escrever código é muitas vezes um processo mediado e acelerado, em que nem todas as escolhas são deliberadas. Neste contexto, a validação de código tem um papel central: controlar o risco do processo de desenvolvimento.

---

## O código é input {#código-não-é-confiança---é-input}

Um pressuposto estrutural deste capítulo é que o código não é confiável por defeito, seja qual for a sua origem. A origem (autoria humana, reutilização interna, bibliotecas externas ou ferramentas de apoio) não é critério de confiança; o código torna-se aceitável pela validação técnica adequada ao risco.

O princípio é o mesmo que o Manual aplica às dependências externas (Cap. 5), às decisões arquiteturais (Cap. 4) e aos requisitos de segurança (Cap. 2), estendido ao código produzido internamente.

---

## Validação como processo {#validação-como-processo-não-como-evento}

Um erro comum é tratar a validação como um evento pontual, tipicamente uma revisão final antes do merge. No SbD-ToE, a validação é um processo progressivo, em que o código atravessa estados definidos, cada um a reduzir o risco introduzido:

1. **Código proposto**  
   Código ainda não compreendido nem validado, sujeito a erro plausível.

2. **Código revisto**  
   Código analisado por um humano com conhecimento técnico, mas ainda não validado empiricamente.

3. **Código validado**  
   Código sujeito a validações técnicas relevantes (testes, análise estática, verificações automáticas).

4. **Código aceite**  
   Código cuja incorporação é uma decisão explícita, assumida por um role identificável.

Saltar qualquer uma destas transições deixa risco por mitigar.

---

## Erro plausível {#erro-plausível-o-maior-inimigo-do-desenvolvimento-seguro}

Muitas vulnerabilidades resultam de erro plausível, em código que não parece incorreto:
- lógica que “faz sentido” mas falha em casos limite;
- suposições implícitas não documentadas;
- uso incorreto de APIs seguras;
- omissões subtis de validação ou controlo de erro.

Estes erros passam facilmente despercebidos quando:
- a revisão é superficial;
- a confiança na origem do código é excessiva;
- a validação empírica é insuficiente.

Por isso, a validação no desenvolvimento seguro procura, além de *bugs*, a confirmação de que o código foi entendido.

---

## Evidência como critério de aceitação {#evidência-como-critério-de-aceitação}

No SbD-ToE, uma validação sem evidência não conta. Aceitar código implica conseguir responder, a posteriori:
- quem reviu;
- que validações foram executadas;
- com que resultados;
- e com base em que critérios foi tomada a decisão.

Além de servir auditorias futuras, essa evidência disciplina o processo presente e reduz o erro sistémico.

---

## Ligação ao ciclo de vida {#ligação-ao-ciclo-de-vida}

Este addon define o racional técnico da validação de código. A sua aplicação prática - gates, responsabilidades e artefactos - é descrita na [aplicação no ciclo de vida](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle) do capítulo.

A validação é um ponto de convergência entre desenvolvimento, testes e governação, e acrescenta-se às outras práticas do manual.

---
