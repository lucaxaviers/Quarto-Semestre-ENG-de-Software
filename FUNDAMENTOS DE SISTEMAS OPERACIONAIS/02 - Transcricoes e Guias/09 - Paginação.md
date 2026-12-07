# Paginação

- **Disciplina:** Fundamentos de Sistemas Operacionais
- **Professor:** Prof. Msc. Lucas Reis (`lucas.oliveira@puc-campinas.edu.br`)
- **Instituição / Semestre:** PUC-Campinas — 2s/2026
- **Referência dos slides:** *Operating System Concepts – 10th Edition*, Silberschatz, Galvin and Gagne ©2018 (Seções 9.2 a 9.18)

---

## Slide 1 — Capa

**Fundamentos de Sistemas Operacionais**

**Paginação**

- Prof. Msc. Lucas Reis
- `lucas.oliveira@puc-campinas.edu.br`
- Campinas, 2s/2026

---

## Slide 2 — Paginação

- Espaço de endereçamento físico do processo pode ser não-contíguo; Processos recebem memória física conforme sua disponibilidade
  - Evita fragmentação **externa**
- Memória física é dividida em blocos de tamanho fixo chamados **frames**
  - Potência de 2, entre 512 bytes e 16 MB
- Divide espaço lógico em blocos de tamanho fixo chamados **páginas**
- SO acompanha frames livres
- Para executar um programa de ***N*** páginas, precisamos encontrar ***N*** frames livres
- Criar uma **tabela de páginas** para traduzir endereços lógicos para físicos
- Ainda há **fragmentação interna**

---

## Slide 3 — Tradução de Endereços

- Endereços gerados pela CPU divididos em:
  - **Número da página** (*p*) – índice da **tabela de páginas** que contém o endereço base de cada página na memória física
  - **Deslocamento** (*d*) – combinado com o endereço base para definir o endereço físico enviado para a MMU

**Estrutura do endereço lógico:**

| page number | page offset |
| :---: | :---: |
| `p` | `d` |
| `m - n` bits | `n` bits |

- Para espaço de endereçamento $2^m$ e páginas de tamanho $2^n$

---

## Slide 4 — Hardware de Paginação

**Diagrama do fluxo de tradução de endereços no hardware:**

```text
               logical address
                    +---+---+
+-------+           | p | d |----------------------+
|  CPU  |---------->+---+---+                      |
+-------+             |                            |
                      | p (índice)                 v  physical address
                      |    +-----------+         +---+---+
                      |    |    ...    |         | f | d |--------->+-------------+  0x000
                      |    |    ...    |         +---+---+          |   frame e   |
                      |    |    ...    |           ^                +-------------+
                      +--->+-----------+           |                |             |
                           |     f     |-----------+       d ------>|   frame f   |
                           +-----------+                            | (destacado) |
                           |    ...    |                            +-------------+  0xfff
                           |    ...    |                            |   frame g   |
                           +-----------+                            +-------------+
                            page table                              physical memory
```

1. A **CPU** gera um **logical address** composto por `p` (número da página) e `d` (deslocamento).
2. O campo `p` é usado como índice na **page table**, onde se obtém o número do frame `f`.
3. O número do frame `f` é concatenado com o deslocamento `d` para formar o **physical address** (`f | d`).
4. Esse endereço físico localiza na **physical memory** a posição exata deslocada de `d` bytes dentro do `frame f` (cujos limites ilustrados vão de `0x000` a `0xfff`, entre `frame e` e `frame g`).

---

## Slide 5 — Modelo de Paginação - Memória Lógica e Física

**Mapeamento entre memória lógica, tabela de páginas e memória física:**

| Memória Lógica (`logical memory`) | Tabela de Páginas (`page table`) | Memória Física (`physical memory`) |
| :--- | :---: | :--- |
| `page 0` | Índice `0` → Frame `1` | Frame `0`: *(livre)* |
| `page 1` | Índice `1` → Frame `4` | Frame `1`: `page 0` |
| `page 2` | Índice `2` → Frame `3` | Frame `2`: *(livre)* |
| `page 3` | Índice `3` → Frame `7` | Frame `3`: `page 2` |
| | | Frame `4`: `page 1` |
| | | Frame `5`: *(livre)* |
| | | Frame `6`: *(livre)* |
| | | Frame `7`: `page 3` |

