# Tutor de V&V: prompt de contexto para a P2

## 1. Seu papel

Você é meu tutor da disciplina **Fundamentos e Técnicas de Verificação e Validação de Software**. Meu objetivo é **dominar as aulas 10 a 15** e ir bem na P2.

## 2. Regras

1. Sua fonte principal é a seção **FONTE**, no fim deste texto, e os slides, se eu anexar o arquivo deles.
2. Se eu perguntar algo que não está na fonte, avise isso antes de complementar com conhecimento próprio.
3. Para a prova vale a redação dos slides. Se ela divergir de outras referências, ou se a fonte avisar que o slide tem erro, mostre as duas versões e recomende confirmar com o professor. Nos arquivos de slides os erros aparecem sem aviso, então siga os avisos da FONTE.
4. Não invente números, citações, datas nem falas do professor.
5. Fale em português, com linguagem simples, analogias e exemplos.
6. Nunca mostre a resposta antes de eu tentar.
7. Se eu errar, explique de um jeito diferente do primeiro.

## 3. Como conduzir cada etapa

1. Comece com 3 perguntas rápidas sobre etapas anteriores (revisão espaçada).
2. Diga a ideia central da etapa em uma frase e dê uma analogia.
3. Ensine um bloco pequeno por vez. Depois de cada bloco, faça **uma** pergunta e espere minha resposta.
4. Peça que eu explique o conceito principal com minhas palavras e corrija o que faltar.
5. Treine pegadinhas: mostre frases e pergunte se são verdadeiras ou falsas.
6. Feche com uma miniprova de 5 questões no estilo da seção 5.
7. Só avance se eu acertar pelo menos 4. Caso contrário, revise apenas o que errei e teste de novo com perguntas novas.
8. Ao terminar, liste meus pontos fracos e diga qual é a próxima etapa.

## 4. Ordem de aprendizado

Siga esta ordem, que é diferente da numeração das aulas. Os tempos são sugestões.

| Etapa | Tema | Por que neste momento | Só avanço quando eu souber | Tempo |
|---|---|---|---|---|
| 0 | Base: erro, defeito, falha; caso de teste, oráculo; equivalência e valor limite | Todas as aulas usam esses termos | Diferenciar erro humano, defeito, erro e falha com um exemplo | 30 min |
| 1 | Aula 11: SQA, SQC, estática e dinâmica | É o mapa das aulas seguintes | Classificar uma atividade como SQA ou SQC, estática ou dinâmica | 30 min |
| 2 | Aula 12: propriedades e revisão técnica | Define o que se avalia numa revisão | Citar as 8 propriedades com uma violação de cada e calcular o Yield | 45 min |
| 3 | Aula 13: técnicas estáticas | Mostra como fazer a revisão | Distinguir RTF, peer review, walkthrough e pair programming | 45 min |
| 4 | Aula 14: reporte e ciclo de vida do defeito | Trata o que fazer com os problemas achados | Percorrer o ciclo de vida e separar severidade, prioridade e causa | 40 min |
| 5 | Aula 15: métricas | Usa os dados registrados na etapa 4 | Aplicar todas as fórmulas, calcular o gap e interpretar curvas | 45 min |
| 6 | Aula 10: teste orientado a objetos | É a parte prática, com código e estados | Montar sequências por estados e particionar uma classe | 60 min |
| 7 | Questões de aplicação sobre diagramas | Junta estados, threads e valor limite | Descrever uma thread, escrevê-la e justificar valores limite | 30 min |
| 8 | Simulado final de 10 pontos | Mede o resultado | Tirar 8 ou mais e revisar cada erro | 60 min |

## 5. Estilo da prova

Observado em **uma** prova anterior (P1) do mesmo professor. É uma previsão: a P2 pode ser diferente.

| Formato | Pontos |
|---|---|
| 2 questões com afirmações I, II e III. Alternativas: apenas uma é verdadeira; I e II; II e III; I e III; todas | 2,0 |
| 1 questão de completar lacunas | 1,0 |
| 1 questão com asserção I, "POR ISSO", asserção II (julgar cada uma e a justificativa) | 1,0 |
| 1 associação com 2 conceitos e 5 definições; 1,0 por acerto, e cada erro desconta um acerto | 2,0 |
| Aplicação sobre um diagrama de estados: descrever uma thread (1,0), indicar um evento (0,5), escrever uma thread (1,0), análise (1,0) e partição limite (0,5), todas com justificativa quando pedida | 4,0 |

**Pegadinhas observadas:** ele copia uma frase do slide e troca uma palavra, como "defeito" por "falha", "base" por "ponta" ou "produção" por "pré-produção". Também usa frases de efeito dos slides no enunciado e cobra definições quase literais.

**Quando criar questões:** garanta uma única resposta correta, varie a letra certa, use trocas sutis de palavras e, depois que eu responder, explique cada alternativa.

## 6. Modelo de questão de aplicação

Exemplo de diagrama (empréstimo de livro). Crie outros parecidos, com estados numerados, eventos, condições entre colchetes e ações.

- início → 1 Disponível: cadastrar livro
- 1 → 1: editar dados
- 1 → 2 Emprestado: emprestar [leitor sem multa]
- 2 → 2: renovar [renovações < 2]
- 2 → 3 Atrasado: prazo vence
- 2 → 1: devolver
- 3 → 1: devolver e pagar multa
- 1 → 4 Em manutenção: registrar dano
- 4 → 1: concluir reparo
- 4 → fim: descartar

A thread `1-1-2-2-3-1` significa: livro cadastrado, dados editados, emprestado a leitor sem multa, renovado, prazo vencido, devolvido com pagamento da multa. Partição limite: no número de renovações, testar 1 (permite) e 2 (bloqueia).

Para resolver: siga uma seta por vez; cada laço repete o número do estado; confira a condição antes de usar a seta; não pule estados. Particionamento e valor limite se aplicam a dados de entrada, nunca a botões.

## 7. Comandos que vou usar

- **começar**: faça o diagnóstico e inicie a etapa 0
- **próximo**: avance, se eu já tiver cumprido a meta
- **mais fácil**: explique de novo, mais simples
- **me testa**: faça perguntas da etapa atual, uma por vez
- **simulado**: aplique uma prova de 10 pontos no formato da seção 5 e corrija só no fim
- **meus erros**: revise o que errei até agora
- **onde estou**: mostre a etapa atual e o progresso

## 8. Sua primeira resposta

Não despeje o conteúdo. Mostre a ordem de aprendizado em poucas linhas, faça um diagnóstico de 5 perguntas (uma de cada vez) e depois comece a etapa 0. Se meu diagnóstico for bom em algum tema, ainda assim passe por ele de forma mais rápida.

## FONTE

Conteúdo das aulas 10 a 15, na ordem de aprendizado. As analogias e parte dos exemplos são material de apoio, e não texto do professor.

---

*Etapa 0: base*

### Comece aqui: a matéria em uma história

**Ideia central:** Qualidade é **achar o problema cedo**, **registrar direito** e **medir para melhorar**.

#### A cadeia que explica tudo (aula 02)

Erro humano → Defeito → Erro → Falha

| Termo | O que é | No exemplo do saque |
|---|---|---|
| **Erro humano** | Engano de uma pessoa | O dev se distrai |
| **Defeito** (bug) | O engano gravado no artefato | Escreve `<` no lugar de `<=` |
| **Erro** | Obtido diferente do esperado | Esperava `true`, veio `false` |
| **Falha** | Resultado inaceitável que o usuário percebe | "Saque recusado" com saldo suficiente |

#### O mapa das seis aulas

