# Gerenciamento de E/S e Disco (Sistemas de Arquivos)

- **Disciplina:** Fundamentos de Sistemas Operacionais
- **Professor:** Prof. Msc. Lucas Reis (`lucas.oliveira@puc-campinas.edu.br`)
- **Instituição / Semestre:** PUC-Campinas, 2s/2025
- **Referência dos slides:** *Operating System Concepts – 10th Edition*, Silberschatz, Galvin and Gagne ©2018 (Seções 12.2–12.12 e 11.13–11.28)

---

## Slide 1 — Capa

**Fundamentos de Sistemas Operacionais**

Gerenciamento de E/S e Disco

Prof. Msc. Lucas Reis  
*lucas.oliveira@puc-campinas.edu.br*

Campinas, 2s/2025

---

## Slide 2 — Visão Geral

- Gerenciamento E/S é componente integral do funcionamento de um SO
  - Parte fundamental das operações de um sistema
  - Dispositivos E/S variam **muito**
  - Diversos métodos de controle
  - Gerenciamento de performance
  - Novos tipos de dispositivo surgem o tempo todo
- Portas, barramentos e controlares se conectam com diversos dispositivos
- **Drivers de dispositivo** encapsulam detalhes de maneira abstrata
  - Permitindo acesso uniforme a dispositivos de E/S

---

## Slide 3 — Visão Geral do barramento

Diagrama da arquitetura de barramentos e conexões entre CPU, memória e dispositivos de E/S:

```text
+-----------+        +-------------+
|  monitor  |        |  processor  |
+-----------+        +-------------+
      |                     |
      |                     +----------+---------+
      |                     |                    |
+------------+      +---------------+      +-----------+
|  graphics  |      | bridge/memory |------|   cache   |
| controller |      |  controller   |      +-----------+
+------------+      +---------------+
      |                     |              +-----------+
      |                     +--------------|  memory   |
      |                     |              +-----------+
======|=====================|===================================  PCIe bus
             |                             |
     +----------------+          +--------------------+
     | SAS controller |          |   expansion bus    |    +----------+
     +----------------+          |     interface      |    | keyboard |
       |   |   |   |             +--------------------+    +----------+
       v   v   v   v                       |                     |
     (disk)(disk)(disk)(disk)              |                     |
                                 ==========|=====================|======  expansion bus
                                           |                     |
                                     +-----------+         +-----------+
                                     | USB port  |         | USB port  |
                                     +-----------+         +-----------+
```

- **Nível superior:** `monitor` conectado ao `graphics controller`; `processor` conectado ao `cache` e ao `bridge/memory controller` (que também se conecta à `memory`).
- **Barramento principal (`PCIe bus`):** conecta `graphics controller`, `bridge/memory controller`, `SAS controller` e `expansion bus interface`.
- **Armazenamento:** `SAS controller` conecta-se a quatro dispositivos `disk`.
- **Barramento de expansão (`expansion bus`):** conectado ao `PCIe bus` via `expansion bus interface`; interliga `keyboard` e duas portas `USB port`.

---

## Slide 4 — Hardware E/S

- Dispositivos possuem endereços, acessados por
  - Instruções diretas de E/S
  - **E/S mapeada para memória** (**MMIO**)
    - Dados e registradores do dispositivo mapeados para o espaço de memória do processador
    - Especialmente para dispositivos com grande espaço de endereçamento
- Controle feito por quatro registradores
  - **data-in:** lido pelo host para buscar input
  - **data-out:** escrito para enviar output
  - **status:** bits que informam o estado atual de transmissão de dados
  - **control:** escrito pelo host para iniciar um comando (ler/escrever, tamanho do barramento, …)

---

## Slide 5 — Polling

- Para cada byte de I/O
  1. Ler o bit de ocupado do registrador de status até que seja 0
  2. Host seta registrador de controle para sinalizar escrita/leitura e escreve no registrador *data-out* em caso de escrita
  3. Host seta o bit de controle para sinalizar escrita concluída
  4. Controlador seta bit de ocupado do registrador de status
  5. Controlador limpa os bits de ocupado, erro e escrita concluída após encerrar a transferência