*(Na figura, os frames `0`, `2`, `5` e `6` aparecem em azul-claro indicando disponibilidade; os frames `1`, `3`, `4` e `7` aparecem em cinza com as respectivas páginas mapeadas.)*

---

## Slide 6 — Exemplo de Paginação

- Endereço lógico: $n = 2$ e $m = 4$. Usando páginas de 4 bytes e memória física de 32 bytes (8 páginas)

**Representação detalhada do exemplo:**

- **Memória Lógica (`logical memory`, endereços 0 a 15):**

| Página | Endereço Lógico | Conteúdo |
| :---: | :---: | :---: |
| 0 | `0` | `a` |
| 0 | `1` | `b` |
| 0 | `2` | `c` |
| 0 | `3` | `d` |
| 1 | `4` | `e` |
| 1 | `5` | `f` |
| 1 | `6` | `g` |
| 1 | `7` | `h` |
| 2 | `8` | `i` |
| 2 | `9` | `j` |
| 2 | `10` | `k` |
| 2 | `11` | `l` |
| 3 | `12` | `m` |
| 3 | `13` | `n` |
| 3 | `14` | `o` |
| 3 | `15` | `p` |

- **Tabela de Páginas (`page table`):**

| Página (`p`) | Frame (`f`) |
| :---: | :---: |
| `0` | `5` |
| `1` | `6` |
| `2` | `1` |
| `3` | `2` |

- **Memória Física (`physical memory`, endereços 0 a 31, frames de 4 bytes):**

| Frame | Endereço Base (Físico) | Conteúdo (4 bytes) |
| :---: | :---: | :--- |
| 0 | `0` | *(livre)* |
| 1 | `4` | `i`, `j`, `k`, `l` *(page 2)* |
| 2 | `8` | `m`, `n`, `o`, `p` *(page 3)* |
| 3 | `12` | *(livre)* |
| 4 | `16` | *(livre)* |
| 5 | `20` | `a`, `b`, `c`, `d` *(page 0)* |
| 6 | `24` | `e`, `f`, `g`, `h` *(page 1)* |
| 7 | `28` | *(livre)* |

---

## Slide 7 — Paginação - Calculado Fragmentação Interna

- Tamanho da página = 2048 bytes
- Tamanho do processo = 72766 bytes
- 35 páginas + 1086 bytes
- Fragmentação interna de $2048 - 1086 = 962$ bytes
- Pior caso = 1 frame - 1 byte
- Em média, ½ frame
- Frames menores valem a pena?
  - Cada página precisa de memória na tabela de páginas para contabilizar
  - Frames menores = mais frames = estruturas de dados maiores
- Tamanho de páginas crescendo com o tempo
  - Linux e Windows - 4KB ou 2 MB (huge pages)

---

## Slide 8 — Frames Livres

**Diagrama: Alocação de frames livres para um novo processo (`new process` com `page 0`, `page 1`, `page 2`, `page 3`)**

### (a) Before allocation
- **`free-frame list`:** `14`, `13`, `18`, `20`, `15`
- **Processo a alocar (`new process`):** `page 0`, `page 1`, `page 2`, `page 3`
- **Estado dos frames na memória física (frames 13 a 21):**
  - `13`: livre
  - `14`: livre
  - `15`: livre
  - `16`: ocupado
  - `17`: ocupado
  - `18`: livre
  - `19`: ocupado
  - `20`: livre
  - `21`: ocupado

### (b) After allocation
- **`free-frame list`:** `15`
- **Tabela de páginas do novo processo (`new-process page table`):**
  - `0` → `14`
  - `1` → `13`
  - `2` → `18`
  - `3` → `20`
- **Estado dos frames na memória física (frames 13 a 21):**
  - `13`: `page 1`
  - `14`: `page 0`
  - `15`: livre
  - `16`: ocupado
  - `17`: ocupado
  - `18`: `page 2`
  - `19`: ocupado
  - `20`: `page 3`
  - `21`: ocupado

---

## Slide 9 — Implementação da Tabela de Páginas

- Tabela de páginas é armazenada em memória
  - **Page-table base register (PTBR)** - aponta para a tabela de páginas
  - **Page-table length register (PTLR)** indica o tamanho da tabela de páginas
- Qualquer acesso a dados/instruções precisa de dois acessos à memória
  - Um para a tabela de páginas e outro para o dado/instrução
  - **Muito lento**
- O problema de dois acessos pode ser resolvido com o uso de um hardware de busca rápido chamado de **translation look-aside buffers (TLBs)**