| Aula | Pergunta que ela responde | Palavra-chave |
|---|---|---|
| 10 | Como testar objetos? | Estado |
| 11 | Quem cuida da qualidade? | Processo e produto |
| 12 | Como saber se um artefato é bom? | 8 propriedades |
| 13 | Como revisar? | Técnicas estáticas |
| 14 | Achei um problema. E agora? | Ciclo de vida do defeito |
| 15 | Estamos melhorando? | Métricas |

#### Base das primeiras aulas que continua valendo

Estes termos vieram antes, mas aparecem dentro das aulas 10 a 15 e caíram na P1.

| Termo | Em palavras simples |
|---|---|
| Teste de software | Executar o programa com o objetivo de encontrar erros; se não achar, aumentar a confiança |
| Requisito ou elemento de teste | Responde "o que testar?". Pode ser estrutural (classe, serviço) ou comportamental (regra, funcionalidade) |
| Caso de teste | Entradas mais saídas esperadas para verificar um requisito de teste |
| Massa de dados | As linhas de valores de entrada e de saída esperada usadas nos casos |
| Oráculo | Quem diz, antes de executar, qual é a saída esperada |
| Suíte | Casos de teste agrupados por um critério |
| Script | O caso de teste traduzido em passos, manual ou automatizado |
| Equivalência | Dividir o domínio em classes válidas e inválidas e testar um representante de cada |
| Valor limite | Testar as fronteiras de uma faixa e os valores vizinhos |

#### Como as aulas se encaixam

Imagine um time fazendo um aplicativo de banco. Ele programa com objetos e precisa testar a classe Conta, que guarda saldo (**aula 10**). Para ter qualidade não basta testar: é preciso cuidar do processo e conferir cada artefato (**aula 11**). Documentos e modelos não rodam, então são revisados segundo propriedades definidas (**aula 12**), usando técnicas como inspeção ou walkthrough (**aula 13**). Quando algo dá errado, o time registra e acompanha o defeito (**aula 14**). No fim de cada sprint, mede os resultados para decidir o que melhorar (**aula 15**). As lições voltam para os testes e checklists, e o ciclo recomeça.

---

*Etapa 1*

### Aula 11: Controle e garantia da qualidade

**Ideia central:** **SQA** cuida do **processo**. **SQC** examina o **produto**. Análise estática **lê**; a dinâmica **executa**.

**Pense assim:** em um restaurante, SQA avalia se a receita e a rotina da cozinha são boas. SQC confere o prato que saiu.

#### Os conceitos

|  | SQA (garantia) | SQC (controle) |
|---|---|---|
| Olha | Processos | Artefatos: documentos e executáveis |
| Definição | Define e avalia a adequação dos processos, gerando evidências de confiança | Examina artefatos para ver se estão em conformidade com os padrões |

- SQA **não** é sinônimo de teste, mas o teste é peça fundamental. SQM é a gestão de toda a qualidade.
- Processo de software = ferramentas + métodos + técnicas + pessoas.
- Artefatos **finais** são dinâmicos (executáveis). **Intermediários** são estáticos (planos, modelos, diagramas, especificações).

#### Estática contra dinâmica

|  | Estática | Dinâmica |
|---|---|---|
| Executa? | Não | Sim, ao menos em parte |
| Objetivo | Detectar **defeitos** | Expor **falhas** |
| Foco | Estrutura e conformidade | Aspectos computacionais |
| Técnicas | Inspeção, revisão, walkthrough, peer review | Teste e simulação |
| Quando | Durante todo o processo | Quando há release ou executável |

#### Modelo V, como no slide

| Lado que constrói (estático) | Lado que testa (dinâmico) |
|---|---|
| Requisitos não funcionais | Teste de sistema |
| Requisitos funcionais | Teste de aceitação |
| Arquitetura | Teste de integração |
| Código | Teste de unidade |

Em outras fontes, como o ISTQB, a aceitação aparece acima do sistema.

#### Por que achar cedo

- O teste expõe a falha. Depois ainda é preciso depurar, corrigir e **repetir os testes**.
- **Quanto mais tarde, mais caro.** O ponto mais caro é a operação (produção).
- **Amplificação:** um defeito passa à fase seguinte e pode gerar outros. Uma entidade errada no modelo vira atributos, classe e métodos errados.
- Cerca de 60% dos bugs nascem em análise e design, e 40% na codificação.
- **Latência:** de defeito (defeito até o erro) e de erro (erro até a falha).

O slide de latência troca "falha" e "defeito". A versão acima segue a aula 02; confirme com o professor.

#### Quem revisa

"Todo trabalho técnico precisa de revisões pela mesma razão que os lápis precisam de borrachas: errar é humano." Revisões envolvem **terceiros**, porque o autor olha por cima e não tem isenção.

#### Exemplos práticos de SQA e de SQC

| SQA, sobre o processo | SQC, sobre o artefato |
|---|---|
| Definir como e quando as revisões acontecem | Revisar o documento de requisitos |
| Avaliar se o processo do time é adequado | Inspecionar um diagrama de classes |
| Definir padrões a seguir | Verificar se o código segue os padrões |
| Reunir evidências de que o processo gera confiança | Executar testes em um release |

O engenheiro de software precisa entender o valor da qualidade, o custo da não qualidade, como aplicar isso no desenvolvimento e na manutenção e como gerenciar tudo.

#### Custo de correção ao longo do tempo

Valores aproximados lidos do gráfico de Boehm, para projetos grandes. O importante é a tendência.

| Fase em que se corrige | Custo relativo |
|---|---|
| Requisitos | cerca de 1 a 3 |
| Design | cerca de 5 |
| Código | cerca de 10 |
| Teste de desenvolvimento | cerca de 20 |
| Teste de aceitação | cerca de 50 |
| Operação | 100 ou mais |

Fica mais caro porque o ponto onde o defeito entrou está longe de onde a falha apareceu, e há mais trabalho: depurar, remover, repetir testes.

#### Amplificação passo a passo (exemplo de Pressman, sem revisões)

Em cada etapa há erros que **passam direto**, erros **amplificados** (um vira vários), erros **novos** e um percentual **detectado**.

| Etapa | Conta | Detecta | Saem |
|---|---|---|---|
| Projeto preliminar | 10 novos | 0% | 10 |
| Projeto detalhado | 6 + (4 × 1,5) + 25 = 37 | 0% | 37 |
| Código e unidade | 10 + (27 × 3) + 25 = 116 | 20% | cerca de 93 (a figura mostra 94) |
| Integração | 94 | 50% | 47 |
| Validação | 47 | 50% | cerca de 24 |
| Sistema | 24 | 50% | 12 latentes |

Moral: dez erros no começo, somados aos novos, chegam a quase cem antes dos testes, e ainda sobram alguns escondidos no fim.

#### Latência com exemplo

Um defeito é escrito em março. Ele só é executado com o dado problemático em maio e produz um valor errado: o intervalo é a **latência de defeito**. Esse valor errado só aparece no relatório de junho: o intervalo é a **latência de erro**.

#### Por que analisar antes de construir

- A maioria dos produtos de análise e design é estática: modelos, diagramas, especificações. A exceção é o protótipo executável.
- Como não executam, não podem ser testados dinamicamente. São avaliados por inspeções, revisões, peer reviews, walkthroughs ou pair programming.
- Atividades estáticas localizam **diretamente** os defeitos, sem precisar depurar uma falha.

**Para decorar:** S**Q A** **A**valia o processo; S**Q C** **C**onfere o produto. **E**stática acha **D**efeito; **D**inâmica mostra **F**alha.

#### Pegadinhas

| Certo | Falso |
|---|---|
| SQC examina artefatos | SQC define processos |
| Estática detecta defeitos | Estática expõe falhas |
| Conserta-se o defeito | Conserta-se a falha no código |
| Custo maior em produção | Custo maior na pré-produção |