- Passo 1 => **espera-ocupada**
  - Razoável se o dispositivo é rápido
  - Ineficiente se o dispositivo é lento
  - CPU pode trocar de tarefa?
    - Sim, mas se perder um ciclo dados são perdidos

---

## Slide 6 — Interrupções

- Polling pode precisar de apenas três ciclos de instrução
  - Ler status, saltar se não for zero
  - Porém, ocupamos a CPU sem motivo se o dispositivo nunca está livre. Como melhorar?
- **Interrupção da CPU** ativada por dispositivo E/S
  - Checada pelo processador após cada instrução
- **Handler de interrupções** recebe interrupções
  - **Mascaráveis** para ignorar ou atrasar interrupções
- **Vetor de interrupções** para dispachar interrupções para o handler correto
  - Troca de contexto no início e fim
  - Baseada em prioridades
  - Algumas **não-mascaráveis**

---

## Slide 7 — Ciclo de I/O para interrupções

Fluxo de execução entre `CPU` e `I/O controller`:

```text
               CPU                                      I/O controller
                1
      +--------------------------+     2
  +-->| device driver initiates  |------------------->+--------------------+
  |   |           I/O            |                    |    initiates I/O   |
  |   +--------------------------+                    +--------------------+
  |                 :                                           |
  |   CPU executing checks for                                  | 3
  |   interrupts between instructions                           v
  |                 v                                 +--------------------+
  |   +--------------------------+     4              | input ready, output|
  |   | CPU receiving interrupt, |<-------------------| complete, or error |
  |   |  transfers control to    |                    | generates interrupt|
  |   |    interrupt handler     |                    |       signal       |
  |   +--------------------------+                    +--------------------+
  |                 |
  |                 | 5
  |                 v
  |   +--------------------------+
  |   |    interrupt handler     |
  |   |     processes data,      |
  |   |  returns from interrupt  |
  |   +--------------------------+
  |                 |
  |                 | 6
  |                 v
7 |   +--------------------------+
  +---|       CPU resumes        |
      |      processing of       |
      |     interrupted task     |
      +--------------------------+
```

1. *(CPU)* `device driver initiates I/O`
2. *(CPU -> I/O controller)* inicia a operação de E/S (`initiates I/O`). Enquanto isso, a CPU executa normalmente e verifica interrupções entre instruções (`CPU executing checks for interrupts between instructions`).
3. *(I/O controller)* Quando a entrada está pronta, a saída é concluída ou ocorre erro, gera sinal de interrupção (`input ready, output complete, or error generates interrupt signal`).
4. *(I/O controller -> CPU)* CPU recebe a interrupção e transfere o controle para o tratador de interrupções (`CPU receiving interrupt, transfers control to interrupt handler`).
5. *(CPU)* O tratador de interrupções processa os dados e retorna da interrupção (`interrupt handler processes data, returns from interrupt`).
6. *(CPU)* A CPU retoma o processamento da tarefa interrompida (`CPU resumes processing of interrupted task`).
7. *(CPU)* Retorna ao ciclo de novas operações de E/S pelo driver de dispositivo.

---

## Slide 8 — Interrupções

- Também usados para **exceções**
  - Morte do processo, ou crash no sistema por erro do hardware
- Page faults quando há erro de acesso na memória
- Chamadas de sistema por **trap** para acordar o kernel e executar a requisição
- Sistemas multi-CPU processam interrupções concorrentemente
- Usadas frequentemente, devem ser **rápidas**

---

## Slide 9 — Acesso direto à memória (DMA)

- Usados para evitar **I/O programada** (um byte por vez) para grande movimentação de dados
- Exige controlador **DMA**
- Bypass da CPU para transferir dados entre dispositivo e memória
- SO escreve bloco de comando DMA na memória
  - Endereço de entrada e destino
  - Modo de leitura ou escrita
  - Quantidade de bytes
  - Localização do bloco de comando para o controlador DMA
  - Controlador DMA rouba o acesso à memória da CPU
    - **Cycle stealing** - ainda é bastante eficiente
  - Quando encerrado, sinaliza à CPU que está tudo ok

