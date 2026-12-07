# Aula 01 — Apresentação / Introdução

**Disciplina:** Fundamentos de Sistemas Operacionais  
**Professor:** Prof. Msc. Lucas Reis (`lucas.oliveira@puc-campinas.edu.br`)  
**Instituição / Semestre:** PUC-Campinas — Campinas, 2s/2026  
**Referência base nos slides:** *Operating System Concepts – 10th Edition* (Silberschatz, Galvin and Gagne ©2018)

---

## Slide 1 — Capa
- **Título:** Fundamentos de Sistemas Operacionais
- **Subtítulo:** Apresentação/Introdução
- **Professor:** Prof. Msc. Lucas Reis (`lucas.oliveira@puc-campinas.edu.br`)
- **Local/Período:** Campinas, 2s/2026

---

## Slide 2 — Objetivos
- **Fundamentos**
  - O que faz um SO, por que é essencial
- **Princípios de Design**
  - Como são desenvolvidos e as vantagens e desvantagens *(no slide: "desvantages")* de cada tipo
- **Estrutura de um SO**
  - Componentes majoritários e suas funções (processos, memória, armazenamento, segurança, …)
- **Gerenciamento de Recursos**
  - Como um SO gerencia e distribui seus recursos entre usuários e processos
- **Imagem ilustrativa:** Foto de um painel/telão de aeroporto exibindo a tela azul de erro do Windows (BSOD): `:( Your PC ran into a problem and needs to restart. We're just collecting some error info, and then we'll restart for you. 100% complete`.

---

## Slide 3 — Contato
- **E-mail**
  - `lucas.oliveira@puc-campinas.edu.br`
  - **Assunto: [SO - *Turma*]** *(em vermelho)*
- **Canvas**
  - Mensagens diretas

---

## Slide 4 — Canvas
- **Material**
  - Slides
    - **Se eu esquecer de algo, não tenham medo de me avisar** *(em vermelho)*
- **Avisos**
- **Notas**

---

## Slide 5 — Calendário

| Primeira Parte | Segunda Parte |
| :--- | :--- |
| - Introdução<br>- Processos, threads e sincronização<br>- Escalonamento e concorrência | - Gerenciamento de Arquivos<br>- Gerenciamento de Entrada/Saída<br>- Gerenciamento de Memória Virtual |

---

## Slide 6 — Bibliografia
1. **Abraham Silberschatz, Peter Galvin, Greg Gagne**  
   *Fundamentos de Sistemas Operacionais* — 9ª edição *(capa exibida: Operating System Concepts, Ninth Edition)*
2. **Andrew Tanenbaum, Herbert Bos** *(no slide: "herbert Bos")*  
   *Sistemas Operacionais Modernos* — 4ª edição
3. **Remzi H. Arpaci-Dusseau, Andrea C. Arpaci-Dusseau**  
   *Operating Systems: Three Easy Pieces*

---

## Slide 7 — Avaliação (Provas)

- **Parte 1 — Prova 1 - P1**
  - Eng. Soft T03 (seg) - **28/set**
  - Eng. Soft T02 (sex) - **09/out**
  - SI (sex) - **02/out**
- **Parte 2 — Prova 2 - P2**
  - Eng. Soft T03 (seg) - **30/nov**
  - Eng. Soft T02 (sex) - **04/dez**
  - SI (sex) - **23/nov**
- **Observação:** Aulas de dúvida na semana **anterior** às provas.

---

## Slide 8 — Avaliação (Seminário, Recuperação e Média)

- **Seminário** (**15%** da nota)
  - Apresentações sobre temas de sistemas operacionais
- **Recuperação**
  - Exame sobre o conteúdo da disciplina
    - Eng. Soft T03 (seg) - **14/dez**
    - Eng. Soft T02 (sex) - **11/dez**
    - SI (sex) - **11/dez**
  - Substitui sua menor nota
  - Nota final truncada em 5,0
  - **Requisitos:**
    - Ter feito ao menos uma das provas
      - *Prova entregue em branco não conta!* *(em vermelho)*
    - Ter entregue o seminário
    - Não ter extrapolado o limite de faltas
- **Fórmula da Média Final:**
  $$\text{Média Final} = P1 \times 0{,}425 + P2 \times 0{,}425 + S \times 0{,}15$$

---

## Slide 9 — Frequência
- Necessário **75% de frequência**
  - Chamadas feitas ao final da aula
- Atrasos e saídas antecipadas:
  - Tolerados em dias normais
  - Sem entrada após alguém sair em dia de prova
- Atestados devem passar pela secretaria
  - *Atestados de um dia não são válidos - usem seus 25% de faltas* *(em vermelho)*