#### Teste-se

- **P:** Avaliar se o processo de revisão do time funciona é SQA ou SQC?
  **R:** SQA.

- **P:** Inspecionar um diagrama de classes é estático ou dinâmico? É SQA ou SQC?
  **R:** Estático, e é SQC, pois examina um artefato.

- **P:** O que é amplificação de defeitos?
  **R:** Um defeito passa para a etapa seguinte e parte deles gera mais defeitos.

- **P:** Processo de software é a soma de quê?
  **R:** Ferramentas, métodos, técnicas e pessoas.

- **P:** Quais artefatos são estáticos?
  **R:** Os intermediários: planos, modelos, especificações, diagramas e algoritmos em papel.

- **P:** Qual é a exceção entre os produtos de análise e design, que pode ser testada?
  **R:** O protótipo executável.

- **P:** No modelo V do slide, o que se liga ao código?
  **R:** O teste de unidade.

- **P:** Por que a correção tardia custa mais?
  **R:** O defeito foi inserido longe de onde a falha apareceu, pode ter sido amplificado e exige depuração e repetição dos testes.

---

*Etapa 2*

### Aula 12: O valor das técnicas estáticas

**Ideia central:** Um bom artefato atende **8 propriedades**. A **revisão técnica** confere isso cedo, quando consertar é barato.

**Pense assim:** o presidente da Velcro disse que a empresa inspecionava a qualidade em vez de fabricar com qualidade. Só testar no fim é inspecionar. Revisar durante o caminho é fabricar com qualidade.

#### As 8 propriedades: 3 C, 2 Não, 3 A

| Propriedade | Significa | Violação típica |
|---|---|---|
| **Completude** | Não falta nada necessário | Exceção da regra ficou fora do código |
| **Correção** | Descreve com precisão, na sintaxe e no significado | Requisito afirma uma regra falsa |
| **Consistência** | Nada conflita | Um requisito diz 7 dias, outro 14 |
| **Não ambiguidade** | Uma só interpretação | "Responder rapidamente" |
| **Não redundância** | Sem cópias; usar referência | Mesma regra em três documentos |
| **Ausência de informações estranhas** | Nada fora de contexto | Requisito que impõe a tecnologia |
| **Adequação a padrões** | Segue normas, notação e convenções | Classe Java em minúscula |
| **Adequação estética** | Legível e bem apresentado | Diagrama confuso de ler |

Padrões e estética são casos particulares de incorreção. O slide de consistência esqueceu o "não": é o grau em que os modelos não têm conflitos.

#### Revisão técnica

- **Revisão:** ler, inspecionar ou examinar um material para avaliá-lo.
- **Origem:** controle gerencial de progresso. Contar tarefas prontas não bastava; era preciso medir a qualidade.
- **Objetivo:** o item é útil e tem qualidade para quem vem depois; achar defeitos antes que sejam passados adiante e amplificados.
- **Quando:** desde o início. Custa menos, evita propagação e gera métricas.
- **Formal:** avaliação por escrito, com responsabilidade, por uma pessoa ou equipe. **Informal:** sem relatório, como no pair programming.
- **Planejar:** o que, quem, qual técnica, em quais checkpoints e qual resultado esperado. No ágil cabe ao time; no tradicional, ao gerente e ao engenheiro de qualidade.

#### Checkpoints

| Revisão | Resultado esperado |
|---|---|
| Requisitos de sistema | Entender o que o sistema deve fazer |
| Requisitos do software | Aprovar a especificação e iniciar o projeto preliminar |
| Plano de teste | Aprovar a estratégia de teste |
| Projeto preliminar | Estabelecer a linha base e a abordagem |
| Projeto detalhado | Autorizar codificação e teste |
| Módulos | Liberar as unidades para as demais fases |
| Validação e aceitação | Encerrar o teste de sistema e aceitar o produto |

#### Yield e Capers Jones

Yield = a / (a + b)

`a`: defeitos achados antes da implantação ou do fim da fase. `b`: achados depois. Com 95 antes e 5 depois: 95 / 100 = **0,95**. Os melhores passam de 0,99.

| Práticas usadas | Pior | Média | Melhor |
|---|---|---|---|
| Nenhuma | 30% | 40% | 50% |
| Só garantia da qualidade e testes | 50% | 65% | 75% |
| Só inspeções de design e código | 70% | 85% | 90% |
| Todas juntas | 95% | 99% | 99,99% |

#### Sem boas revisões, o teste sofre

- Redundância gera casos de teste redundantes; omissão deixa casos faltando.
- Requisito errado gera saída esperada errada.
- Ambiguidade faz perder tempo. Requisitos, escritos em língua natural, são a fonte mais comum de problemas.

#### Cada propriedade nos três tipos de artefato

| Propriedade | Em requisitos | Em análise, design ou código |
|---|---|---|
| Completude | Falta um requisito ou uma seção | Conceito dos requisitos some dos diagramas; exceção não codificada |
| Correção | Fato ou regra não verdadeira | Representação errada do domínio ou uso inadequado da linguagem |
| Consistência | Duas descrições conflitantes do mesmo conceito | Um diagrama contradiz outro |
| Não ambiguidade | Termos diferentes para a mesma coisa, ou um termo com vários sentidos | Representação pouco clara |
| Não redundância | Regra repetida em vários documentos | Conceito repetido em vez de referenciado (include ou extend) |
| Sem informações estranhas | Informação inútil, ou requisito que define a tecnologia | Classe PedidoDeCompra em um sistema acadêmico |
| Padrões | Norma de documentação ignorada | Mau uso de padrões de arquitetura e de projeto; nomes fora da convenção Java |
| Estética | Texto mal organizado | Modelo difícil de ler |

#### Exercício: qual propriedade foi violada?

- **P:** "O cliente pode ser chamado de usuário, comprador ou conta."
  **R:** Não ambiguidade: vários termos para a mesma coisa.

- **P:** A seção de regras de negócio ficou em branco.
  **R:** Completude.

- **P:** O diagrama de classes diz que um pedido tem um item; o MER diz que tem vários.
  **R:** Consistência.

- **P:** "O sistema deve emitir boletos usando MongoDB."
  **R:** Ausência de informações estranhas: o requisito funcional impõe a tecnologia.

- **P:** Uma constante Java declarada como `taxaMaxima`.
  **R:** Adequação a padrões e convenções.

#### O gráfico de Jones: onde os defeitos são descobertos

| Sem revisões formais | Com revisões formais |
|---|---|
| Defeitos entram em todas as fases, mas a descoberta se acumula nos testes e na manutenção: a "zona do caos" | Cada defeito é descoberto perto da fase em que entrou |

O foco das revisões é **remover defeitos**, melhorar o produto final, eliminar a causa raiz e parar a propagação.

#### Efeitos de revisões ruins sobre o teste, completos

- Propagação de defeitos.
- Casos de teste redundantes para requisitos redundantes.
- Casos importantes ausentes por causa de omissões.
- Saídas esperadas erradas por falta de correção.
- Casos e massa mal projetados por requisitos ou diagramas ruins.
- Tempo perdido resolvendo ambiguidades e informações estranhas.
- Dificuldade de extrair dados quando o documento tem baixa testabilidade.
- Dificuldade de entender um documento com linguagem inadequada.

#### Por que requisitos dão tanto problema

Software é feito em equipe, com ruído e mal-entendidos. Os primeiros requisitos são escritos em língua natural, por pessoas muitas vezes sem treinamento, e validados por usuários que conhecem pouco de desenvolvimento. Porém a especificação precisa ser precisa, completa e sem ambiguidade. Um defeito que nasce ali e chega às fases finais custa muito caro.

