# Roteiro de Apresentação: Tema 4 (CrowdStrike)

- **Duração total planejada:** **13m20s** (janela exigida: **12:00 a 15:00**).
- **Regra da apresentação:** cada integrante liga a câmera, fala o próprio nome ao iniciar sua parte e explica com suas palavras, sem ler texto preso na tela.

---

## Arquivos da Pasta (O que usar e enviar)

- **`slides_seminario.pdf`** *(mostrar na gravação ou importar no Canva)*: os 11 slides prontos em 16:9.
- **`slides_seminario.html`** *(opcional para gravar)*: versão interativa para abrir no navegador em tela cheia (`F`), com cronômetro embutido.
- **`demo_crowdstrike_sim.c`** *(mostrar no Slide 8, opcional)*: código em C da demonstração prática do Mateus (rodar no Linux/WSL com `gcc -Wall -Wextra demo_crowdstrike_sim.c -o demo_crowdstrike_sim && ./demo_crowdstrike_sim`).
- **`guia_gravacao_entrega.md`**: checklist de publicação no YouTube (Público ou Não listado), texto pronto da descrição com os RAs e entrega do link no Canvas até **29/11/2026 às 23h59**.

*(Não é preciso enviar os slides nem o código em separado no Canvas; a entrega final é apenas o link do vídeo no YouTube dentro da atividade do grupo.)*

---

## Divisão dos Blocos

| Ordem | Integrante | Tempo | Slides |
| :--- | :--- | :--- | :--- |
| 1 | **Lucas Rodrigues Xavier** (RA 25000508) | `00:00 a 03:15` (3m15s) | Slides 1, 2 e 3 |
| 2 | **Leonardo Gambaroni Alves** (RA 25003494) | `03:15 a 06:35` (3m20s) | Slides 4 e 5 |
| 3 | **Mateus Oliveira Rafael** (RA 25001369) | `06:35 a 10:10` (3m35s) | Slides 6, 7 e 8 |
| 4 | **Tiago Medeiros** (RA 25000845) | `10:10 a 13:20` (3m10s) | Slides 9, 10 e 11 |

---

## 1. Lucas Rodrigues Xavier (`00:00 a 03:15`, Slides 1, 2 e 3)

### Slide 1 (Capa) · `00:00 a 00:35`
- **O que falar:**
  - *"Meu nome é **Lucas Rodrigues Xavier** e hoje eu, o Leonardo, o Mateus e o Tiago vamos apresentar o Tema 4: CrowdStrike, componentes privilegiados e disponibilidade do sistema operacional."*
  - *"Vamos explicar como um arquivo pequeno de atualização derrubou milhões de computadores Windows no mundo todo em 2024 e por que isso aconteceu na arquitetura do sistema operacional."*

### Slide 2 (O apagão de 19 de julho de 2024) · `00:35 a 01:45`
- **O que falar:**
  - *"Na madrugada do dia 19 de julho de 2024, a CrowdStrike soltou uma atualização de configuração para o programa de segurança deles."*
  - *"Logo depois, cerca de 8,5 milhões de computadores Windows deram tela azul e ficaram reiniciando sem parar, antes mesmo de abrir a tela de login. Isso parou check-in de aeroportos, hospitais, bancos e até canais de TV."*
  - *"Um detalhe importante: Linux e Mac não sofreram com isso porque essa atualização era só para Windows."*
  - *"A imagem que rodou o mundo naquele dia foi justamente a de telões de aeroportos e terminais inteiros travados nessa tela azul."*

### Slide 3 (Modo Usuário vs Modo Núcleo) · `01:45 a 03:15`
- **O que falar:**
  - *"Para entender por que isso derrubou o computador inteiro, a gente olha para o Modo Dual de operação."*
  - *"Todo sistema operacional divide o que roda em duas áreas. A primeira é o Modo Usuário, onde ficam navegador, editor de texto e jogos. Se um aplicativo desses dá erro de memória, o Windows simplesmente fecha só o aplicativo e o resto do computador continua normal."*
  - *"A segunda área é o Modo Núcleo, onde roda o kernel do sistema e os drivers, como o driver da CrowdStrike mostrado aqui no slide. Ali dentro não existe ninguém acima para segurar um erro. Se um driver trava, o sistema inteiro dá tela azul para não corromper dados."*
