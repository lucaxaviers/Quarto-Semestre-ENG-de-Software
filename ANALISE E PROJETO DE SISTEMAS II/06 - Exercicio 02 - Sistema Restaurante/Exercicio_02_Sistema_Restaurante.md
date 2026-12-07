# Exercício 2 — Sistema de Gestão Inteligente de Restaurante (`RestauranteFlow`)

**Disciplina:** Análise e Projeto de Sistemas II (`0101-04-26-2s`) — PUC-Campinas  
**Padrão adotado:** Metodologia do Prof. Fernando Ernesto (Aulas 01, 05/06, 07B, 07BB, 07BBB, 08, 09, 09B e 10)  

---

## 0. Problemas Reais Inéditos & Inovações Escolhidas

Para atender ao pedido de **inovar e resolver problemas reais ainda pouco tratados** em sistemas comuns de restaurante, a modelagem resolve 3 dores críticas de operação:

1. **Escudo Anti-Alérgico + Bloqueio Automático por Estoque de Insumo (`Insumo` / `FichaTecnica` / `RestricaoAlimentar`):**
   - Em vez de o cliente pedir e descobrir 15 minutos depois que o prato acabou (ou tem traços de alérgenos), cada `ItemCardapio` é ligado à sua `FichaTecnica` de `Insumo`.
   - Se o insumo zerar no estoque, o sistema **oculta/bloqueia o prato em tempo real** no cardápio da mesa. Se o cliente informar alergia (ex: amendoim, glúten, lactose), o sistema valida antes de confirmar o pedido.
2. **Sincronização Térmica de Pratos na Cozinha (`SincronizadorCozinha` / KDS):**
   - Problema clássico: em uma mesa com 4 pessoas, um prato demora 8 min e outro 28 min — um chega frio enquanto o outro não sai.
   - O sistema calcula o `tempoPreparoMin` de cada item e **atrasa o disparo do preparo dos pratos rápidos** para que todos os pratos da mesma etapa fiquem prontos juntos (`Join` na cozinha).
3. **Split Justo Instantâneo na Mesa (`DivisaoConta` / `Pagamento`):**
   - Cada pessoa da mesa acessa a `Comanda` pelo QR Code/Totem, seleciona exatamente os itens que consumiu (ou uma fração de pratos compartilhados, ex: `1/3` da porção) e paga sua parte sem depender do garçom ir 4 vezes com a maquininha.

---

## 1. Diagrama de Casos de Uso (`UseCase Diagram`)

### Atores
- **`Cliente`**: Consulta cardápio, informa restrições, faz pedidos, acompanha preparo e divide/paga a conta.
- **`Garçom`**: Abre/atende mesa, auxilia pedidos presenciais, entrega pratos e libera mesa após higienização.
- **`Cozinha (Chef / KDS)`**: Recebe fila sincronizada de preparo, sinaliza falta de insumo e marca prato como pronto.
- **`Gerente`**: Mantém cardápio, ficha técnica, estoque de insumos e consulta relatórios de giro/faturamento.

### Diagrama (Mermaid)
```mermaid
flowchart LR
    Cliente(["👤 Cliente"])
    Garcom(["👤 Garçom"])
    Cozinha(["👤 Cozinha / Chef"])
    Gerente(["👤 Gerente"])

    subgraph Sistema["Sistema de Restaurante Inteligente"]
        UC1(["Consultar Cardápio Inteligente"])
        UC2(["Verificar Restrições e Alérgenos"])
        UC3(["Realizar Pedido na Mesa"])
        UC4(["Sincronizar Tempo de Preparo"])
        UC5(["Gerenciar Preparo na Cozinha"])
        UC6(["Sinalizar Falta de Insumo"])
        UC7(["Fechar e Dividir Conta"])
        UC8(["Efetuar Pagamento"])
        UC9(["Gerenciar Mesas e Higienização"])
        UC10(["Manter Cardápio e Estoque"])
    end

    Cliente --- UC1
    Cliente --- UC3
    Cliente --- UC7

    Garcom --- UC3
    Garcom --- UC9
    Garcom --- UC7

    Cozinha --- UC5

    Gerente --- UC10

    UC1 -. "<<extend>>" .-> UC2
    UC3 -. "<<include>>" .-> UC4
    UC5 -. "<<extend>>" .-> UC6
    UC7 -. "<<include>>" .-> UC8
```

