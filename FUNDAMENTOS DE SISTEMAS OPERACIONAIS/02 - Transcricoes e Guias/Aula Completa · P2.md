# Aula Completa & Guia de Estudo Definitivo — Prova P2 (SO)

- **Disciplina:** Fundamentos de Sistemas Operacionais / Cibersegurança em Sistemas Operacionais (PUC-Campinas · 2s/2026)
- **Professor:** Prof. Msc. Lucas Reis (`lucas.oliveira@puc-campinas.edu.br`)
- **Escopo 100% Coberto:**
  - **Aula 07:** Gerenciamento de E/S, Discos (HD vs. SSD) e Sistemas de Arquivos / Permissões Unix
  - **Aula 08:** Introdução à Memória (Base/Limite, MMU, Vinculação, Alocação Contígua, Fragmentação e Swapping)
  - **Aula 09:** Paginação Simples, Tradução de Endereços ($p, d$), TLB, EAT, Proteção (`V/I`) e Páginas Compartilhadas
  - **Aula 10:** Memória Virtual, Paginação sob Demanda, Tratamento de Page Fault, Copy-on-Write (`COW`), FIFO e LRU
  - **Lista Oficial de Exercícios P2:** 14 questões dissecadas
  - **Prova Antiga P2 Real (8 fotos, Versões A e B):** Todas as 7 questões resolvidas passo a passo (com alerta de erro na marcação a lápis da foto!)

---

## Módulo 1 — Gerenciamento de Entrada/Saída (E/S) e Discos (Aula 07)

### 1.1 Arquitetura de Barramentos, Controladores e MMIO
- **Componentes de Hardware:**
  - **Portas:** ponto de conexão física com o dispositivo.
  - **Barramentos:** conjunto de fios e protocolo rígido de mensagens (ex: `PCIe bus` principal de alta velocidade conectado ao controlador gráfico, controlador de memória/cache, controlador SAS de discos e à interface do `expansion bus` lento para teclado e portas USB).
  - **Controladores:** circuito eletrônico (chip no dispositivo ou placa-mãe) que opera portas, barramento e dispositivo.
  - **Drivers de Dispositivo (Software no Kernel):** encapsulam os detalhes específicos de cada controlador, oferecendo uma **interface uniforme de acesso** para o subsistema de E/S do kernel. *(Atenção — Caiu na Q1 da Prova P2: dispositivos **NÃO** operam sem drivers!)*
- **Como a CPU endereça dispositivos:**
  1. **Instruções diretas de E/S:** instruções dedicadas de assembly para portas de I/O.
  2. **E/S Mapeada em Memória (MMIO):** dados e registradores do dispositivo são mapeados diretamente no espaço de endereçamento da memória do processador (ideal para dispositivos com grande espaço de endereçamento, como placas de vídeo).
- **Os 4 Registradores de qualquer Controlador de E/S:**

| Registrador | Quem opera e para que serve |
| :--- | :--- |
| **`data-in`** | **Lido pelo host (CPU)** para receber dados de entrada (*input*) do dispositivo. |
| **`data-out`** | **Escrito pelo host (CPU)** para enviar dados de saída (*output*) ao dispositivo. |
| **`status`** | **Lido pelo host**; contém bits sobre o estado atual: bit **ocupado (*busy*)**, concluído, ou erro. |
| **`control`** | **Escrito pelo host** para iniciar um comando ou mudar o modo (leitura/escrita, tamanho do barramento). |

---

### 1.2 Os 3 Métodos de Controle de E/S (Questão 3 da Lista P2 e Questão 1 da Prova P2)

```text
+--------------------+---------------------------------------------+--------------------------------------------+
| Método             | Como Funciona Passo a Passo                 | Vantagem vs. Ponto Fraco                   |
+--------------------+---------------------------------------------+--------------------------------------------+
| 1. Polling         | Para CADA byte:                             | + Simples (pode levar só ~3 ciclos).       |
| (E/S Programada)   | 1) CPU lê bit "ocupado" de status até ser 0 | - Espera-ocupada (busy-waiting): desperdiça|
|                    | 2) Host seta control e escreve em data-out  |   CPU se o dispositivo for lento.          |
|                    | 3) Host sinaliza escrita concluída          | * Na Prova P2 Q1: é FALSO dizer que polling|
|                    | 4) Controlador seta ocupado e limpa no fim. |   ocupa a CPU por menos tempo!             |
+--------------------+---------------------------------------------+--------------------------------------------+
| 2. Interrupção     | 1) Driver inicia E/S; CPU faz outro trabalho| + Elimina espera-ocupada; libera a CPU.    |
| (Interrupt-Driven) | 2) CPU checa pino de interrupção APÓS CADA  | - Exige troca de contexto no início e fim; |
|                    |    instrução executada.                     |   ainda interrompe a CPU a cada unidade de |
|                    | 3) Controlador gera sinal quando pronto.    |   dado se não usar DMA.                    |
|                    | 4) Vetor de interrupções aciona o Handler.  |                                            |
+--------------------+---------------------------------------------+--------------------------------------------+
| 3. DMA             | 1) SO grava Bloco de Comando DMA na RAM     | + Bypass da CPU para grandes blocos; gera  |
| (Acesso Direto à   |    (origem, destino "x", modo R/W, cont "c")|   apenas 1 interrupção ao final (c = 0).   |
|  Memória)          | 2) Controlador DMA transfere direto entre   | - Faz "cycle stealing" (rouba ciclos de    |
|                    |    dispositivo e buffer "x" na RAM (x++,c--)|   acesso ao barramento de memória da CPU), |
|                    | 3) Quando c = 0, DMA interrompe a CPU.      |   mas o ganho global é imenso.             |
+--------------------+---------------------------------------------+--------------------------------------------+
```

- **Interrupções Mascaráveis vs. Não-Mascaráveis (Questão 4 da Lista P2):**
  - **Mascaráveis:** podem ser temporariamente ignoradas ou adiadas pela CPU (ex: quando o kernel está executando uma seção crítica; usadas para eventos normais de E/S como teclado, rede, disco).
  - **Não-Mascaráveis (NMI):** jamais podem ser bloqueadas; reservadas para eventos críticos como erros graves de hardware, falha de paridade de memória ou queda iminente de energia.
- **Outros usos da infraestrutura de interrupções:**
  - **Exceções** (divisão por zero, endereço ilegal, erro de hardware).
  - **Page Faults** (falta de página na memória virtual).
  - **Chamadas de Sistema (*Syscalls*)** via instrução de **trap** (interrupção gerada por software para acordar o kernel).

---

### 1.3 Estruturas de Armazenamento em Massa: HD vs. SSD
- **Disco Rígido (HD Magnético):**
  - **Anatomia Mecânica:** múltiplos pratos (*platters*) giram presos ao eixo central (*spindle*) a **60 até 250 rotações por segundo**. Cada superfície tem trilhas circulares concêntricas (*tracks*), divididas em arcos chamados **setores (*sectors*)**. O conjunto vertical de trilhas de mesmo raio em todos os pratos forma um **cilindro (*cylinder*)**. Os cabeçotes (*read-write heads*) ficam presos aos braços (*arms*) movidos juntos pelo *arm assembly*.
  - **Métricas de Desempenho do HD:**
    1. **Taxa de transferência:** velocidade do fluxo de dados entre disco e computador (teórica ~6 Gb/s, real ~1 Gb/s).
    2. **Tempo de Posicionamento (Tempo de Acesso Aleatório):**
       $$\text{Tempo de Posicionamento} = \text{Tempo de Busca (Seek Time)} + \text{Latência de Rotação}$$
       - **Tempo de Busca (*Seek*):** mover o braço até o cilindro desejado (3 a 12 ms; **9 ms** típico em desktop).
       - **Latência de Rotação:** esperar o prato girar até o setor desejado passar sob o cabeçote.
  - **Choque do Cabeçote (*Head Crash*):** quando o cabeçote encosta e raspa na superfície magnética do prato, destruindo dados.
  - **Algoritmos de Escalonamento de Braço de HD (Questão 1 da Prova P2!):** **FCFS** (*First-Come, First-Served*) e **C-SCAN** (*Circular SCAN / Elevador*) são exemplos de algoritmos de escalonamento de discos rígidos (HDs).
- **Disco de Estado Sólido (SSD / NVM - Memória Não-Volátil):**
  - **Sem partes móveis:** **ZERO** tempo de busca (*seek*) e **ZERO** latência de rotação.
  - Muito mais rápido, porém mais caro por MB e com células semicondutoras **NAND** que deterioram com escritas (vida útil medida em **DWPD — *Drive Writes Per Day***).
  - **Regra de Ouro do SSD:** Pode ser lido, escrito e apagado em blocos, mas **NÃO pode ser sobrescrito diretamente**!
  - Como o barramento SATA é lento demais para o SSD, ele é conectado diretamente ao barramento **PCIe** (NVMe).

---