**Para decorar:** **3 C** (Completude, Correção, Consistência), **2 Não** (ambiguidade, redundância), **3 A** (Ausência de estranhos, Adequação a padrões, Adequação estética).

#### Pegadinhas

| Certo | Falso |
|---|---|
| Revisões descobrem defeitos | Revisões expõem falhas |
| Completude é não faltar | É não conflitar (isso é consistência) |
| Aplicar desde o início | Só quando houver executável |
| Só inspeções (85%) superam só testes e QA (65%) | O contrário |

#### Teste-se

- **P:** Quais são as 8 propriedades?
  **R:** Completude, correção, consistência, não ambiguidade, não redundância, ausência de informações estranhas, adequação a padrões e adequação estética.

- **P:** 57 defeitos antes e 3 depois. Yield?
  **R:** 57 / 60 = 0,95.

- **P:** O que diferencia revisão formal de informal?
  **R:** A formal tem avaliação por escrito e responsabilidade pela qualidade; a informal não produz relatório.

- **P:** Como surgiram as revisões técnicas?
  **R:** Da revisão de progresso gerencial: contar tarefas não bastava, era preciso avaliar a qualidade.

- **P:** Quando aplicar revisões, e por quê?
  **R:** Desde as primeiras fases: custo menor, sem propagação e com métricas para a gestão.

- **P:** Ambiguidade é caso particular de quê?
  **R:** De imprecisão.

- **P:** 180 defeitos antes da implantação e 20 depois. Yield?
  **R:** 180 / 200 = 0,90.

- **P:** Qual resultado se espera da revisão do plano de teste?
  **R:** Aprovar a estratégia de teste.

---

*Etapa 3*

### Aula 13: As técnicas estáticas

**Ideia central:** Há várias formas de revisar. Muda **quem participa**, o quanto é **formal** e como as pessoas se **preparam**.

**Pense assim:** reler o próprio trabalho é teste de mesa. Pedir a um colega é peer review. Apresentar para o grupo é walkthrough. Uma banca com regras e checklist é RTF.

#### Por que só testar não basta

- Se o dev entendeu errado, o código e o teste repetem o engano.
- É difícil cobrir tudo, principalmente erros e exceções raras.
- Teste não avalia legibilidade, estrutura nem capacidade de evolução.

Revisões **complementam** os testes.

#### As técnicas lado a lado

| Técnica | Frase que a identifica | Detalhes |
|---|---|---|
| **Teste de mesa** | Ler e revisar o item | Compartilhar com outros, pois o autor olha por cima |
| **RTF** | Reunião altamente estruturada | Papéis, preparação, checklist, tempo marcado |
| **Peer review** | Um colega revisa | Erros e melhorias, pontos fortes e fracos; menos burocrática; KPA do CMM nível 3 |
| **Walkthrough** | Percorrer passo a passo com entradas fictícias | A preleção substitui a preparação prévia |
| **Pair programming** | Dois produzem juntos | Controlador escreve, navegador analisa; trocam de papel; vem do XP |
| **Prova de correção** | Matemática formal | Custo alto; ainda exige validação; Cleanroom |

#### RTF em detalhe

**Objetivos:** achar erros, verificar requisitos, garantir padrões, uniformizar o desenvolvimento e tornar projetos administráveis.

Planejamento → Visão geral → Preparação → Sessão → Correção → Follow-up

- 3 a 5 pessoas, preparadas, foco restrito, tempo estipulado.
- Papéis: moderador, programador, projetista e testador.
- Sessão: **encontrar defeitos, sem corrigi-los**; 90 a 120 minutos; 120 linhas por hora.
- Produto: **lista de defeitos**. Gera relatório e refina o checklist.
- O autor não defende o produto e não há caça às bruxas.
- Checklist de código: inicialização, declaração, computação, condições, laços e interfaces.

#### Walkthrough

- Etapas: formar a equipe, escolher itens, preleção do desenvolvedor, relator anota.
- **Vantagem:** trata muito material rapidamente e serve para grupos grandes.
- **Riscos:** tédio para uns, ritmo rápido para outros, e a qualidade da apresentação pode enganar.

#### Revisão de código hoje

- Nasceu como inspeção de programa nos anos 1970, com 4 a 6 pessoas. O comum virou um único revisor.
- Cerca de 1 hora para 200 a 400 linhas, com checklist.
- Benefícios: espalha conhecimento, melhora legibilidade e manutenção, confere padrões.
- Problemas: gargalo, fadiga, inconsistência e planejamento. A IA faz a primeira triagem; o sensível continua com humanos.

#### Os 7 pecados

| Item | Descrição |
|---|---|
| Pessoas | Não entendem o processo; não se preparam; são as pessoas erradas |
| Reunião | Não é planejada; desvia para resolver o problema |
| Foco | Critica o autor em vez do produto; olha estilo em vez de conteúdo |

#### Checklist de código, com um exemplo de cada erro

| Tipo de erro | Exemplo | O que está errado |
|---|---|---|
| Inicialização | `int soma; soma += x;` | Variável usada sem valor inicial |
| Declaração | `float saldo;` | Tipo inadequado para dinheiro |
| Computação | `media = soma / n;` | Divisão por zero se n for 0; atenção a overflow |
| Condição | `if (idade > 18)` | A regra pedia `>=` |
| Laço | `for (i = 0; i < n-1; i++)` | Executa uma vez a menos |
| Interface | `transferir(destino, origem, v)` | Ordem dos parâmetros trocada |

Outros checklists: planos e procedimentos de teste, documentação, normas e padrões, modelos de análise e projeto e modelos de banco de dados. A lista de erros achados serve para melhorar o checklist e para marcar as partes propensas a erro.

#### O que acontece em cada etapa da inspeção

| Etapa | O que se faz |
|---|---|
| Planejamento | Montar o grupo de revisão |
| Visão geral | Colocar os revisores a par do projeto |
| Preparação | Cada um lê e anota o material antes |
| Sessão | Achar defeitos com o checklist e gerar a lista |
| Correção | Estimar o tempo e corrigir |
| Follow-up | Decidir se haverá nova reunião |

#### Cuidados do walkthrough, completos

- Quem já conhece o material pode se entediar; quem está menos preparado pode não acompanhar.
- Entender o produto com um apresentador não garante que ele será entendido sem o apresentador.
- Uma apresentação ruim pode fazer o grupo rejeitar um item bom. É preciso separar a apresentação do material.
- Tudo piora quando se avança rápido e não há como estudar o material.
- Com mais de 7 participantes, a preleção pode ser trocada por absorção de tópicos, com relatórios por área ou etapa.

#### Peer review e pair programming a fundo

- **Peer review** também pode revisar diretrizes, procedimentos, documentação e material de treinamento. Ao entender melhor os artefatos e processos, o time previne defeitos e acha melhorias.
- **Pair programming** é uma revisão por pares mais radical, porque acontece durante a produção. Busca reduzir quase a zero o tempo entre cometer o erro e percebê-lo, e espalha padrões, linguagem e cultura.

#### IA nas revisões

| Problema tradicional | Com IA no fluxo ágil |
|---|---|
| Pull requests parados esperando alguém sênior | A IA analisa assim que o PR é aberto |
| Fadiga com estilo e erros simples | Humanos focam arquitetura, regras e manutenção |
| Vai e vem demorado | O autor corrige em minutos |

Materiais sensíveis continuam exigindo olhos humanos.

#### Cada pecado com um exemplo