### Descrições dos Casos de Uso Principais (Narrativas para Descoberta de Classes)

#### Caso de Uso 1: `Realizar Pedido na Mesa`
1. O **cliente** (ou **garçom**) acessa a **mesa** informando o número da mesa / QR Code para abrir ou consultar a **comanda**.
2. O sistema verifica a **disponibilidade** dos **itens do cardápio** cruzando com a **ficha técnica** e o saldo atual de **insumos**.
3. Caso o **cliente** possua **restrição alimentar**, o sistema verifica os **ingredientes** do item e exibe um alerta caso haja risco.
4. O **cliente** seleciona os itens, quantidades e observações e confirma o **pedido**.
5. O sistema cria os **itens do pedido**, calcula o **tempo de disparo** para sincronização térmica na **cozinha**, dá baixa preventiva no **estoque** e retorna uma **mensagem** de confirmação com a previsão de entrega.

#### Caso de Uso 2: `Fechar e Dividir Conta`
1. O **cliente** (ou **garçom**) solicita o encerramento da **comanda** da **mesa**.
2. O sistema verifica se todos os **itens do pedido** já foram entregues ou cancelados e calcula o **valor total** (consumo + taxa de serviço opcional).
3. Caso o **cliente** opte por dividir a conta, o sistema permite selecionar itens individuais ou frações de itens compartilhados através da **divisão de conta**.
4. O sistema processa o **pagamento** (Pix, Cartão ou Dinheiro), registra a quitação parcial ou total da **comanda** e emite uma **mensagem** de confirmação.
5. Quando o saldo devedor da **comanda** chega a zero, o sistema altera o status da **mesa** para `Aguardando Higienização`.

---

## 2. Descoberta de Classes e Diagrama de Classes (`Class Diagram`)

Seguindo a **Receita de 7 Passos (Aula 05/06, Slide 37)** e o padrão dos arquivos `.asta` (incluindo a classe `Mensagem` para retorno das operações):

### Classes Descobertas (Nível de Análise/Projeto)

1. **`Mesa`**
   - Atributos: `-numeroMesa: int`, `-capacidade: int`, `-situacaoMesa: String` *(Livre, Ocupada, AguardandoPagamento, Higienizando)*
   - Métodos: `+consultarMesa(): void`, `+ocuparMesa(): void`, `+liberarParaHigienizacao(): void`, `+finalizarHigienizacao(): void`
2. **`Cliente`**
   - Atributos: `-idCliente: int`, `-nome: String`, `-telefone: String`
   - Métodos: `+consultarCliente(): void`, `+registrarRestricao(): void`
3. **`RestricaoAlimentar`**
   - Atributos: `-idRestricao: int`, `-descricaoAlergeno: String`, `-nivelRisco: String`
   - Métodos: `+verificarCompatibilidade(): boolean`
4. **`Comanda`**
   - Atributos: `-idComanda: int`, `-dataHoraAbertura: Date`, `-valorTotal: double`, `-valorPago: double`, `-situacaoComanda: String`
   - Métodos: `+abrirComanda(): void`, `+calcularTotal(): double`, `+consultarSaldoDevedor(): double`, `+fecharComanda(): void`
5. **`Pedido`**
   - Atributos: `-idPedido: int`, `-dataHoraPedido: Date`, `-statusPedido: String`
   - Métodos: `+registrarPedido(): void`, `+calcularPrevisaoEntrega(): int`, `+cancelarPedido(): void`
6. **`ItemPedido`**
   - Atributos: `-quantidade: int`, `-observacao: String`, `-precoUnitario: double`, `-horarioDisparoCozinha: Date`, `-statusPreparo: String`
   - Métodos: `+adicionarItem(): void`, `+sincronizarDisparo(): void`, `+marcarPronto(): void`, `+marcarEntregue(): void`
7. **`ItemCardapio`** *(Superclasse)*
   - Atributos: `-idItem: int`, `-nome: String`, `-preco: double`, `-tempoPreparoMin: int`, `-disponivel: boolean`
   - Métodos: `+consultarItem(): void`, `+alterarDisponibilidade(): void`
   - **Subclasses (Herança):**
     - **`Prato`**: `-categoriaCozinha: String`, `-porcaoServePessoas: int`
     - **`Bebida`**: `-volumeMl: int`, `-alcoolica: boolean`
