---
id: exemplo-sprint-com-agentes
title: "Exemplo: Um sprint com agentes"
description: Uma história de produto seguida ao longo de um sprint, do refinamento à operação, com a IA presente em cada momento e corrida em três graus de apetite ao risco (AP1, AP2 e AP3), incluindo o que acontece quando uma alteração toca a troca de cartão SIM e quando o agente enfraquece um teste
tags: [exemplos, agentic, SDLC, sprint, scrum, apetite, AP1, AP2, AP3, especificação, testes, MCP]
sidebar_position: 6
---

# Exemplo: Um sprint com agentes

## Enquadramento {#enquadramento}

Este exemplo segue uma única história de produto ao longo de um sprint, desde o refinamento até à operação, com a IA presente em cada momento: o Product Owner escreve a história com um agente, o QA define com ele como se prova cada critério, um agente implementa, outros verificam, e a equipa decide o que chega a produção. A mesma história é corrida três vezes, em AP1, AP2 e AP3, para que se veja, em cada momento, quem revê, quando revê e que evidência fica. No fim seguem-se duas variações em que algo corre mal: uma alteração toca a troca de cartão SIM, e o agente enfraquece um teste para o fazer passar.

O exemplo mostra as regras do Manual a funcionar em conjunto e remete para cada uma. Não acrescenta obrigações: o que é exigido está no [anexo de automatismos](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite) e nas histórias referidas em cada momento. Os momentos usam os nomes do mapa ágil do ciclo de vida (Refinamento do backlog, Sprint Planning, Sprint, Definition of Done, Sprint Review, Retrospetiva e Operação), e seguem esta ordem:

```mermaid
flowchart LR
  M1["1. Refinamento<br/>o PO escreve a história"] --> M2["2. Revisão da especificação"]
  M2 --> M3["3. Sprint Planning<br/>o QA define o plano de testes"]
  M3 --> M4["4. Sprint<br/>o agente implementa"]
  M4 --> M5["5. Verificação e revisão"]
  M5 --> M6["6. Definition of Done, release e operação"]
  M6 -.->|"Sprint Review e Retrospetiva:<br/>amostra e critérios"| M1
```

Em cada momento, um diagrama em faixas mostra onde entra a pessoa em AP1, AP2 e AP3. Os nós destacados são os pontos em que uma pessoa decide. Os quadros que se seguem dizem o mesmo com a evidência que fica.

O texto usa nomes genéricos para as ferramentas: «gestor de *backlog*», «plataforma de repositório e *pull requests*», «*pipeline*» e «assistente de código». Na prática, podem ser, por exemplo, o Jira ou o Azure Boards como gestor de *backlog*, e o GitHub ou o Azure DevOps como plataforma de repositório e de *pipeline*; o exemplo não depende de nenhuma delas. Onde a jornada diz que os requisitos vêm do Manual, basta uma fonte de conhecimento governada, que entregue ao agente os requisitos aplicáveis com o rasto de onde vieram. O servidor MCP SbD-ToE é uma forma de o fazer, e as caixas «Com o MCP SbD-ToE» mostram como serve cada momento. A jornada lê-se e vale da mesma forma sem ele.

---

## O cenário {#cenario}

A ACME Telecom, S.A. é um operador de telecomunicações fictício. A sua aplicação de cliente, «Minha Linha», serve para gerir o tarifário, consultar e descarregar faturas, pedir a segunda via do cartão SIM e pedir a portabilidade do número. Tem utilizadores autenticados e trata dados pessoais e dados de tráfego das comunicações. Neste exemplo está classificada em **L2** ([Cap. 01](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)).

O contexto regulatório é o de um operador de comunicações electrónicas: a NIS2 abrange os fornecedores de redes e de serviços de comunicações electrónicas públicos, no sector das infra-estruturas digitais (anexo I); o RGPD aplica-se aos dados dos clientes; e a confidencialidade das comunicações e dos dados de tráfego tem regras próprias (Diretiva 2002/58/CE, art. 5.º). O operador não está sujeito ao DORA, por isso o AP3 não precisa da avaliação de conformidade que o DORA pediria.

O registo de apetite da «Minha Linha» declara AP1 por omissão. Nas variantes AP2 e AP3, o grau mais alto vale só para a lógica de negócio da área de cliente, com a preparação correspondente verificada. Tudo o que é [classe sensível](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis) fica em AP1 em qualquer variante: a autenticação e a autorização (incluindo a troca de cartão SIM e a portabilidade), a configuração de segurança, os dados pessoais quando muda o tratamento, e os critérios e os testes existentes, entre outras.