---

## Slide 10 — Processo de transferência por DMA

Diagrama dos componentes e das 5 etapas de transferência por DMA:

```text
1. device driver is told to transfer drive2         +-------+
   data [bloco] to buffer at address "x"            |  CPU  |
                                                    +-------+
                                                        |
                                                        +--------+--------+
                                                        |                 |
2. device driver tells drive controller                 |             +-------+
   to transfer "c" bytes to buffer at address "x"       |             | cache |
                                                        |             +-------+
                                                        |
5. when c = 0, DMA interrupts   ======================================+===========
   CPU to signal transfer           CPU memory bus / controller       |  memory
   completion                   ================|=====================|  +------+
                                                |                     +--|x [ ] |
   =============================================|======================  |buffer|
                      |                    PCIe bus                      +------+
             +--------------------+
             |SAS drive controller|   3. drive controller initiates DMA transfer
             +--------------------+
                |              |      4. DMA controller transfers bytes to buffer
             +-----+        +-----+      "x", increasing memory address and
             |drive|        |drive|      decreasing "c" until c = 0
             |  1  |        |  2  |
             |     |        | [ ] |
             +-----+        +-----+
```

Etapas ilustradas na figura:
1. `device driver is told to transfer drive2 data [bloco verde] to buffer at address "x"`
2. `device driver tells drive controller to transfer "c" bytes to buffer at address "x"`
3. `drive controller initiates DMA transfer`
4. `DMA controller transfers bytes to buffer "x", increasing memory address and decreasing "c" until c = 0`
5. `when c = 0, DMA interrupts CPU to signal transfer completion`

---

## Slide 11 — Interface de E/S para aplicações

- Syscalls de E/S encapsulam diferentes dispositivos em classes genéricas
- Drivers de dispositivo escondem diferenças entre controladores E/S de camadas do kernel
- Novos dispositivos que usam protocolos já implementados não precisam de trabalho a mais
- Cada SO tem diferentes estruturas de subsistema de E/S

---

## Slide 12 — Estrutura E/S do Kernel

Diagrama em camadas separando **software** (azul) e **hardware** (cinza):

| Camada | Componentes |
| :--- | :--- |
| **Software — Kernel** | `kernel` |
| **Software — Subsistema de E/S** | `kernel I/O subsystem` |
| **Software — Drivers de dispositivo** | `SAS device driver` \| `keyboard device driver` \| `mouse device driver` \| `...` \| `PCIe bus device driver` \| `802.11 device driver` \| `USB device driver` |
| **Hardware — Controladores** | `SAS device controller` \| `keyboard device controller` \| `mouse device controller` \| `...` \| `PCIe bus device controller` \| `802.11 device controller` \| `USB device controller` |
| **Conexão** | Setas bidirecionais ($\updownarrow$) entre cada controlador e seus respectivos dispositivos |
| **Hardware — Dispositivos** | `SAS devices` \| `keyboard` \| `mouse` \| `...` \| `PCIe bus` \| `802.11 devices` \| `USB devices (disks, tapes, drives)` |

---

## Slide 13 — Estruturas de Armazenamento Em Massa

- Majoritariamente **Discos Rígidos** (**HDs**) e **memória não-volátil** (**NVM**)
- **HDs** compostos por discos com material magnético com cabeçotes de escrita e leitura
  - 60 a 250 rotações por segundo
  - **Taxa de transferência:** velocidade de transferência de dados entre disco e computador
  - **Tempo de posicionamento** (**tempo de acesso randômico**): tempo para mover o disco para o cilindro desejado (**tempo de busca**) e tempo para o setor rotacionar abaixo do disco (**latência de rotação**)
  - **Choque do cabeçote** ocorre quando o cabeçote faz contato com a superfície do disco 😢

---

## Slide 14 — Mecanismo de Cabeçote de Disco

Diagrama da estrutura mecânica de um disco rígido com múltiplos pratos:

