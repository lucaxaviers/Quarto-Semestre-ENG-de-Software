# Aula 01 — Modelagem de Sistemas Orientada a Objetos (Visão Geral)

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`)  
**Instituição / Semestre:** PUC-Campinas — 2s/2026  
**Fonte:** `Aula01_AOO.pdf` (34 slides)

---

## Slide 1 — Capa
- **Título:** Modelagem de Sistemas Orientada a Objetos
- **Subtítulo:** Aula 01 - Visão Geral

---

## Slide 2 — Análise de Requisitos
- A **análise de requisitos** é a extração, definição e validação das necessidades do cliente que devem ser supridas pelo sistema de informação.
- É baseada na comunicação entre analistas de sistemas e usuários. Essa comunicação normalmente é **problemática** *(destacado em vermelho)* devido às limitações cognitivas e diferenças de vocabulário.

---

## Slide 3 — Tarefas da Análise de Requisitos
1. Reconhecimento do problema
2. Avaliação e síntese
3. Modelagem
4. Especificação
5. Revisão

---

## Slide 4 — O Analista deve ter capacidade de:
1. Compreender conceitos abstratos, reorganizá-los em divisões lógicas e sintetizar soluções baseadas em cada divisão.
2. Absorver fatos pertinentes de fontes conflitantes ou confusas.
3. Comunicar-se bem nas formas escrita e verbal.

---

## Slide 5 — Análise de Requisitos: Levantamento de Requisitos
- Estudo do Sistema existente (software ou não)
- Entrevistas
- Questionários
- Estudo de Normas, Regulamentos e Legislação
- Construção de Protótipos

---

## Slide 6 — Princípios de uma boa especificação
- Precisa, sem ambiguidade *(no slide: "ambigüidade")*;
- Completa;
- Verificável;
- Consistente;
- Rastreável;
- Útil também para as fases de Operação e Manutenção.

---

## Slide 7 — Métodos para Análise de Requisitos
A engenharia de software define dois métodos para a análise de requisitos:
- **Análise estruturada** *(em vermelho)*
- **Análise Orientada a Objetos** *(em vermelho)*

---

## Slide 8 — Análise Orientada a Objetos
- Enquanto a análise estruturada tem como objetivo levantar as funcionalidades do sistema, a **análise orientada a objetos** tem como enfoque a **descoberta de objetos** nas necessidades levantadas junto aos processos de negócios.

---

## Slide 9 — Conceitos Básicos: Objeto e Classe
- **Objeto:** Representam "coisas" do mundo real. É uma ocorrência específica (instância) de uma classe.
- **Classe:** é uma descrição de um conjunto de objetos que compartilham os mesmo *(sic)* atributos, operações e relacionamentos.

---

## Slide 10 — Conceitos Básicos: Mensagem e Polimorfismo
- **Mensagem:** É um sinal enviado de um objeto a outro requisitando um serviço através da execução de uma operação.
- **Polimorfismo:** palavra originária do grego "muitas formas". Tais formas se referem aos vários comportamentos que uma mesma operação pode assumir.

---

## Slide 11 — Conceitos Básicos: Herança
- **Herança:** é a capacidade de um novo objeto tomar atributos e operações de um objeto existente.

---

## Slide 12 — Níveis de Detalhamento de Classes (Exemplo `Tarefa`)
Ilustração comparando os três níveis de modelagem:

1. **Especificação:** Caixa simples com o nome da classe (`Tarefa`).
2. **Análise:** Caixa com 3 compartimentos:
   - **Nome:** `Tarefa`
   - **Atributos:** `t_id`, `t_name`, `cond_inicio`, `tempo_duração`
   - **Métodos:** `iniciar`, `finalizar`, `suspender`, `verif_andamen`
3. **Projeto/Implementação:** Aponta para o detalhamento técnico *(observações exibidas no slide correspondente na Aula 05/06: detalhar natureza, tamanho de campo, valores válidos nos atributos; detalhar cada operação, condição, etc. nos métodos)*.

---

## Slide 13 — Análise Orientada a Objetos e UML
- Para se descobrir os objetos a partir da análise de requisitos é utilizada a **UML (Unified Modeling Language)**, que é uma linguagem que se utiliza **intensamente** de técnicas gráficas para se verificar as visões dos objetos encontrados.
- Os diagramas são desenhados para permitir a visualização de um sistema sob diferentes perspectivas.

---

## Slide 14 — Diagramas UML
Lista apresentada no slide:
- Caso de Uso;
- Classes;
- Objetos;
- Estrutura composta;
- Sequência *(no slide: "Seqüência")*;
- Colaboração;
- Estado;
- Atividades;
- Componentes;
- Implantação;
- Pacotes;
- Interação Geral;
- Tempo.

---

## Slide 15 — Definição e Autores da UML
- **Autores / Origem:**
  - Grady Booch (Método Booch)
  - James Rumbaugh *(no slide: "Rumbaugt")* (OMT)
  - Ivar Jacobson (OOSE)
  - Rational Software Corporation - USA IBM (2004)
- **Definição:** É uma linguagem **GRÁFICA** destinada a **VISUALIZAR, ESPECIFICAR, CONSTRUIR e DOCUMENTAR** os **ARTEFATOS** de um sistema **COMPLEXO** de software.
- **Artefato:** qualquer resultado (produto) de uma atividade.
- **Ilustração:** Representação gráfica de **NOTAS** (retângulo com canto superior direito dobrado).

---

## Slide 16 — Classificação dos Diagramas UML (Estruturais vs. Comportamentais)
Diagramas marcados com estrela vermelha de destaque no slide:

| Categoria | Diagramas |
| :--- | :--- |
| **Diagramas Estruturais** | • Diagrama de **Pacotes** ★<br>• Diagrama de **Classes** ★<br>• Diagrama de Objetos<br>• Diagrama de Componentes<br>• Diagrama de Estrutura<br>• Diagrama de Instalação |
| **Diagramas Comportamentais** | • Diagrama de Casos de Uso<br>• Diagrama de Atividades<br>• Diagrama de Transição de Estados |
| **Diagramas de Interação** *(subconjunto de Comportamentais)* | • Diagrama de **Sequência** ★<br>• Diagrama de Colaboração ou Comunicação<br>• Diagrama Interatividade<br>• Diagrama de Tempo |

---

## Slide 17 — Diagrama de Casos de Uso
- Os requisitos funcionais do sistema são definidos em termos de casos de usos.
- Um caso de uso descreve a interação entre o ator (que pode ser um usuário, um dispositivo ou outro sistema) e o sistema.
- Na fase de análise de requisitos, o caso de uso considera o sistema uma caixa preta e descreve as interações entre o ator e o sistema em forma de uma narrativa composta de entradas do ator e as respostas do sistema.

---

## Slide 18 — Exemplo: Diagrama de Casos de Uso (Indústria Têxtil / Tecelagem)
Diagrama ilustrado com atores, casos de uso e extensões (`<<extend>>`), com destaque por seta vermelha no caso de uso **`Programar Tear`**:

- **Almoxarife:**
  - `Estocar Fios`
  - `Enviar Fios para Tingimento`
  - `Receber Fios Tingidos` *(estendido via `<<extend>>` por `Verificar Quebra` e `Estocar Fio Tingido`)*
  - `Estocar Tecido Acabado`
- **Controlador de Produção:**
  - `Verificar Necessidade de Tingimento de Fio`
  - `Planejar Produção`
- **Operador:**
  - `Montar Urdume`
  - `Manter FAPT`
- **Vendedor:**
  - `Receber Pedido de Venda`
- **Chefe de Produção:**
  - `Programar Tear` *(em destaque)*
- **Tecelão:**
  - `Fabricar Tecido`
  - `Revisar Tecido`
- **Programador de Máquina de Tingimento:**
  - `Programar Máquina de Tingimento`

---

## Slide 19 — Descrição de Casos de Uso
- **Programar tear:** A partir do planejamento da produção é definido o que deverá ser produzido em cada tear. Isto é feito agrupando-se pela cor do urdume, pois esse é o item com maior dificuldade de ser alterado em um tear. A ficha de programação do tear gerada tem as seguintes informações: **número do tear, nome do artigo, data, cor, quantidade (peças) e observação**.

---

## Slide 20 — Classes Identificadas a Partir da Descrição dos Casos de Uso
Diagrama com duas classes associadas (`ProgramaçãoTear` → `Tear`):

- **`ProgramaçãoTear`**
  - Atributos: `número do tear`, `Artigo`, `data programação`, `cor`, `quantidade de peças`, `observação`
  - Métodos: `programarTear()`
- **`Tear`**
  - Atributos: `numero do tear`, `descricao`, `local`
  - Métodos: `incluirTear()`, `alterarTear()`, `excluirTear()`, `pesquisarTear()`

---

## Slide 21 — Protótipo de Tela
Captura de tela de formulário em Microsoft Access (`Microsoft Access - [programacaoTear1]`) com os campos:
- `numeroTear` *(caixa de seleção/combo)*
- `dataProgramacao` *(caixa de texto)*
- `codigoArtigo` *(caixa de seleção/combo)*
- `codigoCor` *(caixa de seleção/combo)*
- `quantidadePecas` *(caixa de texto)*
- `observacao` *(caixa de texto)*

---

## Slide 22 — Diagrama de Sequência
- O diagrama de sequência mostra um fluxo de controle temporal que representa a ordem com que os métodos de cada classe são invocados.
- Em outras palavras, ele apresenta a sequência lógica com que cada método do SI é invocado.
- O diagrama de sequência contém as classes do modelo de objetos representadas horizontalmente, uma linha vertical para cada classe representando sua fronteira e setas que indicam a invocação de cada método.

---

## Slide 23 — Exemplo: Diagrama de Sequência (`Programar Tear`)
A partir do caso de uso **"Programar Tear"** são gerados o diagrama de sequência e o protótipo de tela.

**Participantes (linhas de vida da esquerda para a direita):**
`: Chefe de Produção` | `janela` | `: PlanejamentoProdução` | `: Tear` | `: ProgramaçãoTear`

**Sequência de mensagens:**
1. `: Chefe de Produção` → `janela` : `data da produção`
2. `janela` → `: PlanejamentoProdução` : `agruparCorUrdume`
3. `: PlanejamentoProdução` → `: Tear` : `pesquisarTear( )`
4. `: PlanejamentoProdução` → `: ProgramaçãoTear` : `programarTear( )`

---

## Slide 24 — Diagrama de Colaboração
- Este diagrama tem a finalidade de confirmar os resultados apresentados pelo diagrama de sequência.

---

## Slide 25 — Exemplo: Diagrama de Colaboração (`Programar Tear`)
Mesma interação do Slide 23 representada em visão estrutural numerada:
- `: Chefe de Produção` — `1: data da produção` → `janela`
- `janela` — `2: agruparCorUrdume` → `: PlanejamentoProdução`
- `: PlanejamentoProdução` — `3: pesquisarTear( )` → `: Tear`
- `: PlanejamentoProdução` — `4: programarTear( )` → `: ProgramaçãoTear`

---

## Slide 26 — Diagrama de Componentes
- Componentes representam o empacotamento físico das classes.
- O diagrama de componentes define como será o empacotamento, definindo onde as classes serão armazenadas e exibe os relacionamentos entre os componentes de *software*.

---

## Slide 27 — Exemplo: Diagrama de Componentes
Diagrama com o componente central **`Sistema`** possuindo setas de dependência para os componentes:
- `Fio`
- `Planejamento`
- `Produção`
- `Tingimento`

---

## Slide 28 — Divisor
- **Outros Diagramas**

---

## Slide 29 — Diagrama de Estado
- Diagrama de Estado é utilizado para mostrar em classes complexas os comportamentos *(no slide: "comportamento possíveis")* possíveis de seus objetos.

---

## Slide 30 — Exemplo: Diagrama de Estado (Pedido)
Estados e transições do objeto **Pedido**:
- `(Início 1)` --[`Pedido Enviado`]--> `Registrando pedido` --[`Requisitado análise do pedido`]--> `Analisando o pedido`
- `(Início 2)` --[`Solicitada alteração do pedido`]--> `Alterando o pedido` --[`Requisitado análise do pedido`]--> `Analisando o pedido`
- `(Início 3)` --[`Solicitado cancelamento de pedido`]--> `Cancelando o Pedido` --[`Pedido é cancelado`]--> `(Estado Final 1)`
- `Analisando o pedido` --[`O pedido não pode ser atendido completamente`]--> `colocando pedido em pendência`
- `Analisando o pedido` --[`Solicitada a aprovação`]--> `Aprovando o pedido` --[`Pedido será atendido`]--> `atendendo o pedido` --[`Pedido é atendido`]--> `(Estado Final 2)`

---

## Slide 31 — Diagrama de Atividade
- É um diagrama de Estado especial e ao mesmo tempo uma variação dos fluxogramas.
- É usado para descrever processos de negócios ou outros fluxos em que o paralelismo de atividades seja importante.

---

## Slide 32 — Exemplo: Diagrama de Atividade (Processamento de Pedido)
Dividido em 3 raias (*swimlanes*): **`Cliente`**, **`Vendas`** e **`Estoque`**:
1. Em **`Cliente`**: `Solicitar Pedido` → `Fork` (barra paralela)
2. Ramo paralelo A:
   - Em **`Vendas`**: `Processar pedido`
   - Em **`Estoque`**: `Separar Materiais` → `Enviar Pedido` → `Join` (barra de sincronização)
3. Ramo paralelo B (em paralelo após `Fork` / `Join`):
   - Em **`Vendas`**: `Cobrar Pedido`
   - Em **`Cliente`**: `Receber Pedido` → `Pagar Pedido`
4. Em **`Vendas`**: `Fechar pedido` → `(Estado Final)`

---

## Slide 33 — Diagrama de Implantação
- Mostra elementos de configuração de processamento, incluindo o uso físico do sistema considerando computadores, dispositivos e suas interconexões.

---

## Slide 34 — Exemplo: Diagrama de Implantação
Topologia física com nós 3D conectados ao nó central **`Servidor`**:
- `PC` ↔ `Servidor` *(rótulo: `Entrada do pedido`)*
- `PC` ↔ `Servidor` *(rótulo: `recebimento`)*
- `Servidor` ↔ `Fax`
- `Servidor` ↔ `Impressora`