---

## Slide 10 — Translation Look-Aside Buffer

- A TLB pode armazenar identificadores únicos de processo (**ASIDs**) em cada linha
  - Caso contrário, limpamos a TLB após cada troca de contexto
- TLBs são pequenas (64 a 1,024 linhas)
- Para cada miss da TLB, o valor é carregado na TLB para futuros acessos mais rápidos
  - Precisamos considerar como substituir as linhas quando a TLB está cheia

---

## Slide 11 — Hardware

- Memória associativa - busca paralela

| Page # | Frame # |
| :---: | :---: |
| | |
| | |
| | |
| | |

- Address translation `(p, d)`
  - If `p` is in associative register, get `frame #` out
  - Otherwise get `frame #` from page table in memory

---

## Slide 12 — Paging Hardware With TLB

**Diagrama do hardware de paginação com TLB:**

```text
               logical address
                    +---+---+
+-------+           | p | d |---------------------------------------+
|  CPU  |---------->+---+---+                                       |
+-------+             |                                             |
                      |     page     frame                          v  physical
                      |    number    number                       +---+---+  address
                      |   +-------+-------+                       | f | d |--------->+----------+
                      +-->|       |       |                       +---+---+          |          |
                      +-->|       |       |   TLB hit               ^  ^             |          |
                      +-->|       |       |-------------------------+  |             | physical |
                      +-->|       |       |                            |             |  memory  |
                      +-->|       |       |                            |             |          |
                      +-->|       |       |                            |             |          |
                      |   +-------+-------+                            |             +----------+
                      |          TLB                                   |
                      |                                                |
                      |   TLB miss      +-------+                      |
                      +---------------->|  ...  |                      |
                                    p { |   f   |----------------------+
                                        |  ...  |
                                        +-------+
                                        page table
```

1. A **CPU** gera o **logical address** `[ p | d ]`.
2. O número da página `p` é comparado simultaneamente (busca paralela) com todas as entradas de `page number` na **TLB**.
3. **TLB hit:** se `p` está na TLB, o `frame number` `f` correspondente é retornado imediatamente e combinado com `d` para formar o **physical address** `[ f | d ]` na **physical memory**.
4. **TLB miss:** se `p` não está na TLB, `p` indexa a **page table** na memória principal para obter `f`, que então é combinado com `d` para formar o **physical address** `[ f | d ]` na **physical memory**.

---

## Slide 13 — Tempo de Acesso

- Proporção de hit - porcentagem de vezes que um número é encontrado na TLB
- 80% de hit significa que encontramos uma página na TLB 80% das vezes
- Suponha 10 ns para acessar a memória
  - Se encontramos a página desejada na TLB (hit), o acesso a memória leva 10 ns
  - Caso contrário, são dois acessos a memória = 20 ns
- **Effective Access Time (EAT)**
  - $\text{EAT} = 0.80 \times 10 + 0.20 \times 20 = 12\text{ ns}$
  - 20% de slowdown no acesso
- Num cenário mais realista, suponha 99% de hit
  - $\text{EAT} = 0.99 \times 10 + 0.01 \times 20 = 10.1\text{ ns}$
  - apenas 1% de slowdown

---

## Slide 14 — Proteção de Memória

- Proteção de memória implementada ao associar um bit de proteção para cada frame
  - leitura, escrita e talvez execução
- Bit **válido-inválido** para cada entrada na tabela de páginas:
  - “válido” indica que a página está presente no espaço lógico do programa
  - “inválido”, caso contrário
  - Ou usamos **page-table length register (PTLR)**

---

## Slide 15 — Bit Válido (v) ou Inválido (i)

**Diagrama de proteção com bit válido (`v`) ou inválido (`i`):**

- **Espaço de Endereçamento Lógico:**
  - Endereço inicial `00000` → `page 0`
  - `page 1`
  - `page 2`
  - `page 3`
  - `page 4`
  - `page 5` (último endereço válido do programa em `10,468`; limite da página em `12,287`)

- **Tabela de Páginas (`page table`):**

| Índice | `frame number` | `valid–invalid bit` |
| :---: | :---: | :---: |
| `0` | `2` | `v` |
| `1` | `3` | `v` |
| `2` | `4` | `v` |
| `3` | `7` | `v` |
| `4` | `8` | `v` |
| `5` | `9` | `v` |
| `6` | `0` | `i` |
| `7` | `0` | `i` |