- **Passagem para o Leonardo:**
  - *"Na sequência, o **Leonardo** explica por que um antivírus precisa rodar dentro do núcleo em vez de rodar como um programa comum."*

---

## 2. Leonardo Gambaroni Alves (`03:15 a 06:35`, Slides 4 e 5)

### Slide 4 (Por que o CrowdStrike rodava em Ring 0?) · `03:15 a 05:00`
- **O que falar:**
  - *"Meu nome é **Leonardo Gambaroni Alves** e eu vou explicar por que ferramentas de segurança rodam com tanto privilégio e o que mudou naquele dia."*
  - *"Na estrutura de entrada e saída do kernel, os drivers ficam na camada privilegiada abaixo do subsistema de E/S por três motivos práticos:"*
    1. *"Ele enxerga tudo antes de executar: abertura de arquivo, criação de processo e tráfego de rede."*
    2. *"Dá menos atraso, porque evita o overhead de ficar trocando o bit de modo entre usuário e kernel milhares de vezes por segundo."*
    3. *"Fica protegido: mesmo se um vírus pegar permissão alta no Windows, ele não consegue desligar o sensor facilmente."*
  - *"O lado ruim é que, numa arquitetura que coloca drivers no núcleo, o Windows confia 100% naquele driver. Se ele falhar, o Windows cai junto."*

### Slide 5 (Código de driver vs Atualização de conteúdo) · `05:00 a 06:35`
- **O que falar:**
  - *"Aqui vem um ponto bem interessante da investigação oficial da própria CrowdStrike. Existem duas coisas diferentes no agente deles:"*
    - *"Primeiro, o código compilado do driver, o `CSAgent.sys`. Esse arquivo passa por assinatura da Microsoft e demora para mudar. Ele **não** foi alterado no dia 19 de julho."*
    - *"Segundo, existem os arquivos de conteúdo rápido, chamados Channel Files, que atualizam regras de detecção pela nuvem em minutos, sem precisar reiniciar o PC."*
  - *"O problema é que quem lia essas regras do Channel File 291 era um interpretador rodando dentro do driver no kernel."*
- **Passagem para o Mateus:**
  - *"Ou seja, um arquivo de dados entrou direto no núcleo do sistema. Agora o **Mateus** mostra qual foi o erro exato nos campos desse arquivo e a demonstração em C."*

---

## 3. Mateus Oliveira Rafael (`06:35 a 10:10`, Slides 6, 7 e 8)

### Slide 6 (21 campos esperados vs 20 reais) · `06:35 a 07:45`
- **O que falar:**
  - *"Meu nome é **Mateus Oliveira Rafael** e eu vou explicar a causa técnica do travamento e mostrar um exemplo em C."*
  - *"Em fevereiro de 2024, a CrowdStrike criou um modelo de regra esperando **21 parâmetros** para vigiar conexões internas do Windows chamadas Named Pipes. Só que o código do sensor só entregava **20 parâmetros**."*
  - *"Por meses nada quebrava porque o vigésimo primeiro campo ficava vazio e não era lido. Mas em 19 de julho, o Channel File 291 passou a usar esse campo 21."*
  - *"Quando o interpretador tentou ler a posição 21 de uma lista que só tinha 20 itens, aconteceu uma leitura fora dos limites da memória dentro do kernel. Esse acesso fora do espaço válido gera uma exceção de Page Fault inválido (como se batesse num endereço com bit inválido na tabela de páginas) e dá tela azul na hora."*
  - *"E por que ficava em loop? Porque o arquivo defeituoso já estava salvo no disco. Toda vez que o Windows ligava, carregava o driver bem cedo no boot, lia o arquivo de novo e travava antes do login."*

