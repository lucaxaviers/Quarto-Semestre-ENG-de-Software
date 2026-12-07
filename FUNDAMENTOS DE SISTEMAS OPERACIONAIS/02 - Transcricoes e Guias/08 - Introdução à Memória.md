# Introdução à Memória

- **Disciplina:** Fundamentos de Sistemas Operacionais
- **Professor:** Prof. Msc. Lucas Reis (`lucas.oliveira@puc-campinas.edu.br`)
- **Instituição / Período:** PUC-Campinas — Campinas, 2s/2026
- **Referência base dos slides:** *Operating System Concepts – 10th Edition*, Silberschatz, Galvin and Gagne ©2018 (Capítulo 9 — slides 9.2 a 9.23)

---

## Slide 1 — Capa: Introdução a Memória

- **Fundamentos de Sistemas Operacionais**
- **Introdução a Memória**
- Prof. Msc. Lucas Reis
- `lucas.oliveira@puc-campinas.edu.br`
- Campinas, 2s/2026

---

## Slide 2 — Background

- Programas devem ser trazidos do disco para a memória de um processo para execução
- Memória e registradores são o único armazenamento que a CPU acessa diretamente
- Unidades de memória só enxergam um conjunto de:
  - endereços + requisições de leitura
  - endereços + dados e requisições de escrita
- Acesso a registradores é feito pela CPU em um (ou menos) ciclos
- Memória principal pode levar muitos ciclos, causando **stall**
- **Cache** está presente entre a memória e registradores
- Proteção da memória é necessária para garantir funcionamento correto do sistema

---

## Slide 3 — Proteção

- É preciso garantir que processos possam acessar apenas endereços em seu espaço de endereçamento
- Podemos utilizar registradores com **endereço de base** e **limite de endereçamento**

### Diagrama — Proteção com registradores `base` e `base + limit`

```text
1024000 +--------------------+
        |  operating system  |
 880000 +--------------------+
        |      process       |
 420940 +--------------------+ <--- [ base + limit ]
        |      process       |
 300040 +--------------------+ <--- [ base ]
        |      process       |
 256000 +--------------------+
        |   (área livre)     |
      0 +--------------------+
```

---

## Slide 4 — Proteção no Hardware

- CPU deve checar cada endereço de memória gerado em modo de usuário para garantir que está no espaço do processo

### Diagrama — Checagem de endereço no hardware

```text
                  [ base ]                     [ base + limit ]
                     |                                |
                     v                                v
+-----+  address   /---\    yes     /---\    yes   +--------+
| CPU | ---------> | >= | --------> | < | -------> | memory |
+-----+            \---/            \---/          +--------+
                     | no             | no
                     v                v
            trap to operating system
            illegal addressing error
```

- Instruções para modificar os registradores de base e limite são privilegiadas

---

## Slide 5 — Vinculação de Endereços

- Programas que querem executar precisam buscar espaço de memória
  - De maneira simples, começar no endereço 0000
- Essa representação simplista é **bastante** inconveniente
- Endereços são representados de maneira diferente em diferentes estágios do ciclo de vida de um programa
  - No código-fonte, são endereços simbólicos
  - Código compilado é **vinculado** a endereços relocáveis
    - “14 bytes do começo do módulo”
  - Linker ou loader vinculam endereços relocáveis para endereços absolutos
    - ex. 74014

---

## Slide 6 — Vinculando instruções e dados para memória

- Vincular endereços para endereços de memória pode acontecer em três estágios
  - **Tempo de compilação:** Se a localização da memória é conhecida com antecedência, **código absoluto** pode ser gerado
  - **Tempo de load:** Se o endereço não é sabido em tempo de compilação, devemos gerar **código relocável**
  - **Tempo de execução:** Vinculamento adiado até o tempo de execução se o processo pode ser movido durante sua execução de um segmento da memória até outro
    - É necessário suporte do hardware para mapeamento

---

## Slide 7 — Endereço lógico vs físico

- Espaço de endereçamento lógico é vinculado a um **espaço de endereçamento físico** separado
  - **Endereço lógico** – gerado pela CPU; também conhecido como **endereço virtual**
  - **Endereço físico** – endereço visto pela unidade de memória
- Endereços lógicos e físicos são idênticos quando vinculados em tempo de compilação ou loading
  - Diferentes quando vinculados em tempo de execução
- **Espaço de endereçamento lógico** é o conjunto de todos os endereços lógicos gerados pelo programa
- **Espaço de endereçamento físico** é o conjunto de todos os endereços físicos usados pelo programa

---

## Slide 8 — Unidade de Gerenciamento de Memória (MMU)

- Dispositivo **em hardware** que executa o mapeamento virtual-> físico em tempo de execução

### Diagrama — Fluxo de endereços pela MMU

