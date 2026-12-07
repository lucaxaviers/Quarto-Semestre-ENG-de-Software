# Paginação sob Demanda

- **Disciplina:** Fundamentos de Sistemas Operacionais
- **Professor:** Prof. Msc. Lucas Reis (`lucas.oliveira@puc-campinas.edu.br`)
- **Instituição / Semestre:** PUC-Campinas, 2s/2026
- **Referência dos slides:** *Operating System Concepts – 10th Edition*, Silberschatz, Galvin and Gagne ©2018 (Slides 10.2–10.22)

---

## Slide 1 — Paginação sob Demanda

- **Título:** Fundamentos de Sistemas Operacionais
- **Subtítulo:** Paginação sob Demanda
- **Professor:** Prof. Msc. Lucas Reis (`lucas.oliveira@puc-campinas.edu.br`)
- **Local / Período:** Campinas, 2s/2026

---

## Slide 2 — Background

- Código precisa estar na memória para ser executado, mas o programa inteiro raramente é utilizado
  - Tratamento de erros, rotinas incomuns, estruturas de dados grandes
- O código completo não precisa ser usado ao mesmo tempo
- Vamos cogitar executar programas parcialmente carregados na memória
  - O programa não está mais limitado ao tamanho da memória física
  - Cada programa usa menos memória -> mais programas executando ao mesmo tempo
  - Menos E/S necessária para carregar ou fazer swap de programas -> cada programa executa mais rápido

---

## Slide 3 — Memória Virtual

- **Memória Virtual** – separação entre o espaço lógico e físico da memória
  - Apenas um pedaço do programa precisa estar na memória física
  - Espaço lógico pode ser muito maior que o espaço físico
  - Permite que espaços de endereçamento sejam compartilhados entre processos
  - Criação de processos mais eficiente
  - Mais programas executando concorrentemente

---

## Slide 4 — Memória Virtual

- **Espaço de endereçamento virtual** – visão lógica de como o processo é armazenado em memória
  - Comumente iniciado no endereço 0, com endereços contínuos até o fim do espaço do programa
  - Enquanto isso, memória física é organizada em quadros
  - MMU deve mapear lógico -> físico

---

## Slide 5 — Memória Virtual maior que memória física

Diagrama ilustrando a relação entre memória virtual, mapa de memória, memória física e armazenamento secundário (*backing store*):

```text
+---------------+
|    page 0     |
+---------------+
|    page 1     |
+---------------+      +------------+      +-----------------+      +-----------------------+
|    page 2     |      |   (cinza)  |      |   (azul livre)  |      |     backing store     |
+---------------+      +------------+      +-----------------+      |   +---+  +---+  +---+ |
|               |      |  (branco)  |      |     (cinza)     | ---> |   |   |  |   |  |   | |
|               |      +------------+      +-----------------+      |   +---+  +---+  +---+ |
|       .       |      |  (branco)  | ---> |     (cinza)     | <--- |   |   |  |   |  |   | |
|       .       | ---> +------------+      +-----------------+      |   +---+  +---+  +---+ |
|       .       |      |  (branco)  |      |     (cinza)     |      |   |   |  |   |  |   | |
|               |      +------------+      +-----------------+      |   +---+  +---+  +---+ |
|               |      |   (cinza)  | ===> |   (azul livre)  | ===> |   |   |  |   |  |   | |
+---------------+      +------------+      +-----------------+      |   +---+  +---+  +---+ |
|    page v     |      |  (branco)  |      |     (cinza)     |      |   |   |  |   |  |   | |
+---------------+      +------------+      +-----------------+      |   +---+  +---+  +---+ |
 virtual memory        |   (cinza)  |      |   (azul livre)  |      +-----------------------+
                       +------------+      +-----------------+
                         memory map          physical memory
```

- **Componentes da figura:**
  - `virtual memory`: contém `page 0`, `page 1`, `page 2`, região intermediária (`...`) até `page v`. Uma seta aponta da memória virtual para o `memory map`.
  - `memory map`: mapeia as páginas virtuais:
    - Entradas mapeadas na memória apontam para quadros em `physical memory`.
    - Uma entrada aponta diretamente (passando sobre a memória física) para uma página no `backing store` (disco).
  - `physical memory`: possui quadros livres (azuis) e ocupados (cinzas), trocando páginas com o `backing store` (setas de ida e volta entre quadros da memória física e blocos do disco).
  - `backing store`: cilindro de disco contendo páginas armazenadas em disco (grade 5×3 de blocos).

---

## Slide 6 — Espaço de endereçamento virtual

