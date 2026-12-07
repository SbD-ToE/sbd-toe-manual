---
id: lista-referencia-primitivas
title: Lista de referência de primitivas criptográficas
sidebar_position: 17
description: Lista de referência, datada, das primitivas criptográficas por função de segurança, que a organização adopta ou substitui como a lista aprovada do ENC-003; distinção entre uso com e sem função de segurança; exposição temporal e horizonte de planeamento da transição pós-quântica (ENC-010).
tags: [criptografia, ENC-003, ENC-010, primitivas, algoritmos, pós-quântica, agilidade criptográfica, CBOM, L1, L2, L3]
---

<!--template: sbdtoe-addon -->

# Lista de referência de primitivas criptográficas

**Revista em:** 2026-12-06. **Próxima revisão:** até 2027-12-06, ou antes se um aviso de criptoanálise ou uma alteração das fontes de referência o pedir.

## Para que serve esta lista {#para-que-serve-esta-lista}

O [`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) pede uma lista de primitivas aprovadas, documentada. Muitas organizações não têm uma, e uma equipa não deve ter de a inventar. Esta página dá um ponto de partida: a organização adopta-a tal como está, ou substitui-a pela sua, e diz qual das duas usa.

O Manual não é autoridade sobre algoritmos: esta lista resume, numa data, o que dizem as fontes de referência indicadas no fim da página, e quando as fontes divergirem dela são as fontes que prevalecem. A lista é revista pelo menos uma vez por ano e sempre que um aviso de criptoanálise a afecte, como o `ENC-003` pede.

## Classificar por função, não só por algoritmo {#classificar-por-função}

A mesma primitiva pode ser proibida numa função e aceitável noutra: por exemplo, o MD5 não serve para verificar se um ficheiro foi adulterado por alguém, mas serve como chave de uma *cache*. A lista diz, para cada função de segurança, o que é aprovado, o que está a ser abandonado e o que é proibido.

Uma **função de segurança** é uma destas:
- confidencialidade;
- integridade contra um adversário;
- autenticação;
- assinatura;
- troca e derivação de chaves;
- *hash* de palavras-passe;
- geração de valores que têm de ser imprevisíveis (*tokens*, identificadores de sessão, *nonces*).

## A lista {#a-lista}

«A abandonar» quer dizer aceite hoje em sistemas existentes, com plano de substituição; não se escolhe para desenho novo, salvo quando a linha diz que a interoperabilidade o exige. As primitivas marcadas «vulnerável a computação quântica» estão em «Aprovado»: escolhem-se hoje, também em desenho novo, e a obrigação de as migrar vem do [`ENC-010`](#exposição-temporal-e-horizonte-de-planeamento), quando a condição se verifica, e não desta lista.

| Função | Aprovado | A abandonar | Proibido |
|---|---|---|---|
| Cifra simétrica | AES (128, 192 ou 256 bits) em modo autenticado (GCM, CCM) ou ChaCha20-Poly1305, preferidos; AES em modo CBC ou CTR com autenticação depois de cifrar (*encrypt-then-MAC*); AES-256 quando a confidencialidade tem de durar muitos anos | — | DES, 3DES, RC4, Blowfish; modo ECB; cifra sem autenticação |
| *Hash* com função de segurança | SHA-256, SHA-384, SHA-512, família SHA-3 | — | MD5, SHA-1 |
| Código de autenticação de mensagem | HMAC com SHA-256 ou superior; KMAC | HMAC-SHA-1, aceite onde a interoperabilidade o exige, também em desenho novo (por exemplo, códigos de uso único TOTP, RFC 6238, cujo algoritmo por omissão é HMAC-SHA-1 e que as aplicações autenticadoras esperam) | MAC sobre MD5 |
| Assinatura digital | ML-DSA (FIPS 204), SLH-DSA (FIPS 205); LMS e XMSS (NIST SP 800-208), para assinatura de *firmware* e casos semelhantes — assinaturas com estado: cada chave de uso único assina uma só vez, e o estado gere-se no módulo de hardware; não servem para uso geral; ECDSA (P-256 ou superior), EdDSA (Ed25519, Ed448), RSA com 2048 bits ou mais (3072 em desenho novo) — estas três vulneráveis a computação quântica: ver `ENC-010` | — | RSA com menos de 2048 bits, DSA, assinaturas sobre MD5 ou SHA-1 |
| Troca e estabelecimento de chaves | ML-KEM (FIPS 203), de preferência combinado com ECDH numa troca híbrida; ECDH (P-256 ou superior, X25519), Diffie-Hellman com 2048 bits ou mais (3072 em desenho novo), transporte de chave por RSA — estas três vulneráveis a computação quântica: ver `ENC-010` | — | Diffie-Hellman ou RSA com menos de 2048 bits; trocas sem sigilo futuro em protocolos novos |
| Derivação de chaves | HKDF; funções de derivação das recomendações de referência | — | Derivar chaves com um *hash* simples de uma palavra-passe |
| *Hash* de palavras-passe | Ver [`ENC-004`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc): Argon2id, bcrypt, scrypt, PBKDF2 com custo adequado | — | *Hash* rápido (MD5, SHA-1, SHA-256 simples), com ou sem *salt*; cifra reversível |
| Valores imprevisíveis | Gerador criptográfico do sistema operativo ou da biblioteca criptográfica | — | Geradores não criptográficos (os `random` de uso geral das linguagens) |
| Protocolo de transporte | TLS 1.3; TLS 1.2 só com suites AEAD e troca efémera (ECDHE) | TLS 1.2 com outras suites | SSL, TLS 1.0 e 1.1 (ver [`ENC-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc)) |

