# Processos e Threads

- **Disciplina:** Fundamentos de Sistemas Operacionais
- **Professor:** Prof. Msc. Lucas Reis (`lucas.oliveira@puc-campinas.edu.br`)
- **Instituição / Semestre:** PUC-Campinas — Campinas, 2s/2026
- **Referência base nos slides:** *Operating System Concepts – 10th Edition* (Silberschatz, Galvin and Gagne ©2018), slides 3.2 a 3.29

---

## Slide 1 — Capa

**Fundamentos de Sistemas Operacionais**  
**Processos e Threads**

- Prof. Msc. Lucas Reis (`lucas.oliveira@puc-campinas.edu.br`)
- Campinas, 2s/2026

---

## Slide 2 — Nesta aula...

- Fundamentação de processo, suas estruturas e os desafios de seu gerenciamento
- Estabelecimento do conceito de **thread**, paralelismo e concorrência
- Conceitos chave:
  - **Processo**
  - **`fork()`**
  - **PCB**
  - **Troca de Contexto**
  - **Thread**
  - **Paralelismo e Concorrência**

---

## Slide 3 — Definição de Processo

- Um SO executa um conjunto de programas na perspectiva de um processo
- **Processo** – um programa em execução de maneira sequencial. Não há execução paralela de instruções em um processo.
- Diversas partes:
  - Código - **seção texto**
  - Atividade: **contador de programa (PC)**, registradores do processo
  - **Pilha** - dados temporários
  - **Data** - variáveis globais
  - **Heap** - memória alocada dinamicamente

---

## Slide 4 — Definição de Processo

- Programa é **passivo** - armazenado em disco (**arquivo executável**); proceso *(sic)* é **ativo**
  - Programa => processo; após carregar seus dados na memória
- Um programa pode ser múltiplos processos
  - Considere múltiplos usuários no mesmo ambiente

---

## Slide 5 — Processo em Memória

Diagrama da disposição de um processo em memória (do endereço `0` na base até `max` no topo):

```text
max  +-------------------+
     |       stack       |
     +-------------------+
     |         |         |
     |         v         |
     |                   |  <- espaço livre para crescimento dinâmico
     |         ^         |
     |         |         |
     +-------------------+
     |       heap        |
     +-------------------+
     |       data        |
     +-------------------+
     |       text        |
  0  +-------------------+
```

- A pilha (`stack`) cresce para baixo (em direção ao `heap`).
- O `heap` cresce para cima (em direção à `stack`).

---

## Slide 6 — Memória de um programa em C

Diagrama relacionando segmentos de memória (de `low memory` na base até `high memory` no topo) a trechos de um programa em C:

```c
#include <stdio.h>
#include <stdlib.h>

int x;
int y = 15;

int main(int argc, char *argv[])
{
    int *values;
    int i;

    values = (int *)malloc(sizeof(int)*5);

    for(i = 0; i < 5; i++)
        values[i] = i;

    return 0;
}
```

**Mapeamento mostrado pelas setas no diagrama:**

| Segmento de Memória (`high` → `low`) | Elemento do código C correspondente |
| :--- | :--- |
| `argc, agrv` *(sic na figura)* | Parâmetros `int argc, char *argv[]` da função `main` |
| `stack` (cresce para baixo `↓`) | Variáveis locais `int *values;` e `int i;` |
| *(espaço livre entre stack e heap)* | — |
| `heap` (cresce para cima `↑`) | Memória alocada por `(int *)malloc(sizeof(int)*5)` |
| `uninitialized data` | Variável global não inicializada `int x;` |
| `initialized data` | Variável global inicializada `int y = 15;` |
| `text` | Código compilado do programa |

---

## Slide 7 — Estado do Processo

- Conforme um processo é executado, seu **estado** é alterado
  - **Novo:** Em criação
  - **Em execução:** Instruções estão sendo executadas
  - **Em espera:** O processo está esperando que algum evento ocorra
    - E/S, sinal, …
  - **Pronto:** Está aguardando atribuição a um processador
  - **Concluído:** O processo terminou sua execução

---

## Slide 8 — Diagrama de Estado do Processo

Diagrama de transições entre os cinco estados (`new`, `ready`, `running`, `waiting`, `terminated`):

```text
  ( new ) --[admitted]--> ( ready ) <---[interrupt]--- ( running ) --[exit]--> ( terminated )
                             ^  |                         ^    |
                             |  +---[scheduler dispatch]--+    |
                             |                                 |
                             +---[I/O or event completion]-- ( waiting ) <--[I/O or event wait]--
```