8. **`Insumo`**
   - Atributos: `-idInsumo: int`, `-nomeInsumo: String`, `-quantidadeEstoque: double`, `-estoqueMinimo: double`, `-ehAlergeno: boolean`
   - Métodos: `+baixarEstoque(): void`, `+reporEstoque(): void`, `+verificarDisponibilidade(): boolean`
9. **`FichaTecnica`** *(Classe associativa / composição entre `ItemCardapio` e `Insumo`)*
   - Atributos: `-quantidadeNecessaria: double`, `-unidadeMedida: String`
   - Métodos: `+validarInsumos(): boolean`
10. **`DivisaoConta`**
    - Atributos: `-idDivisao: int`, `-pagadorNome: String`, `-fracao: double`, `-valorParte: double`
    - Métodos: `+calcularParte(): double`
11. **`Pagamento`**
    - Atributos: `-idPagamento: int`, `-formaPagamento: String`, `-valorPago: double`, `-dataPagamento: Date`, `-quitado: boolean`
    - Métodos: `+processarPagamento(): boolean`, `+emitirRecibo(): void`
12. **`Mensagem`** *(padrão obrigatório dos diagramas do professor)*
    - Atributos: `-IdMSG: int`, `-DescricaoMSG: String`
    - Métodos: `+ObterMSG(): String`

### Diagrama de Classes (Mermaid)
```mermaid
classDiagram
    class Mesa {
        -numeroMesa: int
        -capacidade: int
        -situacaoMesa: String
        +consultarMesa() void
        +ocuparMesa() void
        +liberarParaHigienizacao() void
        +finalizarHigienizacao() void
    }

    class Cliente {
        -idCliente: int
        -nome: String
        -telefone: String
        +consultarCliente() void
        +registrarRestricao() void
    }

    class RestricaoAlimentar {
        -idRestricao: int
        -descricaoAlergeno: String
        -nivelRisco: String
        +verificarCompatibilidade() boolean
    }

    class Comanda {
        -idComanda: int
        -dataHoraAbertura: Date
        -valorTotal: double
        -valorPago: double
        -situacaoComanda: String
        +abrirComanda() void
        +calcularTotal() double
        +consultarSaldoDevedor() double
        +fecharComanda() void
    }

    class Pedido {
        -idPedido: int
        -dataHoraPedido: Date
        -statusPedido: String
        +registrarPedido() void
        +calcularPrevisaoEntrega() int
        +cancelarPedido() void
    }

    class ItemPedido {
        -quantidade: int
        -observacao: String
        -precoUnitario: double
        -horarioDisparoCozinha: Date
        -statusPreparo: String
        +adicionarItem() void
        +sincronizarDisparo() void
        +marcarPronto() void
        +marcarEntregue() void
    }

    class ItemCardapio {
        -idItem: int
        -nome: String
        -preco: double
        -tempoPreparoMin: int
        -disponivel: boolean
        +consultarItem() void
        +alterarDisponibilidade() void
    }

    class Prato {
        -categoriaCozinha: String
        -porcaoServePessoas: int
    }

    class Bebida {
        -volumeMl: int
        -alcoolica: boolean
    }

    class FichaTecnica {
        -quantidadeNecessaria: double
        -unidadeMedida: String
        +validarInsumos() boolean
    }

    class Insumo {
        -idInsumo: int
        -nomeInsumo: String
        -quantidadeEstoque: double
        -estoqueMinimo: double
        -ehAlergeno: boolean
        +baixarEstoque() void
        +reporEstoque() void
        +verificarDisponibilidade() boolean
    }

    class DivisaoConta {
        -idDivisao: int
        -pagadorNome: String
        -fracao: double
        -valorParte: double
        +calcularParte() double
    }

    class Pagamento {
        -idPagamento: int
        -formaPagamento: String
        -valorPago: double
        -dataPagamento: Date
        -quitado: boolean
        +processarPagamento() boolean
        +emitirRecibo() void
    }

    class Mensagem {
        -IdMSG: int
        -DescricaoMSG: String
        +ObterMSG() String
    }

    Mesa "1" --> "0..*" Comanda : possui
    Cliente "1" --> "0..*" RestricaoAlimentar : declara
    Cliente "0..*" -- "0..*" Comanda : participa
    Comanda "1" *-- "1..*" Pedido : contem
    Pedido "1" *-- "1..*" ItemPedido : compoe
    ItemPedido "0..*" --> "1" ItemCardapio : referencia
    ItemCardapio <|-- Prato
    ItemCardapio <|-- Bebida
    ItemCardapio "1" o-- "1..*" FichaTecnica : detalha
    FichaTecnica "0..*" --> "1" Insumo : consome
    Comanda "1" *-- "0..*" DivisaoConta : divide
    DivisaoConta "1" --> "0..1" Pagamento : gera
    Comanda "1" *-- "0..*" Pagamento : quita
```