### 1.4 Preparação do Disco e Boot (Questão 1 da Lista P2)
1. **Formatação de Baixo Nível (Formatação Física):** feita na fábrica; divide o disco em **setores físicos** que o controlador consegue ler e escrever. Cada setor possui: `Cabeçalho + Dados (geralmente 512 bytes) + ECC (Código de Correção de Erros)`.
2. **Particionamento:** divide o disco em um ou mais grupos de cilindros/regiões lógicas independentes (registradas na tabela de partições do **MBR** ou **GPT**), tratados como discos lógicos separados.
3. **Formatação Lógica:** cria o **Sistema de Arquivos** dentro da partição (escreve metadados iniciais, estrutura de diretórios vazia, mapas de blocos livres).
4. **Montagem (*Mount*) e Boot:**
   - A **partição *root*** (que contém o SO) é montada em tempo de boot. Na montagem, o SO verifica a **consistência dos metadados** do sistema de arquivos (se houver erro, corrige antes de liberar acesso).
   - **Sequência de Boot:** O programa **Bootstrap** (gravado em ROM/firmware UEFI/BIOS) lê o **Bloco de Boot** (como o **MBR**, que contém o *boot code* e a *partition table* apontando para a *boot partition*), carrega o **Bootloader**, e o bootloader carrega o **Kernel do SO**.

---

## Módulo 2 — Sistemas de Arquivos e Permissões Unix (Aula 07 + Q2 da Lista P2)

### 2.1 Conceito, Atributos e Diretórios
- **Arquivo:** espaço contínuo de endereçamento lógico que armazena dados (numéricos, caracteres, binários) ou programas.
- **Os 7 Atributos de um Arquivo** *(guardados na estrutura de diretórios no disco, invisíveis diretamente no conteúdo do arquivo)*:
  1. **Nome:** **única** informação em formato legível por humanos.
  2. **Identificador (ex: *inode*):** número único que identifica o arquivo dentro do sistema de arquivos.
  3. **Tipo** (executável, texto, binário).
  4. **Localização** (ponteiros para os blocos no disco).
  5. **Tamanho** (em bytes).
  6. **Proteção** (quem pode ler, escrever, executar).
  7. **Tempo, data e identificação do usuário (UID/GID)**.
- **6 Operações/Tipos de Acesso Controlados:** Ler (*Read*), Escrever (*Write*), Executar (*Execute*), Acréscimo (*Append*), Deletar (*Delete*) e Listar (*List*).
- **As 3 Estruturas de Diretórios dos Slides:**
  1. **Estrutura em Árvore:** hierarquia estrita sem compartilhamento; cada arquivo tem um único diretório pai e um único caminho.
  2. **Grafo Acíclico Dirigido (DAG):** permite **compartilhar** arquivos e subdiretórios entre diretórios diferentes (via *links*), sem permitir ciclos.
  3. **Grafo Geral:** permite ciclos (um subdiretório aponta de volta para um diretório ancestral); exige cuidado para evitar loops infinitos em buscas e contadores/coleta de lixo para exclusão.

---

### 2.2 Permissões Unix (`chmod`) e a Questão 2 da Lista P2
No Unix/Linux, as permissões têm 3 dígitos octais: **Proprietário (Owner)**, **Grupo (Group)** e **Público/Outros (Others)**.

| Dígito Octal | Binário | Bits (`rwx`) | Significado |
| :---: | :---: | :---: | :--- |
| **`7`** | `111` | `rwx` | Leitura (4) + Escrita (2) + Execução (1) |
| **`6`** | `110` | `rw-` | Leitura (4) + Escrita (2) — **sem execução** *(Caiu na Q1 da Prova P2!)* |
| **`5`** | `101` | `r-x` | Leitura (4) + Execução (1) — sem escrita |
| **`4`** | `100` | `r--` | Apenas Leitura (4) |
| **`1`** | `001` | `--x` | Apenas Execução (1) |
| **`0`** | `000` | `---` | Nenhum acesso |

> **Exemplo do Slide 27:** `chmod 761 game` $\implies$ Dono = `7 (rwx)`, Grupo = `6 (rw-)`, Público = `1 (--x)`.
> Na listagem `ls -l`, o 1º caractere indica se é arquivo comum (`-`) ou diretório (`d`), seguido pelos 9 caracteres de permissão (ex: `drwxrwxr-x` = diretório com permissão `775`).

#### As 4 Regras Mortais da Questão 2 da Lista P2 (Como o Linux Checa Comandos):
Na Questão 2 da Lista P2, temos 4 usuários:
- **Grupos:** `alan` e `deise` pertencem a `professores`; `bruna` e `celso` pertencem a `alunos`.
- **Estado do diretório:**
  - `.` (diretório atual) $\to$ dono: `alan`, grupo: `professores`, perm: **`775`** (`rwxrwxr-x`)
  - `notas.csv` $\to$ dono: `deise`, grupo: `professores`, perm: **`760`** (`rwxrw----`)
  - `script.sh` $\to$ dono: `root`, grupo: `root`, perm: **`754`** (`rwxr-xr--`)
  - `slides_proj.pptx` $\to$ dono: `celso`, grupo: `celso`, perm: **`774`** (`rwxrwxr--`)
  - `teste.txt` $\to$ dono: `deise`, grupo: `alunos`, perm: **`660`** (`rw-rw----`)
  - `trabalho.pdf` $\to$ dono: `bruna`, grupo: `alunos`, perm: **`755`** (`rwxr-xr-x`)

Veja por que cada comando passa ou falha para cada usuário:
1. **`mkdir pasta` (Criar subdiretório):**
   - Criar qualquer entrada nova exige permissão de **escrita (`w`) e execução (`x`) no diretório `.`**!
   - Em `.` (`775`, `alan:professores`): **Alan** (dono = `7`) e **Deise** (grupo `professores` = `7`) têm `rwx` $\implies$ **Sucesso**!
   - **Bruna** e **Celso** caem em "outros" (`5 = r-x`) em `.` $\implies$ **Falha: escrita no diretório**.
2. **`./script.sh` (Executar script):**
   - Exige permissão de execução (`x`) em `script.sh` (`754`, `root:root`).
   - Todos os 4 usuários humanos caem em "outros" (`4 = r--`) $\implies$ **Todos falham por falta de execução no arquivo**!
3. **`rm slides_proj.pptx` (Remover arquivo — PEGADINHA CLÁSSICA!):**
   - Remover um arquivo **NÃO** depende de permissão de escrita no arquivo, e sim de **escrita (`w`) e execução (`x`) no diretório `.`**!
   - Mesmo `celso` sendo o dono de `slides_proj.pptx` (`774`), ele não tem escrita no diretório `.` (`775`, `alan:professores`)!
   - Resultado: **Alan** e **Deise** têm **Sucesso**; **Bruna** e **Celso** têm **Falha: escrita no diretório**!
4. **`cat notas.csv > teste.txt` (Redirecionamento — DUPLA PEGADINHA!):**
   - **Ordem real do Linux:** Primeiro o **shell** abre e trunca `teste.txt` para **escrita (`w`)**; só depois o comando `cat` tenta abrir `notas.csv` para **leitura (`r`)**!
   - **Alan:** em `teste.txt` (`660`, `deise:alunos`), Alan cai em "outros" (`0 = ---`). Como o shell tenta abrir `teste.txt` antes de rodar o `cat`, Alan sofre **Falha: escrita em `teste.txt`**!
   - **Bruna e Celso:** são do grupo `alunos` (`6 = rw-` em `teste.txt`), então conseguem abrir e truncar `teste.txt`! Mas depois, ao tentar ler `notas.csv` (`760`, `deise:professores`), ambos caem em "outros" (`0 = ---`) e sofrem **Falha: leitura de `notas.csv`**!
   - **Deise:** é dona de `teste.txt` (`6 = rw-`) e dona de `notas.csv` (`7 = rwx`) $\implies$ **Sucesso**!
5. **`cp trabalho.pdf trab2.pdf` (Copiar criando arquivo novo):**
   - Exige **leitura (`r`)** em `trabalho.pdf` (`755`, todos têm `r`) **E** **escrita (`w`) + execução (`x`) no diretório `.`** para criar `trab2.pdf`.
   - Resultado: **Alan** e **Deise** têm **Sucesso**; **Bruna** e **Celso** têm **Falha: escrita no diretório**.

---

## Módulo 3 — Introdução à Memória, Alocação e Swapping (Aula 08)

### 3.1 Registradores Base (Relocação) e Limite na MMU
- **Acesso direto da CPU:** A CPU só acessa diretamente **registradores** ($\le 1$ ciclo de clock) e a **memória principal (RAM)** (leva vários ciclos, causando *stall*, amenizado pela **Cache**).
- **Hierarquia Completa de Velocidade / Tempo de Acesso (Q5 da Lista e Q5 da Prova P2):**
  $$\text{Registradores da CPU (Mais Rápido)} > \text{TLB / Cache} > \text{Memória RAM} = \text{Tabela de Páginas} > \text{Disco SSD} > \text{Disco Rígido HD (Mais Lento)}$$
  *(Lembre-se: na Questão 5 da Prova P2, **Memória RAM** e **Tabela de Páginas** recebem o **mesmo número no ranking**, pois a Tabela de Páginas fica alojada na RAM!)*