**Transições representadas:**
- `new` → `ready`: *admitted*
- `ready` → `running`: *scheduler dispatch*
- `running` → `ready`: *interrupt*
- `running` → `waiting`: *I/O or event wait*
- `waiting` → `ready`: *I/O or event completion*
- `running` → `terminated`: *exit*

---

## Slide 9 — Bloco de Controle do Processo (PCB)

Informações associadas a cada processo

- Estado do processo – executando, esperando, …
- Contador de Programa - próxima instrução a ser executada
- Registradores de CPU - relação de todos os valores a serem alimentados aos registradores
- Informações de escalonamento
- Informações de gerenciamento de memória
- Contadores - métricas de execução (CPU usada, tempo de clock gasto, …)
- Informações E/S – dispositivos alocados ao processo, lista de arquivos abertos

**Representação visual do PCB (estrutura em blocos empilhados):**

| Campos do PCB |
| :--- |
| `process state` |
| `process number` |
| `program counter` |
| `registers` |
| `memory limits` |
| `list of open files` |
| `• • •` |

---

## Slide 10 — Threads

- Até agora, todo processo possui uma *thread* de execução
- Imagine a possibilidade múltiplos contadores de programa por processo
  - Múltiplas instruções seriam executadas ao mesmo tempo
    - Múltiplas threads de controle -> **threads**
- Maior espaço para armazenamento de detalhes, múltiplos **PC** (program counter) no PCB

---

## Slide 11 — Troca de Contexto

A **troca de contexto** ocorre quando a CPU troca de um processo para outro

**Diagrama de sequência / linha do tempo da troca de contexto entre `process P₀`, `operating system` e `process P₁`:**

1. **`process P₀`**: está `executing` (seta azul descendo).
2. **`P₀` → `operating system`**: ocorre `interrupt or system call`. `P₀` passa para `idle` (enquanto `P₁` também está `idle`).
3. **`operating system`**:
   - executa `save state into PCB₀`
   - `⋮`
   - executa `reload state from PCB₁`
4. **`operating system` → `process P₁`**: `P₁` passa a `executing` (seta azul descendo).
5. **`P₁` → `operating system`**: ocorre `interrupt or system call`. `P₁` passa para `idle`.
6. **`operating system`**:
   - executa `save state into PCB₁`
   - `⋮`
   - executa `reload state from PCB₀`
7. **`operating system` → `process P₀`**: `P₀` volta a `executing` (seta azul descendo).

---

## Slide 12 — Troca de Contexto

- Quando a CPU troca para outro processo, o sistema deve **salvar o estado** do processo antigo e carregar o **estado salvo** para o novo processo por meio da **troca de contexto**
- **Contexto** de um processo está representado na PCB
- Troca de contexto é puramente gasto de recursos: nenhum trabalho útil é feito durante esse processo
  - Quanto mais complexo o SO e o PCB 🡺 mais longa a troca de contexto
- Dependente do suporte do hardware
  - algumas arquiteturas possuem muitos registradores na CPU 🡺 múltiplos contextos carregados de uma vez

---

## Slide 13 — Criação de Processos

- Processos **pai** criam processos **filhos**, que consequentemente criam outros processos, formando uma **árvore** de processos
- Geralmente, processos são identificados e gerenciados pelo **identificador do processo** (pid)
- Opções de compartilhamento de recursos
  - Pai e filho compartilham todos os recursos
  - Filhos compartilham um conjunto dos recursos do pai
  - Pai e filho não compartilham recursos
- Opções de execução
  - Pai e filho executam de maneira concorrente
  - Pai espera os filhos concluírem para executar

---

## Slide 14 — Criação de Processos

- Espaço de memória (endereços)
  - Filho copia o pai
  - Filho tem um programa carregado no lugar dele
- Exemplos em UNIX
  - chamada de sistema **`fork()`** cria novos processos
  - chamada de sistema **`exec()`** usada após **`fork()`** substitui o espaço de memória do filho por um novo programa
  - Processo pai chama **`wait()`**, esperando o filho concluir

**Diagrama do fluxo `fork()` / `exec()` / `wait()` / `exit()`:**

```text
                       parent (pid > 0)
                 +--------------------------+
                 |                          v
parent ---> ( pid = fork() )           ( wait() ) ---> parent resumes
                 |                          ^
                 | child (pid = 0)          |
                 +---> ( exec() ) ---> ( exit() )
```

---

## Slide 15 — Árvore de processos no Linux

Diagrama hierárquico de processos no Linux (com nome e `pid`):