```text
+-----+   logical address   +-----+   physical address   +-----------------+
| CPU | ------------------> | MMU | -------------------> | physical memory |
+-----+                     +-----+                      +-----------------+
```

---

## Slide 9 — Unidade de Gerenciamento de Memória (MMU)

- Vamos generalizar o esquema de registrador base/limite
- Registrador base agora chamado de **registrador de relocação**
- O valor na relocação é adicionado a cada endereço gerado pelo processo no momento do acesso à memória
- O programa lida com *endereços lógicos*; ele nunca vê o endereço físico

---

## Slide 10 — Unidade de Gerenciamento de Memória (MMU)

- Vamos generalizar o esquema de registrador base/limite
- Registrador base agora chamado de **registrador de relocação**
- O valor na relocação é adicionado a cada endereço gerado pelo processo no momento do acesso à memória

### Diagrama — Exemplo de relocação dinâmica na MMU

```text
                       +-----------------------+
                       |  relocation register  |
                       |       [ 14000 ]       |
                       +-----------+-----------+
                                   |
                                   v
+-----+  logical address         ( + )   physical address   +--------+
| CPU | -----------------> 346 ---------> 14346 ----------> | memory |
+-----+                                                     +--------+
                                  MMU
```

> **Cálculo ilustrado:** $\text{Endereço físico} = \text{Endereço lógico } (346) + \text{Registrador de relocação } (14000) = 14346$.

---

## Slide 11 — Loading dinâmico

- O programa completo não precisa estar na memória para executar
- Rotina não é carregada enquanto não é chamada
- Melhor utilização do espaço de memória
- Rotinas mantidas no disco com endereços relocáveis
- Útil para programas grandes com muitas rotinas raramente usadas

---

## Slide 12 — Linkagem dinâmica

- **Linkagem estática** – bibliotecas do sistema e código do programa combinados pelo loader em um binário final
- **Linkagem dinâmica** – linkagem atrasada até o tempo de execução
- Pedaço de código, **stub**, usado para localizar o espaço apropriado para memória de rotinas de bibliotecas
- Stub substitui a si mesmo pelo endereço da biblioteca quando a rotina é carregada
- Sistema operacional checa se a rotina está no espaço de endereçamento do processo
  - Se não estiver, adiciona
- Linkagem dinâmica é muito útil para bibliotecas
- Conhecidas pelo sistema como **bibliotecas compartilhadas**
  - **DLLs**
  - **Shared objects**

---

## Slide 13 — Alocação Contígua

- Memória principal deve comportar processos do SO e do usuário
- Recurso limitado, deve alocar de maneira eficiente
- Alocação contígua é uma alternativa simples
- Dividimos a memória em duas **partições**:
  - SO, armazenamento no fim da memória junto com o vetor de interrupções (handlers)
  - Processos de usuário alocados na outra ponta da memória (endereços baixos)
  - Cada processo recebe uma região contínua da memória

---

## Slide 14 — Alocação Contígua

- Registradores de relocação usadas para proteger processos do usuário uns dos outros, e de mudanças durante o uso do sistema
  - Registrador base contém o valor do menor endereço físico do programa
  - Registrador de limite contém o tamanho do espaço lógico - endereços lógicos devem ser menores que o limite
  - MMU mapeia endereços lógicos *dinamicamente*
  - Podemos permitir situações como código do kernel sendo **adaptável** e mudando de tamanho

---

## Slide 15 — Suporte de Hardware para relocação

### Diagrama — Suporte de hardware para registrador de limite e relocação

```text
                   +----------+      +------------+
                   |  limit   |      | relocation |
                   | register |      |  register  |
                   +----+-----+      +-----+------+
                        |                  |
                        v                  v
+-----+  logical      /---\    yes       ( + )   physical    +--------+
| CPU | ------------> | < | ----------->       ------------> | memory |
+-----+  address      \---/                      address     +--------+
                        | no
                        v
              trap: addressing error
```

---

## Slide 16 — Partição variável

- Alocação de múltiplas partições
  - Multiprogramação limitado pela capacidade de particionamento
  - **Partições de tamanho variável** para eficiência (baseado nas demandas do processo)
  - **Brecha** – bloco de memória disponível; *espaços* sem memória útil espalhados pela memória
  - Quando um processo é iniciado, é alocado para uma brecha que comporta o tamanho de sua memória
  - Processos encerrando liberam um espaço novo para brechas
  - SOs mantém informações sobre:
    - a) partiçoes alocadas
    - b) partições livres (brechas)

### Diagrama — Evolução das partições variáveis na memória (`high memory` $\rightarrow$ `low memory`)