- **`spindle`:** eixo central vertical ao redor do qual os pratos giram (`rotation`).
- **`platter`:** cada disco/prato magnético circular empilhado no eixo (ilustrados 3 pratos).
- **`track t`:** trilha circular concêntrica sobre a superfície de um prato.
- **`sector s`:** subdivisão/arco específico dentro de uma trilha (`track t`).
- **`cylinder c`:** conjunto vertical das trilhas de mesmo raio através de todos os pratos (indicado por linhas tracejadas verticais).
- **`read-write head`:** cabeçote de leitura e escrita posicionado sobre cada superfície do prato.
- **`arm`:** braço que sustenta cada `read-write head`.
- **`arm assembly`:** conjunto mecânico vertical que move todos os braços simultaneamente.

---

## Slide 15 — Disco Rígido

- Até 12 TB por disco
- Desempenho
  - Transferência – teórica – 6 Gb/sec
  - Transferência real – 1Gb/sec
  - Tempo de busca - 3 a 12 ms - 9ms comum para computadores desktop

*(À direita: fotografia de um disco rígido aberto exibindo o prato magnético e o conjunto atuador com braço e cabeçote.)*

---

## Slide 16 — Discos de Estado Sólido

- Mais caros por MB
- Podem ter menor tempo de vida útil - maior cuidado
- Menos capacidade
- Muito mais rápidos
- Barramento padrão SATA é muito lento -> conectados direto no PCI
- Sem partes móveis
  - Sem tempo de busca
  - Sem latência de rotação
- Podem ser escritos, lidos e apagados
  - Não podem ser *sobrescritos*
- Semicondutores NAND deterioram com o tempo
  - Tempo de vida medido em **drive writes per day** (**DWPD**)

*(À direita: fotografia de placa de um SSD com módulos de memória flash NAND e conector.)*

---

## Slide 17 — Gerenciamento do Disco

- **Formatação de baixo nível**, ou **formatação física** — Dividir o disco em setores que o controlador lê e escreve
  - Cada setor contém informações de cabeçalho, dados e código de correção de erros (**ECC**)
  - Geralmente 512 bytes de dados
- Para usar um disco para escrever arquivos, o SO precisa de suas próprias estruturas de dados
  - **Particiona** o disco em um ou mais grupos de cilindros, cada um como um disco lógico
  - **Formatação lógica** ou criar um sistema de arquivos

---

## Slide 18 — Gerenciamento do Disco

- **Partição root** contém o SO, outras partições contém outros dados (outros SOs, outros filesystems, dados crús, etc)
  - **Montada** em tempo de boot
  - Outras partições montadas automaticamente ou manualmente
- Em tempo de montagem, consistência do sistema de arquivos é checada
  - Metadados estão corretos?
    - Se não, corrigir e tentar novamente
    - Se sim, montar e permitir acesso
- Bloco de boot contém informações para carregar o kernel ou um *bootloader*

---

## Slide 19 — Gerenciamento do Disco

- Bloco de boot inicializa o sistema
  - Bootstrap armazenado em ROM, firmware
  - **Bootloader** armazenado em blocos de boot ou partição de boot

Diagrama à direita (*"Bootar por partição secundária no Windows (legado)"*):

```text
             +-------------+       +-----------+
             |     MBR     | - - > | boot code |
             +-------------+       +-----------+
partition 1  |             |       | partition |---+
             +-------------+ - - > |   table   |   |
partition 2  |             |       +-----------+   |
             +-------------+                       | boot partition
partition 3  |             |<----------------------+
             +-------------+
partition 4  |             |
             +-------------+
```

- O `MBR` no início do disco contém `boot code` e `partition table`.
- A `partition table` aponta para a `boot partition` (ilustrada em `partition 3`).

---

## Slide 20 — Arquivos

- Espaço contínuo de endereçamento lógico
- Tipos:
  - Dados
    - Numéricos
    - Caracteres
    - Binários
  - Programas
- Conteúdo definido pelo criador do arquivo

---