- **Proteção e Relocação Dinâmica em Hardware (MMU):**
  - **Registrador de Limite:** guarda o **tamanho** do espaço lógico do processo.
  - **Registrador Base (ou Registrador de Relocação):** guarda o menor endereço físico (endereço inicial) do processo na RAM.
  - **Fluxo de Hardware para cada endereço lógico $L$ gerado em modo usuário:**
    1. Checa se $0 \le L < \text{Limite}$. Se **não**, gera um **trap** para o SO (*illegal addressing error*).
    2. Se **sim**, a **MMU** soma o registrador de relocação:
       $$\text{Endereço Físico} = \text{Endereço Lógico } (L) + \text{Registrador de Relocação}$$
       *(Exemplo do Slide 10: Relocação = `14000`, Endereço Lógico = `346` $\implies$ Endereço Físico = `14346`).*
  - Modificar os registradores de base e limite é uma **instrução privilegiada** (exclusiva do Kernel).

---

### 3.2 Vinculação de Endereços, Loading e Linkagem Dinâmica
- **Representação do endereço:**
  - Código-fonte $\to$ **endereços simbólicos** (nomes de variáveis/funções).
  - Código compilado $\to$ **endereços relocáveis** (ex: *"14 bytes a partir do início do módulo"*).
  - Linker/Loader ou MMU $\to$ **endereços absolutos** (ex: `74014`).
- **Os 3 Estágios de Vinculação (*Address Binding*):**
  1. **Tempo de Compilação:** endereço físico é conhecido de antemão $\to$ gera **código absoluto** ($\text{Lógico} = \text{Físico}$).
  2. **Tempo de Carga (*Load time*):** endereço físico não é conhecido na compilação $\to$ compilador gera **código relocável** e a vinculação é fixada na hora de carregar na RAM ($\text{Lógico} = \text{Físico}$).
  3. **Tempo de Execução (*Execution/Run time*):** vinculação adiada para o momento de cada acesso porque o processo pode ser movido na memória durante sua execução. Exige **MMU** em hardware e aqui **$\text{Endereço Lógico (Virtual)} \neq \text{Endereço Físico}$**!
- **Loading Dinâmico vs. Linkagem Dinâmica:**
  - **Loading Dinâmico:** uma rotina só é carregada do disco para a RAM quando é efetivamente chamada (economiza RAM para rotinas de erro raramente usadas).
  - **Linkagem Dinâmica:** adia a junção de bibliotecas até o tempo de execução. O binário contém um pequeno trecho chamado **stub**, que na primeira chamada localiza a rotina da biblioteca compartilhada (**DLL** no Windows, **Shared Object `.so`** no Linux) na memória e substitui a si mesmo pelo endereço da rotina.

---

### 3.3 Alocação Contígua, Partições Variáveis e Fragmentação (Questão 9 da Lista P2)
Na alocação contígua com **partições variáveis**, os blocos de memória livre espalhados entre os processos são chamados de **brechas (*holes/buracos*)**.
Para alocar um processo de tamanho $n$ em uma lista de brechas livres:
1. **First-Fit:** escolhe a **primeira** brecha da lista que seja $\ge n$. *(Mais rápido porque para a busca logo que acha).*
2. **Best-Fit:** varre a lista (ou usa lista ordenada por tamanho) e escolhe a **menor** brecha que seja $\ge n$. *(Minimiza a sobra imediata, mas cria muitas micro-brechas inúteis).*
3. **Worst-Fit:** escolhe a **maior** brecha disponível na memória. *(Deixa uma sobra grande, mas na prática tem pior desempenho e aproveitamento que First-Fit e Best-Fit).*

> **Resolução da Questão 9 da Lista P2:**
> Brechas livres na ordem: `10 KB, 4 KB, 20 KB, 19 KB, 27 KB, 9 KB, 12 KB, 13 KB e 15 KB`.
> Novo processo requisita **`12 KB`**:
> - **First-Fit:** primeira brecha $\ge 12\text{ KB}$ é a de **`20 KB`** (3ª brecha).
> - **Best-Fit:** menor brecha $\ge 12\text{ KB}$ é a de **`12 KB`** (7ª brecha, encaixe exato com sobra 0!).
> - **Worst-Fit:** maior brecha da lista é a de **`27 KB`** (5ª brecha).

- **Fragmentação Externa vs. Fragmentação Interna:**
  - **Fragmentação Externa:** existe memória livre **total** suficiente para atender à requisição, mas ela está picotada em várias brechas **não-contíguas**.
    - **Regra dos 50% (Slide 18):** análises com *First-Fit* mostram que, para $N$ blocos alocados, outros $0{,}5 N$ blocos são perdidos por fragmentação externa (ou seja, **$1/3$ da memória total fica inutilizável**).
    - **Solução — Compactação:** mover os processos na RAM para juntar todas as brechas livres em um único bloco contínuo grande. **Condição obrigatória:** só é possível se a relocação for **dinâmica, em tempo de execução**!
  - **Fragmentação Interna:** a memória entregue ao processo é ligeiramente maior que a solicitada; a sobra fica desperdiçada *dentro* da partição/bloco alocado.

---

### 3.4 Swapping (Questão 7 da Lista P2 e Slide 23)
- **O que é:** mover temporariamente um processo (ou páginas dele) da memória principal (RAM) para o armazenamento secundário (*backing store* / área de swap no disco) — **swap out** — e trazê-lo de volta depois — **swap in**.
- **Roll out, roll in:** variante usada no escalonamento por prioridade (retira processo de baixa prioridade para dar espaço imediato a um de alta prioridade).
- **Por que limita o desempenho? (Q7 da Lista):** porque o acesso a disco/SSD é ordens de grandeza mais lento que a RAM.
  - **Cálculo do Slide 23:** Processo de $100\text{ MB}$ em um disco de $50\text{ MB/s}$ leva $100 / 50 = 2\text{ s}$ para *swap out* + $2\text{ s}$ para *swap in* de outro processo de $100\text{ MB}$ = **$4\text{ segundos}$ só de troca de contexto**!
  - Se o sistema passar tempo demais trocando páginas entre RAM e disco, entra em **Thrashing** (executa pouquíssimo trabalho útil).
- **Por que ainda é usado?** Porque permite que a soma da memória dos processos em execução ultrapasse a RAM física disponível, aumentando o **grau de multiprogramação** e evitando que processos falhem imediatamente por falta de RAM.

---

## Módulo 4 — Paginação Simples, Tradução de Bits e TLB (Aula 09)

### 4.1 Como Funciona a Paginação Simples
- Elimina 100% da **fragmentação externa** permitindo que o espaço físico de um processo seja **não-contíguo**.
- **Quadros (*Frames*):** blocos de tamanho fixo na **memória física (RAM)**.
- **Páginas (*Pages*):** blocos de mesmo tamanho fixo no **espaço lógico (virtual)** do processo.
- **Regra Fundamental:**
  $$\text{Tamanho do Quadro (Frame)} = \text{Tamanho da Página} = 2^n\text{ bytes}$$
- **Ainda existe Fragmentação Interna:** ocorre apenas na **última página** do processo (pior caso: $1\text{ frame} - 1\text{ byte}$; caso médio: $\frac{1}{2}\text{ frame}$).
  - *Cálculo do Slide 7:* Página = $2.048\text{ bytes}$; Processo = $72.766\text{ bytes}$.
  - $72.766 \div 2.048 = 35\text{ páginas inteiras}$ ($71.680\text{ B}$) e sobram $1.086\text{ bytes}$ que ocupam uma 36ª página.
  - $\text{Fragmentação Interna} = 2.048 - 1.086 = \mathbf{962\text{ bytes}}$.

---

### 4.2 Decomposição de Bits (Questão 2 da Prova P2 e Questão 6 da Lista P2)
Sempre que um exercício pedir a quantidade de bits do endereço lógico, do endereço físico e do deslocamento (assumindo memória endereçada a **byte**):

1. **Bits de Deslocamento ($d$):** descubra o tamanho da página em bytes e escreva como potência de 2:
   $$\text{Tamanho da Página} = 2^n\text{ bytes} \implies \text{Deslocamento } (d) = \mathbf{n\text{ bits}}$$
   *(Se o enunciado der o tamanho da página em **palavras**, multiplique antes pelo número de bytes de cada palavra! Ex: na Q6 da Lista, $1.024\text{ palavras} \times 4\text{ bytes (32 bits)} = 4.096\text{ bytes} = 2^{12}\text{ bytes} \implies d = 12\text{ bits}$).*
2. **Endereço Lógico / Virtual ($m$ bits):**
   $$\text{Espaço Virtual em Bytes} = 2^m \quad \text{ou} \quad \text{Nº de Páginas Lógicas} = 2^p$$
   $$\text{Bits de Página } (p) = m - n \implies \text{Endereço Lógico} = \underbrace{p\text{ bits}}_{\text{Página}} + \underbrace{n\text{ bits}}_{\text{Deslocamento}} = m\text{ bits}$$
3. **Endereço Físico ($f + n$ bits):**
   $$\text{Memória Física em Bytes} = 2^{f+n} \quad \text{ou} \quad \text{Nº de Frames Físicos} = \frac{\text{RAM Total}}{\text{Tam. Página}} = 2^f$$
   $$\text{Endereço Físico} = \underbrace{f\text{ bits}}_{\text{Frame}} + \underbrace{n\text{ bits}}_{\text{Deslocamento}}$$

#### Tabela Comparativa das 3 Questões de Bits (Provas P2 + Lista P2):