- Pilha iniciando no endereço Max e crescendo “para baixo”, enquanto heap cresce “para cima”
  - Maximiza o uso do espaço de endereçamento
  - Endereços não utilizados geram uma brecha
    - Nenhuma memória física necessária enquanto estruturas não crescem
- Espaço de endereçamento **esparço**
  - Bibliotecas compartilhadas por mapeamento no espaço virtual
- Páginas compartilhadas durante `fork()`, agilizando criação de processos

**Diagrama do espaço de endereçamento virtual (à direita do slide):**

```text
Max +-------------------+
    |       stack       |
    +-------------------+
    |         |         |
    |         v         |
    |   (região livre / |
    |   brecha em azul) |
    |         ^         |
    |         |         |
    +-------------------+
    |       heap        |
    +-------------------+
    |       data        |
    +-------------------+
    |       code        |
  0 +-------------------+
```

---

## Slide 7 — Bibliotecas compartilhadas usando memória virtual

Diagrama mostrando dois espaços de endereçamento virtuais (dois processos) mapeando uma mesma região de páginas compartilhadas:

```text
+----------------+                     +----------------+
|     stack      |                     |     stack      |
+----------------+                     +----------------+
|       |        |                     |       |        |
|       v        |                     |       v        |
+----------------+   \             /   +----------------+
| shared library | ---+-----------+--- | shared library |
|     (azul)     |    |  shared   |    |     (azul)     |
+----------------+   /|   pages   |\   +----------------+
|       ^        |  / +-----------+ \  |       ^        |
|       |        |                     |       |        |
+----------------+                     +----------------+
|      heap      |                     |      heap      |
+----------------+                     +----------------+
|      data      |                     |      data      |
+----------------+                     +----------------+
|      code      |                     |      code      |
+----------------+                     +----------------+
```

- As linhas tracejadas conectam a região `shared library` de ambos os processos às mesmas `shared pages` (em azul claro no centro).

---

## Slide 8 — Paginação por Demanda

- Poderíamos trazer o processo inteiro para a memória
- Ou trazer as páginas apenas quando precisamos delas
  - Menos operações de E/S, zero E/S desnecessária
  - Menos memória necessária
  - Respostas mais rápidas
- Similar a paginação com swapping
- Página requisita ⇒ olhamos para as referências
  - referência inválida ⇒ abortar programa
  - não está na memória ⇒ traz para a memória

---

## Slide 9 — Conceitos básicos

- SO prevê quais páginas são necessárias para trazer à memória
- Como determinar já estão na memória?
  - Precisamos estender a MMU
- Se as páginas que precisamos já são **residentes na memória**
  - Nenhuma diferença
- Se precisamos de uma página e não reside na memória
  - Encontrar e carregar a página na memória
    - Sem mudar o comportamento do programa
    - Sem necessitar que o programador altere código

---

## Slide 10 — Bit de validade

- Cada entrada na tabela de páginas possui o bit de validade associado (`v` ⇒ está na memória, `i` ⇒ não está na memória)
- Inicialmente, todas as entradas com bit `i`
- Exemplo:

| Frame # | valid-invalid |
| :---: | :---: |
| | |
| | `v` |
| | `v` |
| | `v` |
| | `i` |
| `...` | |
| | `i` |
| | `i` |

*(Legenda abaixo da tabela: `page table`)*

- Durante a tradução, se o bit é `i` ⇒ page fault

---

## Slide 11 — Tabela de páginas com paginação sob demanda

Diagrama relacionando `logical memory`, `page table`, `physical memory` e `backing store`:

- **Logical memory** (páginas `0` a `7`):
  - `0`: `A`
  - `1`: `B`
  - `2`: `C`
  - `3`: `D`
  - `4`: `E`
  - `5`: `F`
  - `6`: `G`
  - `7`: `H`

- **Page table** (colunas `frame` e `valid–invalid bit`):

| Página | `frame` | `valid–invalid bit` |
| :---: | :---: | :---: |
| `0` | `4` | `v` |
| `1` | | `i` |
| `2` | `6` | `v` |
| `3` | | `i` |
| `4` | | `i` |
| `5` | `9` | `v` |
| `6` | | `i` |
| `7` | | `i` |

- **Physical memory** (quadros `0` a `15`):
  - Quadro `4`: `A`
  - Quadro `6`: `C`
  - Quadro `9`: `F`
  - Demais quadros (`0`–`3`, `5`, `7`–`8`, `10`–`15`): livres / vazios (em azul).