```text
high     +-----------+       +-----------+       +-----------+       +-----------+
memory   |    OS     |       |    OS     |       |    OS     |       |    OS     |
         +-----------+       +-----------+       +-----------+       +-----------+
         | process 5 |       | process 5 |       | process 5 |       |  (brecha) |
         +-----------+       +-----------+       +-----------+       +-----------+
         |           |  ==>  |           |  ==>  | process 9 |  ==>  | process 9 |
         | process 8 |       |  (brecha) |       +-----------+       +-----------+
         |           |       |           |       |  (brecha) |       |  (brecha) |
         +-----------+       +-----------+       +-----------+       +-----------+
low      | process 2 |       | process 2 |       | process 2 |       | process 2 |
memory   +-----------+       +-----------+       +-----------+       +-----------+
```

1. Estado inicial: `OS`, `process 5`, `process 8`, `process 2`.
2. `process 8` termina, liberando uma brecha entre `process 5` e `process 2`.
3. `process 9` é alocado em parte da brecha, restando uma brecha menor entre `process 9` e `process 2`.
4. `process 5` termina, liberando outra brecha entre `OS` e `process 9`.

---

## Slide 17 — Alocação de armazenamento dinâmica

Como satisfazer uma requisição de tamanho **n** de uma lista de brechas?

- **First-fit:** Aloca a **primeira** brecha que é grande o suficiente
- **Best-fit:** Aloca a ***menor*** brecha grande o suficiente; busca deve ser feita ou ordenada por tamanho
  - Cria a menor brecha remanescente
- **Worst-fit:** Aloca a ***maior*** brecha; deve também ordenar ou buscar na lista
  - Cria a maior brecha remanescente

First-fit e best-fit são melhores que worst-fit em termos de velocidade e uso de armazenamento

---

## Slide 18 — Fragmentação

- **Fragmentação Externa** – espaço de memória total existe para satisfazer uma requisição, mas não é contíguo
- **Fragmentação Interna** – memória alocada pode ser um pouco maior que a memória necessária; essa diferença é a memória de uma partição não utilizada
- Análises usando first fit mostram que, dados *N* blocos alocados, 0.5 *N* blocos são perdidos pela fragmentação
  - 1/3 da memória não utilizável -> **regra dos 50 por cento**

---

## Slide 19 — Fragmentação

- Reduzir fragmentação externa por **compactação**
  - Reordenar o conteúdo da memória para colocar todos os blocos livres em um único grande bloco
  - É possível apenas se relocação for dinâmica, e feita em tempo de execução

---

## Slide 20 — Swapping

- Um processo pode ser trocado temporariamente para fora da memória e para dentro de um armazenamento secundário, e futuramente trazido de volta para a memória para resumir a execução
  - Espaço total da memória dos processos pode exceder o tamanho da memória
- **Armazenamento secundário** – disco grande o suficiente para acomodar cópias da memória de todos os processos para todos os usuários
- **Roll out, roll in** – variação de swapping usado para algoritmos de escalonamento por prioridade; processos de baixa prioridade devem ser trocados para fora, processos de alta prioridade podem ser carregados e executados
- Boa parte do swap é tempo de transferência; diretamente proporcional a quantidade de memória trocada
- Sistema mantém uma **fila de prontos** de processos que possuem trechos de memória no disco

---

## Slide 21 — Swapping

- O processo que foi trocado precisa voltar para o mesmo endereço?
- Depende do método de vínculo
- Versões de swapping são vistas em vários SOs ( UNIX, Linux, Windows…)
  - Swapping comumente desativado
  - Iniciado se um limite mínimo de memória alocada é ultrapassado
  - Desativado quando a demanda por memória diminui

---

## Slide 22 — Visão de Swapping

### Diagrama — Troca entre memória principal e armazenamento secundário (`backing store`)

```text
+-------------------+                              .-----------------------.
| operating system  |                             (      backing store      )
+-------------------+                             |`-----------------------'|
|                   |        (1) swap out         |   +---------------+     |
|                   | ==============================> |  process P_1  |     |
|                   |                             |   +---------------+     |
|                   |        (2) swap in          |       +---------------+ |
|    user space     | <================================== |  process P_2  | |
|                   |                             |       +---------------+ |
+-------------------+                              \_______________________/
     main memory                                         backing store
```

- **(1) swap out:** processo em `user space` (`main memory`) é movido para `process P₁` no `backing store`.
- **(2) swap in:** `process P₂` no `backing store` é trazido para `user space` (`main memory`).

---

## Slide 23 — Troca de Contexto durante Swap

- Se o próximo processo a ser alocado na CPU não está na memória, é necessário fazer swap em disco
- Tempo da troca de contexto pode ser muito alto
- Processo com 100MB, disco de 50MB/sec
  - 2s para enviar o processo para o disco
  - 2s para trazer outro processo de 100MB do disco
  - Tempo de troca de contexto: 4s
- Podemos melhorar se soubermos quais regiões de memória o processo realmente está usando