| Parâmetro Pedido | Prova P2 — Versão A (`7 bits`) | Prova P2 — Versão B (`8 bits`) | Lista P2 — Questão 6 |
| :--- | :--- | :--- | :--- |
| **Dados do Enunciado** | End. virtual = $7\text{ bits}$, RAM = $256\text{ B}$, Página = $16\text{ B}$ | End. virtual = $8\text{ bits}$, RAM = $512\text{ B}$, Página = $64\text{ B}$ | $64$ páginas de $1024$ palavras ($32\text{ bits} = 4\text{ B}$), $32$ frames |
| **Tamanho de 1 Quadro (Frame)** | **$16\text{ bytes}$** ($2^4$) | **$64\text{ bytes}$** ($2^6$) | **$4.096\text{ bytes}$** ($1024 \times 4 = 2^{12}$) |
| **Bits do Deslocamento ($d$)** | **$4\text{ bits}$** | **$6\text{ bits}$** | **$12\text{ bits}$** |
| **Nº de Frames na Memória Física** | **$16\text{ frames}$** ($256 / 16 = 2^4$) | **$8\text{ frames}$** ($512 / 64 = 2^3$) | **$32\text{ frames}$** ($2^5$) |
| **Bits do Endereço Físico** | **$8\text{ bits}$** ($4\text{ frame} + 4\text{ desl.}$) | **$9\text{ bits}$** ($3\text{ frame} + 6\text{ desl.}$) | **$17\text{ bits}$** ($5\text{ frame} + 12\text{ desl.}$) |
| **Bits do Endereço Lógico** | **$7\text{ bits}$** ($3\text{ pág.} + 4\text{ desl.}$) | **$8\text{ bits}$** ($2\text{ pág.} + 6\text{ desl.}$) | **$18\text{ bits}$** ($6\text{ pág.} + 12\text{ desl.}$) |
| **Tamanho do Espaço Virtual** | **$128\text{ bytes}$** ($2^7$) | **$256\text{ bytes}$** ($2^8$) | **$262.144\text{ bytes}$** ($2^{18} = 256\text{ KB}$) |

---

### 4.3 Fórmula de Tradução Decimal (Questões 3, 4 e 7 da Prova P2 e Q12 da Lista)
Dado um endereço virtual decimal $E$ e o tamanho da página $T$:
1. **Número da Página ($p$):** divisão inteira $\lfloor E \div T \rfloor$.
2. **Deslocamento ($d$):** resto da divisão $E \bmod T = E - (p \times T)$.
3. **Consulta à Tabela de Páginas na linha $p$:**
   - Verifique o bit de validade (`V/I` ou `1/0`).
   - Se for válido (`V` ou `1`), pegue o número do **Quadro/Frame ($f$)** e calcule:
     $$\text{Endereço Físico} = (f \times T) + d$$
   - Se for inválido (`I` ou `0`):
     - Em **Paginação Simples (Questão 4 da Prova P2):** o endereço não está mapeado $\implies$ escreva **`INVALIDO`** nas colunas Quadro e Endereço Físico!
     - Em **Paginação sob Demanda (Questões 3 e 7 da Prova P2 e Q12 da Lista):** ocorre **Page Fault** $\implies$ ignore o número antigo que estava na coluna Frame, pegue o **próximo frame livre da lista do SO**, atualize a tabela de páginas com esse novo frame e marque `V = 1`!

---

### 4.4 TLB (*Translation Look-Aside Buffer*), EAT e Páginas Compartilhadas
- **Por que a TLB existe?** A tabela de páginas fica na RAM (apontada pelo registrador **PTBR** — *Page-Table Base Register* — e com tamanho em **PTLR** — *Page-Table Length Register*). Sem TLB, cada instrução ou dado exige **2 acessos à RAM** (1 para ler a tabela de páginas + 1 para acessar o endereço físico).
- **O que é a TLB:** cache associativo em hardware de busca paralela (64 a 1.024 entradas) que guarda pares `(Página -> Frame)`.
  - **ASIDs (*Address-Space Identifiers*):** identificam o processo dono de cada entrada na TLB. Se a TLB não suportar ASIDs, ela deve sofrer **flush** (ser esvaziada) a cada troca de contexto para um processo não usar traduções de outro!
- **Fórmula do EAT (*Effective Access Time*) com TLB:**
  $$\text{EAT} = h \times T_{\text{hit}} + (1 - h) \times T_{\text{miss}}$$
  - Onde $T_{\text{hit}} = t_{\text{TLB}} + t_{\text{RAM}}$ e $T_{\text{miss}} = t_{\text{TLB}} + 2 \times t_{\text{RAM}}$. *(Nos slides em que o tempo da TLB é desprezado, $t_{\text{TLB}} = 0$, ficando $T_{\text{hit}} = 10\text{ ns}$ e $T_{\text{miss}} = 20\text{ ns}$).*
  - **Resolução da Questão 13 da Lista P2:**
    - Dados: $t_{\text{RAM}} = 100\text{ ns}$ e $t_{\text{TLB}} = 5\text{ ns}$.
    - $T_{\text{hit}} = 5 + 100 = 105\text{ ns}$.
    - $T_{\text{miss}} = 5 + 2 \times 100 = 205\text{ ns}$.
    - $\text{EAT} = h \cdot 105 + (1 - h) \cdot 205 = 205 - 100h$.
    - Queremos impacto **menor que 10%** sobre o acesso direto de $100\text{ ns}$, ou seja, $\text{EAT} < 110\text{ ns}$:
      $$205 - 100h < 110 \implies 100h > 95 \implies \mathbf{h > 0{,}95\text{ (estritamente maior que 95\%)}}$$
- **Páginas Compartilhadas (Questão 8 da Lista P2 e Slides 16–17):**
  - Dois ou mais processos separados ($P_1, P_2, P_3$) têm suas próprias tabelas de páginas, mas podem compartilhar memória fazendo com que entradas de suas tabelas de páginas apontem para os **mesmos frames físicos** (ex: código reentrante somente-leitura de bibliotecas como `libc`, ou regiões de memória compartilhada com permissões de leitura/escrita configuradas pelo SO).

---

## Módulo 5 — Memória Virtual, Paginação sob Demanda, FIFO e LRU (Aula 10)