---

## 3. Diagramas de Sequência (`Sequence Diagram`)

Seguindo exatamente a divisão ensinada nas **Aulas 07B, 07BBB, 09 e 09B**:
- **FrontEnd:** `:Ator` → `:Tela / Protótipo (Boundary)` → `:Controle (Control)` *(chamada de delegação estilo "Se vira e...")*
- **BackEnd:** `:Controle` → **classes e métodos obrigatoriamente do Diagrama de Classes** → `:Mensagem.ObterMSG()` → retorno até a tela.

### 3.1 Sequência 1: `Realizar Pedido Inteligente (com Alerta de Alérgenos e Sincronização)`
```mermaid
sequenceDiagram
    autonumber
    actor C as :Cliente
    participant T as :Prototipo CardapioMesa (Boundary)
    participant Ctrl as :ControlePedido (Control)
    participant M as :Mesa
    participant Cmd as :Comanda
    participant R as :RestricaoAlimentar
    participant FT as :FichaTecnica
    participant Ins as :Insumo
    participant P as :Pedido
    participant IP as :ItemPedido
    participant Msg as :Mensagem

    Note over C,Ctrl: FrontEnd
    C->>T: Informar mesa e restrições alimentares
    C->>T: Selecionar pratos e clicar Confirmar Pedido
    T->>Ctrl: Se vira e registra o pedido

    Note over Ctrl,Msg: BackEnd (Métodos obrigatórios do Diagrama de Classes)
    Ctrl->>M: consultarMesa()
    M-->>Ctrl: mesa ativa
    Ctrl->>Cmd: abrirComanda()
    Ctrl->>FT: validarInsumos()
    FT->>Ins: verificarDisponibilidade()
    Ins-->>FT: disponível = true
    Ctrl->>R: verificarCompatibilidade()
    R-->>Ctrl: sem risco de alérgeno
    Ctrl->>P: registrarPedido()
    P->>IP: adicionarItem()
    IP->>IP: sincronizarDisparo()
    Ctrl->>Ins: baixarEstoque()
    Ctrl->>P: calcularPrevisaoEntrega()
    P->>Msg: ObterMSG()
    Msg-->>P: "Pedido enviado! Previsão: 22 min"
    P-->>Ctrl: retorno
    Ctrl-->>T: ExibirMensagem()
```

### 3.2 Sequência 2: `Fechar e Dividir Conta (Split Justo)`
```mermaid
sequenceDiagram
    autonumber
    actor C as :Cliente
    participant T as :Prototipo FecharConta (Boundary)
    participant Ctrl as :ControlePagamento (Control)
    participant Cmd as :Comanda
    participant Div as :DivisaoConta
    participant Pag as :Pagamento
    participant M as :Mesa
    participant Msg as :Mensagem

    Note over C,Ctrl: FrontEnd
    C->>T: Clicar Fechar e Dividir Conta
    C->>T: Selecionar itens ou fração e forma de pagamento
    T->>Ctrl: Se vira e fecha a parte da conta

    Note over Ctrl,Msg: BackEnd (Métodos obrigatórios do Diagrama de Classes)
    Ctrl->>Cmd: calcularTotal()
    Cmd-->>Ctrl: valorTotal
    Ctrl->>Div: calcularParte()
    Div-->>Ctrl: valorParte
    Ctrl->>Pag: processarPagamento()
    Pag->>Pag: emitirRecibo()
    Ctrl->>Cmd: consultarSaldoDevedor()
    alt Saldo devedor == 0
        Ctrl->>Cmd: fecharComanda()
        Ctrl->>M: liberarParaHigienizacao()
    end
    Ctrl->>Msg: ObterMSG()
    Msg-->>Ctrl: "Pagamento aprovado!"
    Ctrl-->>T: ExibirMensagem()
```

---

## 4. Diagramas de Máquina de Estados (`StateChart Diagram`)