```text
                     systemd (pid = 1)
                 /           |            \
                v            v             v
       logind (8415)   python (2808)   sshd (3028)
            |                               |
            v                               v
       bash (8416)                     sshd (3610)
        /        \                          |
       v          v                         v
   ps (9298)   vim (9204)              tcsh (4005)
```

- `systemd` (`pid = 1`)
  - `logind` (`pid = 8415`)
    - `bash` (`pid = 8416`)
      - `ps` (`pid = 9298`)
      - `vim` (`pid = 9204`)
  - `python` (`pid = 2808`)
  - `sshd` (`pid = 3028`)
    - `sshd` (`pid = 3610`)
      - `tcsh` (`pid = 4005`)

---

## Slide 16 — Separação de Processos - Exemplo em C

```c
#include <sys/types.h>
#include <stdio.h>
#include <unistd.h>

int main()
{
pid_t pid;

    /* fork a child process */
    pid = fork();

    if (pid < 0) { /* error occurred */
        fprintf(stderr, "Fork Failed");
        return 1;
    }
    else if (pid == 0) { /* child process */
        execlp("/bin/ls","ls",NULL);
    }
    else { /* parent process */
        /* parent will wait for the child to complete */
        wait(NULL);
        printf("Child Complete");
    }

    return 0;
}
```

---

## Slide 17 — Terminação do Processo

- Processos executam sua última instrução e pedem ao SO para serem deletados usando a chamada de sistema **`exit()`**
  - Recursos do processo são recuperados pelo SO
- Pais podem encerrar a execução de processos filho usando a chamada de sistema **`abort()`**. Algumas razões:
  - Filho excedeu a quantidade de recursos que poderia alocar
  - Tarefa alocada ao filho não é mais necessária
  - O pai está encerrando, e o SO em questão não permite que filhos coexistam sem um pai

---

## Slide 18 — Terminação do Processo

- Alguns SOs não permitem ao filho existir caso após a morte do pai. Se um processo morre, todos os filhos também são removidos
  - **término em cascata.** filhos, netos, …
  - O término é iniciado pelo SO
- O pai pode esperar o término de um processo filho utilizando a chama *(sic)* de sistema **`wait()`**.

  ```c
  pid = wait(&status);
  ```

- Se não há nenhum pai esperando (não chamou **`wait()`**), o processo é um **zumbi**
- Se o pai termina sem invocar **`wait()`**, o processo filho se torna **órfão**

---

## Slide 19 — Arquitetura Multiprocesso – Chrome Browser

- Muitos navegadores executavam como um único processo
  - Se um web site cria problema, o navegador inteiro trava ou morre
  - Google Chrome (e diversos outros navegadores) usa uma arquitetura multiprocesso com 3 tipos diferentes de processos:
  - **Navegador** gerencia interface de usuário, disco e E/S de rede
  - **Renderizador** processa a renderização de páginas, lida com HTML, Javascript. Um novo renderizador é criado para cada página aberta.
  - **Plug-in** para cada tipo de plug-in

**Ilustração do navegador Chrome:**
- Captura de tela do Google Chrome (`https://www.google.com/chrome/browser/desktop/`) exibindo quatro abas abertas: `Chrome Browser`, `OS-BOOK.COM`, `Wiley: Operating System Concepts...` e `BBC - Homepage`.
- Quatro setas vermelhas apontam do texto **"Each tab represents a separate process."** para cada uma das quatro abas.

---

## Slide 20 — Threads

- Boa parte das aplicações modernas é *multithread*
- Threads executam dentro de uma aplicação
- Múltiplas tarefas dentro da aplicação podem ser implementadas em threads separadas
  - Atualizar a tela
  - Buscar dados
  - Checagem de digitação
  - Responder requisição de rede
- Criar um processo é lento. Criar uma thread é rápido
- Simplifica código, aumenta eficiência
- Kernels são *multithread*

---

## Slide 21 — Processos Single e Multi-Thread

Diagrama comparativo entre `single-threaded process` (à esquerda) e `multithreaded process` (à direita):

- **`single-threaded process`:**
  - Recursos do processo: `code`, `data`, `files`
  - Estrutura de controle única: `registers`, `PC`, `stack`
  - Fluxo de execução único (`thread ->` apontando para uma linha ondulada)

- **`multithreaded process`:**
  - Recursos compartilhados entre todas as threads: `code`, `data`, `files`
  - Três threads independentes (cada coluna com seus próprios recursos de execução):
    - Thread 1: `registers`, `stack`, `PC` + fluxo de execução (linha ondulada)
    - Thread 2: `registers`, `stack`, `PC` + fluxo de execução (linha ondulada)
    - Thread 3: `registers`, `stack`, `PC` + fluxo de execução (linha ondulada) (`<- thread`)