---

## Slide 10 — Perguntas?
- **Perguntas?**

---

## Slide 11 — Nesta aula...
- Como definimos um sistema operacional
- Principais funcionalidades e responsabilidades
- Conceitos importantes:
  - **Kernel**
  - **Chamada de Sistema (Syscall)**

---

## Slide 12 — Estrutura do Computador Moderno
- **Diagrama:** *A von Neumann architecture*
  - **CPU (\*N)** contendo `thread of execution` e `cache`:
    - Troca com **memory** (`instructions and data`):
      - `<- instruction execution cycle ->` (entre `cache` e `memory`)
      - `<- data movement ->` (entre `cache` e `memory`)
    - Comunicação com **device (\*M)**:
      - `CPU -> device`: `I/O request`
      - `CPU <-> device`: `data`
      - `device -> CPU`: `interrupt`
  - **DMA (Direct Memory Access):** seta bidirecional entre `device (*M)` e `memory`.

---

## Slide 13 — O que é um Sistema Operacional?
- Um programa que age como intermediário entre o usuário e o hardware
- Objetivos de um SO:
  - Executar programas e facilitar a solução de problemas do usuário
  - Manter o sistema fácil de ser utilizado
  - Usar o hardware do computador de maneira eficiente

---

## Slide 14 — Visão Abstrata de um computador
- **Diagrama em camadas (de cima para baixo, com setas bidirecionais entre camadas adjacentes):**
  1. `user`
  2. `application programs` *(compilers, web browsers, development kits, etc.)*
  3. `operating system`
  4. `computer hardware` *(CPU, memory, I/O devices, etc.)*

---

## Slide 15 — O que Sistemas Operacionais fazem?
- Depende do ponto de vista…
- Usuários querem conveniência, **facilidade** e **bom desempenho**
  - Não se importam com **utilização de recursos**
- Computadores compartilhados como **mainframes** precisam agradar todos os usuários
  - SO é um **alocador de recursos** e **programa de controle**
- Usuários de sistemas dedicados como **workstations** possuem recursos próprios mas frequentemente usam recursos compartilhados de **servidores**
- Dispositivos móveis tem poucos recursos, focados em usabilidade e tempo de bateria
- Alguns computadores têm pouca ou nenhuma interface de usuário
  - Executam sem intervenção do usuário

---

## Slide 16 — Definição de Sistemas Operacionais
- Não há uma única definição aceita
- “Tudo que o fornecedor entrega com o sistema” é uma boa aproximação
- “O programa executando o tempo todo no computador” é o **kernel**
- O restante é:
  - *Programa de sistema* (vem com o SO, mas não é parte do kernel), ou
  - Um *programa de aplicação*, não associado ao SO
- SOs modernos de propósito geral e dispositivos móveis incluem ***middleware*** – conjunto de frameworks que provê serviços adicionais para desenvolvedores de aplicações
  - DirectX
  - NET Framework
  - *libc, GTK, Qt…*

---

## Slide 17 — O Kernel
- Núcleo do Sistema Operacional
- Responsável pelas decisões centrais
  - Gerenciar hardware (CPU, memória, dispositivos)
  - Executar/remover processos
  - “Ponte” entre software e hardware
- Foco do estudo da disciplina (quando falamos de SO, falamos do kernel)
- Exemplo: Kernel Linux *(imagem do Tux)*
  - Android
  - Roteadores
  - Embarcados
  - Backbone da internet
  - Top 500

---

## Slide 18 — Visão Abstrata de um computador (Destaque na Interface)
- Mesmo diagrama do Slide 14 (`user` <-> `application programs` <-> `operating system` <-> `computer hardware`), com um círculo vermelho destacando as setas entre `application programs` e `operating system`, apontando para `???` *(introduzindo o mecanismo de chamadas de sistema / transição de modo)*.

---

## Slide 19 — Modo de operação Dual
- Modo de operação **dual** permite ao SO proteger a si mesmo e componentes do sistema
  - **Modo usuário** e **modo kernel**
- **Bit de modo** providenciado pelo hardware
  - Consegue diferenciar quando o sistema está executando código de usuário ou kernel
  - Código de usuário -> bit de modo é “user”
  - Código do kernel -> bit de modo é “kernel”
- Como garantimos que o usuário não seta o bit de modo para kernel?
  - Transições de modo (**system call**) controlam o bit
- Algumas instruções são **privilegiadas**, executadas apenas no modo kernel

---