### 5.1 Espaço de Endereçamento Virtual e Tratamento de Page Fault
- **Layout Virtual Esparso:** O código (`code`) e dados globais (`data`) ficam na base (endereço `0`), o **`heap` cresce para cima** e a **`stack` (pilha) começa no topo (`Max`) e cresce para baixo**. A enorme brecha vazia no meio não consome nenhum frame físico na RAM enquanto não for usada.
- **Paginação por Demanda Pura:** iniciar um processo com **zero** páginas na RAM (já na 1ª instrução ocorre *page fault*, trazendo apenas o que for referenciado). Graças à **localidade de referências**, a taxa de *page faults* rapidamente cai.
- **Os 6 Passos do Tratamento de um Page Fault (Questões 10 e 11 da Lista P2):**
  1. **Detecção pela MMU:** Ao traduzir o endereço de uma instrução (ex: `load M`), a MMU lê o bit **`i` (`V = 0`)** na tabela de páginas e dispara um **trap (exceção de Page Fault)** para o Kernel.
  2. **Checagem pelo Kernel:** O SO salva os registradores do processo e verifica em suas estruturas internas se o endereço virtual é válido e permitido para o processo (se for inválido/ilegal, aborta o processo; se for válido, a página está no disco/*backing store*).
  3. **Alocação de Frame Livre:** O SO retira um quadro da **lista de frames livres** (aplicando **zero-fill-on-demand** — zerando o quadro antes para evitar vazamento de dados residuais de outros processos) e agenda uma operação de leitura no disco.
  4. **Bloqueio e Espera pela E/S:** Enquanto aguarda o disco (fila do dispositivo + *seek* + rotação + transferência DMA), o processo fica **bloqueado** e o SO entrega a CPU a outro processo pronto.
  5. **Interrupção do Disco e Atualização da Tabela:** Quando o controlador de disco dispara a interrupção de conclusão, o SO atualiza a entrada da tabela de páginas do processo com o **número do frame** carregado e muda o bit de validade para **`v` (`V = 1`)**.
  6. **Retomada e Reinício da Instrução:** O processo volta para a fila de prontos; quando escalonado, o SO restaura seus registradores e **reinicia desde o começo a instrução** que gerou o Page Fault.

---

### 5.2 EAT da Paginação sob Demanda e Copy-on-Write (`COW`)
- **Fórmula do EAT com Page Fault (Slides 18–19):**
  $$\text{EAT} = (1 - p) \times t_{\text{RAM}} + p \times t_{\text{Page Fault}}$$
  - *Exemplo do Slide 19:* $t_{\text{RAM}} = 200\text{ ns}$ e $t_{\text{Page Fault}} = 8\text{ ms} = 8.000.000\text{ ns}$.
  - $\text{EAT} = (1 - p) \times 200 + p \times 8.000.000 = 200 + 7.999.800 \times p$.
  - Se $p = 1/1.000 = 0{,}001$: $\text{EAT} = 200 + 7.999{,}8 = 8.199{,}8\text{ ns} \approx \mathbf{8{,}2\text{ }\mu\text{s}}$ (**slowdown de 40x!**).
  - Para manter a perda de desempenho **abaixo de 10%** ($\text{EAT} < 220\text{ ns}$):
    $$200 + 7.999.800 \times p < 220 \implies p < \frac{20}{7.999.800} \implies \mathbf{p < 0{,}0000025}$$
    *(Menos de **1 Page Fault a cada 400.000 acessos**!).*
- **Copy-on-Write (`COW`) e `vfork()` (Slides 20–22):**
  - Após um `fork()`, em vez de duplicar toda a memória do processo pai, o **COW** faz pai e filho **compartilharem os mesmos quadros físicos**, marcando-os como *copy-on-write* (somente-leitura).
  - Se o processo $P_1$ tentar modificar a `page C`, ocorre um trap e o SO cria uma cópia física (`Copy of page C`) em um novo frame apenas para aquela página, mantendo `page A` e `page B` compartilhadas!
  - Já o `vfork()` suspende o processo pai e o filho usa diretamente o espaço de endereçamento do pai sem copiar páginas (usado quando o filho chama `exec()` imediatamente).

---

## Módulo 6 — Resolução Integral das Provas Antigas P2 (Todas as Fotos)

### Questão 1 da Prova P2 [1,0 ponto] — V ou F sobre E/S e Arquivos
As 4 proposições que caíram nas duas versões da prova são:
1. *"Dispositivos de entrada e saída conseguem operar sem drivers de dispositivo, devido a um auxílio especial do kernel para processamento de dados."* $\to$ **FALSO (`F`)**.
2. *"Entre polling e interrupções, a alternativa que ocupa a CPU por menos tempo para requisições de E/S é o polling."* $\to$ **FALSO (`F`)**.
3. *"O valor octal 6 permite leitura e escrita, mas não a execução de um arquivo."* $\to$ **VERDADEIRO (`V`)** ($6 = 4 + 2 = 110_2 = \text{rw-}$).
4. *"FCFS e C-SCAN são exemplos de algoritmos de escalonamento de discos rígidos (HDs)."* $\to$ **VERDADEIRO (`V`)**.

- **Gabarito na foto `SO_P2_Q2_Paginacao7bits_v2.jpeg` (ordem 1, 2, 3, 4):** **`b) F - F - V - V`**.
- **Gabarito na foto `SO_P2_Q1_Q2_ES_Discos_Paginacao8bits.jpeg` (ordem 4, 2, 1, 3):** **`d) V - F - F - V`**.

---

### Questão 2 da Prova P2 [1,5 pontos] — Dimensionamento de Paginação Simples
- **Na foto `Paginacao7bits_v2.jpeg` (End. virtual = 7 bits, Memória física = 256 bytes, Páginas = 16 bytes):**
  - Tamanho (em bits) do endereço físico: **`8 bits`** ($256 = 2^8$)
  - Tamanho (em bits) do deslocamento de página: **`4 bits`** ($16 = 2^4$)
  - Tamanho (em bytes) de um quadro: **`16 bytes`**
  - Número de frames na memória física: **`16 frames`** ($256 / 16 = 16$)
  - Tamanho (em bytes) do espaço de endereçamento virtual: **`128 bytes`** ($2^7 = 128$)
- **Na foto `Paginacao8bits.jpeg` (End. virtual = 8 bits, Memória física = 512 bytes, Páginas = 64 bytes):**
  - Tamanho (em bits) do endereço físico: **`9 bits`** ($512 = 2^9$)
  - Tamanho (em bits) do deslocamento de página: **`6 bits`** ($64 = 2^6$)
  - Tamanho (em bytes) de um quadro: **`64 bytes`**
  - Número de frames na memória física: **`8 frames`** ($512 / 64 = 8$)
  - Tamanho (em bytes) do espaço de endereçamento virtual: **`256 bytes`** ($2^8 = 256$)

---

### Questão 3 da Prova P2 [1,5 pontos] — Paginação sob Demanda com Código C

#### Versão 1 (`SO_P2_Q3_PaginacaoDemanda_CodigoC_v1.jpeg`):
- **Dados:** 8 quadros de **64 bytes** (quadros 0, 1 e 2 ocupados pelo `Kernel`). O processo $P_1$ tem 5 páginas (0 a 4).
- **Estado inicial impresso na Tabela de Páginas e Memória Física:** Página `3` no quadro `5` ($P_1(3)$) e Página `4` no quadro `7` ($P_1(4)$). *(Nota: o texto do enunciado menciona "quadros 5 e 1", mas a figura impressa coloca $P_1(4)$ no quadro 7 porque o quadro 1 é do Kernel).*
- **Lista de quadros livres:** **`4 - 6 - 3`**.
- **Execução do código C:**
  1. `acessa_endereco(210);` $\to \text{Página} = \lfloor 210 / 64 \rfloor = \mathbf{3}$ (resto 18). Página 3 **já está no quadro 5** (Hit!).
  2. `acessa_endereco(290);` $\to \text{Página} = \lfloor 290 / 64 \rfloor = \mathbf{4}$ (resto 34). Página 4 **já está no quadro 7** (Hit!).
  3. `acessa_endereco(25);` $\to \text{Página} = \lfloor 25 / 64 \rfloor = \mathbf{0}$ (resto 25). Página 0 **não está na RAM** $\to$ Page Fault! Aloca o 1º quadro livre da lista: **Quadro `4`**.
  4. `acessa_endereco(128);` $\to \text{Página} = \lfloor 128 / 64 \rfloor = \mathbf{2}$ (resto 0). Página 2 **não está na RAM** $\to$ Page Fault! Aloca o 2º quadro livre da lista: **Quadro `6`**.
- **Preenchimento Final (Versão 1):**
  - **Tabela de Páginas ($P_1$):** `P=0 -> Q=4` | `P=1 -> (vazio)` | `P=2 -> Q=6` | `P=3 -> Q=5` | `P=4 -> Q=7`.
  - **Memória Física (de cima para baixo, quadros 0 a 7):**
    `0: Kernel` | `1: Kernel` | `2: Kernel` | `3: (vazio)` | `4: P1(0)` | `5: P1(3)` | `6: P1(2)` | `7: P1(4)`.

#### Versão 2 (`SO_P2_Q3_PaginacaoDemanda_CodigoC_v2.jpeg`):
- **Dados:** 8 quadros de **16 bytes** (quadros 0, 1 e 2 ocupados pelo `Kernel`).
- **Estado inicial:** Página `1` no quadro `7` ($P_1(1)$) e Página `3` no quadro `3` ($P_1(3)$).
- **Lista de quadros livres:** **`4 - 5 - 6`**.
- **Execução do código C:**
  1. `acessa_endereco(54);` $\to \text{Página} = \lfloor 54 / 16 \rfloor = \mathbf{3}$ (resto 6). Página 3 **já está no quadro 3** (Hit!).
  2. `acessa_endereco(12);` $\to \text{Página} = \lfloor 12 / 16 \rfloor = \mathbf{0}$ (resto 12). Página 0 ausente $\to$ Page Fault! Aloca 1º livre: **Quadro `4`**.
  3. `acessa_endereco(32);` $\to \text{Página} = \lfloor 32 / 16 \rfloor = \mathbf{2}$ (resto 0). Página 2 ausente $\to$ Page Fault! Aloca 2º livre: **Quadro `5`**.
  4. `acessa_endereco(75);` $\to \text{Página} = \lfloor 75 / 16 \rfloor = \mathbf{4}$ (resto 11). Página 4 ausente $\to$ Page Fault! Aloca 3º livre: **Quadro `6`**.
- **Preenchimento Final (Versão 2):**
  - **Tabela de Páginas ($P_1$):** `P=0 -> Q=4` | `P=1 -> Q=7` | `P=2 -> Q=5` | `P=3 -> Q=3` | `P=4 -> Q=6`.
  - **Memória Física (quadros 0 a 7):**
    `0: Kernel` | `1: Kernel` | `2: Kernel` | `3: P1(3)` | `4: P1(0)` | `5: P1(2)` | `6: P1(4)` | `7: P1(1)`.

---

### Questão 4 da Prova P2 [2,0 pontos] — Tradução em Paginação Simples (`EnderecosVirtuais.jpeg`)
- **Tamanho da página:** $16\text{ bytes}$.
- **Tabela de Páginas dada:** `0->7(V)`, `1->6(V)`, `2->4(V)`, `3->5(V)`, `4->3(V)`, `5->1(I)`, `6->2(I)`, `7->7(I)`.

| Endereço Virtual | Página ($\lfloor E/16 \rfloor$) | Desloc. ($E \bmod 16$) | Quadro | Endereço Físico ($Q \times 16 + \text{Desloc.}$) |
| :---: | :---: | :---: | :---: | :---: |
| **`17`** | **`1`** | **`1`** | **`6`** | **`97`** ($6 \times 16 + 1$) |
| **`54`** | **`3`** | **`6`** | **`5`** | **`86`** ($5 \times 16 + 6$) |
| **`94`** | **`5`** | **`14`** | **`INVALIDO`** | **`INVALIDO`** *(Pág 5 tem bit `I`)* |
| **`35`** | **`2`** | **`3`** | **`4`** | **`67`** ($4 \times 16 + 3$) |
| **`125`** | **`7`** | **`13`** | **`INVALIDO`** | **`INVALIDO`** *(Pág 7 tem bit `I`)* |
| **`71`** | **`4`** | **`7`** | **`3`** | **`55`** ($3 \times 16 + 7$) |
| **`95`** | **`5`** | **`15`** | **`INVALIDO`** | **`INVALIDO`** *(Pág 5 tem bit `I`)* |
| **`82`** | **`5`** | **`2`** | **`INVALIDO`** | **`INVALIDO`** *(Pág 5 tem bit `I`)* |

---

### Questão 5 da Prova P2 [1,0 ponto] — Ranking de Dispositivos por Tempo de Acesso
- **Versão 1 (`FIFO_LRU_v1.jpeg` — `1 = Mais Lento, 4 = Mais Rápido`):**
  - `( 1 )` Disco Rígido (HD)
  - `( 2 )` Memória RAM
  - `( 2 )` Tabela de Páginas
  - `( 3 )` TLB
  - `( 4 )` Registradores da CPU
- **Versão 2 (`FIFO_LRU_v2.jpeg` — `1 = Mais Rápido, 4 = Mais Lento`):**
  - `( 3 )` Memória RAM
  - `( 3 )` Tabela de Páginas
  - `( 1 )` Registradores da CPU
  - `( 2 )` TLB
  - `( 4 )` Disco Rígido (HD)

---

### Questão 6 da Prova P2 [1,0 ponto] — Substituição de Páginas FIFO e LRU (3 Quadros)

#### Versão 1 (`FIFO_LRU_v1.jpeg`) — Sequência: `5, 3, 6, 1, 9, 3, 5, 9, 1, 6`

**a) FIFO (First-In, First-Out) — Total de Page Faults: `9`**

| Acesso | `5` (PF) | `3` (PF) | `6` (PF) | `1` (PF) | `9` (PF) | `3` (PF) | `5` (PF) | `9` (HIT) | `1` (PF) | `6` (PF) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Quadro 1** | `5` | `5` | `5` | **`1`** | `1` | `1` | **`5`** | `5` | `5` | `5` |
| **Quadro 2** | `-` | `3` | `3` | `3` | **`9`** | `9` | `9` | `9` | **`1`** | `1` |
| **Quadro 3** | `-` | `-` | `6` | `6` | `6` | **`3`** | `3` | `3` | `3` | **`6`** |

**b) LRU (Least Recently Used) — Total de Page Faults: `9`**

| Acesso | `5` (PF) | `3` (PF) | `6` (PF) | `1` (PF) | `9` (PF) | `3` (PF) | `5` (PF) | `9` (HIT) | `1` (PF) | `6` (PF) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Quadro 1** | `5` | `5` | `5` | **`1`** | `1` | `1` | **`5`** | `5` | `5` | **`6`** |
| **Quadro 2** | `-` | `3` | `3` | `3` | **`9`** | `9` | `9` | `9` | `9` | `9` |
| **Quadro 3** | `-` | `-` | `6` | `6` | `6` | **`3`** | `3` | `3` | **`1`** | `1` |

> **Por que FIFO e LRU diferem nos últimos 2 acessos da Versão 1 (`5, 3, 6, 1, 9, 3, 5, 9, 1, 6`)?**
> - Até o 8º acesso (`9` = **HIT**), ambos estão com `{5, 9, 3}` na memória.
> - No 9º acesso (**`1`**):
>   - O **FIFO** olha apenas a ordem de chegada (`9` entrou no passo 5, `3` no passo 6, `5` no passo 7) e remove o **`9`**.
>   - O **LRU** vê que o **`9` acabou de ter HIT no passo 8** (portanto é o mais recente!), então o menos recentemente usado entre `{3, 5, 9}` é o **`3`** (usado no passo 6). O LRU remove o **`3`** e mantém o **`9`**!
> - No 10º acesso (**`6`**):
>   - O **FIFO** remove o **`3`** (terminando com `5, 1, 6`).
>   - O **LRU** remove o **`5`** (terminando com `6, 9, 1`).

#### Versão 2 (`FIFO_LRU_v2.jpeg`) — Sequência: `4, 1, 2, 3, 0, 5, 1, 5, 3, 7`
- Passos 1 a 7 (`4, 1, 2, 3, 0, 5, 1`): todos são Page Faults (7 PFs; no passo 7 a memória contém `{1, 0, 5}`, com ordem de entrada e uso `0, 5, 1`).
- Passo 8 (`5`): **HIT!** (No FIFO a ordem de entrada continua `0, 5, 1`; no LRU o `5` foi renovado, então a ordem de uso vira `0, 1, 5`).
- Passo 9 (`3`): Page Fault (8º PF). Tanto no FIFO quanto no LRU o mais antigo é o **`0`** $\to$ sai `0`, entra `3`.
  - No FIFO a ordem de entrada é `5, 1, 3`.
  - No LRU a ordem de uso é `1, 5, 3`.
- Passo 10 (`7`): Page Fault (9º PF).
  - No **FIFO**, o mais antigo é o **`5`** $\to$ sai `5`, entra `7` (termina com `1, 3, 7`).
  - No **LRU**, o menos recentemente usado é o **`1`** (pois o `5` teve hit no passo 8!) $\to$ sai `1`, entra `7` (termina com `7, 3, 5`).
- **Total de Page Faults na Versão 2:** **FIFO = `9`** e **LRU = `9`** (com diferença na vítima do último acesso!).

---

### Questão 7 da Prova P2 [2,0 pontos] — Paginação sob Demanda + TLB (4 entradas LRU)
- **Dados:** Tamanho da página = **32 bytes**. TLB = **4 entradas com política LRU**.
- **Quadros livres disponíveis na ordem:** **`2 - 9 - 16 - 5 - 13 - 3`**.
- **TLB Inicial:** `(P4, F7)`, `(P1, F19)`, `(P8, F11)`, `(P6, F17)`.
- **Tabela de Páginas Inicial:**
  `P0: V=1, F=12` | `P1: V=1, F=19` | `P2: V=1, F=1` | `P3: V=0, F=4` | `P4: V=1, F=7` | `P5: V=0, F=1` | `P6: V=1, F=17` | `P7: V=0, F=9` | `P8: V=1, F=11` | `P9: V=0, F=2`.

| # | Endereço | Página ($\lfloor E/32 \rfloor$) | Resolução (`MMU` / `SO` / `PF`) | Explicação Passo a Passo + Atualização da TLB (LRU) |
| :-: | :-: | :-: | :-: | :--- |
| 1 | **`139`** | **`4`** | **`MMU`** *(TLB Hit)* | `P4` está na TLB (`F7`). Ordem LRU da TLB passa a ter `P4` como mais recente. |
| 2 | **`256`** | **`8`** | **`MMU`** *(TLB Hit)* | `P8` está na TLB (`F11`). `P8` vira o mais recente. |
| 3 | **`223`** | **`6`** | **`MMU`** *(TLB Hit)* | `P6` está na TLB (`F17`). `P6` vira o mais recente. |
| 4 | **`48`** | **`1`** | **`MMU`** *(TLB Hit)* | `P1` está na TLB (`F19`). Agora a ordem na TLB (do menos recente ao mais recente) é: **`P4, P8, P6, P1`**. |
| 5 | **`120`** | **`3`** | **`PF`** *(Page Fault)* | `P3` não está na TLB e tem `V=0`. SO aloca 1º frame livre (**`F2`**), põe `P3: V=1, F=2`. Na TLB, sai o LRU (**`P4`**) e entra **`(P3, F2)`**. Ordem LRU: `P8, P6, P1, P3`. |
| 6 | **`157`** | **`4`** | **`SO`** *(TLB Miss, V=1)* | `P4` acabou de sair da TLB (TLB Miss), mas na Tabela de Páginas tem `V=1, F=7`. Na TLB, sai o LRU (**`P8`**) e entra **`(P4, F7)`**. Ordem LRU: `P6, P1, P3, P4`. |
| 7 | **`31`** | **`0`** | **`SO`** *(TLB Miss, V=1)* | `P0` não está na TLB (TLB Miss), mas tem `V=1, F=12` na Tabela. Na TLB, sai o LRU (**`P6`**) e entra **`(P0, F12)`**. Ordem LRU: `P1, P3, P4, P0`. |
| 8 | **`235`** | **`7`** | **`PF`** *(Page Fault)* | `P7` tem `V=0`. SO aloca 2º frame livre (**`F9`**), põe `P7: V=1, F=9`. Na TLB, sai o LRU (**`P1`**) e entra **`(P7, F9)`**. Ordem LRU: `P3, P4, P0, P7`. |
| 9 | **`301`** | **`9`** | **`PF`** *(Page Fault)* | `P9` tem `V=0`. SO aloca 3º frame livre (**`F16`**), põe `P9: V=1, F=16`. Na TLB, sai o LRU (**`P3`**) e entra **`(P9, F16)`**. Ordem LRU: `P4, P0, P7, P9`. |
| 10 | **`176`** | **`5`** | **`PF`** *(Page Fault)* | `P5` tem `V=0`. SO aloca 4º frame livre (**`F5`**), põe `P5: V=1, F=5`. Na TLB, sai o LRU (**`P4`**) e entra **`(P5, F5)`**. Ordem LRU final: **`P0, P7, P9, P5`**. |

- **Estado Final ("Depois") da Questão 7:**
  - **TLB Final (4 linhas):** `(P5, F5)`, `(P0, F12)`, `(P9, F16)`, `(P7, F9)` *(ou na ordem dos slots substituídos: Linha 1: `P5 | 5`, Linha 2: `P7 | 9`, Linha 3: `P4->P9 | 16`, Linha 4: `P0 | 12`)*.
  - **Tabela de Páginas Final (Todas com `V = 1`):**
    `P0: 1 | 12` · `P1: 1 | 19` · `P2: 1 | 1` · `P3: 1 | 2` · `P4: 1 | 7` · `P5: 1 | 5` · `P6: 1 | 17` · `P7: 1 | 9` · `P8: 1 | 11` · `P9: 1 | 16`.


---

## Módulo 7 — Simulado Final Inédito P2 (Modelo Idêntico à Prova Real · 10,0 Pontos)

> **Como usar:** Tente resolver no papel como se estivesse na sala de aula (ou preencha direto na aba **9. Prova Simulada P2 (10 pts)** do arquivo interativo `Guia SO · P2.html`). O gabarito comentado está logo ao final.

---

### [1,0 ponto] Questão 1
Sobre os conceitos teóricos vistos em sala de aula sobre entrada/saída, discos e sistemas de arquivos, assinale as seguintes afirmações com **V** para verdadeiro e **F** para falso:

- `(   )` Na E/S mapeada em memória (MMIO), os registradores de controle e dados do dispositivo são mapeados para o espaço de endereçamento da memória do processador.
- `(   )` No Acesso Direto à Memória (DMA), a CPU precisa transferir cada byte individualmente entre o controlador e a RAM, gerando uma interrupção a cada byte copiado.
- `(   )` No Unix/Linux, um arquivo com permissão octal `754` permite leitura, escrita e execução ao proprietário, leitura e execução ao grupo, e apenas leitura aos demais usuários.
- `(   )` Discos de Estado Sólido (SSDs) possuem tempo de busca (*seek*) e latência de rotação menores que os HDs porque seus pratos magnéticos giram em velocidades superiores a 1.000 rps.

A alternativa que contém a combinação correta de classificação para essas afirmações é:
- a) `V - V - F - F`
- b) `V - F - V - F`
- c) `F - F - V - V`
- d) `V - F - V - V`
- e) `F - V - F - F`

---

### [1,5 pontos] Questão 2
Um sistema de memória endereçado a bytes, com paginação simples, utiliza endereços virtuais de **9 bits** mapeados em uma memória física de **1024 bytes**, com páginas de **32 bytes**. Determine:

- Tamanho (em bits) do endereço físico: `_______________`
- Tamanho (em bits) do deslocamento de página: `_______________`
- Tamanho (em bytes) de um quadro: `_______________`
- Número de frames na memória física: `_______________`
- Tamanho (em bytes) do espaço de endereçamento virtual: `_______________`

---

### [1,5 pontos] Questão 3
Considere um sistema operacional com **8 quadros de 32 bytes** (numerados de 0 a 7), capaz de realizar paginação sob demanda.Os quadros `0`, `1` e `2` são reservados ao `Kernel`. Um único processo está em execução ($P_1$), com espaço lógico total de 5 páginas (`0` a `4`), e atualmente possui em memória física as **páginas `1` e `4`, alocadas aos quadros `6` e `3`**, respectivamente.
Após esse instante, o processo executa o seguinte trecho de código em C:

```c
int main() {
    // ...
    acessa_endereco(35);
    acessa_endereco(96);
    acessa_endereco(140);
    acessa_endereco(18);
    acessa_endereco(70);
}
```

Considerando que a **lista de quadros livres** gerenciada pelo sistema operacional é:
**`5 - 7 - 4`**

Complete a Tabela de Páginas ($P_1$) e a Memória Física após a execução do código em C:

| Página (`P`) | Quadro (`Q`) |
| :---: | :---: |
| `0` | |
| `1` | `6` |
| `2` | |
| `3` | |
| `4` | `3` |

| Quadro Físico | Conteúdo da Memória Física |
| :---: | :---: |
| `0` | `Kernel` |
| `1` | `Kernel` |
| `2` | `Kernel` |
| `3` | `P1(4)` |
| `4` | |
| `5` | |
| `6` | `P1(1)` |
| `7` | |

---

### [2,0 pontos] Questão 4
Considere um sistema em paginação simples com um processo $P_1$ alocado na memória física, conforme a Tabela de Páginas abaixo, onde cada página possui **32 bytes** de tamanho:

| Página (`P`) | Quadro (`Q`) | Bit (`V/I`) |
| :---: | :---: | :---: |
| `0` | `4` | `V` |
| `1` | `7` | `V` |
| `2` | `3` | `I` |
| `3` | `5` | `V` |
| `4` | `6` | `I` |
| `5` | `2` | `V` |

Preencha a tabela abaixo para cada endereço virtual acessado. Em caso de acesso inválido, preencha as colunas *Página* e *Deslocamento*, mas escreva **`INVALIDO`** nas colunas *Quadro* e *Endereço Físico*:

| Endereço Virtual | Página | Desloc. | Quadro | Endereço Físico |
| :---: | :---: | :---: | :---: | :---: |
| **`40`** | | | | |
| **`75`** | | | | |
| **`105`** | | | | |
| **`162`** | | | | |
| **`130`** | | | | |

---

### [1,0 ponto] Questão 5
Considere os seguintes dispositivos/estruturas. Classifique-os pelo tempo de acesso usando a escala **`1 = Mais Rápido`** e **`4 = Mais Lento`** (note que itens podem compartilhar o mesmo nível de tempo de acesso):

- `(   )` Memória RAM
- `(   )` Registradores da CPU
- `(   )` Disco Rígido (HD)
- `(   )` TLB
- `(   )` Tabela de Páginas

---

### [1,0 ponto] Questão 6
Um processo executando em um sistema de Memória Virtual com Paginação sob Demanda pode alocar, no máximo, **3 quadros** paralelamente na memória principal (inicialmente vazios). Complete as tabelas abaixo para a sequência de acessos às páginas considerando as políticas **FIFO** e **LRU**, e sinalize o total de *Page Faults*:

**a) FIFO:**

| Acesso | `2` | `4` | `1` | `5` | `2` | `4` | `3` | `4` | `2` | `1` |
| :---: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Quadro 1** | | | | | | | | | | |
| **Quadro 2** | `-` | | | | | | | | | |
| **Quadro 3** | `-` | `-` | | | | | | | | |

- **Page Faults (FIFO):** `_______`

**b) LRU:**

| Acesso | `2` | `4` | `1` | `5` | `2` | `4` | `3` | `4` | `2` | `1` |
| :---: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Quadro 1** | | | | | | | | | | |
| **Quadro 2** | `-` | | | | | | | | | |
| **Quadro 3** | `-` | `-` | | | | | | | | |

- **Page Faults (LRU):** `_______`

---

### [2,0 pontos] Questão 7
A tabela a seguir mostra uma sequência de acessos em memória realizados por um processo sob um sistema com Paginação sob Demanda em que o tamanho de cada página é de **16 bytes**. A TLB armazena **4 entradas com política de substituição LRU**. Ao trazer páginas do disco, considere a seguinte sequência de quadros livres:
**`8 - 14 - 3 - 10`**

**Estado Inicial ("Antes"):**
- **TLB Inicial (4 entradas):** `(Pág 2, Frame 5)`, `(Pág 0, Frame 12)`, `(Pág 4, Frame 9)`, `(Pág 1, Frame 6)`.
- **Tabela de Páginas Inicial:**
  `P0: V=1, F=12` | `P1: V=1, F=6` | `P2: V=1, F=5` | `P3: V=0, F=1` | `P4: V=1, F=9` | `P5: V=1, F=11` | `P6: V=0, F=4` | `P7: V=0, F=7`.

Determine o número da **Página** de cada acesso e indique na coluna **Resolução** se é resolvido diretamente pela **`MMU`** (TLB Hit), pelo **`SO`** (TLB Miss com `V = 1`) ou se resulta em Page Fault (**`PF`**, quando `V = 0`), além do estado final ("Depois") da TLB e da Tabela de Páginas:

| Endereço | Página | Resolução (`MMU` / `SO` / `PF`) |
| :---: | :---: | :---: |
| **`35`** | | |
| **`8`** | | |
| **`68`** | | |
| **`19`** | | |
| **`50`** | | |
| **`84`** | | |
| **`100`** | | |
| **`38`** | | |

---

## Gabarito Oficial Comentado do Simulado Final P2

### Resolução da Questão 1 (1,0 pt)
- 1ª afirmação: **V** (MMIO mapeia registradores e dados do dispositivo no espaço de endereçamento da memória).
- 2ª afirmação: **F** (No DMA, o controlador transfere o bloco todo diretamente entre dispositivo e memória sem passar pela CPU byte a byte, emitindo apenas 1 interrupção ao final).
- 3ª afirmação: **V** (`7` = `111` = `rwx` para dono; `5` = `101` = `r-x` para grupo; `4` = `100` = `r--` para outros).
- 4ª afirmação: **F** (SSDs não possuem pratos magnéticos nem partes móveis; seu tempo de busca e latência de rotação são zero).
- **Alternativa correta:** **`b) V - F - V - F`**.

### Resolução da Questão 2 (1,5 pts)
- **Tamanho (em bits) do endereço físico:** **`10 bits`** ($\text{RAM} = 1024\text{ bytes} = 2^{10}$)
- **Tamanho (em bits) do deslocamento de página:** **`5 bits`** ($\text{Página} = 32\text{ bytes} = 2^5$)
- **Tamanho (em bytes) de um quadro:** **`32 bytes`** (sempre igual ao tamanho da página)
- **Número de frames na memória física:** **`32 frames`** ($1024\text{ B} \div 32\text{ B} = 2^{10} / 2^5 = 2^5 = 32$)
- **Tamanho (em bytes) do espaço de endereçamento virtual:** **`512 bytes`** ($2^9 = 512\text{ bytes}$)

### Resolução da Questão 3 (1,5 pts)
Com quadros/páginas de **32 bytes** e lista de quadros livres **`5 - 7 - 4`**:
1. `acessa_endereco(35)`: $\lfloor 35 / 32 \rfloor = \text{Página } \mathbf{1}$ (resto 3) $\to$ Já está no **Quadro `6`** (Hit!).
2. `acessa_endereco(96)`: $\lfloor 96 / 32 \rfloor = \text{Página } \mathbf{3}$ (resto 0) $\to$ Ausente (Page Fault!) $\to$ Aloca 1º livre: **Quadro `5`**.
3. `acessa_endereco(140)`: $\lfloor 140 / 32 \rfloor = \text{Página } \mathbf{4}$ (resto 12) $\to$ Já está no **Quadro `3`** (Hit!).
4. `acessa_endereco(18)`: $\lfloor 18 / 32 \rfloor = \text{Página } \mathbf{0}$ (resto 18) $\to$ Ausente (Page Fault!) $\to$ Aloca 2º livre: **Quadro `7`**.
5. `acessa_endereco(70)`: $\lfloor 70 / 32 \rfloor = \text{Página } \mathbf{2}$ (resto 6) $\to$ Ausente (Page Fault!) $\to$ Aloca 3º livre: **Quadro `4`**.
- **Tabela de Páginas Final:** `P0 -> 7` | `P1 -> 6` | `P2 -> 4` | `P3 -> 5` | `P4 -> 3`.
- **Memória Física Final:** `Q0: Kernel`, `Q1: Kernel`, `Q2: Kernel`, `Q3: P1(4)`, `Q4: P1(2)`, `Q5: P1(3)`, `Q6: P1(1)`, `Q7: P1(0)`.

### Resolução da Questão 4 (2,0 pts)
Com páginas de **32 bytes**:
- **`40`**: Página = $\lfloor 40/32 \rfloor = \mathbf{1}$, Desloc. = $40 \bmod 32 = \mathbf{8}$, Quadro = **`7`** (`V`), End. Físico = $7 \times 32 + 8 = \mathbf{232}$.
- **`75`**: Página = $\lfloor 75/32 \rfloor = \mathbf{2}$, Desloc. = $75 \bmod 32 = \mathbf{11}$, Quadro = **`INVALIDO`** (Pág 2 tem bit `I`), End. Físico = **`INVALIDO`**.
- **`105`**: Página = $\lfloor 105/32 \rfloor = \mathbf{3}$, Desloc. = $105 \bmod 32 = \mathbf{9}$, Quadro = **`5`** (`V`), End. Físico = $5 \times 32 + 9 = \mathbf{169}$.
- **`162`**: Página = $\lfloor 162/32 \rfloor = \mathbf{5}$, Desloc. = $162 \bmod 32 = \mathbf{2}$, Quadro = **`2`** (`V`), End. Físico = $2 \times 32 + 2 = \mathbf{66}$.
- **`130`**: Página = $\lfloor 130/32 \rfloor = \mathbf{4}$, Desloc. = $130 \bmod 32 = \mathbf{2}$, Quadro = **`INVALIDO`** (Pág 4 tem bit `I`), End. Físico = **`INVALIDO`**.

### Resolução da Questão 5 (1,0 pt)
Escala `1 = Mais Rápido` até `4 = Mais Lento`:
- `( 3 )` Memória RAM
- `( 1 )` Registradores da CPU
- `( 4 )` Disco Rígido (HD)
- `( 2 )` TLB
- `( 3 )` Tabela de Páginas *(empata com a Memória RAM!)*

### Resolução da Questão 6 (1,0 pt)
Sequência: `2 - 4 - 1 - 5 - 2 - 4 - 3 - 4 - 2 - 1` (3 quadros)

**a) FIFO — Total de Page Faults: `8`**

| Acesso | `2` (PF) | `4` (PF) | `1` (PF) | `5` (PF) | `2` (PF) | `4` (PF) | `3` (PF) | `4` (HIT) | `2` (HIT) | `1` (PF) |
| :---: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Quadro 1** | `2` | `2` | `2` | **`5`** | `5` | `5` | **`3`** | `3` | `3` | `3` |
| **Quadro 2** | `-` | `4` | `4` | `4` | **`2`** | `2` | `2` | `2` | `2` | **`1`** |
| **Quadro 3** | `-` | `-` | `1` | `1` | `1` | **`4`** | `4` | `4` | `4` | `4` |

**b) LRU — Total de Page Faults: `8`**

| Acesso | `2` (PF) | `4` (PF) | `1` (PF) | `5` (PF) | `2` (PF) | `4` (PF) | `3` (PF) | `4` (HIT) | `2` (HIT) | `1` (PF) |
| :---: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Quadro 1** | `2` | `2` | `2` | **`5`** | `5` | `5` | **`3`** | `3` | `3` | **`1`** |
| **Quadro 2** | `-` | `4` | `4` | `4` | **`2`** | `2` | `2` | `2` | `2` | `2` |
| **Quadro 3** | `-` | `-` | `1` | `1` | `1` | **`4`** | `4` | `4` | `4` | `4` |

*(Repare que no 10º acesso (`1`), o **FIFO** remove o `2` — porque entrou no passo 5 antes de `4` e `3` —, enquanto o **LRU** remove o `3` — porque `4` e `2` tiveram HIT nos passos 8 e 9 e ficaram recentes!)*

### Resolução da Questão 7 (2,0 pts)
Com páginas de **16 bytes** e lista de quadros livres **`8 - 14 - 3 - 10`**:
1. **`35`** $\to$ Página **`2`** ($\lfloor 35/16 \rfloor = 2$, desl. 3) $\to$ **`MMU`** (`P2` está na TLB, Frame `5`).
2. **`8`** $\to$ Página **`0`** ($\lfloor 8/16 \rfloor = 0$, desl. 8) $\to$ **`MMU`** (`P0` está na TLB, Frame `12`).
3. **`68`** $\to$ Página **`4`** ($\lfloor 68/16 \rfloor = 4$, desl. 4) $\to$ **`MMU`** (`P4` está na TLB, Frame `9`).
4. **`19`** $\to$ Página **`1`** ($\lfloor 19/16 \rfloor = 1$, desl. 3) $\to$ **`MMU`** (`P1` está na TLB, Frame `6`). *(Ordem LRU na TLB do mais antigo para o mais recente: `P2, P0, P4, P1`).*
5. **`50`** $\to$ Página **`3`** ($\lfloor 50/16 \rfloor = 3$, desl. 2) $\to$ **`PF`** (`P3` tem `V=0`; SO aloca 1º livre = **Frame `8`**, muda `P3` para `V=1, F=8`; na TLB sai o LRU `P2` e entra `(P3, 8)`).
6. **`84`** $\to$ Página **`5`** ($\lfloor 84/16 \rfloor = 5$, desl. 4) $\to$ **`SO`** (`P5` não está na TLB, mas tem `V=1, F=11` na Tabela; na TLB sai o LRU `P0` e entra `(P5, 11)`).
7. **`100`** $\to$ Página **`6`** ($\lfloor 100/16 \rfloor = 6$, desl. 4) $\to$ **`PF`** (`P6` tem `V=0`; SO aloca 2º livre = **Frame `14`**, muda `P6` para `V=1, F=14`; na TLB sai o LRU `P4` e entra `(P6, 14)`).
8. **`38`** $\to$ Página **`2`** ($\lfloor 38/16 \rfloor = 2$, desl. 6) $\to$ **`SO`** (`P2` saiu da TLB no passo 5! Dá TLB Miss, mas `P2` tem `V=1, F=5` na Tabela; na TLB sai o LRU `P1` e entra `(P2, 5)`).
- **TLB Final ("Depois"):** `(P3, Frame 8)`, `(P5, Frame 11)`, `(P6, Frame 14)`, `(P2, Frame 5)`.
- **Tabela de Páginas Final ("Depois"):** `P0: V=1, F=12` | `P1: V=1, F=6` | `P2: V=1, F=5` | `P3: V=1, F=8` | `P4: V=1, F=9` | `P5: V=1, F=11` | `P6: V=1, F=14` | `P7: V=0, F=7`.