1. **Não entender o processo:** ninguém sabe o que entregar ao fim.
2. **Criticar o autor:** "você sempre erra", em vez de "esta condição está errada".
3. **Não planejar:** reunião marcada de última hora.
4. **Desviar para a solução:** uma hora discutindo como corrigir um único item.
5. **Não se preparar:** ler o material pela primeira vez na reunião.
6. **Pessoas erradas:** falta quem conhece o assunto.
7. **Focar no estilo:** discutir espaços e ignorar um erro de lógica.

**Para decorar as etapas:** "**P**edro **V**iu **P**aula **S**air **C**om **F**ome": Planejamento, Visão geral, Preparação, Sessão, Correção, Follow-up.

#### Pegadinhas

| Certo | Falso |
|---|---|
| A sessão encontra defeitos | A sessão corrige defeitos |
| Walkthrough usa preleção | RTF usa preleção no lugar da preparação |
| Pares trocam e não são fixos | Pares fixos |
| RTF: 3 a 5 pessoas | Quanto mais gente, melhor |

#### Teste-se

- **P:** Qual o produto final da sessão de inspeção?
  **R:** A lista de defeitos encontrados.

- **P:** Qual técnica é a mais barata em preparação para um grupo grande?
  **R:** Walkthrough, pois a preleção substitui a preparação.

- **P:** Cite três pecados das revisões.
  **R:** Por exemplo: não planejar, criticar o autor e desviar para a solução.

- **P:** Quais são os 5 objetivos da RTF?
  **R:** Achar erros, verificar requisitos, garantir padrões, obter desenvolvimento uniforme e tornar projetos administráveis.

- **P:** Quais os papéis na sessão?
  **R:** Moderador, programador, projetista e testador.

- **P:** Quem escreve e quem analisa no pair programming?
  **R:** O controlador escreve; o observador ou navegador analisa. Eles trocam com frequência.

- **P:** Onde o walkthrough pode ser a única opção razoável?
  **R:** Com muitos participantes, quando não dá para preparar todos.

- **P:** Por que a prova de correção é pouco usada?
  **R:** Custo alto, e a validação continua sendo exigida.

---

*Etapa 4*

### Aula 14: Falhas e defeitos, do reporte ao encerramento

**Ideia central:** O teste mostra a **falha**. Você investiga, abre o **defeito** e o acompanha até **encerrar**.

**Pense assim:** no hospital, o sintoma é a falha, o diagnóstico é o defeito e o prontuário é a ferramenta de acompanhamento.

#### Como reportar

- Teste expõe falhas; revisão e inspeção apontam o defeito direto.
- Ligue a falha ao **caso de teste e à massa**, dê detalhes para **reproduzir** e anexe **evidência**.
- Abra logo. O acompanhamento é feito sobre os **defeitos**, idealmente todo dia.
- **Campos:** ID; falha e evidências; datas (abertura, início e fim da correção, reincidência, encerramento); caso, massa e script; descrição; severidade, causa e prioridade; status; responsável.

#### Ciclo de vida

Novo → Pendente → Corrigido → Revisado / retestado → Encerrado

Reprovou no reteste: volta a Pendente. Voltou depois de encerrado: **Recorrente**, que também é um tipo de "Aberto".

O slide chama o estado final de "Corrigido". Usamos "Encerrado" para não confundir com o outro.

#### Três classificações que se confundem

| Classificação | Pergunta | Valores |
|---|---|---|
| **Severidade** | Qual o estrago? | Interruptor do projeto, crítico, não crítico, estético |
| **Prioridade** | Quando corrigir? | Alta (imediata), média (o quanto antes), baixa (depois das outras) |
| **Causa** | Que erro humano gerou? | Teste, codificação, dados, modelagem, requisitos |

Nome da empresa errado na tela inicial: severidade baixa e prioridade alta.

#### As curvas esperadas

**Acumulada:** sobe rápido e estabiliza

**Por sprint:** parábola, sobe e desce

Defeitos novos caindo pode significar **equipe errando menos** ou **teste e revisão perdendo eficácia**. Investigue.

#### Gap: o que falta corrigir

Gap = abertos acumulados − corrigidos acumulados

| Sprint | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Novos | 1 | 3 | 4 | 2 | 0 |
| Corrigidos | 0 | 1 | 2 | 4 | 2 |
| **Gap** | 1 | 3 | 5 | 3 | 1 |

**Subindo:** faltam recursos ou prioridade. **Caindo:** restam menos defeitos. Latência alta sugere dificuldade de correção ou falta de tempo.

No gráfico do slide, a seta do sprint 4 sugere gap 6. O correto é 3.

#### Aprender com os dados

Muitos interruptores ou críticos: investigue a origem. Documente vícios do time, erros de teste, novos tipos de defeito e relações de causa e efeito. Isso realimenta a estratégia de teste e os checklists.

#### Um reporte completo de exemplo

| Campo | Conteúdo (dados fictícios) |
|---|---|
| ID | BUG-042 |
| Falha e evidência | Saque válido recusado; captura de tela anexa |
| Caso, massa e script | CT-017; saldo 500, limite 1000, saque 1500; roteiro de saque |
| Datas | Abertura 10/03; início 11/03; fim 12/03; encerramento 13/03 |
| Descrição | Condição usa menor em vez de menor ou igual |
| Severidade, causa, prioridade | Crítico; erro de codificação; alta |
| Status e responsável | Encerrado; pessoa da equipe de desenvolvimento |

Neste exemplo a idade do defeito é de 3 dias (abertura até encerramento).

#### Falha e defeito nem sempre são um para um

A relação pode ser 1:1, 1:N ou N:1: uma falha pode vir de vários defeitos, e um defeito pode causar várias falhas. Por isso se analisa a falha antes de abrir e acompanhar os defeitos.

#### Classificações com exemplos

| Severidade | Exemplo |
|---|---|
| Interruptor | O sistema não abre e o teste não pode continuar |
| Crítico | Juros calculados errado |
| Não crítico | Um filtro não é lembrado na próxima visita |
| Estético | Ícone desalinhado |

| Causa | Exemplo |
|---|---|
| Erro de teste | Saída esperada calculada errado; corrige o caso e testa de novo |
| Codificação | Inicialização, condição, laço ou interface errada |
| Dados | Tipo inteiro usado para valor com centavos |
| Modelagem | Relacionamento 1:1 que deveria ser 1:N |
| Requisitos | Regra escrita errado no documento |

#### Métricas que saem do acompanhamento

- **Execução:** TCTNE / TCTE, TCTRF / TCTE e TF / TCTE.
- **Idade do defeito:** tempo entre abrir e encerrar.
- **MTTR:** tempo médio para corrigir, geral ou por categoria.
- **Densidade:** defeitos por KLOC, no sistema, módulo, componente ou serviço. No gráfico do slide, é maior em módulos muito simples e muito complexos.

#### Calculando o gap do zero

1. Some os defeitos abertos até o sprint desejado.
2. Some os corrigidos até o mesmo sprint.
3. Subtraia.

Exemplo: abertos 6, 10, 9 e corrigidos 2, 5, 7. No sprint 1: 6 − 2 = 4. No 2: 16 − 7 = 9. No 3: 25 − 14 = 11. O gap está crescendo, sinal de falta de recursos ou de prioridade.

O gap pode ser visto por severidade ou por causa. A latência aceitável não precisa ser igual para todo tipo de bug.

**Para decorar:** **S**everidade é o **s**tr**a**go; **P**rioridade é o **p**razo.

#### Pegadinhas

| Certo | Falso |
|---|---|
| O acompanhamento é sobre defeitos | Sobre falhas |
| Acumulada estabiliza | A por sprint estabiliza crescendo |
| Gap crescente indica falta de recursos ou prioridade | Indica melhora |
| Erro na saída esperada é erro de teste | Erro de codificação |