## Slide 20 — Transição de Modo - Chamada de Sistema
- **Diagrama:**
  - **user mode (`mode bit = 1`)** — bloco `user process`:
    1. `user process executing` -> `calls system call`
    2. Transição para o kernel via `trap` (`mode bit = 0`)
  - **kernel mode (`mode bit = 0`)** — bloco `kernel`:
    3. `execute system call`
    4. Retorno ao processo de usuário via `return` (`mode bit = 1`)
  - De volta ao `user process`:
    5. `return from system call`

---

## Slide 21 — Gerenciamento de Processos
- Um processo é um programa em execução.
  - Unidade de trabalho
  - Programa é uma ***entidade passiva***; processo é uma ***entidade ativa***.
- Processo precisa de recursos
  - CPU, memória, I/O, arquivos.
  - Dados de inicialização

---

## Slide 22 — Gerenciamento de Memória
- Para executar um programa, parte/todas as instruções precisam estar em memória
- Parte/todos os dados do programa precisam estar em memória
- Gerenciamento de memória determina o que está em memória e quando
  - Otimizando uso de CPU e tempo de resposta do computador ao usuário

---

## Slide 23 — Proteção e Segurança
- **Proteção** – mecanismos para controlar o acesso de processos ou usuários a recursos definidos pelo SO
- **Segurança** – defesa do sistema contra ataques externos
  - denial-of-service, vírus, roubo de identidade, roubo de serviço
- Sistemas controlam usuários, determinando quem pode fazer o que
  - Identidade de Usuário (**user ID**) inclui nome e número associado, um por usuário
  - Associa arquivos e processos controlados pelo usuário
  - Identificador de grupo (**group ID**) permite a definição e controle de conjuntos de usuários, associados a processos e arquivos
  - **Escalonamento de privilégios** permite a usuários alterarem seu ID para obter maior acesso/controle do sistema

---

## Slide 24 — Sistemas Operacionais Open-Source/Livre
- Sistemas operacionais disponíveis em formato código-fonte no lugar de binários **proprietários** e **código-fechado**
- Contrários a **proteção de cópia** e movimento **Digital Rights Management (DRM)**
- Iniciado pela **Free Software Foundation (FSF)**, com a licença **GNU Public License (GPL)**
  - Software livre e software *(no slide: "softweare")* open-source são ideias *(no slide: "ideías")* diferentes construídas por grupos de pessoas diferentes constituídas por grupos de pessoas diferentes
    - `https://www.gnu.org/philosophy/open-source-misses-the-point.en.html`
- Exemplos incluem **GNU/Linux** e **BSD UNIX** (incluindo o núcleo do **Mac OS X**), e muitos outros

---

## Slide 25 — Serviços do Sistema Operacional
- Sistemas operacionais propõem um ambiente de execução para uso de programas e usuários
- Conjunto de serviços providos pelo sistema operacional:
  - **Interface de Usuário** - Quase todos os sistemas operacionais possuem.
    - **Linha de Comando (CLI)**, **Interface Gráfica (GUI)**, **touch-screen**
  - **Execução de programa**
  - **Operações E/S**
  - **Manipulação do sistema de arquivos**

---

## Slide 26 — Serviços do Sistema Operacional (Diagrama Geral)
- **Diagrama em camadas:**
  - Topo: `user and other system programs`
  - Dentro de `operating system`:
    - `user interfaces`: `GUI` | `touch screen` | `command line`
    - Camada intermediária: `system calls`
    - Camada `services`:
      - Linha superior: `program execution` | `I/O operations` | `file systems` | `communication` | `resource allocation` | `accounting`
      - Linha inferior: `error detection` | `protection and security`
  - Base: `hardware`

---

## Slide 27 — Chamadas do Sistema
- Interface de programação para os serviços providos pelo SO
- Comumente escritas em linguagens de alto nível (C ou C++)
- Acessada por programas por meio de uma **Application Programming Interface (API)**, não chamadas diretas a *syscall*
- Interfaces mais comuns:
  - Win32 API (Windows)
  - POSIX API (UNIX, Linux, Mac OS X)
  - Java API (Java JVM)

---

## Slide 28 — Exemplo de Chamadas de Sistema
- Sequência de chamadas de sistema para copiar o conteúdo de um arquivo para outro (`source file` -> `destination file`)
- **Example System Call Sequence:**
  ```text
  Acquire input file name
    Write prompt to screen
    Accept input
  Acquire output file name
    Write prompt to screen
    Accept input
  Open the input file
    if file doesn't exist, abort
  Create output file
    if file exists, abort
  Loop
    Read from input file
    Write to output file
  Until read fails
  Close output file
  Write completion message to screen
  Terminate normally
  ```

---