## Slide 21 — Atributos de Arquivo

- **Nome** – única informação em formato humano
- **Identificador** – número único que identifica o arquivo no sistema de arquivos
- **Tipo** – executável, dados, binário, etc
- **Localização**
- **Tamanho**
- **Proteção** - quem consegue ler, escrever, executar, …
- **Tempo, data, identificação do usuário**
- Informações estão na estrutura de arquivos, dentro do disco
  - Invisíveis ao usuário

---

## Slide 22 — Estrutura de Diretórios

- Coleção de dados com informações sobre outros arquivos

Diagrama:

```text
  (  ( )   ( )   ( )   ( )   ( )  )   <-- Diretório (entradas)
      |     |     |     |     |
      v     v     v     v     v
  ( [F 1] [F 2] [F 3] [F 4] [F n] )   <-- Arquivos
```

- Cada entrada na coleção do diretório aponta para um arquivo correspondente (`F 1`, `F 2`, `F 3`, `F 4`, `F n`).
- A estrutura de diretórios e arquivos está no disco

---

## Slide 23 — Diretórios em Árvore

Diagrama de estrutura de diretórios em árvore (nós retangulares representam diretórios com suas entradas; círculos representam arquivos):

- **`root`:** `[spell | bin | programs]`
  - **`spell`** $\rightarrow$ `[stat | mail | dist]`
    - `stat` $\rightarrow$ (arquivo)
    - `mail` $\rightarrow$ `[prog | copy | prt | exp]`
      - `prog` $\rightarrow$ subárvore esquerda `[list | obj | spell]` $\rightarrow$ 3 arquivos (`list` $\rightarrow$ arquivo, `obj` $\rightarrow$ arquivo, `spell` $\rightarrow$ arquivo)
      - `copy` $\rightarrow$ aponta para `all` na barra inferior `[list | obj | spell | all | last | first]` $\rightarrow$ arquivo
      - `prt` $\rightarrow$ aponta para `first` na barra inferior `[list | obj | spell | all | last | first]` $\rightarrow$ arquivo *(com `all`, `last` e `first` apontando cada um para seu respectivo arquivo)*
      - `exp` $\rightarrow$ (arquivo)
    - `dist` $\rightarrow$ (arquivo)
  - **`bin`** $\rightarrow$ `[find | count | hex | reorder]`
    - `find` $\rightarrow$ (arquivo)
    - `count` $\rightarrow$ (arquivo)
    - `hex` $\rightarrow$ (arquivo)
    - `reorder` $\rightarrow$ (arquivo)
  - **`programs`** $\rightarrow$ `[p | e | mail]`
    - `p` $\rightarrow$ `[reorder | list | find]`
      - `reorder` $\rightarrow$ (arquivo)
      - `list` $\rightarrow$ (arquivo)
      - `find` $\rightarrow$ (arquivo)
    - `e` $\rightarrow$ `[hex | count]`
      - `hex` $\rightarrow$ (arquivo)
      - `count` $\rightarrow$ (arquivo)
    - `mail` $\rightarrow$ (arquivo)

---

## Slide 24 — Diretórios em Grafo Acíclico

Diagrama de estrutura de diretórios em Grafo Acíclico Dirigido (DAG), permitindo compartilhamento de arquivos e subdiretórios:

- **`root`:** `[dict | spell]`
  - **`dict`** $\rightarrow$ `[list | all | w | count]`
    - `list` $\rightarrow$ (arquivo 1)
    - `all` $\rightarrow$ aponta para o mesmo arquivo que `w/list` (arquivo 2, compartilhado)
    - `w` $\rightarrow$ aponta para o subdiretório compartilhado `[list | rade | w7]`
    - `count` $\rightarrow$ aponta para um arquivo compartilhado (arquivo 3)
  - **`spell`** $\rightarrow$ `[count | words | list]`
    - `count` $\rightarrow$ aponta para o mesmo arquivo compartilhado que `dict/count` (arquivo 3)
    - `words` $\rightarrow$ aponta para o mesmo subdiretório compartilhado `[list | rade | w7]` que `dict/w`
    - `list` $\rightarrow$ (arquivo 4)