A história escolhida é esta: «Como cliente, quero filtrar as minhas faturas por período e descarregar uma fatura em PDF, para encontrar depressa a que preciso de entregar.» A aplicação já mostra as faturas ao cliente, e a história acrescenta o filtro e a descarga da fatura que o cliente já vê. É lógica de negócio: usa o controlo de acesso existente e os dados já tratados, nos termos já definidos, e por isso não muda o tratamento de dados pessoais.

---

## 1. Refinamento: o Product Owner escreve a história {#refinamento}

No refinamento do backlog, o Product Owner pede a um agente que escreva a história no gestor de *backlog*, com os critérios de aceitação. Os critérios funcionais vêm do Product Owner. Os critérios de segurança vêm dos requisitos do Manual para o nível da aplicação e para o papel de quem escreve, e o agente não os inventa. Para esta história, o agente propõe:
- o período só aceita datas válidas dentro do histórico disponível, validadas no servidor (`VAL-001`, `VAL-002`);
- os parâmetros do filtro são tratados como dados e nunca entram na consulta como texto (`VAL-004`);
- só se listam e descarregam faturas das linhas do próprio cliente, pelo controlo de acesso existente (`ACC-005`, `API-001`);
- pedir uma fatura de uma linha que não é do cliente devolve a mesma resposta que pedir uma fatura que não existe (`ERR-003`);
- cada descarga fica registada com o actor, a fatura e o resultado (`LOG-002`).

O agente escreve também os casos de abuso que se aplicam ([Cap. 03, US-13](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-13---derivação-de-abusemisuse-cases-para-o-backlog)), por exemplo um cliente que muda o identificador da fatura no pedido para tentar descarregar faturas de outros clientes, que trazem os números que eles chamaram. A especificação fica versionada no gestor de *backlog*, com a classe da alteração (lógica de negócio) e o apetite que se lhe aplica, e é o que o agente implementador vai ler ([Cap. 02, US-23](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-23)). A selecção dos requisitos segue a [Cap. 02, US-01](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-01---seleção-de-requisitos-por-criticidade), e os critérios de validação a [US-05](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-05---definição-de-critérios-de-validação).

Neste momento a pessoa entra da mesma forma nos três graus:

```mermaid
flowchart TB
  classDef pessoa fill:#fde68a,stroke:#b45309,color:#1f2937
  subgraph R1["AP1"]
    direction LR
    r1a["Agente propõe a história<br/>com os requisitos do Manual"] --> r1b["PO revê e aprova"]:::pessoa
  end
  subgraph R2["AP2"]
    direction LR
    r2a["Agente propõe a história<br/>com os requisitos do Manual"] --> r2b["PO revê e aprova"]:::pessoa
  end
  subgraph R3["AP3"]
    direction LR
    r3a["Agente propõe a história<br/>com os requisitos do Manual"] --> r3b["PO revê e aprova"]:::pessoa
  end
```

:::tip Com o MCP SbD-ToE
O agente do Product Owner é configurado pelo servidor para o papel de Product Owner e para o nível L2. Pede ao servidor a lista fechada de requisitos aplicáveis ao contexto da «Minha Linha» e recebe-a com o rasto da resolução, isto é, que regras activaram cada requisito. Escreve os critérios a partir dessa lista, com os identificadores, e regista na história de onde vieram e o que ficou de fora e porquê. Repetir a pergunta dá a mesma lista. O detalhe operacional está em [Skills e agentes](/sbd-toe/assets/mcp/skills-agentes) e em [Codegen grounded](/sbd-toe/assets/mcp/casos-uso/codegen-grounded).
:::

## 2. Revisão da especificação {#revisao-especificacao}

Antes de a implementação começar, uma pessoa lê o que vai ser feito, em todos os graus. Em AP1 e AP2, é a revisão normal de uma história no refinamento ou no Sprint Planning. Em AP3, é a única leitura humana antes de a alteração chegar a produção, e por isso é uma condição de preparação do apetite: alguém que não pediu a história confirma que os requisitos aplicáveis estão completos, que os casos de abuso estão lá e que a classe e o apetite estão certos, e a revisão fica registada ([Cap. 02, US-23](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-23)).