### Slide 7 (Falha acidental vs Ataque deliberado) · `07:45 a 08:45`
- **O que falar:**
  - *"Vale destacar uma pergunta que o próprio tema pede: isso foi ataque hacker ou erro?"*
  - *"Foi uma **falha acidental** interna. Ninguém invadiu a CrowdStrike nem roubou dados, diferente de um ataque na cadeia de suprimentos como o XZ Utils ou um ransomware."*
  - *"Mesmo sendo um erro sem má intenção, ele derrubou a **disponibilidade** do sistema no mundo inteiro. Em segurança da informação, não adianta proteger contra invasores se o sistema nem liga."*

### Slide 8 (Demonstração em C) · `08:45 a 10:10`
- **O que falar:**
  - *"Para ilustrar os dois conceitos na prática, montamos esse código seguro em C (`demo_crowdstrike_sim.c`):"*
  - *"Na Parte 1, um aplicativo no modo usuário tenta ler um endereço nulo. O sistema operacional pega a exceção (`SIGSEGV`) e isola o erro só no processo, mantendo a máquina de pé. No kernel, não tem quem segure."*
  - *"Na Parte 2, simulamos a lista de 20 campos recebendo pedido pelo índice 20 (que seria o campo 21). Sem verificação de tamanho, o código lê lixo fora do vetor. Quando colocamos um `if` checando o limite (`idx >= len`), o programa recusa a regra com segurança e não cai."*
- **Passagem para o Tiago:**
  - *"Agora o **Tiago** explica como esse erro passou pelos testes, como foi resolvido e o que muda na arquitetura dos sistemas operacionais."*

---

## 4. Tiago Medeiros (`10:10 a 13:20`, Slides 9, 10 e 11)

### Slide 9 (Por que passou nos testes e atingiu o mundo todo?) · `10:10 a 11:20`
- **O que falar:**
  - *"Meu nome é **Tiago Medeiros** e eu vou fechar mostrando por que esse erro escapou e quais lições ficam para a engenharia de sistemas."*
  - *"Três falhas juntas explicam o tamanho do problema:"*
    1. *"O validador dos arquivos confiava que o sensor teria 21 campos, sem conferir contra o código real do driver."*
    2. *"O interpretador dentro do kernel não fazia checagem de limites antes de ler o vetor."*
    3. *"A atualização foi liberada para todo mundo de uma vez, sem testar primeiro em um grupo pequeno."*
  - *"E como dava tela azul antes mesmo da rede subir, não dava para consertar à distância. Equipes de TI tiveram que ir em cada máquina física, digitar chave do BitLocker e apagar o arquivo no Modo de Segurança."*

### Slide 10 (Correções e tendência fora do kernel) · `11:20 a 12:35`
- **O que falar:**
  - *"Depois do incidente, a CrowdStrike adicionou checagem de limites em tempo de execução, validação cruzada com testes automáticos e passou a liberar atualizações aos poucos, em ondas (chamadas de canary)."*
  - *"E na arquitetura dos sistemas operacionais, o caso acelerou a mudança para tirar ferramentas de terceiros de dentro do Ring 0, aproximando os sistemas da ideia de Microkernel. Nessa arquitetura (como o Mach/Darwin do macOS), o sistema aceita um pequeno overhead de comunicação para ganhar segurança isolando serviços no modo usuário. O Linux usa eBPF verificado antes de rodar, e a própria Microsoft passou a incentivar APIs fora do núcleo do Windows."*

### Slide 11 (Síntese e encerramento) · `12:35 a 13:20`
- **O que falar:**
  - *"Para fechar, ficam três ideias principais:"*
    1. *"Código em Ring 0 tem poder total, então qualquer erro de memória derruba o sistema inteiro."*
    2. *"Arquivos de configuração lidos pelo kernel precisam do mesmo cuidado que código compilado."*
    3. *"Disponibilidade depende tanto de proteção de memória quanto de atualizações em etapas."*
  - *"Essas são as referências da CrowdStrike, da Microsoft e do livro do Silberschatz que usamos no trabalho. Encerramos por aqui."*