- **Backing store** (cilindro de disco):
  - Contém blocos armazenados em disco, incluindo as páginas `A`, `B`, `C`, `D`, `E`, `F`, `G`, `H` (além de espaços vazios).

---

## Slide 12 — Lidando com Page Fault

1. Cada primeira referência para uma página gera um **trap**
   - Page fault
2. SO observa uma tabela para decidir:
   - referência inválida ⇒ matar programa
   - … ou não está na memória apenas
3. Busca por quadro livre
4. Coloca página no quadro por requisição do disco
5. Reseta a tabela de páginas para indicar que a página agora está em memória
   - Set bit de validade = **v**
6. Reinicia a instrução que causou o page fault

---

## Slide 13 — Lidando com Page Fault

Diagrama sequencial numerado (passos 1 a 6) do tratamento de *page fault*:

```text
+-------------+       (3) page is on
|  operating  |       backing store
|   system    | ----------------------------+
+-------------+                             |
       ^                                    v
       | (2) trap                  +-----------------+
       |                           |  [ página ]     |  backing store
       +---------------+           |      |          |  (disco)
                       |           |      | (4)      |
+--------+  (1) ref    |           |      | bring in |
|        | --------> +---+---+     |      | missing  |
| load M |           |   | i |     |      | page     |
|        | <-------- +---+---+     |      v          |
+--------+  (6)        ^   |       +-----------------+
            restart    |   |              |
            instruction|   +---(5)---+    |
                       |   reset     |    v
                       |   page     +------------+
                       |   table    |            |
                       +----------- | free frame |  physical memory
                                    |            |
                                    +------------+
```

- **Passo (1) `reference`:** Instrução `load M` referencia entrada na `page table` cujo bit está marcado como `i`.
- **Passo (2) `trap`:** Ocorre um *trap* da `page table` para o `operating system`.
- **Passo (3) `page is on backing store`:** O SO localiza a página faltante no *backing store*.
- **Passo (4) `bring in missing page`:** A página faltante é carregada do *backing store* para um `free frame` na `physical memory`.
- **Passo (5) `reset page table`:** A tabela de páginas é atualizada com o quadro alocado e bit válido.
- **Passo (6) `restart instruction`:** A instrução `load M` é reiniciada.

---

## Slide 14 — Aspectos de Paginação sob Demanda

- Caso extremo – iniciamos o processo com *zero* páginas em memória
  - Primeira instrução não reside na memória -> page fault
  - … e o mesmo para cada página que for requisitada pelo processo
  - **Paginação por demanda pura**
- Uma única instrução poderia acessar múltiplas páginas -> múltiplos page faults
  - Considere uma instrução que soma dois números da memória e armazena o resultado de volta na memória
  - Impacto reduzido por **localidade de referências**
- Suporte de hardware necessário para paginação por demanda
  - Tabela de páginas com bit válido / inválido
  - Armazenamento secundário
  - Reiniciar instruções

---

## Slide 15 — Lista de Frames Livres

- Quando ocorre um page fault, o sistema operacional precisa trazer a página do disco para a memória
- A maioria dos sistemas possui uma **lista de frames livres**

```text
head ---> [ 7 ] ---> [ 97 ] ---> [ 15 ] ---> [ 126 ] ... ---> [ 75 ]
```

- SO tipicamente aloca frames livres usando uma técnica chamada de **zero-fill-on-demand**
  - O conteúdo dos frames precisa ser limpo antes de realocados
  - Por que?

---

## Slide 16 — Paginação sob Demanda – Pior Caso

1. Trap para o SO
2. Salva o estado do processo e seus registradores
3. Determina que a interrupção foi um page fault
4. Checa se a página existe e determina sua localização no disco
5. Faz uma leitura do disco para um quadro livre
   - a) Espera na fila para o dispositivo até que a leitura é atendida
   - b) Espera a latência de busca
   - c) Começa a transferência da página para o quadro

---

## Slide 17 — Paginação sob Demanda – Pior Caso

6. Enquanto espera, aloca a CPU para outro usuário/processo
7. Recebe interrupção do subsistema de E/S (operação concluída)
8. Salva os registradores do segundo processo/processo
9. Determina que a interrupção veio do disco
10. Corrige a tabela de páginas e outras tabelas para mostrar que a nova página está na memória
11. Espera a CPU ser alocada para esse processo novamente
12. Recupera o estado dos registradores, estado do processo e a nova tabela de páginas
13. Reinicia a instrução interrompida

---

## Slide 18 — Desempenho da paginação sob Demanda

- Três operações
  - Lidar com a interrupção -rápido, otimizável
  - Ler a página - lento, não tem o que fazer
  - Reiniciar o processo - rápido, otimizável