## Slide 29 — API – Relação Chamada de Sistema/SO
- **Diagrama:**
  - Acima da linha de divisão (**user mode**): `user application` chama `open()`.
  - Linha de divisão: `system call interface`.
  - Abaixo da linha (**kernel mode**):
    - A `system call interface` consulta uma tabela indexada (índice `i`), que aponta para:
      - `open()`: `Implementation of open() system call` -> `...` -> `return`
    - O retorno sobe de volta pela `system call interface` para a `user application`.

---

## Slide 30 — Porque aplicações são específicas a um SO
- Aplicações compiladas para um sistema não são executáveis em outro sistema
- Cada SO propõe suas próprias *syscalls*
  - Formatos de arquivo, etc.
- Aplicações podem ser multi-plataforma (SO)
  - Linguagens interpretadas como Python e Ruby tem interpretadores para vários SOs
  - Aplicações escritas para linguagens que contém máquinas virtuais (Java - JVM)
  - Aplicações que usam linguagens com compiladores/bibliotecas multiplataforma, compiladas para seu SO desejado (C, C++, Rust)

---

## Slide 31 — Implementação de um SO
- Muita variação
  - Inicialmente escritos em assembly
  - Então linguagens como Algol, PL/1
  - Agora C, C++, Rust
- Muitas vezes uma mistura de diversas linguagens
  - Níveis mais baixos em assembly
  - Parte principal em C
  - Programas em C, C++, linguagens scriptadas como PERL, Python, shell scripts
- Linguagem de alto nível = maior **portabilidade**
  - Mais lento

---

## Slide 32 — Estrutura de um Kernel
- SOs de propósito geral são programas **enormes**
- Várias maneiras de estruturar um
  - Simples – MS-DOS
  - Monolítica – UNIX
  - Em camadas – an abstraction
  - Microkernel – Mach

---

## Slide 33 — Estrutura Monolítica – UNIX
- UNIX – limitado pelas funcionalidades do hardware, o UNIX original tinha estrutura limitada.
- UNIX consiste de duas partes:
  - Programas de sistema
  - Kernel
    - Tudo abaixo da interface de *syscalls* e acima do hardware
    - Provê o sistema de arquivos, escalonamento da CPU, gerenciamento de memória, etc…
    - Uma quantidade **enorme** de funções para um nível

---

## Slide 34 — Estrutura Tradicional UNIX
- Não é simples, mas não possui muitas camadas
- **Diagrama de camadas:**
  - `(the users)`
  - `shells and commands` / `compilers and interpreters` / `system libraries`
  - **Kernel** (englobando):
    - `system-call interface to the kernel`
    - Bloco central com 3 colunas:
      - `signals terminal handling` / `character I/O system` / `terminal drivers`
      - `file system` / `swapping block I/O system` / `disk and tape drivers`
      - `CPU scheduling` / `page replacement` / `demand paging` / `virtual memory`
    - `kernel interface to the hardware`
  - Hardware (3 colunas na base):
    - `terminal controllers / terminals` | `device controllers / disks and tapes` | `memory controllers / physical memory`

---

## Slide 35 — Estrutura de Sistemas Linux
- Monolítica + Modular
- **Diagrama (de cima para baixo):**
  - `applications` (com `glibc standard c library` integrada no canto inferior direito)
  - ↓ ↓
  - `system-call interface`
  - ↓ ↓
  - Núcleo em grade + drivers:
    - `file systems` | `CPU scheduler`
    - `networks (TCP/IP)` | `memory manager`
    - `block devices` | `character devices`
    - `device drivers`
  - ↓ ↓
  - `hardware`

---

## Slide 36 — Microkernels
- Deixa o máximo possível em espaço de usuário
- **Mach** é um exemplo de **microkernel**
  - O kernel do Mac OS X (**Darwin**) é baseado em Mach
- Comunicação ocorre entre módulos de usuário utilizando *passagem de mensagens*
- Benefícios:
  - Mais fácil de entender
  - Mais fácil de portar para outras arquiteturas
  - Mais seguro
- Malefícios:
  - Overhead de comunicação entre espaço de usuário e espaço de kernel

---

## Slide 37 — Estrutura de Microkernel
- **Diagrama:**
  - **user mode:** `application program`, `file system`, `device driver` (módulos separados no espaço de usuário)
  - **kernel mode (`microkernel`):** `interprocess communication`, `memory management` *(no slide: "managment")*, `CPU scheduling`
  - Comunicação entre `application program` <-> `file system` e `file system` <-> `device driver` passa pelo microkernel por meio de `messages` (setas pontilhadas descendo ao microkernel e subindo ao módulo destino).
  - **hardware:** abaixo do microkernel, conectado ao microkernel por setas verticais bidirecionais.