As primitivas marcadas «vulnerável a computação quântica» são seguras hoje contra computadores clássicos, e as fontes aceitam-nas em desenho novo. O calendário da transição é o das fontes:
- o NIST descontinua-as depois de 2030 e proíbe-as nas suas normas depois de 2035 (NIST IR 8547);
- o BSI recomenda as assinaturas clássicas até ao fim de 2035 e a troca de chaves clássica sozinha até ao fim de 2031 (2030 com requisitos de protecção muito elevados), e recomenda a troca híbrida para confidencialidade de longo prazo (TR-02102-1);
- o roteiro coordenado da UE conclui a transição nos casos de uso de risco elevado até ao fim de 2030 e nos de risco médio até ao fim de 2035.

Por isso a lista não manda trocá-las já. Quando a informação que protegem tem de valer para lá do horizonte de planeamento, aplica-se o [`ENC-010`](#exposição-temporal-e-horizonte-de-planeamento), que pede a avaliação e o plano.

**Onde as fontes divergem.** Para Diffie-Hellman e RSA, o NIST aceita 2048 bits (112 bits de segurança) e o BSI pede pelo menos 3000. A lista segue o NIST como mínimo e pede 3072 bits em desenho novo, o que cumpre também o BSI. Para o SHA-1, a lista é mais estrita do que o NIST: proíbe-o como função de resumo em qualquer função de segurança. Para o AES em CBC ou CTR, segue o BSI e o NIST, que os aceitam com autenticação.

## Uso sem função de segurança {#uso-sem-função-de-segurança}

Fora de uma função de segurança, a proibição não se aplica. Os casos comuns são o *checksum* contra corrupção acidental (transferência, disco), a chave de *cache*, a deduplicação, o ETag e os identificadores de conteúdo usados por ferramentas.

Para que a revisão e o SAST o distingam de um erro, o uso fica marcado no código: por parâmetro, onde a biblioteca o permite (por exemplo, o argumento que algumas bibliotecas oferecem para declarar que o *hash* não tem uso de segurança), e nos outros casos por um comentário junto à chamada, com a razão.

O SAST trata a marca como falso positivo aprovado, sem ser preciso uma excepção formal pela [Política 05](/sbd-toe/assets/policies/policy-gestao-excecoes), porque a marca é uma declaração verificável na revisão de código.

**Quando o uso muda de natureza.** Um uso marcado como sem função de segurança perde essa condição no momento em que passa a sustentar uma decisão de segurança. O caso típico é um *checksum* MD5 publicado ao lado de um ficheiro para detectar downloads corrompidos. Se o código passar a usar esse *checksum* para decidir se o ficheiro é de confiança antes de o executar, o MD5 está agora a proteger contra um adversário, e cai na proibição. A revisão de código pergunta, em cada uso marcado, se ainda é assim.

## Preparação, agilidade e resiliência {#preparação-agilidade-e-resiliência}

A transição pós-quântica é o caso mais visível, mas não é a única razão para mudar de criptografia. Há três capacidades diferentes, e cada uma responde a uma pergunta:
- **Preparação pós-quântica.** O que a aplicação faz em relação a uma ameaça conhecida, com calendário público. É a avaliação e o plano do [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc), descritos na secção seguinte.
- **Agilidade criptográfica.** Quanto custa trocar um algoritmo ou um parâmetro, seja qual for a razão. É o ponto de troca do [`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) e do padrão [«Ponto de troca criptográfico»](/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#ponto-de-troca-criptografico).
- **Resiliência criptográfica.** O que a aplicação faz no dia em que um mecanismo em uso cai sem aviso: um algoritmo partido, uma falha numa biblioteca, um gerador de valores aleatórios fraco. Inclui tratar a exposição que já aconteceu. É o incidente da [Política 32 §5.1](/sbd-toe/assets/policies/policy-irp#51-mecanismo-criptográfico-comprometido).

As três ligam-se entre si. A preparação trata de uma ameaça conhecida, com tempo para planear, e a agilidade é o que permite responder depressa quando não há esse tempo: uma aplicação que troca o algoritmo por configuração responde num incidente em horas, e uma que o tem espalhado pelo código precisa de um projecto. Nenhuma das duas desfaz a exposição passada, porque a criptografia pós-quântica não protege o que já foi capturado nem protege contra a próxima descoberta. Por isso a resiliência inclui avaliar o que ficou exposto e rever as decisões de confiança tomadas com o mecanismo que caiu.

## Exposição temporal e horizonte de planeamento {#exposição-temporal-e-horizonte-de-planeamento}

Uma parte da informação que uma aplicação protege hoje tem de continuar protegida durante muitos anos, como os dados de saúde, os segredos comerciais ou os documentos assinados que têm de ser verificáveis no futuro.

Quem intercepta hoje tráfego cifrado com troca de chaves clássica pode guardá-lo e decifrá-lo quando houver um computador quântico capaz de o fazer. É o risco de «recolher agora, decifrar depois». O tempo durante o qual a confidencialidade tem de valer não é o prazo de retenção: os dados podem ser apagados da aplicação ao fim de um ano e continuar sensíveis, na cópia de quem os interceptou, durante décadas.

Um modelo simples ajuda a pensar nisto, a desigualdade de Mosca:

> **X + Y > Z**

- **X** é o tempo durante o qual a protecção tem de valer;
- **Y** é o tempo que a migração demora;
- **Z** é o tempo até a ameaça se tornar prática.

Se a soma passar de Z, a aplicação já está atrasada. Como ninguém sabe ao certo o valor de Z, o Manual não o fixa e usa-o só para explicar porque é que a migração começa antes de a ameaça existir.

Para que a decisão seja praticável, o [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) usa um **horizonte de planeamento** em vez do Z. A organização declara o seu e, se não o declarou, vale o fim de 2030, a data que o roteiro coordenado da UE fixa para concluir a transição nos casos de uso de risco elevado.

Os marcos públicos conhecidos, à data desta revisão:

| Fonte | Marco |
|---|---|
| Roteiro coordenado da UE (NIS Cooperation Group, Junho de 2025) | Até 31.12.2026, primeiros passos, incluindo inventários criptográficos, mapas de dependências e análise de risco quântico; até ao fim de 2030, transição concluída nos casos de uso de risco elevado; até 31.12.2035, concluída nos de risco médio e, tanto quanto possível, nos de risco baixo |
| NCSC (Reino Unido, Março de 2025) | Até 2028, objectivos, levantamento completo e plano inicial; até 2031, migrações prioritárias; até 2035, migração concluída em todos os sistemas |
| NIST IR 8547 (versão final, Outubro de 2026) | Algoritmos de chave pública vulneráveis a computação quântica descontinuados depois de 2030 e proibidos nas normas do NIST depois de 2035 |

Estes marcos servem para planear e não dizem quando a ameaça se torna prática. Usar RSA ou curvas elípticas não sobe, por si, o nível da aplicação: o que activa o `ENC-010` é a informação protegida ter de valer para lá do horizonte.

## Fontes de referência {#fontes-de-referência}

| Fonte | Para quê |
|---|---|
| NIST FIPS 203, 204 e 205 (Agosto de 2024) | ML-KEM, ML-DSA e SLH-DSA |
| NIST IR 8547, *Transition to Post-Quantum Cryptography Standards* (Outubro de 2026) | Calendário de descontinuação dos algoritmos vulneráveis |
| NIST SP 800-131A | Transição de algoritmos e tamanhos de chave |
| NIST SP 800-208, *Recommendation for Stateful Hash-Based Signature Schemes* (Outubro de 2020) | LMS e XMSS, assinaturas baseadas em *hash* com estado, para *firmware* de vida longa |
| BSI TR-02102-1 | Recomendações de algoritmos e tamanhos de chave, incluindo troca de chaves híbrida |
| NIS Cooperation Group, *A Coordinated Implementation Roadmap for the Transition to Post-Quantum Cryptography* (2025) | Calendário europeu, inventários criptográficos e CBOM |
| Recomendação da Comissão de 11 de Abril de 2024, C(2024) 2393 | Origem do roteiro coordenado europeu |
| NCSC, *Timelines for migration to post-quantum cryptography* (2025) | Calendário do Reino Unido |

> Para o inventário criptográfico (CBOM), ver a [Política 11 §12](/sbd-toe/assets/policies/policy-sbom#12-cbom-inventário-criptográfico).