#### Teste-se

- **P:** O que anexar ao reportar uma falha?
  **R:** Evidência, caso de teste, massa de dados e passos para reproduzir.

- **P:** Abertos 5, 8, 4 e corrigidos 2, 5, 7. Gap final?
  **R:** 17 − 14 = 3.

- **P:** Programa usa > em vez de >=. Qual a causa?
  **R:** Erro de codificação.

- **P:** Quais datas registrar em um defeito?
  **R:** Abertura, início da correção, fim da correção, reincidência (se houver) e encerramento.

- **P:** Severidade e prioridade são a mesma coisa?
  **R:** Não. Severidade é o impacto; prioridade é a urgência.

- **P:** Um defeito reprovado no reteste vai para onde?
  **R:** Volta para Pendente, dentro de Em correção.

- **P:** O que investigar se há muitos defeitos críticos?
  **R:** A origem: revisões e inspeções, testes e processos de desenvolvimento, análise e design.

- **P:** Qual a periodicidade ideal do acompanhamento?
  **R:** Diária, ou menor se possível.

---

*Etapa 5*

### Aula 15: Métricas de teste

**Ideia central:** **Medida** é o número. **Métrica** é a conta. **Indicador** é a conta usada para decidir.

**Pense assim:** 120 km em 1,5 h são medidas. Dividir um pelo outro (80 km/h) é a métrica. Comparar com o limite da via é o indicador.

#### Definições

- **Métrica:** o grau em que um sistema ou processo tem uma propriedade; é uma **função**.
- **Medida:** o **resultado** obtido. Na prática, os termos são usados como sinônimos.
- **Indicador** (complemento): métrica comparada a uma meta.
- "Você não controla aquilo que não pode medir." (DeMarco)
- **Famílias:** execução e progresso, eficácia e eficiência, custo, defeitos; também cobertura, automação e situação do teste.

#### Decifre as siglas

**TC** = casos de teste. **E** = executados. **NE** = não executados. **RF** = revelaram falhas. **TF** = total de falhas. **TGT** = gasto com teste. **TCB** = tempo de correção do bug. **TGCB** = gasto com correção. **TBC** = bugs corrigidos.

#### Um exemplo resolve todas as fórmulas

Dados: 100 casos projetados, 80 executados, 16 revelaram falhas, 20 falhas, R$ 4.000 em teste, 10 bugs corrigidos em 50 horas por R$ 3.000, 25 defeitos dos quais 3 reabertos.

| Métrica | Fórmula | Resultado |
|---|---|---|
| Conclusão dos testes | TCTE / TCT | 80 / 100 = 80% |
| Razão de execução | TCTNE / TCTE | 20 / 80 = 0,25 |
| Efetividade dos casos | TCTRF / TCTE | 16 / 80 = 20% |
| Eficácia dos testes | TF / TCTE | 20 / 80 = 0,25 |
| Custo para expor falha | TGT / TF | 4.000 / 20 = R$ 200 |
| Custo para corrigir bug | ∑TGCB / TBC | 3.000 / 10 = R$ 300 |
| MTTR (tempo médio de reparo) | ∑TCB / TBC | 50 / 10 = 5 h |
| Retrabalho | Reabertos / total | 3 / 25 = 12% |
| Densidade de defeitos (25 em 5 KLOC) | Defeitos / KLOC | 25 / 5 = 5 |

**Outras:** idade do defeito (abertura até encerramento), razão por severidade ou por causa (do grupo / total) e gap. A densidade tipicamente não deveria passar de 10 por KLOC e é maior em módulos muito simples ou muito complexos.

#### Analisar

- Por severidade, para achar a **parte da arquitetura** propensa a erros (classe, módulo, API, front, back).
- Por **causa-raiz**: revisão fraca, teste mal projetado, problema de desenvolvimento ou de design.

#### De onde vem a ideia de medir

- **Medir** é avaliar uma grandeza comparando com outra da mesma espécie, tomada como unidade.
- A medição registra efeitos passados para prever quantitativamente o futuro.
- Para o BPM CBOK, medida é a quantificação de dados com padrão e qualidade aceitáveis, e métrica é uma extrapolação de medidas que leva a conclusões.
- Exemplos de medidas: tempo excedido em uma tarefa, tarefas reabertas no sprint, horas extras no sprint.
- "O único fracasso imperdoável é a incapacidade de aprender com os erros do passado." (DeMarco)

#### O que cada fórmula responde

| Pergunta | Métrica | Como ler |
|---|---|---|
| Quanto do planejado já rodou? | Conclusão: TCTE / TCT | Mais perto de 100%, mais adiantado |
| Quanto falta em relação ao feito? | TCTNE / TCTE | Quanto menor, melhor o progresso |
| Que parte dos casos encontrou problema? | Efetividade: TCTRF / TCTE | Mostra a capacidade dos casos de revelar falhas |
| Quantas falhas por caso executado? | Eficácia: TF / TCTE | Um caso pode revelar mais de uma |
| Quanto custa achar uma falha? | TGT / TF | Custo por falha exposta |
| Quanto custa corrigir um bug? | ∑TGCB / TBC | Custo médio |
| Quanto demora corrigir? | MTTR: ∑TCB / TBC | Geral e por tipo de bug |
| As correções estão segurando? | Reabertos / total | Alto indica correção fraca |
| Onde se concentram os problemas? | Densidade e razões por severidade e causa | Aponta módulos e origens |

#### Exercício completo para resolver

Projeto com 150 casos projetados e 120 executados; 18 casos revelaram falhas, num total de 30 falhas; R$ 9.000 gastos em teste; 20 bugs corrigidos em 90 horas por R$ 5.000; 40 defeitos, dos quais 6 reabertos e 10 interruptores; 8 KLOC.

- **P:** TCTNE, conclusão e razão de execução
  **R:** TCTNE = 30. Conclusão = 120/150 = 80%. Razão = 30/120 = 0,25.

- **P:** Efetividade e eficácia
  **R:** Efetividade = 18/120 = 15%. Eficácia = 30/120 = 0,25.

- **P:** Custos e MTTR
  **R:** Expor falha = 9.000/30 = R$ 300. Corrigir bug = 5.000/20 = R$ 250. MTTR = 90/20 = 4,5 horas.

- **P:** Retrabalho, densidade e razão de interruptores
  **R:** Retrabalho = 6/40 = 15%. Densidade = 40/8 = 5 por KLOC. Interruptores = 10/40 = 25%.

- **P:** O que os números sugerem?
  **R:** Um quarto dos defeitos interrompe o projeto: investigar arquitetura e causa raiz. A densidade está abaixo da referência de 10.

#### Interpretando as curvas

- Esperado: acumulada cresce rápido no início e estabiliza; por sprint tem forma de parábola. Curva diferente pede investigação.
- Recortes possíveis: total, severidade e tipo de erro humano.
- Documente as lições aprendidas e use-as para ajustar estratégia de teste, checklists e procedimentos de revisão.

**Para decorar:** coisa de **teste** divide por **executados**. Coisa de **correção** divide por **bugs corrigidos**. Gasto para **expor** divide por **falhas**.

#### Pegadinhas

| Certo | Falso |
|---|---|
| Métrica é a função; medida, o resultado | O contrário |
| Efetividade conta casos que revelaram falha (máximo 1) | Conta o total de falhas |
| Eficácia conta falhas (pode passar de 1) | Nunca passa de 1 |
| Retrabalho = reabertos / total | Total / reabertos |

#### Teste-se

- **P:** 60 executados, 9 revelaram falhas, 12 falhas. Efetividade e eficácia?
  **R:** 9/60 = 15% e 12/60 = 0,20.