Seguindo o padrão das **Aulas 08, 09 e 09B** (um diagrama para o **ciclo de vida de uma classe** e outro para um **processo**, sempre com estados no gerúndio e `[do / MetodoDaClasse]`):

### 4.1 Máquina de Estados da Classe `Mesa`
```mermaid
stateDiagram-v2
    [*] --> Disponivel : Início do turno
    Disponivel --> OcupandoMesa : Cliente chega [do / ocuparMesa()]
    OcupandoMesa --> AguardandoPedido : Comanda aberta [do / abrirComanda()]
    AguardandoPedido --> Consumindo : Pedido entregue [do / marcarEntregue()]
    Consumindo --> AguardandoPedido : Novo pedido
    Consumindo --> FechandoConta : Solicitar conta [do / calcularTotal()]
    FechandoConta --> ChoicePagamento
    state ChoicePagamento <<choice>>
    ChoicePagamento --> FechandoConta : [Saldo > 0 / aguardar demais pagadores]
    ChoicePagamento --> HigienizandoMesa : [Saldo == 0 / liberarParaHigienizacao()]
    HigienizandoMesa --> Disponivel : Garçom confirma limpeza [do / finalizarHigienizacao()]
```

### 4.2 Máquina de Estados do Processo `Preparar Pedido na Cozinha (KDS)`
```mermaid
stateDiagram-v2
    [*] --> RecebendoPedido : [do / registrarPedido()]
    RecebendoPedido --> AguardandoSincronizacao : [do / sincronizarDisparo()]
    AguardandoSincronizacao --> ChoiceInsumo
    state ChoiceInsumo <<choice>>
    ChoiceInsumo --> BloqueandoPrato : [Insumo em falta / alterarDisponibilidade()]
    BloqueandoPrato --> [*]
    ChoiceInsumo --> PreparandoNaCozinha : [Insumo OK / baixarEstoque()]
    PreparandoNaCozinha --> ProntoParaEntrega : [do / marcarPronto()]
    ProntoParaEntrega --> EntregueNaMesa : [do / marcarEntregue()]
    EntregueNaMesa --> [*]
```

---

## 5. Diagrama de Atividades (`Activity Diagram`)

Seguindo o padrão da **Aula 10** (Raias / *Swimlanes*, `Fork` e `Join` para paralelismo, `Decision` com guardas e `[ObjectFlow]`):

- **Raias:** `Cliente` | `Sistema / Salão` | `Cozinha (KDS)` | `Bar` | `Gerência / Estoque`
- **Fluxo:**
  1. **(`Cliente`)**: `Initial` → `Escanear QR Code da Mesa` → `Informar Alergias e Escolher Pratos`.
  2. **(`Sistema / Salão`)**: `Validar Estoque e Alérgenos` → **`Decision`**:
     - `[Alérgeno Detectado ou Sem Insumo]` → `Sugerir Substituição` → retorna para escolha do cliente.
     - `[Tudo Válido]` → **`[ObjectFlow: Pedido]`** → **`Fork`** (disparo paralelo):
       - **Ramo A (`Cozinha (KDS)`)**: `Aguardar Horário de Sincronização Térmica` → `Preparar Prato Principal` → vai ao **`Join`**.
       - **Ramo B (`Bar`)**: `Preparar Bebidas` → vai ao **`Join`**.
       - **Ramo C (`Gerência / Estoque`)**: `Baixar Insumos da Ficha Técnica` → *(evento temporal `time`)* `Alertar Estoque Mínimo se necessário` → vai ao **`Join`**.
  3. **`Join`** *(em `Sistema / Salão`)* → `Notificar Garçom (Pratos e Bebidas Prontos Juntos)` → `Entregar na Mesa`.
  4. **(`Cliente`)**: `Selecionar Itens no Split Justo` → `Pagar Fração via Pix/Cartão`.
  5. **(`Sistema / Salão`)**: `Liberar Mesa para Higienização` → `Final`.