---

## Slide 22 — Benefícios

- **Tempo de resposta** – permite execução se parte do processo está bloqueado (ex. interfaces gráficas)
- **Compartilhamento de recursos** – threads compartilham recursos do processo, mais fácil que memória compartilhada ou troca de mensagens
- **Economia** – mais “barato” que criação de processos, menor custo do que troca de contexto
- **Escalabilidade**– processos podem aproveitar a vantagem de arquiteturas multicore

---

## Slide 23 — Programação Multicore

- Sistemas **Multicore** ou **multiprocessadores** pressionam programadores. Desafios incluem:
  - **Dividir atividades**
  - **Equilíbrio de recursos**
  - **Divisão de dados**
  - **Dependência de dados**
  - **Testes e debugging**
- ***Paralelismo*** implica em um sistema que realiza mais de uma tarefa simultaneamente
- ***Concorrência*** suporta mais de uma tarefa progredindo
  - Arquiteturas single core - escalonador provê concorrência, mas não há paralelismo

---

## Slide 24 — Concorrência e Paralelismo

- **Execução concorrente em sistema single-core:**

```text
single core  | T₁ | T₂ | T₃ | T₄ | T₁ | T₂ | T₃ | T₄ | T₁ | ... |
             --------------------------------------------------> time
```

- **Paralelismo em sistema multicore:**

```text
core 1       | T₁ | T₃ | T₁ | T₃ | T₁ | ... |
core 2       | T₂ | T₄ | T₂ | T₄ | T₂ | ... |
             ----------------------------------> time
```

---

## Slide 25 — Programação Multicore

- Tipos de paralelismo
  - **Paralelismo de dados** – distribui subconjuntos do mesmo dado entre múltiplos cores, mesma operação em todos
    - Multiplicação de matrizes
    - Treinamento de rede neural
  - **Paralelismo de tarefas** – distribui threads entre cores, cada uma executando uma tarefa diferente
    - Webserver
    - Codificação/decodificação de vídeo

---

## Slide 26 — Paralelismo de dados e tarefas

Diagrama comparando `data parallelism` e `task parallelism` em 4 cores (`core 0`, `core 1`, `core 2`, `core 3`):

- **`data parallelism`:**
  - Bloco `data` particionado em 4 partes iguais; cada partição possui uma seta vertical apontando diretamente para um core distinto (`core 0`, `core 1`, `core 2`, `core 3`).

```text
                   data
       +-------+-------+-------+-------+
       |   |   |   |   |   |   |   |   |
       +---|---+---|---+---|---+---|---+
           v       v       v       v
       [core 0] [core 1] [core 2] [core 3]
```

- **`task parallelism`:**
  - Bloco `data` único (não particionado em fatias separadas no diagrama), do qual partem 4 setas para `core 0`, `core 1`, `core 2` e `core 3` (cada core realizando uma tarefa distinta sobre os dados).

```text
                   data
       +-------------------------------+
       |                               |
       +---------+-----+-----+---------+
               /    |     |    \
              v     v     v     v
       [core 0] [core 1] [core 2] [core 3]
```

---

## Slide 27 — Pthreads

- Pode ser implementado em nível de usuário ou kernel
- Padrão POSIX (IEEE 1003.1c) de API para criação e sincronização de threads
- ***Especificação***, não ***implementação***
- API especifica o comportamento da biblioteca de threads, implementação é responsabilidade do desenvolvedor da biblioteca
- Comum em SOs UNIX (Linux & Mac OS X)

---

## Slide 28 — Exemplo Pthreads

```c
#include <pthread.h>
#include <stdio.h>

#include <stdlib.h>

int sum; /* this data is shared by the thread(s) */
void *runner(void *param); /* threads call this function */

int main(int argc, char *argv[])
{
    pthread_t tid; /* the thread identifier */
    pthread_attr_t attr; /* set of thread attributes */

    /* set the default attributes of the thread */
    pthread_attr_init(&attr);
    /* create the thread */
    pthread_create(&tid, &attr, runner, argv[1]);
    /* wait for the thread to exit */
    pthread_join(tid,NULL);

    printf("sum = %d\n",sum);
}
```

---

## Slide 29 — Exemplo Pthreads

```c
/* The thread will execute in this function */
void *runner(void *param)
{
    int i, upper = atoi(param);
    sum = 0;

    for (i = 1; i <= upper; i++)
        sum += i;

    pthread_exit(0);
}
```