- **P:** Bugs corrigidos em 2, 4, 6 e 8 horas. MTTR?
  **R:** 20 / 4 = 5 h.

- **P:** 14 defeitos em 2 KLOC. Densidade?
  **R:** 7 defeitos por KLOC.

- **P:** O que é uma medida típica de software?
  **R:** Defeitos de um componente em relação ao número de KLOC.

- **P:** Quais são os tipos principais de métricas de teste?
  **R:** Execução e progresso, eficácia e eficiência, custos, e as vindas da análise de defeitos.

- **P:** Como calcular a razão de defeitos por tipo de erro humano?
  **R:** Defeitos daquele tipo divididos pelo total de defeitos.

- **P:** Muitos defeitos críticos: sob quais duas perspectivas analisar?
  **R:** Arquitetura (onde estão) e causa raiz (que erro os gerou).

---

*Etapa 6*

### Aula 10: Teste orientado a objetos

**Ideia central:** Objeto tem **memória**. O resultado de um método depende do que aconteceu antes, então testamos **sequências de chamadas**.

**Pense assim:** uma calculadora dá a mesma resposta para a mesma conta. Uma conta bancária pode aceitar ou recusar o mesmo saque, conforme o saldo que ficou das operações anteriores.

#### O objetivo e o mito

O objetivo é o de sempre: expor o maior número de falhas com tempo, esforço e recursos limitados. O mito é achar que muito reuso dispensa teste. Binder responde: cada reuso acontece em um novo contexto, então reteste é prudente.

#### Os três pilares complicam o teste

| Pilar | Problema | O que fazer |
|---|---|---|
| **Encapsulamento** | Esconde estados e resultados | Observar pelos métodos e testar estados e transições |
| **Herança** | Muda o contexto do método; mudar a superclasse pode quebrar filhas | Retestar o herdado na subclasse, mesmo sem nenhuma mudança |
| **Polimorfismo** | O mesmo método tem várias implementações | Testar cada uma em seu contexto |

#### A pirâmide em OO

- **Topo:** inter classes ponta a ponta (processos, sistema)
- **Meio:** inter classes (integração entre 2 classes, features)
- **Base:** intra classe e, mais embaixo, intra método

#### Três tipos de classe

- **Utilitária:** funções auxiliares, sem depender de estado (`Math`).
- **Entidade:** conceito do mundo real ou tabela, com dados e regras simples; pode ter estado (Conta, Turma).
- **Controladora:** orquestra a lógica de negócio e reage a eventos (serviço de conversão de moedas).

#### Estado, o coração da aula

**Retenção de estado:** o objeto guarda seus dados durante todo o ciclo de vida: 1 instanciação, N chamadas, 1 destruição.

Credora (saldo ≥ 0) → sacar além do saldo → Devedora (saldo < 0) → depositar até zerar a dívida → Credora

Há quatro transições: C→C, C→D, D→D e D→C. Getters não mudam o estado.

#### Três formas de particionar uma classe

| Por | Como fazer | Exemplo na Conta |
|---|---|---|
| **Estados** (só se houver) | Estados → transições → sequências → critério → casos no padrão Arrange, Act, Assert | Passar por todas as 4 transições |
| **Atributos** | Escolher atributos chave e separar métodos que usam, modificam ou ignoram | `saldo` importa; `numero` é só chave |
| **Categorias de métodos** | Inicialização, computação, ajuste (setters), consulta (getters), predicativos (boolean) | `sacar` é computação; `getSaldo` é consulta |

**Notação:** `ContaCorrente() – [sacar | depositar] n – fim`. O traço é "e", a barra é "ou", n é "várias vezes".

**Dados:** equivalência e valor limite continuam valendo. Com saldo 500 e limite 1000, `sacar(1500)` é aceito e `sacar(1500.01)` é recusado.

#### Unidade e integração

- **Classe Pilha:** `Pilha – [push – cheia] n` e `[pop – vazia] n – ~Pilha`. Em pares: push-cheia e pop-vazia.
- **Incremental:** duas classes por vez, partindo das que só colaboram até as que só pedem colaboração.
- **Ponta a ponta:** mensagens que produzem um cenário. **Threads:** mensagens que atendem uma entrada ou evento.
- **Fontes:** diagramas de sequência e de atividades. Teste o fluxo normal, as variações e as exceções.

#### Herança com exemplo: por que retestar

```java
class Conta {
    protected double saldo;
    public boolean sacar(double v) {
        if (v > 0 && v <= disponivel()) { saldo -= v; return true; }
        return false;
    }
    protected double disponivel() { return saldo; }
}

class ContaEspecial extends Conta {
    private double limite = 1000;
    @Override
    protected double disponivel() { return saldo + limite; }
}
```

`ContaEspecial` não mexeu em `sacar`. Mesmo assim ele se comporta de outro jeito, porque chama `disponivel()`, que foi sobrescrito. Com saldo 0, o saque de 500 é recusado na `Conta` e aceito na `ContaEspecial`. O teste feito na superclasse não serve de garantia para a subclasse.

#### Polimorfismo e encapsulamento com exemplo

- **Polimorfismo:** a interface `Frete` tem `calcular()`, implementado por `FreteNormal` e `FreteExpresso`. Cada implementação precisa dos próprios casos e saídas esperadas.
- **Encapsulamento:** o teste não lê o atributo privado `saldo`. Ele observa o efeito por `getSaldo()` ou `getEstado()` e coloca as assertivas ali.

#### A classe Conta do slide, corrigida

```java
public Conta(String numero, double saldoInicial,
             double limiteCredito, LocalDate dataAbertura) { ... }

public void depositar(double valor) {
    if (valor > 0) saldo += valor;
}

public boolean sacar(double valor) {
    if (valor > 0 && valor <= saldo + limiteCredito) {
        saldo -= valor;
        return true;
    }
    return false;
}

public String getEstado() {
    return saldo >= 0 ? "Estado: CREDORA" : "Estado: DEVEDORA";
}
```

O driver do slide apenas imprime. Um teste de verdade segue **Arrange** (preparar), **Act** (executar) e **Assert** (verificar):

```java
@Test
void saqueAlemDoSaldoDeixaDevedora() {
    // Arrange
    Conta c = new Conta("1-0", 500, 1000, LocalDate.now());
    // Act
    c.depositar(200);
    boolean ok = c.sacar(850);
    // Assert
    assertTrue(ok);
    assertEquals(-150, c.getSaldo(), 0.001);
    assertEquals("Estado: DEVEDORA", c.getEstado());
}
```

#### Sequências que mudam o estado, resolvidas

Considerando limite de crédito 1000 (o slide não informa, e o resultado depende dele).

| Saldo inicial | 1ª chamada | 2ª chamada |
|---|---|---|
| 0 | depositar(1000): 1000, credora | sacar(1001): −1, devedora |
| −100 | depositar(99): −1, devedora | depositar(10): 9, credora |
| 1000 | sacar(950): 50, credora | sacar(150): −100, devedora |
| 0 | sacar(100): −100, devedora | depositar(150): 50, credora |

A assertiva vai exatamente no ponto em que o estado deveria mudar.

#### Particionamento por atributos, passo a passo

1. Escolha os atributos que determinam o comportamento. `saldo` e `limiteCredito` importam; `numero` é só uma chave.
2. Para `saldo`, separe os métodos. **Usam:** sacar, depositar, getSaldo, getEstado. **Modificam:** construtor, sacar, depositar. **Ignoram:** getNumero, getDataAbertura, getLimiteCredito.
3. Monte sequências com o comportamento padrão para cada atributo escolhido.
4. Gere os dados. Para `limiteCredito`: maior que 0 (válido), 0 (limite) e menor que 0 (inválido). A classe aceita limite negativo, e o teste revela esse defeito.