```mermaid
flowchart TD
    Start((Início)) --> C1["[Cliente] Escanear QR Code e Escolher Pratos"]
    C1 --> S1["[Sistema] Validar Estoque e Alérgenos"]
    S1 --> D1{"Alérgeno ou Falta?"}
    D1 -- "[Sim]" --> C2["[Cliente] Receber Alerta e Trocar Item"]
    C2 --> S1
    D1 -- "[Não / ObjectFlow: Pedido]" --> F1["=== FORK (Paralelismo) ==="]
    F1 --> K1["[Cozinha] Sincronizar Disparo e Preparar Prato"]
    F1 --> B1["[Bar] Preparar Bebidas"]
    F1 --> E1["[Estoque] Baixar Insumos / Checar Mínimo"]
    K1 --> J1["=== JOIN ==="]
    B1 --> J1
    E1 --> J1
    J1 --> S2["[Sistema/Garçom] Entregar Tudo Quente na Mesa"]
    S2 --> C3["[Cliente] Dividir Conta (Split Justo) e Pagar"]
    C3 --> S3["[Sistema] Marcar Mesa para Higienização"]
    S3 --> End(((Fim)))
```

---

## 6. Diagramas de Componentes (`Criação` e `Conexão`)

Seguindo exatamente as **Aulas 07B, 07BB e 07BBB** (empacotamento com **baixo acoplamento e alta coesão**):

### 6.1 `Component Diagram — Criação` (Classes Residentes por Componente)
- **`Gerenciador de Cardápio e Estoque`** ← `ItemCardapio`, `Prato`, `Bebida`, `FichaTecnica`, `Insumo`, `RestricaoAlimentar`
- **`Gerenciador de Pedidos e Cozinha (KDS)`** ← `Pedido`, `ItemPedido`, `Mensagem`
- **`Gerenciador de Mesas e Comandas`** ← `Mesa`, `Cliente`, `Comanda`
- **`Gerenciador Financeiro e Split`** ← `DivisaoConta`, `Pagamento`

### 6.2 `Component Diagram — Conexão` (`<<use>>` e `<<realize>>`)
```mermaid
flowchart LR
    App["App / Tablet Mesa"] -->|"<<use>>"| I1((Interface1))
    I1 <--|"<<realize>>"| GC["Gerenciador de Cardápio e Estoque"]
    App -->|"<<use>>"| I2((Interface2))
    I2 <--|"<<realize>>"| GP["Gerenciador de Pedidos e Cozinha (KDS)"]
    App -->|"<<use>>"| I3((Interface3))
    I3 <--|"<<realize>>"| GF["Gerenciador Financeiro e Split"]

    KDS["Tela Cozinha (KDS)"] -->|"<<use>>"| I4((Interface4))
    I4 <--|"<<realize>>"| GP

    GC -->|"<<use>>"| I5((Interface5))
    GP -->|"<<use>>"| I5
    GM["Gerenciador de Mesas e Comandas"] -->|"<<use>>"| I5
    GF -->|"<<use>>"| I5
    I5 <--|"<<realize>>"| SGBD["SGBD (PostgreSQL)"]
```

---

## 7. Diagrama de Implantação (`Deployment Diagram`)

Seguindo a topologia física padrão das **Aulas 07B, 07BB e 07BBB** (nós físicos com enlaces `TCP/IP`):

| Nó (`Node`) | Componentes Implantados |
| :--- | :--- |
| **`Hardware Cliente / Tablet Mesa`** | `App / Tablet Mesa` |
| **`Terminal Cozinha (KDS)`** | `Tela Cozinha (KDS)` |
| **`Firewall`** | `Firewall` |
| **`Servidor WEB`** | *(roteamento HTTPS / proxy reverso)* |
| **`Galileu: Servidor de Aplicação`** | `Gerenciador de Cardápio e Estoque`, `Gerenciador de Pedidos e Cozinha (KDS)`, `Gerenciador de Mesas e Comandas`, `Gerenciador Financeiro e Split` |
| **`Firewall 2`** | `Firewall` |
| **`Zeus: Servidor SGBD`** | `SGBD` |

```mermaid
flowchart LR
    T1["🖥️ Tablet Mesa / Celular Cliente\n(App Restaurante)"] ---|"TCP/IP"| FW1["🛡️ Firewall"]
    T2["🖥️ Terminal Cozinha\n(Tela KDS)"] ---|"TCP/IP"| FW1
    FW1 ---|"TCP/IP"| WEB["🌐 Servidor WEB"]
    WEB ---|"TCP/IP"| APP["⚙️ Galileu: Servidor de Aplicação\n(4 Gerenciadores)"]
    APP ---|"TCP/IP"| FW2["🛡️ Firewall 2"]
    FW2 ---|"TCP/IP"| DB["🗄️ Zeus: Servidor SGBD\n(Banco de Dados)"]
```