- Proporção de page faults $0 \le p \le 1$
  - se $p = 0$, não há page faults
  - se $p = 1$, todo acesso é um page fault
- Effective Access Time (EAT)

$$\text{EAT} = (1 - p) \times \text{acesso a memória} + p \times (\text{overhead de page fault})$$

---

## Slide 19 — EAT - Exemplo

- Tempo de acesso à memória = 200 nanosegundos
- Tempo médio de overhead de page-fault = 8 milisegundos
- Cálculo do EAT:

$$\begin{aligned}
\text{EAT} &= (1 - p) \times (200\text{ ns}) + p\,(8\text{ ms}) \\
&= (1 - p) \times 200 + p \times 8{,}000{,}000 \\
&= 200 + p \times 7{,}999{,}800
\end{aligned}$$

- Se um em cada 1000 acessos causa page fault:
  - $\text{EAT} = 8.2\text{ microsegundos.}$
  - Slowdown de 40 vezes!!
- Se queremos impacto $< 10$ por cento
  - $220 > 200 + 7{,}999{,}800 \times p$
  - $20 > 7{,}999{,}800 \times p$
  - $p < .0000025$
  - $<$ um page fault a cada $400{,}000$ acessos à memória

---

## Slide 20 — Copy-on-Write

- **Copy-on-Write** (COW) permite que pai e filho inicialmente ***compartilhem*** as mesmas páginas na memória
  - Se algum dos processos modifica a página, apenas essa página é copiada
- COW permite criação mais eficiente de processos já que apenas páignas modificadas são copiadas
- `vfork()` - variação da chamada de sistema `fork()` que suspende o pai e faz o filho usar o espaço de endereçamento do pai
  - Projetado para filhos que chamam imediatamente `exec()`
  - Muito eficiente

---

## Slide 21 — Antes de P1 modificar a pág. C

Diagrama mostrando o compartilhamento de páginas físicas antes da escrita por $\text{process}_1$:

```text
  process_1             physical memory            process_2
+------------+          +------------+          +------------+
|  (cinza)   |          |  (cinza)   |          |  (cinza)   |
+------------+          +------------+          +------------+
|   (azul)   | -------> |   page A   | <------- |   (azul)   | (1º azul)
+------------+          +------------+          +------------+
|   (azul)   | -------> |   page B   | <------- |   (azul)   | (2º azul)
+------------+          +------------+          +------------+
|   (azul)   | -------> |   page C   | <------- |   (azul)   | (3º azul)
+------------+          +------------+          +------------+
|  (cinza)   |          |  (cinza)   |          |  (cinza)   |
+------------+          +------------+          +------------+
```

- Na figura original, os três blocos azuis de `process_2` ficam posicionados ligeiramente mais abaixo do que os de `process_1`, com setas subindo da 1ª, 2ª e 3ª páginas azuis para `page A`, `page B` e `page C`, respectivamente:
  - `process_1`: 1º bloco azul → `page A`; 2º bloco azul → `page B`; 3º bloco azul → `page C`.
  - `process_2`: 1º bloco azul → `page A`; 2º bloco azul → `page B`; 3º bloco azul → `page C`.
- Tanto `process_1` quanto `process_2` possuem três páginas virtuais (em azul) mapeadas para os mesmos quadros na `physical memory`: `page A`, `page B` e `page C`.

---

## Slide 22 — Após P1 modificar a pág. C

Diagrama mostrando a cópia sob escrita após $\text{process}_1$ modificar a página C:

```text
  process_1             physical memory            process_2
+------------+          +---------------+       +------------+
|  (cinza)   |          |    (cinza)    |       |  (cinza)   |
+------------+          +---------------+       +------------+
|   (azul)   | -------> |    page A     | <---- |   (azul)   | (1º azul)
+------------+          +---------------+       +------------+
|   (azul)   | -------> |    page B     | <---- |   (azul)   | (2º azul)
+------------+          +---------------+       +------------+
|   (azul)   | ---+     |    page C     | <---- |   (azul)   | (3º azul)
+------------+    |     +---------------+       +------------+
|  (cinza)   |    |     |    (cinza)    |       |  (cinza)   |
+------------+    |     +---------------+       +------------+
                  +---> |Copy of page C |
                        +---------------+
```

- `page A` e `page B` continuam compartilhadas entre `process_1` e `process_2`.
- Como `process_1` modificou a página C, é alocada uma nova página física `Copy of page C` para `process_1`, enquanto `process_2` continua apontando para a `page C` original.