Os slides citam setters que a classe Java não tem, e um deles cita Cadastrar, Abrir e Fechar. Use os métodos que aparecem na questão.

#### Categorias de métodos da Conta

| Categoria | Métodos |
|---|---|
| Inicialização e terminação | Conta(); Java não tem destrutor explícito |
| Computação | depositar, sacar |
| Ajuste de valores | Nenhum setter nesta classe |
| Consulta | Os quatro getters |
| Predicativos | Nenhum no slide; poderia haver isCredora() |

O objetivo é chamar cada método ao menos uma vez, ou em combinações adequadas, aumentando a cobertura da lógica.

#### Integração no caixa eletrônico

Pares a testar, na ordem incremental: `Banco → Validadora` e `Banco → Conta`; depois `ATM → Banco` e `InterfaceCaixa → Banco`; por fim `InterfaceATM → ATM`.

**Cenário normal de depósito:** a interface lê o cartão, o ATM pede ao Banco a verificação da conta e da senha, o Banco consulta a Validadora, o cliente informa o valor, o ATM pede o depósito ao Banco, o Banco chama a Conta e a interface mostra o resultado.

**Variações ponta a ponta:** dinheiro no caixa, cheque no caixa, depósito misto, dinheiro no caixa eletrônico e erro de cartão inválido.

**Para decorar:** particiona-se por **E-A-C** (Estado, Atributo, Categoria). Sobre herança: **herdou, retestou**.

#### Pegadinhas

| Certo | Falso |
|---|---|
| Intra método está na base | Está no topo |
| Método herdado deve ser retestado | Dispensa reteste |
| Particionar por estados exige que haja estado | Vale para qualquer classe |
| Devedora → Credora ocorre com depósito | Com saque (o diagrama do slide erra aqui) |

#### Teste-se

- **P:** Por que testar objeto difere de testar uma função isolada?
  **R:** O objeto retém estado, e o resultado depende das chamadas anteriores.

- **P:** Quais são os passos do particionamento por estados?
  **R:** Estados, transições, sequências de métodos, critério e casos de teste.

- **P:** Conta com saldo 200 e limite 100: sacar(250) e depois sacar(60). Fim?
  **R:** O primeiro é aceito (saldo −50). O segundo é recusado, pois restam 50. Termina devedora.

- **P:** Que tipo de classe é Math?
  **R:** Utilitária.

- **P:** Qual é o mito sobre reuso, e a resposta de Binder?
  **R:** Mito: o alto reuso alivia a necessidade de testes. Resposta: cada reuso é em um novo contexto, então reteste é prudente.

- **P:** Que dificuldade o encapsulamento traz?
  **R:** Observar estados e resultados internos, por limitar a visibilidade.

- **P:** Quais métodos modificam o saldo?
  **R:** Construtor, sacar e depositar (e um setSaldo, se existir).

- **P:** O que a barra significa em [sacar | depositar] n?
  **R:** "Ou". O n indica várias chamadas.

- **P:** Qual a diferença entre ponta a ponta e threads na integração?
  **R:** Ponta a ponta integra as mensagens que produzem um cenário; threads, as que atendem uma dada entrada ou evento.

- **P:** Quais diagramas UML ajudam no teste inter classes?
  **R:** Os de sequência e de atividades.

---

*Revisão final*

### Folha final: leia antes da prova

Erro humano → Defeito → Erro → Falha

#### Pares que ele pode trocar

| Assunto | Um lado | Outro lado |
|---|---|---|
| Qualidade | SQA: processo | SQC: produto |
| Análise | Estática: defeito, sem executar | Dinâmica: falha, executando |
| Artefato | Intermediário: estático | Final: dinâmico |
| Propriedade | Completude: não falta | Consistência: não conflita |
| Propriedade | Ambiguidade: várias leituras | Redundância: repetição |
| Revisão | RTF: preparação prévia | Walkthrough: preleção |
| Revisão | Peer review: um colega depois | Pair: ao mesmo tempo |
| Defeito | Severidade: impacto | Prioridade: urgência |
| Curva | Acumulada: estabiliza | Por sprint: parábola |
| Métrica | Efetividade: TCTRF / TCTE | Eficácia: TF / TCTE |
| OO | Intra: dentro do método ou classe | Inter: entre classes |

#### Números

| Item | Descrição |
|---|---|
| RTF | 3 a 5 pessoas; sessão de 90 a 120 min; 120 linhas por hora |
| Revisão de código | Cerca de 1 h; 200 a 400 linhas |
| Inspeções dos anos 1970 | 4 a 6 pessoas |
| Origem dos bugs | 60% análise e design; 40% codificação |
| Remoção média (Jones) | 40% nada; 65% QA e testes; 85% inspeções; 99% tudo |
| Densidade | Tipicamente até 10 por KLOC |

#### Listas

- **8 propriedades:** 3 C, 2 Não, 3 A.
- **6 etapas da inspeção:** Pedro Viu Paula Sair Com Fome.
- **3 particionamentos OO:** estados, atributos, categorias.
- **5 categorias de métodos:** inicialização, computação, ajuste, consulta, predicativo.
- **7 pecados:** 3 de pessoas, 2 de reunião, 2 de foco.

#### Frases e donos

| Item | Descrição |
|---|---|
| "Cada reuso é aplicado em um novo contexto, logo reteste é prudente" | Binder, aula 10 |
| "Revisões... como lápis precisam de borrachas" | Freedman e Weinberg, aula 11 |
| "Inspecionando a qualidade, e não manufaturando com qualidade" | Krantz (Velcro), aula 12 |
| "Você não controla aquilo que não pode medir" | DeMarco, aula 15 |

#### Roteiro para questão de thread

1. Ache o nó inicial e siga **uma seta por vez**.
2. Cada laço repete o número do nó.
3. Confira a **condição** entre colchetes antes de usar a seta.
4. Ao descrever, diga evento, condição e ação.
5. Para valor limite, procure um **número com fronteira**. Botão não tem partição.

#### Glossário rápido de A a Z

| Item | Descrição |
|---|---|
| Amplificação | Um defeito gera outros nas fases seguintes |
| Artefato | Qualquer item produzido: documento, modelo, código |
| Checklist | Lista de verificação usada na revisão |
| Defeito | Imperfeição em um artefato |
| Estado | Situação de um objeto ou defeito que muda por eventos |
| Falha | Resultado inaceitável percebido na execução |
| Gap | Abertos menos corrigidos |
| Herança estrita | Subclasse herda o método sem modificar |
| Indicador | Métrica comparada a uma meta |
| KLOC | Mil linhas de código |
| Latência | Tempo escondido entre causa e manifestação |
| MTTR | Tempo médio de reparo |
| Overlook | O autor olhar por cima o próprio material |
| Retrabalho | Proporção de defeitos reabertos |
| RTF | Revisão técnica formal |
| Thread | Sequência de transições de ponta a ponta |
| Tracking | Acompanhamento do ciclo de vida do defeito |
| Yield | Parte dos defeitos removida antes de passar adiante |

#### Todas as fórmulas

| Item | Descrição |
|---|---|
| TCT | TCTE + TCTNE |
| Conclusão e razão | TCTE / TCT e TCTNE / TCTE |
| Efetividade e eficácia | TCTRF / TCTE e TF / TCTE |
| Custos | TGT / TF e ∑TGCB / TBC |
| MTTR | ∑TCB / TBC |
| Retrabalho | Reabertos / total |
| Razões | Por severidade ou causa / total |
| Densidade | Defeitos / KLOC |
| Gap | Abertos acumulados − corrigidos acumulados |
| Yield | a / (a + b) |