- **Subdiretório compartilhado `[list | rade | w7]`:**
  - `list` $\rightarrow$ (arquivo 2, também referenciado por `dict/all`)
  - `rade` $\rightarrow$ (arquivo 5)
  - `w7` $\rightarrow$ (arquivo 6)

---

## Slide 25 — Diretórios em Grafo

Diagrama de estrutura de diretórios em grafo geral (incluindo ciclo):

- **`root`:** `[avi | tc | jim]`
  - **`avi`** $\rightarrow$ `[text | mail | count | book]`
    - `text` $\rightarrow$ (arquivo 1)
    - `mail` $\rightarrow$ (arquivo 2)
    - `count` $\rightarrow$ aponta para o arquivo compartilhado abaixo de `[avi | count]/count` (arquivo 4)
    - `book` $\rightarrow$ aponta para o subdiretório compartilhado `[avi | count]`
  - **`tc`** $\rightarrow$ (arquivo 3)
  - **`jim`** $\rightarrow$ `[book | mail | unhex | hyp]`
    - `book` $\rightarrow$ aponta para o mesmo subdiretório compartilhado `[avi | count]`
    - `mail` $\rightarrow$ (arquivo 5)
    - `unhex` $\rightarrow$ aponta para o mesmo arquivo que `[unhex | hex]/unhex` (arquivo 6)
    - `hyp` $\rightarrow$ aponta para o subdiretório `[unhex | hex]`
- **Subdiretório `[avi | count]`:**
  - `avi` $\rightarrow$ seta aponta de volta para `book` no diretório `root/avi` (`[text | mail | count | book]`), formando um **ciclo**
  - `count` $\rightarrow$ (arquivo 4, compartilhado com `root/avi/count`)
- **Subdiretório `[unhex | hex]`:**
  - `unhex` $\rightarrow$ (arquivo 6, compartilhado com `root/jim/unhex`)
  - `hex` $\rightarrow$ (arquivo 7)

---

## Slide 26 — Proteção

- Dono/criador do arquivo deve escolher
  - O que pode ser feito
  - Por quem
- Tipos de Acesso
  - **Ler**
  - **Escrever**
  - **Executar**
  - **Append (acréscimo)**
  - **Deletar**
  - **Listar**

---

## Slide 27 — Permissões de acesso em Unix

- Modos de acesso: ler, escrever, executar
- Três classes de usuários em Unix/Linux

| Classe | Valor octal | $\Rightarrow$ | Bits (`RWX`) |
| :--- | :---: | :---: | :---: |
| a) **acesso do proprietário** | `7` | $\Rightarrow$ | `1 1 1` |
| b) **acesso do grupo** | `6` | $\Rightarrow$ | `1 1 0` |
| c) **acesso público** | `1` | $\Rightarrow$ | `0 0 1` |

Ilustração na parte inferior do slide (parcialmente cortada à direita na imagem original):

```text
owner   group   p[...]
  \       |      /
chmod    761   gam[...]
```

---

## Slide 28 — Listagem de Diretório em Unix

Exemplo de saída de listagem de arquivos e diretórios com permissões, links, proprietário, grupo, tamanho, data/hora e nome:

```text
-rw-rw-r--   1 pbg   staff    31200  Sep 3 08:30   intro.ps
drwx------   5 pbg   staff      512  Jul 8 09.33   private/
drwxrwxr-x   2 pbg   staff      512  Jul 8 09:35   doc/
drwxrwx---   2 pbg   student    512  Aug 3 14:13   student-proj/
-rw-r--r--   1 pbg   staff     9423  Feb 24 2003   program.c
-rwxr-xr-x   1 pbg   staff    20471  Feb 24 2003   program
drwx--x--x   4 pbg   faculty    512  Jul 31 10:31  lib/
drwx------   3 pbg   staff     1024  Aug 29 06:52  mail/
drwxrwxrwx   3 pbg   staff      512  Jul 8 09:35   test/
```