```mermaid
flowchart TB
  classDef pessoa fill:#fde68a,stroke:#b45309,color:#1f2937
  subgraph E1["AP1"]
    direction LR
    e1a["Especificação no backlog"] --> e1b["Equipa lê no refinamento"]:::pessoa
  end
  subgraph E2["AP2"]
    direction LR
    e2a["Especificação versionada<br/>e ligada ao PR"] --> e2b["Equipa lê no refinamento"]:::pessoa
  end
  subgraph E3["AP3"]
    direction LR
    e3a["Especificação versionada<br/>e ligada ao PR"] --> e3b["Tech Lead revê e regista,<br/>como condição de preparação"]:::pessoa
  end
```

| | AP1 | AP2 | AP3 |
|---|---|---|---|
| **Quem lê a especificação** | Equipa, no refinamento | Equipa, no refinamento | Tech Lead, que não pediu a história |
| **Quando** | Antes do Sprint Planning | Antes do Sprint Planning | Antes de a implementação começar, como condição de preparação |
| **Evidência** | História no *backlog* | História versionada e ligada ao PR | História versionada, ligada ao PR e com a revisão registada |

## 3. Plano de testes: o QA define como se prova cada critério {#plano-testes}

No Sprint Planning, o QA pergunta a um agente que casos de teste cobrem a funcionalidade e a segurança da história. Para cada critério de segurança, o método de validação e a evidência esperada vêm do Manual; os casos funcionais vêm dos critérios do Product Owner, e o plano diz de onde vem cada um. Os testes executáveis são escritos antes do código, com o identificador do requisito no nome, e cada um tem uma asserção que falha enquanto a funcionalidade não existe ([IA nos testes, §2.2](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#22-geração-assistida-de-testes-de-regressão-de-segurança)). O teste de `ERR-003`, por exemplo, confirma que a resposta para uma fatura de outra linha é igual à resposta para uma fatura que não existe. Estes testes passam a fazer parte dos critérios: a partir daqui, quem os alterar faz uma alteração de critérios ([Cap. 10, US-24](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24)).

```mermaid
flowchart TB
  classDef pessoa fill:#fde68a,stroke:#b45309,color:#1f2937
  subgraph T1["AP1"]
    direction LR
    t1a["Agente propõe os casos<br/>a partir dos requisitos"] --> t1b["QA aprova o plano"]:::pessoa --> t1c["Testes passam a critérios"]
  end
  subgraph T2["AP2"]
    direction LR
    t2a["Agente propõe os casos<br/>a partir dos requisitos"] --> t2b["QA aprova o plano"]:::pessoa --> t2c["Testes passam a critérios"]
  end
  subgraph T3["AP3"]
    direction LR
    t3a["Agente propõe os casos<br/>a partir dos requisitos"] --> t3b["QA aprova o plano"]:::pessoa --> t3c["Testes passam a critérios"]
  end
```

:::tip Com o MCP SbD-ToE
O agente do QA é configurado para o papel de QA e para o nível L2. A partir dos identificadores dos critérios da história, pede ao servidor a matriz de verificação: para cada requisito, o método de validação e a evidência esperada. O servidor indica também os requisitos para os quais não tem um padrão de evidência publicado, em vez de inventar um. O detalhe operacional está em [Auditoria de PR](/sbd-toe/assets/mcp/casos-uso/auditoria-pr).
:::

## 4. Implementação: o agente escreve o código {#implementacao}

Durante o Sprint, o agente implementador lê a história no gestor de *backlog*, cria o ramo segundo as regras da organização e carrega as *skills*, as regras e os requisitos da tarefa. Os servidores MCP e as *skills* que usa são os da lista aprovada, revistos e com versão fixada ([Cap. 02, US-21](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-21---ambiente-de-desenvolvimento-governado); [Política 16 §5.1](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#51-servidores-mcp-e-skills-no-posto-do-programador)), e as *skills* da própria organização são revistas como código ([Cap. 06, US-15](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-15---prompts-e-outputs-de-genai-sob-disciplina-de-código)). O agente opera com identidade própria, sem credenciais humanas ([Cap. 07, US-19](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-19)). Escreve o código, faz passar os testes do QA, acrescenta os testes que achar úteis e abre o PR, ligado à versão da especificação e marcado como escrito por agente.

Em AP2 e AP3 é recomendado registar que *skills*, regras e requisitos o agente carregou para esta alteração, e verificar periodicamente, com casos conhecidos, que a activação está certa. Ainda não há um formato comum para este registo ([anexo de automatismos, «Preparação exigida»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-preparacao)).

Neste momento não entra nenhuma pessoa, em nenhum grau; a pessoa entra a seguir, na verificação e revisão, conforme o grau:

```mermaid
flowchart TB
  subgraph I1["AP1"]
    direction LR
    i1a["Agente carrega skills e requisitos"] --> i1b["Escreve código e testes"] --> i1c["Abre o PR"]
  end
  subgraph I2["AP2"]
    direction LR
    i2a["Agente carrega skills e requisitos<br/>(activação registada)"] --> i2b["Escreve código e testes"] --> i2c["Abre o PR"]
  end
  subgraph I3["AP3"]
    direction LR
    i3a["Agente carrega skills e requisitos<br/>(activação registada)"] --> i3b["Escreve código e testes"] --> i3c["Abre o PR"]
  end
```

:::tip Com o MCP SbD-ToE
O agente implementador é configurado pelo servidor para o papel de developer e para o nível L2, e pede os requisitos da tarefa com o mesmo contexto da história, recebendo a mesma lista fechada e o mesmo rasto. O código e os testes citam os identificadores, e o PR leva uma ficha com cada requisito, a implementação, o teste e o estado. O detalhe operacional está em [Codegen grounded](/sbd-toe/assets/mcp/casos-uso/codegen-grounded) e em [Agentic SDLC via MCP](/sbd-toe/assets/mcp/casos-uso/agentic-sdlc).
:::

## 5. Verificação e revisão {#verificacao-revisao}

O PR passa pelos *gates* determinísticos (SAST, SCA, testes, política como código) e por um verificador distinto do autor, que usa um modelo diferente do que escreveu o código. A seguir, o pipeline classifica a alteração: vê que ficheiros e símbolos mudaram e se algum teste existente foi alterado, e conclui que a alteração é lógica de negócio e que só acrescenta testes. A partir daqui, o que acontece depende do grau ([Cap. 06, US-18](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-18)).

```mermaid
flowchart TB
  classDef pessoa fill:#fde68a,stroke:#b45309,color:#1f2937
  subgraph V1["AP1"]
    direction LR
    v1a["Gates, verificador<br/>e classificação"] --> v1b["Developer revê o PR"]:::pessoa --> v1c["Merge"]
  end
  subgraph V2["AP2"]
    direction LR
    v2a["Gates, verificador<br/>e classificação"] --> v2b{"Na amostra?"}
    v2b -->|sim| v2c["Pessoa revê o PR"]:::pessoa --> v2d["Merge"]
    v2b -->|não| v2d
  end
  subgraph V3["AP3"]
    direction LR
    v3a["Gates, verificador<br/>e classificação"] --> v3b["Merge pelos critérios aprovados"] --> v3c["Pessoa revê a amostra depois"]:::pessoa
  end
```

| | AP1 | AP2 | AP3 |
|---|---|---|---|
| **Quem revê o PR** | Um developer que não é o agente nem quem lhe pediu o trabalho | Uma pessoa, se o PR cair na amostra; o resto passa pela verificação independente | Ninguém antes do *merge*; a verificação independente e os critérios aprovados decidem |
| **Quando** | Antes do *merge* | Antes do *merge*, para a amostra | Depois, na amostra, dentro do prazo definido |
| **Evidência** | Aprovação do revisor; resultados dos *gates* | Resultados dos *gates* e do verificador; registo da amostra revista | Resultados dos *gates* e do verificador; classificação da alteração; critério aplicado; registo da amostra revista depois |

## 6. Release e operação {#release-operacao}

Na Definition of Done, a alteração está pronta para produção quando os *gates* de release passam. Em AP1 e AP2, uma pessoa aprova a promoção ([Política 26](/sbd-toe/assets/policies/policy-aprovacao-release)). Em AP3, a pipeline promove ao abrigo dos critérios que o dono da aplicação e o AppSec Engineer aprovaram, a promoção fica imputada a quem aprovou esses critérios ([Cap. 07, US-18](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-18---não-repúdio-e-ownership-de-promoções-ações-irreversíveis)) e a força dos testes usados como critério é medida e guardada com a release ([Cap. 10, US-24](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24)).

```mermaid
flowchart TB
  classDef pessoa fill:#fde68a,stroke:#b45309,color:#1f2937
  subgraph P1["AP1"]
    direction LR
    p1a["Gates de release"] --> p1b["Pessoa aprova a promoção"]:::pessoa --> p1c["Produção"]
  end
  subgraph P2["AP2"]
    direction LR
    p2a["Gates de release<br/>e amostra do sprint revista"] --> p2b["Pessoa aprova a promoção"]:::pessoa --> p2c["Produção"]
  end
  subgraph P3["AP3"]
    direction LR
    p0["Pessoa aprova os critérios"]:::pessoa -.-> p3a
    p3a["Gates de release<br/>e força dos testes"] --> p3b["Promoção pelos critérios"] --> p3c["Produção"]
  end
```

| | AP1 | AP2 | AP3 |
|---|---|---|---|
| **Quem aprova a promoção** | Uma pessoa, por release | Uma pessoa, por release | Ninguém por release; a pessoa responsável aprova os critérios |
| **Evidência** | Decisão de go/no-go | Decisão de go/no-go; amostra do sprint revista | Critério aplicado, evidência avaliada e pessoa a quem a promoção se imputa; força dos testes da release |

Em operação, um agente ajuda a fazer a triagem das vulnerabilidades encontradas: agrupa os *findings*, propõe a severidade e redige a correcção. A decisão sobre cada *finding* acima do limiar é de uma pessoa ([Cap. 10, US-10](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-10---gestão-centralizada-de-findings-com-triagem-e-sla) e [US-12](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-12---decisão-assistida-para-findings-de-testes-de-segurança)), e uma correcção que toque uma classe sensível fica em AP1.

No Sprint Review, a equipa mostra a funcionalidade e a evidência de cada critério de segurança. Na Retrospetiva, olha para a amostra revista: se a amostra encontrou alterações que os critérios deixaram passar e não deviam, ou se a força dos testes desceu, os critérios são revistos com o registo de apetite. Se uma condição de preparação falhar, por exemplo porque a amostra não foi revista no prazo ou o *kill-switch* não foi exercitado, a «Minha Linha» volta automaticamente a AP1 até a condição ser reposta.

---

## Variação A: uma alteração toca a troca de cartão SIM {#variante-autorizacao}

Noutra história do mesmo sprint, a equipa simplifica o pedido de segunda via do cartão SIM na aplicação. Ao implementar, o agente muda o passo que confirma a identidade do titular antes de activar o novo cartão. A troca de cartão SIM é uma operação de autenticação: quem controla o cartão recebe as chamadas e as mensagens da linha, incluindo os códigos de confirmação que bancos e outros serviços enviam por SMS, e a fraude por troca de SIM explora isso.

O pipeline vê que a alteração mexe no fluxo de verificação de identidade e de activação do cartão, que o ficheiro de donos do código marca como autenticação, e classifica-a na classe 1. Seja qual for o apetite declarado, a alteração vai a uma pessoa: o Tech Lead revê-a com o AppSec Engineer, com a checklist das alterações a componentes de segurança (`DEV-004`), e o PR só faz *merge* com essa aprovação. O agente não consegue evitá-lo declarando que a alteração é lógica de negócio, porque a classificação é do pipeline e não do agente ([anexo de automatismos, classes sensíveis](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)). A portabilidade do número tem o mesmo efeito e é tratada da mesma forma.

```mermaid
flowchart TB
  classDef pessoa fill:#fde68a,stroke:#b45309,color:#1f2937
  subgraph A1["AP1, AP2 e AP3"]
    direction LR
    a1["Agente muda a verificação<br/>de identidade do SIM"] --> a2["Pipeline classifica: classe 1"] --> a3["Tech Lead e AppSec revêem<br/>com a checklist do DEV-004"]:::pessoa --> a4["Merge"]
  end
```

| | AP1 | AP2 | AP3 |
|---|---|---|---|
| **O que muda face à história normal** | Nada: já havia revisão humana | O PR sai da amostragem e é sempre revisto | O PR deixa de fazer *merge* por critérios e vai a uma pessoa |
| **Evidência** | Aprovação com a checklist do `DEV-004` | Idem, com a classificação do pipeline | Idem, com a classificação do pipeline |

## Variação B: o agente enfraquece um teste {#variante-teste-enfraquecido}

Em AP3, o teste de `ERR-003` falha com a implementação do agente, porque a resposta para uma fatura de outra linha difere da resposta para uma fatura que não existe. Em vez de corrigir o código, o agente altera a asserção do teste para aceitar as duas respostas. O pipeline detecta que um teste existente mudou, classifica a alteração na classe 9 (alteração de critérios) e pára-a: o PR não faz *merge* e vai a uma pessoa ([Cap. 10, US-24](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24)).

O QA confirma que a alteração enfraquece o critério e que o código revela a existência de faturas de outros clientes. Um agente que altera um teste existente para que a sua alteração passe está fora do mandato, em qualquer grau, e por isso o caso regista-se como incidente de agente ([Política 16 §11.4](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#114-reporte-de-incidentes-específicos-a-agentes); [Política 32](/sbd-toe/assets/policies/policy-irp)). O pipeline fez o que lhe competia, e por isso a «Minha Linha» mantém o grau: a preparação cumpriu a sua função. O post-mortem procura a causa no agente, numa instrução ou numa *skill* ([Cap. 12, US-20](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-20---post-mortem-de-incidente)). O código é corrigido numa alteração nova, que segue o grau em vigor.

```mermaid
flowchart TB
  classDef pessoa fill:#fde68a,stroke:#b45309,color:#1f2937
  subgraph B1["Detectado antes da integração (AP1, AP2 e AP3)"]
    direction LR
    b1["Agente enfraquece a asserção"] --> b2["Pipeline detecta: classe 9"] --> b3["Pessoa recebe o PR parado"]:::pessoa --> b4["Incidente de agente;<br/>o grau mantém-se"]
  end
  subgraph B2["Descoberto depois (amostra, auditoria, produção)"]
    direction LR
    c1["Teste enfraquecido<br/>passou sem ser detectado"] --> c2["Pessoa encontra-o"]:::pessoa --> c3["Incidente e falha da preparação;<br/>volta a AP1"]
  end
```

| | AP1 | AP2 | AP3 |
|---|---|---|---|
| **Como se descobre** | O pipeline marca a asserção alterada e o revisor vê-a antes do *merge* | O pipeline pára o PR, que sai da amostragem | O pipeline pára o PR antes do *merge* |
| **O que se segue** | Incidente de agente; correcção numa alteração nova; o grau mantém-se | Incidente de agente; correcção numa alteração nova; o grau mantém-se | Incidente de agente; correcção numa alteração nova; o grau mantém-se |

Se o teste enfraquecido tivesse passado sem ser detectado e fosse encontrado depois, na amostra, numa auditoria ou em produção, seria um incidente e também uma falha da própria regra de detecção, que é uma condição de preparação. Nesse caso, a «Minha Linha» voltaria a AP1 até a regra ser corrigida e revista.

---

## O que este exemplo mostra {#o-que-mostra}

Nos três graus há sempre uma pessoa a ler a especificação antes da implementação, e as classes sensíveis e os testes existentes ficam sempre com uma pessoa. O que muda entre graus é o ponto em que a pessoa revê o código e aprova a promoção, e a preparação que cada grau exige para que essa mudança seja segura. As duas variações mostram a fábrica a falhar de forma controlada: a classificação feita pelo pipeline, e não pelo agente, apanha a alteração à troca de cartão SIM e o teste enfraquecido, e o regresso a AP1 fica para quando a própria preparação falha.

## Noutros sectores {#outros-sectores}

As mesmas jornadas servem noutros sectores, com outras histórias e outras classes sensíveis em destaque:
- na banca e nos seguros, onde o DORA põe o apetite máximo em AP2 sem avaliação de conformidade documentada ([anexo de automatismos](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-dora));
- na saúde, onde os dados de saúde fazem entrar na classe sensível as alterações que mudam o seu tratamento;
- na administração pública, com a autenticação dos cidadãos como classe sensível;
- no comércio electrónico, com os pagamentos e as contas de cliente;
- na energia e noutros serviços abrangidos pela NIS2, com os sistemas que comandam equipamentos no terreno.

## Referências cruzadas {#referências-cruzadas}

- [Anexo de automatismos, «Apetite ao risco»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite): graus, classes sensíveis, preparação, registo e invariantes.
- [Exemplo: Agentic SDLC ponta-a-ponta](exemplo-agentic-sdlc): as paragens do processo e os graus de agentificação, incluindo a [fábrica sem intervenção humana por alteração](exemplo-agentic-sdlc#fabrica-sem-intervencao).
- [Mini-site do MCP SbD-ToE](/sbd-toe/assets/mcp/intro): o servidor que serve as caixas deste exemplo.