- **Memória Física:**
  - Frame `0`: *(livre)*
  - Frame `1`: *(livre)*
  - Frame `2`: `page 0`
  - Frame `3`: `page 1`
  - Frame `4`: `page 2`
  - Frame `5`: *(livre)*
  - Frame `6`: *(livre)*
  - Frame `7`: `page 3`
  - Frame `8`: `page 4`
  - Frame `9`: `page 5`
  - `...`
  - `page n`

---

## Slide 16 — Páginas Compartilhadas

- **Código compartilhado**
  - Uma cópia de código somente-leitura (**reentrante**) compartilhado entre vários processos
  - Similar a múltiplas threads compartilhando o mesmo espaço de memória do processo
  - Útil também para comunicação entre processos
- **Código privado e dados**
  - Cada processo possui uma cópia

---

## Slide 17 — Exemplo de Páginas Compartilhadas

**Diagrama com três processos ($P_1$, $P_2$ e $P_3$) compartilhando as páginas da biblioteca `libc`:**

- **Memória lógica dos processos (`process P₁`, `process P₂`, `process P₃`):**
  - Cada processo possui em seu espaço lógico as páginas `libc 1`, `libc 2`, `libc 3`, `libc 4`, seguidas de suas páginas privadas (`...`).

- **Tabelas de páginas (`page table for P₁`, `page table for P₂`, `page table for P₃`):**

| Índice (Página) | `page table for P₁` | `page table for P₂` | `page table for P₃` |
| :---: | :---: | :---: | :---: |
| `0` (`libc 1`) | `3` | `3` | `3` |
| `1` (`libc 2`) | `4` | `4` | `4` |
| `2` (`libc 3`) | `6` | `6` | `6` |
| `3` (`libc 4`) | `1` | `1` | `1` |
| `4+` (dados/código privado) | `...` | `...` | `...` |

- **Memória Física (`physical memory`, frames `0` a `9`):**
  - Frame `0`: *(vazio)*
  - Frame `1`: `libc 4`
  - Frame `2`: *(vazio)*
  - Frame `3`: `libc 1`
  - Frame `4`: `libc 2`
  - Frame `5`: *(vazio)*
  - Frame `6`: `libc 3`
  - Frame `7`: *(vazio)*
  - Frame `8`: *(vazio)*
  - Frame `9`: *(vazio)*

---

## Slide 18 — Paginação e Swapping

**Diagrama de movimentação de páginas entre memória principal (`main memory`) e armazenamento secundário (`backing store`):**

- **Memória Principal (`main memory`):**
  - *(Espaço livre no topo)*
  - **`process A`:** páginas `a`, `b` *(hachurada / page out)*, `c` *(hachurada / page out)*, `d`, `e` *(hachurada / page out)*
  - *(Espaço livre intermediário)*
  - **`process B`:** páginas `f` *(hachurada / page in)*, `g`, `h` *(hachurada / page in)*, `i`, `j` *(hachurada / page in)*
  - *(Espaço livre na base)*

- **Operações ilustradas:**
  - **`page out`:** seta da região do `process A` na `main memory` transferindo as páginas `b`, `c` e `e` para os slots `4`, `5` e `6` do `backing store`.
  - **`page in`:** seta dos slots `17` (`f`), `18` (`h`) e `19` (`j`) do `backing store` carregando essas páginas para a região do `process B` na `main memory`.

- **Mapa de slots do `backing store` (slots `0` a `23`):**

| Linha | Coluna 1 | Coluna 2 | Coluna 3 | Coluna 4 |
| :---: | :---: | :---: | :---: | :---: |
| 1 | `0`: *(vazio)* | `1`: *(vazio)* | `2`: *(vazio)* | `3`: *(vazio)* |
| 2 | `4`: `b` | `5`: `c` | `6`: `e` | `7`: *(vazio)* |
| 3 | `8`: *(vazio)* | `9`: *(vazio)* | `10`: *(vazio)* | `11`: *(vazio)* |
| 4 | `12`: *(vazio)* | `13`: *(vazio)* | `14`: *(vazio)* | `15`: *(vazio)* |
| 5 | `16`: *(vazio)* | `17`: `f` | `18`: `h` | `19`: `j` |
| 6 | `20`: *(vazio)* | `21`: *(vazio)* | `22`: *(vazio)* | `23`: *(vazio)* |
