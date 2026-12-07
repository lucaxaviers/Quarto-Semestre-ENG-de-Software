# Slides das aulas 10 a 15 (transcrição)

Texto dos slides como foram apresentados, inclusive com os erros que o prompt do tutor aponta.

# 10. Aula 10 — Técnicas de Teste para Software Orientado a Objetos

## 10) Técnicas de Teste para Software Orientado a Objetos

- **Arquivo-fonte:** `10.TesteOO.pdf` (17 páginas, 34 slides)

---

### Slide 1 (Página 1)


> **[Elemento visual]** No canto superior direito há uma colagem em peças de quebra-cabeça ilustrando fases e artefatos de desenvolvimento e teste de software (*Requirement*, *Design*, *Code*, *Testing*, *Unit testing*, *Integration testing*, *System testing*, *Validation Testing*, *Test Plan*, *Test Case*, *Test Procedure*).

**Título:**
**10) – Técnicas de Teste para Software Orientado a Objetos**

*Disciplina: Verificação e validação de Software*

---

### Slide 2 (Página 1)

#### Teste Orientado a Objetos

- Objetivos Teste OO são os mesmos em relação ao teste tradicional
  - Expor o maior número de falhas, dispondo de um tempo, esforço e recursos limitados (realísticos e gerenciáveis)
- Técnicas e abordagens são normalmente ‘semelhantes’, mas há desafios adicionais para Teste OO provocados diferenças entre mitos e realidades práticas.
  - **Mito:** Alto Nível de Reuso aliviará a necessidade de testes cuidadosos
  - **Realidade:** “Cada reuso é aplicado em um novo contexto, logo reteste é prudente”. - Binder

---

### Slide 3 (Página 2)

#### Desafios do Teste OO impostos pelos pilares do Paradigma

- **Encapsulamento:** Como testar comportamentos internos sem quebrar a caixa preta? (Visibilidade de métodos e atributos).
  - Desafios de observação e de visibilidade de comportamentos e dos estados das instâncias
- **Herança:** O problema do acoplamento e o risco de quebrar subclasses ao alterar a superclasse.
  - Necessidade de retestar características herdadas em todas as subclasses da hierarquia, mesmo s/ sobreposição (*overriding*)
- **Polimorfismo:** Como garantir que todas as implementações de uma interface ou classe abstrata se comportem conforme o esperado.
  - Necessidade de retestar os métodos que assumem diferentes implementações, em cada contexto.

---

### Slide 4 (Página 2)

#### Teste OO — Preocupações Adicionais impostas pelo paradigma

- Mudanças na forma como desenvolvemos software provoca mudanças na forma como testamos
- Impactos do **Encapsulamento** no Teste OO
  - Dificulta a facilidade de observar alguns resultados encapsulados nas instâncias
  - Limita de visibilidade, pois instâncias (objetos) encapsulam métodos, atributos e estados
  - Classes cujos objetos possuem vários estados requerem testes sobre estas situações e as transições sobre estes, não apenas sobre seus dados (atributos) e a lógica de implementada em seus métodos.

---

### Slide 5 (Página 3)

#### Teste OO — Preocupações Adicionais impostas pelo paradigma

- Impactos da **Herança** no Teste OO
  - A herança pode levar à falsa conclusão de que subclasses que herdam características de superclasses não precisam ser testadas, reduzindo o esforço do teste.
  - Na verdade, a herança define um novo contexto para os métodos.
    - O comportamento dos métodos herdados pode alterar-se em virtude dos outros métodos chamados na subclasse.
  - Um método testado em uma superclasse precisa ser retestado ao ser reutilizado em uma subclasse.
  - Mesmo que um método seja herdado integralmente de uma superclasse sem nenhuma modificação (herança estrita), deverá ser retestado no contexto da subclasse.

---

### Slide 6 (Página 3)

#### Tipos de Teste OO

- Testar classes não é como testar funções isoladas ou soltas (procedimental “C”), que equivalem a testar um único método de classe.
- Classes são construções multipropósitos, c/ distintos graus de coesão interna, o que exigirá uma abordagem de teste unitário p/cada tipo de classe.
- Classes chamam outras classes (ou instâncias) e isso implica em integração.
- Um sistema é composto por muitas classes e seus pacotes

> **[Diagrama]** Comparação das **Fases de Teste** entre **Teste Procedimental** e **Teste Orientado a Objetos**:
>
> | Fase de Teste | Teste Procedimental | Teste Orientado a Objetos |
> | :--- | :--- | :--- |
> | **Teste de Unidade** | Sub-rotina ou função | Método |
> | **Teste de Integração** | Duas ou mais unidades | Classe |
> | **Teste de Sistema** | Toda aplicação | Toda aplicação |

---

### Slide 7 (Página 4)

#### Pirâmide do Teste – Visão para o Teste OO

> **[Diagrama]** Pirâmide de testes (*The test pyramid*, com indicação à esquerda de *Increased automation* e *Reduced costs* apontando para a base) mapeada para a visão Orientada a Objetos:
>
> - **Topo (`System tests`):** **Teste Inter Classes — END-TO-END (processos, grande features e sistema)**
> - **Camada intermediária superior (`Feature tests`):** **Teste Inter Classes (features simples)**
> - **Camada intermediária inferior (parte superior de `Unit tests`):** **Teste Inter Classes — Integração**
> - **Base (parte inferior de `Unit tests`):** **Teste intra Classe**
> - **Abaixo da base:** **Teste intra método**

- **Intra Método** – **Base** da Pirâmide (unidade = método)
- **Intra Classe** – Mais para cima, mas na base (unidade = Classe)
- **Inter Classes** – **Meio** da Pirâmide. Entre 2 classes (integração)
- **Inter Classes** – **Topo** da Pirâmide. Várias classes juntas (*feature*, funcionalidade, processo de negócio, ou de sistema)

---

### Slide 8 (Página 4)

#### Desafios do Teste OO — Teste distintos para diferentes Tipos de Classes

**Classe Utilitária:** agrupa métodos e/ou funções auxiliares que não dependem do estado de uma instância.
- Ex: Classe **Math** do java

**Classe de Entidade (*Entity*):** Representa um conceito do mundo real ou uma tabela do banco de dados.
- Armazenam dados (atributos) e regras de negócio simples ligadas àquele conceito, implementadas em seus métodos.
- Podem, ou não, ter um estado significativo
- Ex: **Conta** (credora/devedora), **Turma** (aberta/fechada), **ProcessoDoSO** (Aguradando/Executando/Bloqueado), **TaxaDeConversao** (s/estado significativo)

---

### Slide 9 (Página 5)

#### Desafios do Teste OO — Teste distintos para diferentes Tipos de Classes

**Classe Controladoras (*controllers*):** contem a lógica de negócio, orquestrando as operações. Em geral reagem a eventos.
- São acionadas como decorrência a algum evento
- Ex: Classe **CurrencyServices**, que é uma API, que ao aciona o método `converter()`, que encapsula a lógica de conversão de moedas

---

### Slide 10 (Página 5)

#### Conceito-Chave: Retenção do Estado

- Retenção de estado é a capacidade de uma instância (objeto) armazenar e manter suas informações e dados ao longo de todo o seu ciclo de vida
  - **Ciclo de Vida do objeto:** 1 Instanciação – N chamadas aos seus métodos – 1 Destruição
- Em termos simples, significa que o objeto "lembra" de suas próprias características e do que aconteceu com ele no passado, mesmo depois que uma ação ou método foi executado.
- Isso não ocorrem em funções isoladas (em C) pois a próxima chamada de uma função não tem qualquer lembrança armazenada (variáveis internas) da execução anterior

---

### Slide 11 (Página 6)

#### Retenção de Estados para Projeto de Casos de Teste

**Exemplo:** Classe Conta
- **Atributos:**
  - `numero`
  - `saldo`
  - `limiteCredito`
  - `dataAbertura`, etc..
- **Métodos:**
  - Construtor
  - *getters*/*setters* p/os 4 atributos
  - `Sacar(valor : double): boolean`
  - `depositar(valor : double)`

> **[Diagrama de Classe UML]** `ContaCorrente` *(powered by Astah)*:
>
> **Atributos:**
> - `- numero : long`
> - `- dataAbertura : Calendar`
> - `- saldo : double`
> - `- limiteCredito : double`
>
> **Métodos:**
> - `+ ContaCorrente() : void`
> - `+ getNumero() : void`
> - `+ getDataAbertura() : void`
> - `+ getSaldo() : void`
> - `+ getLimiteCredito() : void`
> - `+ setNumero(l : long) : void`
> - `+ setDataAbertura(dt : int) : Calendar`
> - `+ setSaldo(val : double) : void`
> - `+ setLimiteCredito(val : double) : void`
> - `+ sacar(val : double) : boolean`
> - `+ depositar(valor : double) : void`

---

### Slide 12 (Página 6)

#### Retenção de Estados para Projeto de Casos de Teste

**CONTA bancária tem Estados relevantes?**
- Questão 1: Quais são os estados de uma Conta durante seu ciclo de vida?
  - **Credora (Saldo >= 0)**
  - **Devedora (Saldo < 0)**
- Questão 2: O que provoca transição entre estes estados?

> **[Diagrama]** **DTE – Diagrama de Transição de Estados (UML)** *(powered by Astah)*:
> - **Estado inicial** $\rightarrow$ **`Credora`**
> - **`Credora`** $\rightarrow$ **`Credora`** *(auto-transição superior)*: `sacar [saldo atualizado >= 0]`
> - **`Credora`** $\rightarrow$ **`Credora`** *(auto-transição inferior)*: `depositar`
> - **`Credora`** $\rightarrow$ **`Devedora`**: `saque [Saldo Atualizado < 0]`
> - **`Devedora`** $\rightarrow$ **`Credora`**: `Sacar [saldoAtualizado >= 0]`
> - **`Devedora`** $\rightarrow$ **`Devedora`** *(auto-transição superior)*: `depositar [saldo Atualizado < 0]`
> - **`Devedora`** $\rightarrow$ **`Devedora`** *(auto-transição inferior)*: `sacar`
> - **`Credora`** $\rightarrow$ **Estado final**: `Fechar [Saldo = 0]`

---

### Slide 13 (Página 7)

#### Observe a Classe Conta em JAVA

```java
// Classe Conta
class Conta {
    private String numero;
    private double saldo;
    private double limiteCredito;
    private LocalDate dataAbertura;

    // Construtor
    public Conta(String numero, double saldo Inicial, double limiteCredito,
LocalDate dataAbertura) {
        this.numero = numero;
        this.saldo = saldoInicial;
        this.limiteCredito = limiteCredito;
        this.dataAbertura = dataAbertura;
    }

    // Método para depositar
    public void depositar(double valor) {
        if (valor > 0) {
            this.saldo += valor;
        }
    } //fim método
```

---

### Slide 14 (Página 7)

#### Observe a Classe Conta em JAVA

```java
    // Método para sacar
    public boolean sacar(double valor) {
        // Permite sacar se o valor estiver dentro do saldo + limite de crédito
        if (valor > 0 && valor <= (this.saldo + this.limiteCredito)) {
            this.saldo -= valor;
            return true;
        } else {
            return false;
        }
    }

    // Método auxiliar para verificar o estado da conta
    public String getEstado() {
        return this.saldo >= 0 ? "Estado: CREDORA" : "Estado: DEVEDORA";
    }

    // Getters para exibição de dados
    public String getNumero() { return numero; }
    public double getSaldo() { return saldo; }
    public double getLimiteCredito() { return limiteCredito; }
    public LocalDate getDataAbertura() { return dataAbertura; }
}
```

---

### Slide 15 (Página 8)

#### Observe o Driver (caso de teste) e a retenção e transição de estados

```java
// Classe Driver (Executável)
public class Main {
    public static void main(String[] args) {
        // 1. Construindo a conta com saldo inicial positivo de 500(Credora)
        System.out.println("--- Criando a Conta ---");
        Conta minhaConta = new Conta("12345-6", 500.00, 1000.00, LocalDate.now());
        System.out.printf("Conta nº %s criada em %s. Saldo: R$ %.2f (%s)%n%n",
                minhaConta.getNumero(),minhaConta.getDataAbertura(),
                minhaConta.getSaldo(), minhaConta.getEstado());

        // 2. Depósito que mantém a classe no estado CREDORA
        // pois a instância tinha conhecimento do seu estado anterior (retenção)
        System.out.println("--- Executando Depósito ---");
        minhaConta.depositar(200.00)

        // 3. Saque põe a classe no estado DEVEDORA (usa saldo e parte do limite)
        // pois a instância tinha conhecimento do seu estado anterior (retenção)
        System.out.println("--- Executando Saque ---");
        if (minhaConta.sacar(850.00))
            System.out.println("Depósito com sucesso");
    }
}
```

---

### Slide 16 (Página 8)

#### Técnicas de Teste OO – Tipos de Particionamento

- Particionamentos Possíveis de Qualquer Classe
  - Por Estados **(aplicável, desde que Haja estado)**
  - Por Atributos
  - Por categorias de métodos

- Particionamento **por Estados**
  1. Levantar os Estados da Classe
  2. Levantar as transições
  3. Levantar a(s) sequencia(s) de chamada de métodos que provoca o ciclo de vida da classe e, por conseguinte, as transições de estados
  4. Escolha um critério (Ex: todos os estados uma vez ou todas as tansições de estados uma vez) e trasnformar as sequências levantadas em caso(s) de teste, seguindo o padrão **AAA – Arrange, Action, Assert**

---

### Slide 17 (Página 9)

#### Teste Intra Classes – Projeto de Casos de Teste

**Exemplo:** Classe Conta
1. **Estados:**
   - Credora (saldo >= 0)
   - Devedora (saldo < 0)
2. **Transições de Estados:**
   - Credora – Credora
   - **Credora – Devedora** *(destacado em vermelho)*
   - **Devedora – Credora** *(destacado em vermelho)*
   - Devedora – Devedora
- Em **preto** as transições para o próprio estado atual. Em **vermelho**, entre estados.

> **[Diagramas reproduzidos]** À direita constam novamente o diagrama de classe UML `ContaCorrente` e o DTE (`Credora` / `Devedora`) apresentados nos Slides 11 e 12.

---

### Slide 18 (Página 9)

#### Teste Intra Classes – Projeto de Casos de Teste

**Exemplo:** Classe Conta
3. **Sequencia de chamadas de métodos p/testar o ciclo de vida**
- **Comportamento Padrão e simbologia:**
  `construtor – N chamadas métodos da classe que operam sobre o estado - destrutor (se a linguagem exigir)`
  **N** (vários); **[ ]** opcional; **–** e ; **|** ou

`ContaCorrente() – [Sacar | Depositar] ⁿ – Fim da Instância` (java não tem destrutor explícito)

**`(*)` getters não mudam estado**

> **[Diagramas reproduzidos]** À direita constam novamente o diagrama de classe UML `ContaCorrente` e o DTE (`Credora` / `Devedora`).

---

### Slide 19 (Página 10)

#### Teste Intra-Classes – Projeto de Casos de Teste

##### Particionamento baseado em Estados

- Por fim, gerar as variações relevantes, buscando ativar sequencias de métodos que provoquem mudanças de estado
  - Partir das sequencias padrões que representam o ciclo de vida dos objetos da classe
- **Ex:** Sequencias que provocam mudança de estado (valor)
  - `Construtor (saldo 0) - depositar (1000) – `**`sacar (1001)`**
  - `Construtor (saldo -100) – depositar (99) – `**`depositar (10)`**
  - `Construtor (saldo 1000) – sacar (950) – `**`sacar (150)`**
  - `Construtor (saldo 0) – `**`sacar (100)`**` – `**`depositar (150)`**

Preparar assertivas que verifiquem, nos pontos corretos **(em vermelho)** *(destacados em negrito acima)*, se a mudança de estado de fato ocorreu

---

### Slide 20 (Página 10)

#### Técnicas de Teste OO – Tipos de Particionamento

- Particionamentos Possíveis de Qualquer Classe
  - Por Estados **(aplicável, desde que Haja estado)**
  - Por Atributos
  - Por categorias de métodos

- Particionamento **por Atributos**
  1. Identificar atributos chave e que determinam/contribuem p/ comportamento da classe (Ex: Conta)
     - **Saldo** é um atributo chave, mas já usada no particionamento estados
     - **Numero da conta** não é tão relevante (‘só chave’)
  2. Que métodos acionar para testar só o atributo **Saldo**?
     - Operações que **usam** o atributo Saldo: **Saque(), Depósito(), getSaldo()**
     - Operações que **modificam** o atributo Saldo: **Construtor, Sacar(), Depositar(), setSaldo()**
     - Operações **não modificam/usam** o atributo Saldo: **as demais**

---

### Slide 21 (Página 11)

#### Técnicas de Teste OO – Tipos de Particionamento

- Particionamento **por Atributos (Continuação)**
  - Testar sequências, usando o comportamento padrão, para cada atributo selecionado
  - Identificar outros atributos relevantes para que sejam particionados
- Exemplo: atributo **limiteCrédito**
  **Sequencia:** `ContaCorrente() – setLimiteCredito() - getLimiteCredito() - fim`
- Transformar a sequencia padrão em casos de teste
- Estudar os outros atributos, para vericiar se são relevantes para que sejam particionados
  - **Numero da Conta, data de abertura**

---

### Slide 22 (Página 11)

#### Técnicas de Teste OO – Tipos de Particionamento

- Particionamentos Possíveis de Qualquer Classe
  - Por Estados **(aplicável, desde que Haja estado)**
  - Por Atributos
  - Por categorias de métodos

- Particionamento **por categorias de métodos**
  1. Baseiam-se na natureza dos métodos:
     - **Inicialização/Terminação:** `Construtor()` e `Destrutor()`
     - **Computação/Operações:** operações relevantes
     - **Setup de valores:** Setters
     - **Consultas:** getters
     - **Predicativas ou Condicionais** – operações que retornam *boolean*
  2. Separar cada método da classe em categorias

---

### Slide 23 (Página 12)

#### Técnicas de Teste OO – Tipos de Particionamento

- Particionamento por Categoria de Métodos (continuação)
- Exemplo – **Classe Conta**
  - **Inicialização/Terminação:** `Conta()` – não tem destrutor
  - **Computação/Operações:** `Depositar()` e `Sacar()`
  - **Setup de valores:** seriam *setters* ( mas não há na classe Java)
  - **Consultas:** os 4 *getters*
  - **Predicativas ou Condicionais** – nenhuma, mas poderia haver uma `isCredora() : booolean`
- Preparar os casos de testes para chamar cada método pelo menos uma vez, ou alguma outra combinação adequada.
  - Cobertura do algoritmos e sua logica
  - Aumento da cobertura caixa branca

---

### Slide 24 (Página 12)

#### Técnicas de Teste OO – Que dados usar?

- Particionamento de Equivalência, BVA e outras técnicas tradicionais continuam válidas no teste OO, especialmente para geração das massas de dados.
- Particularmente útil para teste baseado em atributos, mas também para criar variação de massa de dados em teste de estados e de categorias de métodos

Ex: Atributo **limiteCredito** da Classe **Conta**
- **Partição Válida:** `> 0`
- **Partição Limite:** `exatamente zero`
- **Partição Inválida:** `< 0`

---

### Slide 25 (Página 13)

#### Teste Intra Classes – Projeto de Casos de Teste

**Método: Comportamento Padrão + combinações relevantes**

**Passo 2:** Derivar Casos de Teste e massa de dados para:
- Primeiro, testar as sequencias do comportamento Padrão (passo 1)
- Em seguida, testar as combinações relevantes, em geral deriváveis das sequencias do padrão.
  Ex: Variações relevantes de `[depositar | sacar | getSaldo | setLimiteDeCredito | getLimiteDeCredito]ⁿ⁻ᵛᵉᶻᵉˢ`

---

### Slide 26 (Página 13)

#### Teste Intra-Classes– Projeto de Casos de Teste

##### Particionamento baseado em Atributos

Baseiam-se na utilização dos atributos chave e que determinam/contribuem p/ comportamento da classe
- **Saldo** é um atributo chave para a Classe
- **Numero da conta** não é tão relevante

Particionamento do métodos para o atributo **Saldo**:
- Operações que **usam** o atributo Saldo
  - `Saque()`, `Depósito()`, `getSaldo()`
- Operações que **modificam** o atributo Saldo
  - `Cadastrar()`, `Sacar()`, `Depositar()`
- Operações **não modificam/usam** o atributo Saldo
  - `Abrir()`, `Fechar()`, `getLimiteDeCrédito()`

---

### Slide 27 (Página 14)

#### Teste Orientado a Objetos — Teste Unitário de Classe

- **Exemplo: Classe Pilha**

> **[Diagrama]** Diagrama esquemático da classe **`PILHA`** (delimitada por uma elipse tracejada):
> - Entram setas externas em **`Pilha`** (construtor) e em **`~Pilha`** (destrutor).
> - De **`Pilha`** saem setas para **`Push`** e para **`cheia`**.
> - De **`Push`** sai seta para **`cheia`**.
> - De **`~Pilha`** saem setas para **`Pop`** e para **`vazia`**.
> - De **`Pop`** sai seta para **`vazia`**.

---

### Slide 28 (Página 14)

#### Teste Orientado a Objetos — Teste Unitário de Classe

- **Sequências de Integração**
  - `Pilha-[Push-Cheia] ⁿ`
  - `[Pop-Vazia] ⁿ - ~Pilha`
- **Integração Incremental (dois a dois)**
  - `Push-Cheia`
  - `Pop-Vazia`

---

### Slide 29 (Página 15)

#### Teste Orientado a Objetos — Teste de Integração (InterClasses)

- **Foco:** Testar a colaboração entre as diversas classes do sistema
  - Estratégia Incremental (dois a dois)
  - Estratégias de mais de uma classe:
    - Estratégia de comportamentos End-to-End
    - Estratégia baseada em Threads
- Abordagens:
  - Incremental: Duas classes que colaboram
  - Entre mais de 2 classes:
    - Levantar todas as classes que colaboram para formar algo End-to-End (funcionalidade, processo, *feature*) ou uma *thread* (linha completa) de classes colaborativas

---

### Slide 30 (Página 15)

#### Teste Orientado a Objetos — Teste de Integração (InterClasses)

##### Estratégia Incremental

- Integrar duas classes que trocam mensagens (método de uma chama método de outra)
- Testar pares de classes pelos métodos que se integram
- Diagramas UML são fontes de informação para o teste de integração, pois mostram as classes que colaboram trocam mensagens.
- Partir da classes que só colaboram para as classes que só solicitam colaboração

---

### Slide 31 (Página 16)

#### Teste de Integração (InterClasses) — Classes Envolvidas em um Caixa Eletrônico (ATM)

> **[Diagrama de Classes UML]**
> - **`Interface ATM`**: `verifyStatus()`, `depositStatus()`, `dispenseCash()`, `pritnAccntStat()`, `readCardInfo()`, `getCashAmnt()`
> - **`ATM`**: `CardOperation()`, `password()`, `deposit()`, `withdraw()`, `accntStatus()`, `terminate()`
> - **`Banco`**: `verifyAcct()`, `VerifyPIN()`, `Verify Policy()`, `withdrawReq()`, `depositReq()`, `acctInfo()`, `opeanAcct()`, `initialDeposit()`, `authorizeCard()`, `desauthorize()`, `closeAcct()`
> - **`InterfaceCaixa`**: *(sem métodos listados)*
> - **`Conta`**: `open()`, `setup()`, `deposit()`, `withdraw()`, `creditLimit()`, `getBalance()`
> - **`Validadora`**: `validPIN()`, `validAcct()`
>
> **Relacionamentos representados por setas:** `Interface ATM` $\leftrightarrow$ `ATM`, `ATM` $\rightarrow$ `Banco`, `InterfaceCaixa` $\rightarrow$ `Banco`, `Banco` $\rightarrow$ `Conta`, `Banco` $\rightarrow$ `Validadora`.

**Pares a testar:**
- Banco $\rightarrow$ Validadora
- Banco $\rightarrow$ Conta
- ATM $\rightarrow$ Banco
- InterfaceATM $\rightarrow$ ATM
- InterfaceCaixa $\rightarrow$ Banco

---

### Slide 32 (Página 16)

#### Teste Orientado a Objetos — Teste de Integração (Inter-Classes)

##### Estratégia End-to-End e/ou Baseada em Threads

- **End-to-End:** Levantar e Integrar cada uma das sequências de troca de mensagens entre as classe que produzem um cenários E-2-E (funcionalidade, *feature*, processo, etc..)
- **Threads:** Levantar e Integrar cada uma das sequências de troca de mensagens entre as classe que atendem a uma dada entrada ou evento do sistema
- Para ambas (E-2-E e Threads): Testar cada sequência e suas variações/exceções
- Diagramas de Atividades e de Sequências da UML são fontes de informação para estas estartégias, pois mostram distintos cenários que provocam integrações em uma perspectiva temporal

---

### Slide 33 (Página 17)

#### Diagrama de Sequencia — Transação Depósito – Cenário Normal

> **[Diagrama de Sequência UML]**
> **Participantes:** `: Cliente` (ator), `: Interface ATM`, `: ATM`, `: Banco`, `: Conta`, `: Validadora`
>
> **Fluxo temporal de mensagens:**
> 1. `: Cliente` $\rightarrow$ `: Interface ATM`: `Dados Cartão + Operação Depósito`
> 2. `: Interface ATM` $\rightarrow$ `: Interface ATM`: `readCardInfo( )`
> 3. `: Interface ATM` $\rightarrow$ `: ATM`: `CardOperation( )`
> 4. `: ATM` $\rightarrow$ `: Banco`: `verifyAcct( )`
> 5. `: Banco` $\rightarrow$ `: Validadora`: `validAcct( )`
> 6. `: ATM` $\rightarrow$ `: Banco`: `VerifyPIN( )`
> 7. `: Banco` $\rightarrow$ `: Validadora`: `validPIN( )`
> 8. `: Cliente` $\rightarrow$ `: Interface ATM`: `Senha`
> 9. `: Interface ATM` $\rightarrow$ `: ATM`: `password( )`
> 10. `: ATM` $\rightarrow$ `: Conta`: `verifyPassword( )`
> 11. `: ATM` $\rightarrow$ `: Interface ATM`: `getCashAmnt( )`
> 12. `: Cliente` $\rightarrow$ `: Interface ATM`: `Valor do Depósito`
> 13. `: Interface ATM` $\rightarrow$ `: ATM`: `deposit( )`
> 14. `: ATM` $\rightarrow$ `: Banco`: `depositReq( )`
> 15. `: Banco` $\rightarrow$ `: Conta`: `deposit( )`
> 16. `: ATM` $\rightarrow$ `: Interface ATM`: `depositStatus( )`

---

### Slide 34 (Página 17)

#### Teste de Integração (Inter-Classes) — Classes Envolvidas em um Sistema bancário

- Classes que colaboram podem gerar diversos cenários END-TO-END, que incluem variações, exceções e Tratamento de Erros
  - Depósito em Dinheiro no caixa
  - Depósito em Cheque no caixa
  - Depósito Misto no Caixa
  - Depósito de Dinheiro no Caixa Eletrônico
  - Erro Depósito: Cartão Inválido
- Cenários podem ser reusados no teste baseado em casos de uso
- Desenvolver Diagramas de Sequencias é um facilitador


---


# 11. Aula 11 — Controle vs. Garantia da Qualidade (SQA, SQC e Atividades Estáticas)

## 11 – Controle vs. Garantia da Qualidade de Software

- **Arquivo-fonte:** `11 Fundamentos SQA SQC Atividades Estáticas QS.pdf` (6 páginas, 11 slides)

---

### Slide 1 (Página 1)


> **[Elemento visual]** No canto superior direito há uma colagem em peças de quebra-cabeça ilustrando fases e artefatos de desenvolvimento e teste de software (*Requirement*, *Design*, *Code*, *Testing*, *Unit testing*, *Integration testing*, *System testing*, *Validation Testing*, *Test Plan*, *Test Case*, *Test Procedure*).

**Título:**
**11 – Controle vs. Garantia da Qualidade de Software**

*Disciplina: Verificação e validação de Software*

---

### Slide 2 (Página 1)

#### A Qualidade de Software

- O engenheiro de software deve entender conceitos, características e o valor da qualidade
  - Em sentido contrário, também entender o custo da não qualidade
- Também entender como aplicar tudo isso nos processos de desenvolvimento e manutenção de software.
- Ademais, entender como fazer a gestão e gerenciar todos os aspectos da qualidade de software (**SQM – Software Quality Management**)

---

### Slide 3 (Página 2)

#### Software Quality Assurance – SQA (Revisão Aula 1)

- Para começar: Garantia de Qualidade de Software (SQA) **não é sinônimo** de teste de software, mas teste é engrenagem fundamental de SQA/SQM.
- SQA é o conjunto de atividades que definem e avaliam a adequação dos processos de software para prover evidências que estabeleçam confiança de que os processos são apropriados e produzem produtos de software de qualidade adequada e aderente aos fins pretendidos. [SweBok 3ªEd 2014]
- SQA é fundamental em diversas funções organizacionais, inclusive no desenv. de software
- **Processo de Software** = ferramentas + métodos + técnicas + pessoas

---

### Slide 4 (Página 2)

#### Software Quality Control – SQC (Revisão Aula 1)

- Controle de Qualidade de Software (SQC) é o conjunto de atividades que examinam artefatos específicos do projeto (documentos e executáveis) para determinar se estão em conformidade com os padrões estabelecidos no processo/métodos (incluindo requisitos, restrições, contratos e planos). [SweBok 3ª Ed 2014]
- Avaliam artefatos intermediários ou finais.
  - **Finais** são **dinâmicos**, ou seja, executáveis
  - **Intermediários** são **estáticos**: planos, modelos, especificações, diagramas, programas ou algortimos “em papel” etc..

---

### Slide 5 (Página 3)

#### Conceito Fundamental para SQA e SQC — Análise Estática vs. Dinâmica (Revisão Aula 1)

- **Atividades de Análise Estática:** *(chave lateral direita: "Durante todo o processo de desenvolvimento")*
  - Não envolve execução da aplicação/produto
  - O Objetivo é detectar **defeitos**
  - O foco na avaliação estrutural e conformidade
  - Técnicas:
    - Inspeções, Revisões, *walkthrougs*, *peer-reviews*
  - Pode (e deve) ser aplicada durante todo o processo

- **Atividades de Análise Dinâmica:** *(chave lateral direita: "Durante os 'n' ciclos de execução de testes e evidência das falhas")*
  - Envolve a execução (mesmo parcial) da aplicação
  - O Objetivo é expor as **Falhas**
  - O foco nos Aspectos Computacionais
  - Técnicas:
    - Teste e Simulação
  - Aplicação exige um *release* ou um executável

---

### Slide 6 (Página 3)

#### Modelo V - Qualidade de Software — Atividades Estáticas vs. Dinâmicas (Revisão Aula 1)

> **[Diagrama — Modelo V]**
>
> - **Lado Esquerdo (descendente) — Atividades Estáticas** *(estrela azul com seta azul descendente)*:
>   1. **Definição e Análise: *Modelos Lógicos***
>      - *Requisitos Não Funcionais e Restrições* $\longleftrightarrow$ **Planos de Teste** $\longleftrightarrow$ **Teste de Sistema** *(homologação da aplicação / produto)*
>      - *Requisitos Funcionais (Obtidos c/ o Usuário)* $\longleftrightarrow$ **Planos de Teste** $\longleftrightarrow$ **Teste de Aceitação** *(homologação funcional)*
>   2. **Projeto: *Modelos Físicos e/ou protótipos***
>      - *Arquitetura da Aplicação* $\longleftrightarrow$ **Planos** $\longleftrightarrow$ **Teste de Integração**
>   3. **Vértice inferior:** **Implementação: *Código*** $\longleftrightarrow$ **Teste de Unidade**
> - **Lado Direito (ascendente) — Atividades Dinâmicas** *(estrela verde com seta verde ascendente)*:
>   - **Teste de Unidade** $\rightarrow$ **Teste de Integração** $\rightarrow$ **Teste de Aceitação** *(homologação funcional)* $\rightarrow$ **Teste de Sistema** *(homologação da aplicação / produto)*

---

### Slide 7 (Página 4)

#### Atividades de Análise Estática vs. Dinâmica

- Nas atividades dinâmicas, expõem-se **falhas**
- As falhas expõe o erro computacional (quando visíveis ou perceptíveis), mas tem que ser analisadas em busca dos **defeitos (*bugs*)** que a geraram
- A não exposição direta dos defeitos (os *bugs* propriamente ditos), implica no conceito de **latência**:
  - Define-se **latência de falha** como o período de tempo desde a ocorrência da falha até a manifestação do erro computacional devido àquela falha
  - Define-se **latência de erro** como o período de tempo desde a ocorrência do erro computacional até a manifestação do defeito devido aquele erro.

---

### Slide 8 (Página 4)

#### Atividades de Análise Estática vs. Dinâmica

- Atividades Dinâmicas podem ser “tardias” em alguns processos/métodos, aumentando o custo de correção (*fix* erros)
  - Momento/Local em que o *bug* (defeito) foi inserido pode estar "longe" daquele que a falha correspondente foi exposta
- **Quanto mais tardia a exposição, mais cara a correção**
- Mais atividades e custos:
  - depuração - localização e remoção do defeito
  - repetição dos testes

> **[Gráfico]** *Relative cost to fix error* (escala logarítmica de `1` a `1000`) versus fase do ciclo de vida (`Requirements`, `Design`, `Code`, `Development test`, `Acceptance test`, `Operation`):
> - Mostra curva crescente exponencial para *Larger software projects* (dados de IBM-SSD, GTE, TRW survey com mediana e faixa 20%–80%, e SAFEGUARD) e faixa inferior para *Smaller software projects* (`[Boehm, 1980]`), evidenciando que corrigir um erro na fase de *Operation* custa de dezenas até ~1000 vezes mais do que na fase de *Requirements*.
> - *Fonte: B.B.Bohem, in Software Engineering Economics (fig. 4.2, pag.. 40)*

---

### Slide 9 (Página 5)

#### Atividades de Análise Estática vs. Dinâmica

- Outro fenômeno a considerar é a **amplificação de defeitos**
- Um defeito produzido em um passo do processo/método de desenvolvimento (mesmo que pouco formais ou ágeis) será transmitido para o seguinte e parte deles ainda será amplificado.

**Exemplo:** Uma entidade mal especificada em um MER, pode levar a definição de atributos inadequados, os quais serão propagados para a classe correspondente, levando a codificação de métodos desnecessários para manipular estes atributos estranhos.

> **[Diagrama]** Modelo de amplificação e detecção de defeitos ao longo das etapas (*Fonte: R.S.Pressman, in Software Engineering - Practitioner´s Approach - 2nd Edition (fig 12.4, pag. 441)*):
>
> - **Esquema de uma etapa (*Development step*):**
>   - **Defects:** recebe *Errors from previous step*, divididos em *Errors passed through*, *Amplified errors* ($1 : x$) e *Newly generated errors*.
>   - **Detection:** aplica *Percent efficiency for error detection*, gerando *Errors passed to next step*.
> - **Fluxo numérico no diagrama:**
>   1. **Preliminary design:** `0` anteriores, `0` amplificados, `10` novos $\rightarrow$ detecção `0%` $\rightarrow$ **`10`** erros passam adiante.
>   2. **Detail design:** `6` passam direto, `4 × 1,5` (`x = 1,5`) amplificados, `25` novos $\rightarrow$ detecção `0%` $\rightarrow$ **`37`** erros passam adiante.
>   3. **Code / unit test:** `10` passam direto, `27 × 3` (`x = 3`) amplificados, `25` novos $\rightarrow$ detecção `20%` $\rightarrow$ **`94`** erros vão `to integration`.
>   4. **Integration test:** `0` amplificados, `0` novos $\rightarrow$ detecção `50%` $\rightarrow$ **`47`** erros passam adiante.
>   5. **Validation test:** `0` amplificados, `0` novos $\rightarrow$ detecção `50%` $\rightarrow$ **`24`** erros passam adiante.
>   6. **System test:** `0` amplificados, `0` novos $\rightarrow$ detecção `50%` $\rightarrow$ **`12`** **`Latent errors`**.

---

### Slide 10 (Página 5)

#### Atividades Estáticas no Controle de Qualidade de Software (SQC)

- Atividades Estáticas são eficazes na localização direta dos defeitos (*bugs*) nos diversos tipos de artefatos.
- Estudos (gráfico ao lado) apontam que:
  - +/- 40% dos *bugs* são introduzidos na codificação
  - +/- 60% dos *bugs*, nas atividades de análise/design

> **[Gráfico de pizza]** Distribuição da origem dos defeitos (*Fonte: H. Van Vilet, in Software Engineering - principles and Practice (fig 13.2, pag. 317)*):
> - **`design`: 64%**
> - **`coding`: 36%** (com pequena subdivisão interna sombreada na fatia de codificação)

- A maioria dos produtos das atividades de análise e design do processo de desenvolvimento de software:
  - São estáticos (modelos, diagramas, especificações)
    - **Exceção:** protótipos executáveis
  - Logo, não são “testáveis” (não de pode aplicar V&V dinamicamente)
  - A avaliação da qualidade implica na inspeção destes produtos do processo, o que é realizado por atividades também estáticas:
    - Inspeções
    - Revisões e *peer-reviews*
    - *Walktroughs*
    - Mais radicalmente, com *pair programming*

---

### Slide 11 (Página 6)

#### Atividades Estáticas no Controle de Qualidade de Software (SQC)

> “Todo trabalho técnico precisa de revisões pela mesma razão que os lápis precisam de borrachas:
> Errar é Humano”.
> *(Daniel P. Freedman / Gerald M. Weinberg)*

- Revisões devem ser realizadas por (ou conjuntamente com) terceiros, sob pena de baixa eficácia.
- Quem produz um material conhece-o tão bem que:
  - Tende a olhar por cima as revisões (*overlook*)
  - Não adota o nível de isenção que é exigido em revisão
- Logo, o autor não é a pessoa indicada para avaliar o material que produziu em uma revisão
  - Livros precisam de revisores...


---


# 12. Aula 12 — Introdução e Valor das Técnicas Estáticas da Qualidade de Software

## 12 – Introdução e Valor das Técnicas aplicadas nas Atividades Estáticas do Controle de Qualidade de Software

**Arquivo fonte:** `12  Introdução Técnicas Estáticas QS.pdf` (12 páginas, 24 slides)

---

### Slide 1 *(Página 1)*

**12 – Introdução e Valor das Técnicas aplicadas nas Atividades Estáticas do Controle de Qualidade de Software**

- **Disciplina:** Verificação e validação de Software

**Descrição visual:**  

---

### Slide 2 *(Página 1)*

#### Software Quality Control – SQC - (Revisão Aula 1)

- Controle de Qualidade de Software (SQC) é o conjunto de atividades que examinam artefatos específicos do projeto (documentos e executáveis) para determinar se estão em conformidade com os padrões estabelecidos no processo/métodos (incluindo requisitos, restrições, contratos e planos). **[SweBok 3ª Ed 2014]**

- Avaliam artefatos intermediários ou finais do processo.
  - **Finais** são dinâmicos, ou seja, programas executáveis
  - **Intermediários** são estáticos: planos, modelos, especificações, diagramas, programas ou algoritmos "em papel" etc..

- As Atividades de SQC podem ser, portanto, de dois tipos:
  - **Estáticas** ou **Dinâmicas**, cada um com foco, eficácia e objetivos próprios.

---

### Slide 3 *(Página 2)*

#### As Propriedades Desejáveis dos Modelos de Software

As propriedades desejáveis de qualquer item produzido, a qualquer tempo, pelos métodos/processo de engenharia de software são:

- Completude
- Correção
- Consistência
- Não-ambiguidade
- Não-redundância
- Ausência de informações estranhas
- Adequação a padrões, notação, normas e convenções
- Adequação estética

Definem um conjunto consistente de critérios de avaliação de qualidade e de adequação de qualquer item produzido pelo engenheiro de software.

---

### Slide 4 *(Página 2)*

#### Completude

- Um documento ou modelo está completo se não faltam informações necessárias (não contém omissões).
- A completude é o grau em que os requisitos especificados estão presentes e considerados nos sucessivos produtos do processo de software.

- Exemplos de não-completude:
  - No documento de especificação de requisitos:
    - Algum requisito importante não foi incluído
    - Falta preenchimento de seções (partes) do documento
  - Nos Modelos de Análise / Design:
    - A representação de um conceito claramente especificado nos requisitos não está presente em nenhum diagrama ou modelo preparado posteriormente
  - Na codificação:
    - Uma das condições de exceção de uma regra de negócio não incluída no código

---

### Slide 5 *(Página 3)*

#### Correção

- Um documento ou modelo está correto se descrever com precisão e acurácia aquilo a que se propõe, em termos:
  - **Sintáticos:** aplicação da linguagem usada, sua gramática e elementos (construções).
  - **Semânticos:** uso das construções da linguagem de modelagem para representar corretamente o significado daquilo que está sendo modelado.
- A Correção é o grau em que um modelo satisfaz os requisitos de software e seus modelos de design são livres de defeitos e, por fim, se atende às partes interessadas.

- Exemplos de Não-Correção:
  - Em documentos de requisitos:
    - Um requisito descreve um fato ou regra não verdadeira
  - Em Modelos de Análise / Design:
    - Um diagrama contém uma representação incorreta de requisitos do domínio do problema ou usa a linguagem inadequadamente

---

### Slide 6 *(Página 3)*

#### Consistência

- Um documento ou modelo está consistente se as informações nele contidas não conflitam com o conteúdo de outras partes do próprio documento ou mesmo com outros documentos, por ele referenciados.
- Consistência é o grau em que os modelos contêm requisitos, asserções, restrições, funções ou descrições de componentes conflitantes *(nota: no sentido da presença/ausência de conflitos entre esses elementos)*.

- Exemplos de Inconsistências:
  - Em documentos de requisitos:
    - Em dois pontos do documento há descrição conflitante de um mesmo conceito (requisito)
  - Em documentos de análise/projeto:
    - Uma representação de um conceito em um diagrama que está em desacordo com a representação do mesmo conceito no mesmo ou em outro diagrama

---

### Slide 7 *(Página 4)*

#### Não ambiguidade

- Um documento ou modelo não contém ambiguidades se as informações nele contidas não dão margem a interpretações distintas, ou seja, não levando a imprecisões ou interpretações incorretas.
- Ambiguidade é um caso particular de imprecisão, pois algo ambíguo é impreciso.

- Exemplo:
  - Em docs de requisitos:
    - Um requisito tem várias interpretações devido ao uso de termos diferentes que significam a mesma coisa, ou haver vários significados para um mesmo termo
  - Em docs de análise / projeto:
    - Uma representação de um conceito *(no slide: "um conceitos")* não está clara e pode causar má interpretação por quem usa o modelo.

---

### Slide 8 *(Página 4)*

#### Não redundância

- Um documento ou modelo não contém redundâncias se não houver repetição ou cópia de conceitos/informações nele próprio ou em vários documentos relacionados.
- Uso de referência, ao invés de cópia/repetição, é prática para evitar redundância;

- Exemplos:
  - Em documentos de requisitos:
    - Uma mesma regra de negócio aparece várias vezes em documentos diferentes, quando deveria aparecer uma vez só e ser referenciada por estes vários documentos.
  - Em docs de análise / projeto:
    - Um mesmo conceito aparece diversas vezes no modelo quando poderia existir uma única vez e ser referenciado (ex: `include` ou `extend` de caso de uso)

---

### Slide 9 *(Página 5)*

#### Ausência de informações estranhas

- Um documento ou modelo não contém informações estranhas se não encontramos itens que claramente estão fora de contexto, e que possivelmente deveriam estar em outro lugar ou só fazem sentido em outro contexto.

- Exemplos:
  - Em docs de requisitos:
    - Um requisito descreve informações que não são necessárias ou úteis ao projeto
    - Um requisito funcional que, em seu próprio texto, determina qual a tecnologia deve implementá-lo.
  - Em docs de análise / projeto:
    - Um diagrama contém uma representação que pode até ser correta ou verdadeira, mas não se aplica ao domínio do projeto, como uma Classe `PedidoDeCompra` em um Sistema Acadêmico.

---

### Slide 10 *(Página 5)*

#### Adequação a padrões, notação, normas e convenções

- Um documento ou modelo está adequado aos padrões, notação, normas e convenções quando cumpre exigências e recomendações destes tipos, mesmo quando eles são adotados tacitamente ou por prática de uma comunidade.
- Inadequação a padrões, notações e convenções são um caso particular de incorreção.

- Exemplo de não adequações:
  - Criar e especificar soluções usando inadequadamente os modelos referenciais de arquitetura de software (ou padrões arquiteturais)
  - Codificar soluções usando inadequadamente padrões de projetos
  - Em um programa Java, escrever classes começando com letras minúsculas ou não usar apenas letras maiúsculas e *underlines* para definir uma constante.

---

### Slide 11 *(Página 6)*

#### Adequação Estética

- Um Documento ou modelo está adequado à estética e à notação quando aplica a sintaxe destes elementos de comunicação de maneira correta.
- Inadequações estéticas *(no slide: "Inadequação estéticas")* também são um caso particular *(no slide: "um casos particulares")* de incorreção.

- Exemplo de não adequações:
  - Não respeita padrões estéticos, ainda que tacitamente aceitos.
  - Modelos que, pela estética ruim, tornam-se difíceis de ler e entender.

---

### Slide 12 *(Página 6)*

#### Revisão Técnica – Definição e Histórico

- **Revisão:** é a leitura, inspeção ou exame de um material com o objetivo de avaliá-lo.
- A atividade de revisão começou como uma métrica de controle gerencial
  - Revisão de progresso
- Porém, notou-se que o progresso não pode ser avaliado simplesmente contando-se o número de tarefas finalizadas
- Era preciso estabelecer um meio de avaliar também a qualidade do trabalho executado
- Surgem as revisões que avaliam aspectos técnicos do produto, em particular sua adequação e qualidade
- Qualquer produto (final ou intermediário) do processo de desenvolvimento de software pode ser submetido a uma revisão técnica

---

### Slide 13 *(Página 7)*

#### Revisão Técnica – Objetivos

- Assegurar que o item produzido – seja ele um documento, modelo, *script*, programa, manual, tutorial ou qualquer outro que produza valor:
  - Seja útil para o momento
  - Possua qualidade suficiente para quem vai utilizá-lo mais à frente (usuário final ou outro engenheiro de software)

- As revisões são aplicadas em vários pontos durante o desenvolvimento de software e servem para descobrir defeitos que possam ser eliminados antes de serem passados adiante e possivelmente amplificados.

- Tem como objetivo "purificar" as atividades de engenharia de software

---

### Slide 14 *(Página 7)*

#### Revisão Técnica - Quando Aplicar ?

> "Nosso processo era inaceitável: nós estávamos inspecionando a qualidade do produto, e não manufaturando o produto com qualidade".  
> **K. Theodor Krantz, Presidente da Velcro (USA).**

- Inspeção ao final do processo de manufatura era a forma de garantir que o consumidor receberia um produto adequado
  - Equivale, na Engenharia de Software, ao teste de software
- As revisões técnicas equivalem a "manufaturar com qualidade", ou seja, ter qualidade durante todo o processo
- Podem (e devem) ser aplicadas desde as primeiras fases do processo, quando:
  - O custo de correção é mais baixo
  - Evita-se propagação do erro cometido
  - Provêem métricas e informações valiosas para medição e gestão do processo de desenvolvimento

---

### Slide 15 *(Página 8)*

#### Revisões Técnicas - Formatos

- Quanto ao formato e exigências podem ser:

- **Formais:**
  - Avaliação por escrito dos objetos
  - Responsabilidade pela qualidade da avaliação
  - Pode ser realizada por uma pessoa ou por uma equipe.

- **Informais:**
  - Avaliação sem produção de comentários e/ou relatórios escritos, apenas reportes informais.
  - *Pair-programming* é uma prática que inclui, em si, uma revisão informal.

---

### Slide 16 *(Página 8)*

#### Revisões Técnicas - Planejamento

- As abordagens variam conforme o processo:
  - Em métodos ágeis, é uma função (dinâmica) do time
  - Em processos heurísticos/tradicionais, requer planejamento

- Cabe ao time (ágil) ou ao gerente de projeto e o engenheiro de qualidade de software (métodos tradicionais):
  - Elencar o que (que produtos) deve ser revisado
  - Definir quem deve fazer a revisão e qual a técnica adequada
  - Determinar *"checkpoints"* dentro do processo onde a revisão deve ser aplicada ou contabilizada (se as revisões em si forem contínuas *(no slide: "forma contínuas")*)
  - Determinar resultados esperados de cada revisão aplicada

---

### Slide 17 *(Página 9)*

#### Revisões Técnicas – Alguns Checkpoints

*(Ilustração no canto superior direito: placa vermelha octogonal "STOP".)*

| Revisão | Resultado esperado |
| :--- | :--- |
| **Requisitos de sistema** | Entendimento do que o sistema deve fazer |
| **Requisitos do software** | Aprovar a especificação de requisitos e iniciar projeto preliminar |
| **Plano de teste** | Aprovar a estratégia de teste |
| **Projeto preliminar** | Estabelecer uma linha base para o projeto; determinar uma abordagem básica para o projeto e teste do software |
| **Projeto detalhado** | Aprovar projeto detalhado; autorizar o início da codificação e teste |
| **Revisão de módulos** | Aprovar a finalização da implementação e teste das unidades; liberar para demais fases de teste |
| **Teste de validação (sistema)** | Determinar o final dos testes de validação (sistema) |
| **Aceitação** | Aceitar o produto; aprovar implementação operacional |

---

### Slide 18 *(Página 9)*

#### Revisões Técnicas – Outras Justificativas

- Como qualquer processo de comunicação, em particular os humanos, processos de engenharia de software são feitos em equipe, propensos a entropia, ruído e mal entendimento
  - Ex: Requisitos expressam o resultado de um processo de comunicação entre engenheiro de software e cliente

- As primeiras especificações de requisitos (Iniciais) são escritas em alguma língua viva e:
  - Por pessoas não treinadas para tal e, muitas vezes, validadas por usuários com pouca cultura de desenvolvimento.
  - Línguas vivas são altamente propensas a imprecisões e ambiguidades.
  - No entanto, as especificações de software devem ser precisas, completas e sem ambiguidades.

- Requisitos são a fonte mais comum de problemas de software e a propagação de defeitos deste tipo até as fases mais adiantadas do processo custa muito caro.

---

### Slide 19 *(Página 10)*

#### Garantia de Qualidade – Vantagens de usar Técnicas de Revisão, segundo JONES

**Descrição dos diagramas comparativos (Jones, 1997):**

1. **Diagrama superior — A Realidade sem uso de revisões e inspeções**  
   *Legenda:* *Defeitos Injetados e Descobertos sem uso de Inspeções/Revisões Formais (Jones, 1997)*  
   - Duas barras horizontais divididas pelas fases: `Requisitos | Design | Codificação | Documentação | Testes | Manutenção`.
   - Linha superior: **Defeitos Injetados**; linha inferior: **Defeitos Descobertos**.
   - As setas partem dos defeitos injetados em *Requisitos*, *Design*, *Codificação* e *Documentação* e se cruzam diagonalmente rumo ao final do ciclo, concentrando a descoberta nas fases de **Testes** e **Manutenção**.
   - Abaixo de *Testes* e *Manutenção*, um destaque em retângulo/colchete identifica a **"Zona do Caos"**.

2. **Diagrama inferior — O desejável, com uso de revisões e inspeções**  
   *Legenda:* *Defeitos Injetados e Descobertos com uso de Inspeções/Revisões Formais (Jones, 1997)*  
   - Mesmas duas barras horizontais com as fases: `Requisitos | Design | Codificação | Documentação | Testes | Manutenção`.
   - As setas partem de **Defeitos Injetados** e são interceptadas logo em seguida na linha de **Defeitos Descobertos** (na própria fase ou na fase imediatamente adjacente: *Requisitos* $\rightarrow$ *Requisitos/Design*; *Design* $\rightarrow$ *Design/Codificação*; *Codificação* $\rightarrow$ *Codificação/Testes*; *Documentação* $\rightarrow$ *Documentação*; *Testes* $\rightarrow$ *Testes*; *Manutenção* $\rightarrow$ *Manutenção*), evitando a propagação para a Zona do Caos.

---

### Slide 20 *(Página 10)*

#### Garantia de Qualidade – Vantagens de usar Técnicas de Revisão

- **Foco:** Remoção de defeitos
- Levam a aumentos Significativos na Qualidade do Produto Final, remoção de causa-raiz, extinção de propagação *(no slide: "proporgação")* de defeitos

- **Avaliadas por uma Métrica Importante: (*Yield*)**

$$x = \frac{a}{a + b}$$

*(No slide: `x = a / (a+b)`)*

- **$a$:** nº defeitos localizados antes da implantação (ou antes do final da fase atual ou *sprint*)
- **$b$:** nº defeitos localizados após $x$ meses em produção (ou na fase ou *sprint* seguinte)

---

### Slide 21 *(Página 11)*

#### Garantia de Qualidade – Vantagens de usar Técnicas de Revisão

- Estudo de Capers Jones aponta que:

$$x = \frac{a}{a + b} > 0{,}99$$

*(No slide: `x = a / (a+b) > 0.99`)*

- Este *Yield* só foi obtido em empresas com grandes taxas de eficiência na cultura e aplicação das técnicas estáticas (inspeção e revisão) para detecção e remoção de defeitos o mais cedo possível

---

### Slide 22 *(Página 11)*

#### O Uso de Técnicas de Revisão — Estudo de Capers Jones

| Fator | Pior | Média | Melhor |
| :--- | :---: | :---: | :---: |
| Inspeção de Design: **Não** <br> Inspeção de Código: **Não** <br> Pontos de Garantia da Qualidade: **Não** <br> Testes c/ equipe própria: **Não** | 30% | 40% | 50% |
| Inspeção de Design: **Não** <br> Inspeção de Código: **Não** <br> Pontos de Garantia da Qualidade: **Sim** <br> Testes c/ equipe própria: **Sim** | 50% | 65% | 75% |
| Inspeção de Design: **Sim** <br> Inspeção de Código: **Sim** <br> Pontos de Garantia da Qualidade: **Não** <br> Testes c/ equipe própria: **Não** | 70% | 85% | 90% |
| Inspeção de Design: **Sim** <br> Inspeção de Código: **Sim** <br> Pontos de Garantia da Qualidade: **Sim** <br> Testes c/ equipe própria: **Sim** | 95% | 99% | 99.99% |

---

### Slide 23 *(Página 12)*

#### As Principais Técnicas Estáticas

- Teste de Mesa - *DeskChecking* *(no slide: "DeskCheking")*
- Revisões:
  - Revisões Técnicas Formais – RTF
  - Revisões pelos pares *(no slide: "pelo pares")* – *peer review*
- *Walkthroughs*
- Provas de Correção
- *Pair Programming*

- Essas técnicas são confundidas entre si e/ou usadas incorretamente, porém existem algumas diferenças e particularidades entre elas.

---

### Slide 24 *(Página 12)*

#### Implicações no Teste da Falta (ou má) de Revisões

- Algumas implicações da má (ou falta de) revisões:
  - Propagação de defeitos
  - Projeto de Casos de Teste redundantes para requisitos igualmente redundantes.
  - Ausência de casos de testes importantes devido a omissões e não completude
  - Definição de saídas esperadas erradas, devido à falta de correção
  - Projeto equivocado de casos de teste e massa de dados devido a requisitos mal especificados ou diagramas mal modelados
  - Perda de tempo no projeto de casos de teste devido à necessidade de resolução de ambiguidades ou presença de informações estranhas nos documentos
  - Dificuldade de extração de informações para projetar casos de teste e massa de dados, quando a testabilidade oferecida pelo documento for baixa.
  - Dificuldade de entendimento do documento quando a linguagem nele adotada for inapropriada


---


# 13. Aula 13 — Principais Técnicas Estáticas da Qualidade de Software

## 13 – Principais Técnicas Estáticas da Qualidade de Software

**Arquivo fonte:** `13  Prinicipais Técnicas Estáticas QS.pdf` (15 páginas, 29 slides)

---

### Slide 1 *(Página 1)*

**13 – Principais Técnicas Estáticas da Qualidade de Software**

- **Disciplina:** Verificação e validação de Software

**Descrição visual:**  

---

### Slide 2 *(Página 1)*

#### Controle de Qualidade: Testes vs Revisões

- Testes são a técnica mais utilizada para expor falhas e encontrar defeitos em programas. Mas sofrem de três problemas fundamentais:

1. *Dev* que também é *tester* terá que testar o código com base no seu entendimento do que esse código deveria fazer (com pouca documentação).
   - Se houve *(no slide: "hove")* má interpretação do propósito do código, isso se refletirá tanto no código quanto nos testes.

2. Os testes às vezes são difíceis de projetar, com a consequência de que estes podem não fornecer cobertura de todo o código que você escreveu.
   - Isso geralmente é um problema com código que lida com muitos erros e exceções, o que ocorrem raramente.

---

### Slide 3 *(Página 2)*

#### Controle de Qualidade: Testes vs Revisões

3. Os testes não informam nada sobre outros atributos de um programa, como sua legibilidade, estrutura ou capacidade de evolução, ou se ele está interagindo de forma eficiente com seu ambiente.
   - Em tempo de teste, não há tempo para abrir e ler criticamente o programa.

Para reduzir os efeitos desses problemas, muitas empresas de software insistem que todo o código passe por um processo de revisão antes de ser integrado e versionado na *build* do produto.

- As revisões de código complementam os testes.
- Outras coisas podem ser revisadas (*design*, requisitos..).

---

### Slide 4 *(Página 2)*

#### Controle de Qualidade: Testes vs Revisões

- Revisões são eficazes p/ detectar *bugs* que podem surgir quando sequências incomuns de código são executadas.
- Detalhes do processo variam entre empresas, dependendo de sua cultura (mais ou menos formal) e de seus métodos de trabalhar.

**Descrição do diagrama (processo de revisão de código):**  
Fluxo sequencial da esquerda para a direita dividido em quatro etapas, com os papéis indicados acima/abaixo e caixas conectadas por setas:

1. **Review preparation** (*Programmer*):
   - Caixa 1: `Set up review`
   - Caixa 2: `Prepare code`
   - Caixa 3: `Distribute code/tests`
   - $\rightarrow$ seta para a próxima etapa.
2. **Code checking** (*Reviewer*):
   - Caixa 1: `Check code`
   - Caixa 2: `Write review report`
   - $\rightarrow$ seta para a próxima etapa.
3. **Review** (*Reviewer* acima, *Programmer* abaixo):
   - Círculo em destaque: `Discussion`
   - $\rightarrow$ seta para a próxima etapa.
4. **Follow-up** (*Programmer*):
   - Caixa 1: `Prepare to-do list`
   - Caixa 2: `Make code changes`

*Fonte:* SOMMERVILLE, Ian. *Engineering software products*. London: Pearson, 2020.

---

### Slide 5 *(Página 3)*

#### O que é Revisão de Código - Retomando

- A revisão de código envolve uma ou mais pessoas examinando o código (ou outro produto) para verificar erros e anomalias e discutindo os problemas com o desenvolvedor.
- Se problemas forem identificados, é responsabilidade do desenvolvedor alterar o código para corrigi-los.

---

### Slide 6 *(Página 3)*

#### A Origem e a Evolução das revisões

- A ideia geral de revisões de código foi divulgada nos anos 1970 sob o nome de "inspeções de programa".
  - As **inspeções** de programa envolviam uma equipe de quatro a seis pessoas que examinavam o código e preparavam um relatório formal sobre os problemas encontrados.
  - São parte das Revisões Técnicas Formais (RTF). São muito eficazes na descoberta de erros. Porém, envolvem muitas pessoas, são caras e difíceis *(no slide: "difícies")* de organizar.
- Uma abordagem simplificada tornou-se a norma. Um único revisor é utilizado, que pode fazer parte da mesma equipe de desenvolvimento ou trabalhar em uma área relacionada especializada.

---

### Slide 7 *(Página 4)*

#### Benefícios das revisões

- Além de encontrar *bugs*, as revisões de código são importantes para:
  - Compartilhar o conhecimento sobre o projeto, arquitetura *(no slide: "aqruiteura")* e a base de código.
    - Se todos os membros da equipe estiverem envolvidos na revisão e programação, se alguém sair do time ou estiver indisponível, será mais fácil para outros assumirem o trabalho e continuarem o desenvolvimento.
  - Aumentar a legibilidade e a compreensibilidade do código.
    - Aumento da Manutenibilidade – Facilidade de manutenção
  - Verificar a conformidade com esse padrão, se a empresa adota (ou segue convenções *(no slide: "conveções")*) padrão de codificação.

---

### Slide 8 *(Página 4)*

#### Alguns Preceitos Básicos das revisões

- As inspeções de programas e revisões de código geralmente envolvem uma reunião entre o desenvolvedor e os revisores de código.
  - Modo mais eficaz de organizar uma revisão. Discussões presenciais (olho no olho) são a forma mais rápida de resolver mal-entendidos e dúvidas.
  - Times que não trabalham localizados *(ou seja, distribuídos)*, a revisão pode envolver suporte de ferramentas *(no slide: "ferrametas")* de reuniões.
- Deve durar cerca de uma hora, para que entre 200 e 400 linhas de código possam ser bem revisadas.
- É eficaz preparar uma lista de verificação (**checklist**) para os revisores usarem ao verificar o código.
  - As listas de verificação podem conter uma combinação de itens gerais e específicos com base em erros característicos do time e da *(no slide: "sda")* linguagem que está sendo adotada.

---

### Slide 9 *(Página 5)*

#### Papel da IA nas revisões vs. Métodos Clássicos

Grandes Desafios das revisões Tradicionais:

- **Gargalos na entrega:** *Pull Requests* (PRs) grandes e importantes no projeto ficam parados aguardando disponibilidade de desenvolvedores seniores.
- **Fadiga de revisão:** Revisores humanos perdem o foco ao checar repetidamente estilo, formatação e erros simples.
- **Inconsistência:** O nível de exigência varia conforme o revisor e o prazo do projeto.
- **Planejamento:** Dificuldade de sincronizar cronograma de revisões com as tarefas e agilidade do time.

---

### Slide 10 *(Página 5)*

#### Papel da IA nas revisões – Fluxo Moderno p/ Agil

- Aplicação de IA no 'Agilismo' (Fluxo Moderno)
  - **Primeira linha de defesa:** A IA analisa o código assim que o PR é aberto, bloqueando falhas óbvias antes do *dev* acionar um colega humano.
  - **Foco no estratégico:** Com o básico validado pela máquina, humanos focam em arquitetura, regras de negócio e manutenibilidade.
  - **Feedback imediato:** O autor corrige erros em minutos, reduzindo o vai-e-vem de comentários.
- IAs são fantásticas e importantes. Mas itens e materiais "sensíveis" nunca poderão prescindir de serem revisados por olhos humanos.

---

### Slide 11 *(Página 6)*

#### Revisões Técnicas – Principais Técnicas

- Teste de Mesa - *DeskChecking* *(no slide: "DeskCheking")*
- Revisões:
  - Revisões Técnicas Formais – RTF
  - Revisões pelos pares *(no slide: "pelo pares")* – *peer review*
- *Walkthroughs*
- Provas de Correção
- *Pair Programming*

- Essas técnicas são confundidas entre si e/ou usadas incorretamente, porém existem algumas diferenças e particularidades entre elas.

---

### Slide 12 *(Página 6)*

#### Teste de Mesa

- Técnica tradicional e provê bons resultados
- Ler e revisar algum item do software que foi produzido durante o desenvolvimento (programa, especificação, projeto, etc...)
- Deve ser compartilhada com outras pessoas
  - Autor conhece o material produzido (*"overlook"*)
  - Autor não toma postura "destrutiva" contra si próprio

---

### Slide 13 *(Página 7)*

#### Revisões RTF

- RTF = Revisões Técnicas Formais
- Reuniões altamente estruturadas *(no slide: "estruturada")* e organizadas para revisar itens do software com objetivo de:
  1. descobrir erros de função, lógica ou implementação em qualquer representação do software;
  2. verificar se o software que se encontra sob revisão atende a seus requisitos;
  3. garantir que o software tenha sido representado de acordo com padrões predefinidos;
  4. obter um software que seja desenvolvido uniformemente; e
  5. tornar os projetos mais administráveis

---

### Slide 14 *(Página 7)*

#### Revisões RTF

- Restrições Importantes:
  - 3 a 5 pessoas $\Rightarrow$ Evitar muita polêmica
  - Papéis muito bem definidos
  - As pessoas devem comparecer preparadas para a reunião de revisão **(improvisação é desprezada)**
  - Reunião com tempo estipulado
  - Foco Estrito (restringir os itens de uma reunião) tem maior probabilidade de revelar defeitos

---

### Slide 15 *(Página 8)*

#### Revisões RTF

- Etapas:
  1. Planejamento: Constituição do Grupo de Revisão
  2. Visão Geral: Colocar os revisores a par do projeto
  3. Preparação: Leitura e anotações no material
  4. Seção *(Sessão)* de Inspeção:
     - **Objetivo:** Encontrar defeitos (não corrigi-los)
     - Duração e Produção: 90-120 minutos, 120 loc/hora
     - Papéis: Moderador, Programador, Projetista e "Testador"
     - Projeto é *(no slide: "e")* verificado contra um **Checklist**
     - Produto Final da Revisão: Lista de Defeitos Encontrados
  5. Correção: Estima-se tempo para as correções
  6. Follow-Up: Marca-se, ou não, nova reunião

---

### Slide 16 *(Página 8)*

#### Revisões RTF

- Outros Pontos Importantes:
  - Autor não deve ter postura de defensor do produto
  - Revisão não deve ter espírito de "caça às bruxas"
  - Lista de erros $\rightarrow$ Refinamento do *"CheckList"*
  - Identificação de Seções *"Error-Prone"* do produto
  - Relatório de Revisão $\rightarrow$ resultados e conclusões

---

### Slide 17 *(Página 9)*

#### Revisões RTF

- Exemplo: *Checklist* (parcial) de Revisão de Código
  1. Erros de Inicialização *(no slide: "Incialização")* de variáveis
  2. Erros de declaração de variáveis (escolha do tipo)
  3. Erros de Computação (Divisão por zero, *overflow*)
  4. Erros em Condições (`>` ao invés de `>=`)
  5. Erros em Laços (infinitos, executados $n-1$ vezes)
  6. Erros em Interfaces Internas (número de ordem dos parâmetros, erros de assinatura, etc..)

---

### Slide 18 *(Página 9)*

#### Revisões RTF

- Outros possíveis *Checklists*:
  - Planejamento e Procedimentos de Teste
  - Documentação
  - Cumprimento de Normas e Padrões
  - Modelos de Análise e Projeto
  - Modelos de Bancos de Dados
  - Outros

---

### Slide 19 *(Página 10)*

#### Revisões pelos pares – *peer review*

- Técnica de revisão de um produto, na qual um colega (*peer*) do projetista ou do programador revisa o produto desenvolvido, buscando encontrar erros ou oferecer sugestões de melhoria.
- Seu objetivo é também determinar pontos fortes e fracos do produto revisado

---

### Slide 20 *(Página 10)*

#### Revisões pelos pares – *peer review*

- *Peer Review* pode ser também uma revisão de diretrizes, procedimentos e serviços fornecidos a uma entidade.
- *Peer Review* são menos burocráticas que RTFs.
- *Peer Review* é uma parte importante da verificação e é um mecanismo efetivo de identificação e auxilia a remoção de defeitos. Uma consequência importante é um melhor entendimento dos artefatos (*work products*) e os processos que os produzem, então defeitos podem ser prevenidos e oportunidades de melhoria dos processos podem ser identificadas

---

### Slide 21 *(Página 11)*

#### Revisões pelos pares – *peer review*

- *Peer Review* são principalmente aplicadas a artefatos (*work products*, no slide: *"work porducts"*) desenvolvidos pelo projeto (especificação, design, implementação, testes), mas podem ser aplicadas para outros artefatos tais como documentação e material de treinamento, que são desenvolvidos tipicamente por grupos de suporte
- *Peer Review* é uma *(técnica)* muito recomendada como mecanismo para obtenção da KPA Revisão, do nível 3 do CMM (estagiado)

---

### Slide 22 *(Página 11)*

#### *Walkthroughs* *(no slide: "Walkthrougs")*

- Em sua forma mais usual, o processo de *walkthrough* é feito com base em uma simulação passo a passo de um procedimento, com conjuntos de entradas fictícias:
  - Percorrimento de um código, linha por linha.
  - Simulação de Execução de um fluxo de um caso de uso.
- Apesar disso, o termo tem sido ampliado para a revisão de materiais não-procedimentais, como descrições de dados, manuais de referência ou mesmo outras especificações de requisitos

---

### Slide 23 *(Página 12)*

#### *Walkthroughs* *(no slide: "Walkthrougs")*

- **Etapas do Processo:**
  1. Formação da Equipe de *walkthrough*
  2. Seleção dos Itens a serem *(no slide: "a ser")* revisados e Fluxos de *walkthrough* (se houver)
  3. Apresentador (desenvolvedor) faz a Preleção do seu item (substitui a preparação prévia)
     - Se houver mais de 7 participantes, pode-se substituir preleção *(no slide: "pode-se substituição prelação")* por absorção de tópicos (relatórios por áreas, por etapas, etc.)
  4. Um dos Participantes (Relator) deverá anotar os tópicos identificados e preparar o relatório final (consolidado ou por tópicos)

---

### Slide 24 *(Página 12)*

#### *Walkthroughs* *(no slide: "Walkthrougs")*

- **Cuidados:**
  1. Pessoas *(no slide: "Pessoa")* familiarizadas podem ficar entediadas com a apresentação
  2. Pessoas menos preparadas podem não acompanhar o ritmo
  3. Embora *walkthrough* usualmente garanta que o produto possa ser compreendido, ele provavelmente não garante que o produto será compreendido sem a presença de um apresentador habilidoso.
  4. Por outro lado, uma apresentação mal pronunciada poderá fazer com que o grupo rejeite um item de alta qualidade
     - Capacidade de separar a apresentação do material
  5. Problemas do *walkthrough* tornam-se mais críticos quando a apresentação prossegue rapidamente e o material não pode ser estudado adequadamente

---

### Slide 25 *(Página 13)*

#### *Walkthroughs* *(no slide: "Walkthrougs")*

- Uma vantagem dos *walkthroughs* é o tratamento rápido de uma grande quantidade de material,
- Se os participantes estiverem atentos e representarem uma ampla variedade de habilidades e opiniões, o processo de *walkthrough* poderá fornecer uma forte garantia de que nenhum ponto maior (mais crítico) tenha ficado omitido no material apresentado.
- Pode ser uma opção como Técnica de Revisão, cabendo à organização avaliar suas vantagens e desvantagens.
  - Onde existem grandes números de participantes pode ser impossível dispor de um preparo de todos. Em tais casos, o *walkthrough* pode ser a única maneira razoável de garantir que todos os presentes tenham realmente examinado o material.

---

### Slide 26 *(Página 13)*

#### *Pair Programming*

- Técnica em que dois desenvolvedores atuam juntos no desenvolvimento de um artefato do processo (programa, protótipo, modelo de dados, etc..)
- Popularizada em XP (*eXtreme Programming*)
  - Um deles, o "controlador", escreve o material (código, por exemplo),
  - O outro, chamado de "observador" (ou "navegador"), analisa cada linha do código.
  - Os dois trocam de papel frequentemente, bem como os pares não podem ser fixos.

---

### Slide 27 *(Página 14)*

#### *Pair Programming*

- Não deixa de ser uma revisão por pares. Porém, mais radical, na medida em que acontece ao mesmo tempo da produção do artefato.
- Busca diminuir a quase zero o tempo entre o cometimento do erro pelo desenvolvedor no papel de controlador, sua consequente introdução no artefato e a sua identificação (pelo par observador ou navegador) e, portanto, sua consequente remoção
- Também acelera as lições aprendidas e a propagação de virtudes, padrões e linguagem e cultura do time de projeto.

---

### Slide 28 *(Página 14)*

#### Provas de Correção

- Baseadas em Matemática Formal
- Prova que determinados *(no slide: "um determinados")* elementos do software (algoritmos, por exemplo) estão corretos
- Custo Alto
- Validação continua sendo exigida
- *"CleanRoom" Software Development*

---

### Slide 29 *(Página 15)*

#### Os sete Pecados Capitais em Revisões *(De qualquer tipo ou categoria)*

1. Participantes não entendem o Processo de Revisão
2. Revisores criticam os Produtores (autores) e não os Produtos
3. Revisões não são Planejadas
4. Reuniões de Revisão desviam para a Solução do Problema
5. Revisores não são preparados
6. Pessoas erradas participam da Reunião
7. Revisores focam no estilo e não na essência (conteúdo)


---


# 14. Aula 14 — Reporte de Falhas e Monitoramento de Defeitos

## 14 – Reporte de Falhas e Monitoramento de Defeitos

**Arquivos fonte comparados:**
1. **Versão A (`14 Reporte de Falhas e Monitoramento de Defeitos.pdf` — 1 espaço após "14"):** 10 páginas, 20 slides (versão completa com seção de Métricas de Execução de Testes e Análise de Defeitos nos slides 10 a 20).
2. **Versão B (`14  Reporte de Falhas e Monitoramento de Defeitos.pdf` — 2 espaços após "14"):** 5 páginas, 9 slides (versão revisada nos slides 1 a 9, encerrando no Slide 9 — os tópicos de métricas passaram para a Aula 15).

> [!NOTE]
> **Resumo das diferenças entre as duas versões:**
> - **Numeração externa dos slides:** A Versão B exibe os números de slide (1 a 9) impressos abaixo de cada quadro; a Versão A não exibe numeração externa de slide.
> - **Slide 2:** Na Versão A consta *"expões Falhas"*; na Versão B foi corrigido para *"expõe Falhas"*.
> - **Slide 3:** Na Versão A consta *"realiados sobre os defeitos"*; na Versão B foi corrigido para *"realizados sobre os defeitos"*.
> - **Slide 7:** Na Versão A consta *"Classificação do defeito: • Interruptor do projeto"*; na Versão B foi alterado para *"Classificação do defeito por Severidade: • Interruptor (do projeto ou do Sw em produção)"*.
> - **Slides 10 a 20:** Existem **apenas na Versão A** (a Versão B termina no Slide 9, página 5).

---

### Slide 1 *(Página 1 — Versões A e B)*

**Reporte de Falhas e Monitoramento de Defeitos**

- **Disciplina:** Verificação e validação de Software

**Descrição visual:**  

---

### Slide 2 *(Página 1 — Versões A e B)*

#### Reporte de Falhas e Monitoramento de Defeitos

- Processo de Teste expõe *(Versão A: "expões")* Falhas, que ao serem localizadas devem ser reportadas e documentadas para o desenvolvedor
- Os processos de revisão e inspeção apontam diretamente o defeito em algum item (artefato) software (*bug*)
- Processo de Qualificação das falhas, localização, abertura e monitoramento do ciclo de vida dos defeitos (decorrentes da falha ou não), desde a identificação ao encerramento (do defeito) deve ser alvo da gestão da equipe.

> **Diferença A vs. B:** Correção ortográfica na Versão B (*"expões"* $\rightarrow$ *"expõe"*).

---

### Slide 3 *(Página 2 — Versões A e B)*

#### Reporte e Monitoramento de Defeitos

- Equipe deve estabelecer práticas e procedimentos de reporte de falhas e também da qualificação, reporte e acompanhamento de defeitos
  - As Falhas devem ser analisadas em busca do(s) defeito(s) que a ocasionou, pois o *tracking* deve ser realizados *(Versão A: "realiados")* sobre os defeitos
  - Periodicidade Ideal: Diária, menor se possível
  - Defeito deve ser aberto em tempo muito próximo ao momento da exposição da Falha
  - A falha reportada deve ser relacionada ao caso de teste (e que dados da massa) que a expôs e dar detalhes que permitam sua reprodução, sempre anexando a evidência de falha (*print screen*, um documento, etc...)

> **Diferença A vs. B:** Correção ortográfica na Versão B (*"realiados"* $\rightarrow$ *"realizados"*).

---

### Slide 4 *(Página 2 — Versões A e B)*

#### Monitoramento (*Tracking*) de Defeitos

- Devem descrever o defeito no software e/ou no item de documentação onde foi localizado
  - Planilha ou ferramenta de *bug tracking*

- Informações Importantes a registrar por defeito:
  - Número do Defeito (ID)
  - Falha Correspondente (e respectivas evidências)
  - Datas: de Abertura, de Início da Correção, de final da Correção, de Reincidência (se houver), de Encerramento
  - Caso, massa e *script* de teste associado à falha que expôs o defeito (se originada no teste)
  - Descrições e comentários sobre o defeito
  - Severidade, Causas e Prioridade
  - Status (Situação atual – ciclo de vida do defeito)
  - Responsabilidade

---

### Slide 5 *(Página 3 — Versões A e B)*

#### Principais Dados coletados na ferramenta de monitoramento de Defeitos

**Tabela de campos coletados:**

| ID | Data Desc | Script ID | ID CT | Falha corresp | Status | Severidade | Causa | Prioridade | Tipo |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| | | | | | | | | | |

**Principais Status Possíveis:**
- Aberto (novo)
- Em Correção
- Corrigido
- Aberto (Recorrente)
- Etc...

*(À direita da lista de status encontra-se a miniatura do diagrama de estados do Ciclo de Vida de um Defeito, detalhado no Slide 6.)*

---

### Slide 6 *(Página 3 — Versões A e B)*

#### O Ciclo de Vida de um Defeito

- O diagrama *(no slide: "digrama")* abaixo mostra as transições de estados de cada defeito monitorado

**Descrição detalhada do Diagrama de Estados (UML):**
1. **Estado inicial** (círculo preto sólido) $\rightarrow$ transiciona para o estado composto **Aberto**, entrando especificamente no subestado **Novo**.
2. **Estado composto `Aberto`:** contém dois subestados:
   - `Novo`
   - `Recorrente`
3. **Transição de `Aberto` para `Em Correção`:** parte da borda/subestados de `Aberto` para o estado composto `Em Correção`, entrando especificamente no subestado **Pendente**.
4. **Estado composto `Em Correção`:** contém três subestados em fluxo sequencial:
   - `Pendente` $\rightarrow$ `Corrigido` $\rightarrow$ `Revisado/Retestado`
   - Há também uma seta de retorno de `Revisado/Retestado` para `Pendente` (caso o reteste falhe / a correção não seja aceita).
5. **Transição de saída de `Em Correção`:** parte de `Revisado/Retestado` para o estado externo **`Corrigido`** (à direita).
6. **A partir do estado externo `Corrigido`:**
   - Uma transição segue para o **estado final** (círculo preto com anel externo, representando defeito encerrado).
   - Outra transição retorna do estado **`Corrigido`** para o subestado **`Recorrente`** dentro de **`Aberto`** (reabertura por reincidência).

---

### Slide 7 *(Página 4 — Versões A e B)*

#### Ações imediatas ao mapeamento dos defeitos

**Versão A:**
- Classificação do defeito:
  - Interruptor do projeto
  - Crítico
  - Não Crítico
  - Estético
- A taxonomia acima pode variar, mas um número limitado de classes deve ser definido

**Versão B:**
- Classificação do defeito **por Severidade**:
  - Interruptor **(do projeto ou do Sw em produção)**
  - Crítico
  - Não Crítico
  - Estético
- A taxonomia acima pode variar, mas um número limitado de classes deve ser definido

> **Diferença A vs. B:** A Versão B especifica explicitamente que a classificação é **"por Severidade"** e amplia o primeiro nível para **"Interruptor (do projeto ou do Sw em produção)"**.

---

### Slide 8 *(Página 4 — Versões A e B)*

#### Ações imediatas ao mapeamento dos defeitos

- Priorização do defeito $\rightarrow$ abordagem de correção
  - **Alta** $\rightarrow$ Correção Imediata
  - **Média** *(no slide: "Media")* $\rightarrow$ Corrigir o mais rapidamente possível
  - **Baixa** $\rightarrow$ Corrigir depois da correção dos mais prioritários

- A abordagem e ação de tempo de reparo definido como ideal pela equipe pode variar de acordo com a prioridade do defeito.

---

### Slide 9 *(Página 5 — Versões A e B — Fim da Versão B)*

#### Ações imediatas ao mapeamento dos defeitos

- Identificação da causa (origem humana) do defeito de acordo com o erro cometido.:
  - **Erro de Teste:** Erro no caso de teste, massa ou saída esperada $\rightarrow$ (mudar e retestar)
  - **Erro de Codificação:** Erro no programa (inicialização, condições, laços, interfaces, etc..)
  - **Erro de Dados:** Erro na escolha do tipo de dados
  - **Erro na modelagem**
  - **Erro nos requisitos** *(no slide: "Erro no requisitos")*
  - **Outras categorias**

> **Observação:** O arquivo `14  Reporte de Falhas e Monitoramento de Defeitos.pdf` (**Versão B**) encerra-se neste slide (Página 5, Slide 9). Os **Slides 10 a 20** abaixo constam exclusivamente no arquivo `14 Reporte de Falhas e Monitoramento de Defeitos.pdf` (**Versão A**).

---

### Slide 10 *(Página 5 — Exclusivo da Versão A)*

#### Métricas de Execução de Testes

- **Usando dados oriundos do Status de Execução de Casos de Teste** *(no slide: "Casos de Teste Testes")*
  - Total de casos de Testes Executados ($\text{TCTE}$)
  - Total de casos de Teste Projetados e não executados ($\text{TCTNE}$)
  - Total de Falhas ($\text{TF}$)
  - Total de Casos de teste que revelaram falhas ($\text{TCTRF}$)

- **Métricas:**
  - $\dfrac{\text{TCTNE}}{\text{TCTE}}$ *(no slide: `TCTNE / TCTE`)*
  - $\dfrac{\text{TCTRF}}{\text{TCTE}}$ *(no slide: `TCTRF / TCTE`)*
  - $\dfrac{\text{TF}}{\text{TCTE}}$ *(no slide: `TF / TCTE`)*

---

### Slide 11 *(Página 6 — Exclusivo da Versão A)*

#### Métricas Básicas do monitoramento de Defeitos

- **Tempo de Vida do Defeito (*Defect Age*):**
  - Tempo necessário entre o defeito ser aberto e encerrado

- **Tempo Médio para Reparar ($\text{MTTR}$):**
  - Tempo médio para correção dos defeitos (geral ou por categoria de *bug*)

- **Densidade de Defeitos:**
  - $\dfrac{\text{Defeitos}}{\text{KLOC}}$ (todo o software / por módulo / por componente / por serviço)

---

### Slide 12 *(Página 6 — Exclusivo da Versão A)*

#### Comportamento da Densidade de Defeitos

- Maior densidade de defeitos ocorre em módulos muito simples e também em módulos muito complexos.

**Descrição do gráfico (*Densidade por Complexidade*):**
- **Eixo horizontal ($x$):** Complexidade ciclomática `V(G)`, com valores discretos de `1` a `6`.
- **Eixo vertical ($y$):** `Densidade`, com escala de `0` a `15` (marcas em `0`, `5`, `10`, `15`).
- **Comportamento da curva:**
  - Em `V(G) = 1`: Densidade $\approx 6$ (alta para módulos muito simples)
  - Em `V(G) = 2`: Densidade $\approx 2$
  - Em `V(G) = 3`: Densidade $\approx 1$ (ponto mínimo da curva)
  - Em `V(G) = 4`: Densidade $\approx 6$
  - Em `V(G) = 5`: Densidade $\approx 8$
  - Em `V(G) = 6`: Densidade $\approx 10$ (crescimento contínuo para módulos muito complexos)

---

### Slide 13 *(Página 7 — Exclusivo da Versão A)*

#### Análise de Métricas — Severidade de Defeitos

- Avaliar o total e porcentagem de defeitos por tipo:
  - interruptores, críticos, não-críticos e estéticos

- Grande número relativo de defeitos **interruptores** e/ou **críticos** deve ser investigado em conjunto com a sua origem (erro humano):
  - Falta de controle de qualidade (revisões/inspeções)
  - Problemas no teste (casos de teste mal projetados)
  - Problemas de processo de Desenvolvimento
  - Problemas de processos de Análise
  - Problemas de processos de Arquitetura/Design

- Origem detectada, ações de melhoria tomadas

---

### Slide 14 *(Página 7 — Exclusivo da Versão A)*

#### Análise de Métricas — Rastreamento de Defeitos

- Mostra a incidência de defeitos no tempo
- Acumulados e por período
  - Defeitos Reportados por Iteração/Sprint
  - Defeitos Reportados no projeto (acumulados)

- Comportamento Normal *(no slide: "Comportamento Norma:")*:
  - A curva cumulativa no projeto esperada deve crescer rapidamente no início dele e estabilizar-se com a passagem do tempo.
  - Já a Curva por Sprint/iteração/ciclo deve ter forma de parábola.

- Curvas diferentes devem ter causas investigadas

---

### Slide 15 *(Página 8 — Exclusivo da Versão A)*

#### Análise de Métricas — Rastreamento de Defeitos

Análises providas pelas métricas de defeitos podem ser realizadas em diferentes recortes de dados:
- Pelo total de defeitos
- Seccionada pelo tipo de defeito

**Descrição do gráfico (*Rasteramento de Defeitos* [sic]):**
- **Eixo horizontal ($x$):** Iterações `1`, `2`, `3`, `4`, `5`, `6`.
- **Eixo vertical ($y$):** Quantidade de defeitos de `0` a `60` (marcas de 10 em 10).
- **Séries plotadas:**
  - **Cumulativo** (linha azul escura com losangos): cresce rapidamente no início e tende à estabilização — aproximadamente `(1, 0)`, `(2, 10)`, `(3, 23)`, `(4, 35)`, `(5, 45)`, `(6, 49)`.
  - **por Iteração** (linha magenta com quadrados): formato aproximado de parábola com concavidade para baixo — aproximadamente `(1, 0)`, `(2, 10)`, `(3, 13)`, `(4, 12)`, `(5, 10)`, `(6, 4)`.
- **Observação em vermelho abaixo do gráfico:**
  > **No gráfico do exemplo acima, por falta de indicação contrária, infere-se que o recorte dos dados é pelo total de defeitos**

---

### Slide 16 *(Página 8 — Exclusivo da Versão A)*

#### Análise de Métricas — Rastreamento de Defeitos

Qual análise do indicador obtido do cenário abaixo?

**Cenário:** A Curva (por iteração/sprint) em tendência descendente (*burnout*) e estabilidade de novos *bugs* na cumulativa:

**Fato:** Número de novos defeitos diminui a cada *sprint*

**Conclusões?**

---

### Slide 17 *(Página 9 — Exclusivo da Versão A)*

#### Análise de Métricas — Rastreamento de Defeitos

Qual análise do indicador obtido do cenário abaixo?

**Cenário:** A Curva (por iteração/sprint) em tendência descendente (*burnout*) e estabilidade de novos *bugs* na cumulativa:

**Fato:** Número de novos defeitos diminui a cada *sprint*

**Conclusões?**
- Equipe errando menos e processo/métodos melhor executados.

OU

- Estratégias de controle de qualidade (teste e/ou revisões/inspeções) não estão mais se mostrando eficazes para os novos defeitos (ou aqueles que ainda permanecem não descobertos) a cada *sprint*?

---

### Slide 18 *(Página 9 — Exclusivo da Versão A)*

#### Análise de Métricas — *Gap* de defeitos

- Responde uma Pergunta sempre desejada: Qual é o *gap* (diferença *(no slide: "deifrença")*) entre o número de defeitos descobertos (reportados) e os já corrigidos?

- Por que fazer esta pergunta?
  - Indica a capacidade e/ou disponibilidade da equipe de desenvolvimento em corrigir defeitos
  - Aumento progressivo do *gap* indica falta de recursos (ou menor prioridade) na equipe para corrigi-los
  - Pode ser observada por recortes de dados, principalmente por severidade e/ou tipo de defeito:
    - **Severidade:** interruptores, críticos e não-críticos
    - **Causa:** Erro de dados, de codificação, de modelagem

---

### Slide 19 *(Página 10 — Exclusivo da Versão A)*

#### Análise de Métricas — *Gap* de Defeitos

- Além de acompanhar os defeitos novos e cumulativos, deve-se acompanhar os defeitos corrigidos por *sprint* (linha laranja, abaixo)
  - $\text{Gap} = \text{Nº defeitos abertos} - \text{nº defeitos corrigidos}$
  - *Gap* progressivamente em queda indica que o número de defeitos residuais está diminuindo
  - Indicador de latência de defeitos (tempo de "existência")

- O que significa alta latência?
  - Dificuldade de Correção
  - Falta de Tempo ou recursos da equipe para corrigir *bugs*?
- Latência precisa ser a mesma por tipo de *bug*?

**Descrição do gráfico (*Gap e Acumulados - Defeitos Estéticos*):**
- **Eixo horizontal ($x$):** Sprints de `0` a `6` (pontos plotados de `1` a `5`).
- **Eixo vertical ($y$):** Quantidade de `0` a `12` (marcas de 2 em 2).
- **Séries plotadas:**
  - **Estéticos Novos** (linha azul): `(1, 1)`, `(2, 3)`, `(3, 4)`, `(4, 2)`, `(5, 0)`.
  - **Estéticos Corrigidos** (linha laranja): `(1, 0)`, `(2, 1)`, `(3, 2)`, `(4, 4)`, `(5, 3)`.
  - **Estéticos Acumulado** (linha cinza): `(1, 1)`, `(2, 4)`, `(3, 8)`, `(4, 10)`, `(5, 10)`.
- **Destaque no gráfico:** No Sprint `4`, uma seta vertical bidirecional entre a linha laranja (`4`) e a linha cinza (`10`) indica **`GAP no Sprint 4`**.

---

### Slide 20 *(Página 10 — Exclusivo da Versão A)*

#### Métricas vs. lições aprendidas

- Documentar todas as lições aprendidas
  - Vícios e erros (humanos) recorrentes do time de desenvolvimento
  - Erros de teste (melhorar rendimento da equipe de teste)
  - Novos tipos de defeitos
  - Relações de causa e efeito descobertas:
    - Defeito $\rightarrow$ Falha
    - Erro Humano $\rightarrow$ Defeitos

- Realimentação das atividades de qualidade
  - Modificação na estratégia de teste
  - *Checklists* de revisão
  - Sequência e procedimentos de revisão


---


# 15. Aula 15 — Métricas de Teste de Software

## 15 – Métricas de Teste de Software

**Arquivo fonte:** `15  Métricas de Teste de Software.pdf` (10 páginas, 19 slides)

---

### Slide 1 *(Página 1)*

**Métricas de Testes**

- **Disciplina:** Verificação e validação de Software

**Descrição visual:**  

---

### Slide 2 *(Página 1)*

#### Métricas e Medidas na software *(sic)*

- Uma **métrica** é o grau em que um sistema ou processo de *software* é dotado de uma dada propriedade, segundo um padrão de medida
- Ainda que uma métrica não seja uma medida, pois as **métricas são funções**, enquanto as **medidas são os resultados (as quantidades, os números) obtidos pela aplicação da métrica**, muitas vezes os dois termos são usados como sinônimos na engenharia de *software*

> "Você não controla aquilo que não pode medir."  
> "O único fracasso imperdoável é a incapacidade de aprender com os erros do passado."  
> **DeMarco T.**

---

### Slide 3 *(Página 2)*

#### Métricas, Medidas e Indicadores

**Medir** é o ato de avaliar uma grandeza por meio da comparação com outra grandeza da mesma espécie, tomada como padrão ou unidade referencial.
- Quando se mede o comprimento de um material ou peça, por exemplo, pode-se utilizar o metro como unidade, isto é, o objeto medido é representado como uma fração (ou múltiplo) do metro.
- Consiste no registro de efeitos passados, para prever quantitativamente o futuro.

> "Medida é a quantificação de dados em um padrão e qualidade aceitáveis (exatidão, consistência, etc.)."  
> *BPM CBOK – versão 3.0*

**Medidas** são sempre obtidas como consequência de uma medição, cuja função é uma métrica, às vezes simples (mera contagem) outras vezes complexas (funções matemáticas com $x$ variáveis).

**Exemplos:**
- Tempo Excedido no desenvolvimento de uma tarefa em relação ao tempo atribuído.
- Quantidade de tarefas reabertas em um *Sprint* do projeto.
- Total de horas extras trabalhadas em um *sprint*

---

### Slide 4 *(Página 2)*

#### Métricas, Medidas e Indicadores

**Métricas** estabelecem relação entre medidas de grandezas iguais ou diferentes.
- **Uma medida típica de software:** o número de defeitos encontrados em um componente de um software em relação ao número $X$ de KLOC – ou *kilo line of codes*, ou mil linhas de código ($\text{defeitos} / \text{KLOC}$)

> "Métrica é uma extrapolação de medidas, isto é, uma função que nos leva a alguma conclusão com base em dados finitos."  
> *BPM CBOK – versão 3.0*

O Resultado de toda **Métrica de software**, seja simples ou complexa, é uma nova medida, porém do grau em que um sistema (produto), projeto ou processo de software é dotado de uma dada propriedade.
- No Exemplo acima, a métrica é conhecida por **densidade de defeitos**, e sua unidade resultante será $\text{defeitos/KLOC}$.
- A densidade de defeitos obtida indica o grau de qualidade da programação realizada naquele componente do produto, e tipicamente não deveria ser superior a $10$.

---

### Slide 5 *(Página 3)*

#### Algumas Categorias de Métricas obtidas de Dados de Teste

- **Tipos de Métricas de Teste Principais:**
  - Execução/Progresso, Eficácia/Eficiência do Teste e Custos do Teste
  - Métricas oriundas de Análise de Defeitos (*Bug Tracking*)

- **Outros Tipos:**
  - Alcance/Extensão do Teste (Cobertura de Código, Cobertura de requisitos, etc..)
  - Automação de Testes
  - Situação do Teste

---

### Slide 6 *(Página 3)*

#### Métricas de Testes

- **Usando dados Brutos do Status de Execução, Resultado e Gastos dos Testes**
- **Medidas:**
  - Total de casos de Testes Executados ($\text{TCTE}$)
  - Total de casos de Teste Projetados e não executados ($\text{TCTNE}$)
  - Total de Falhas Expostas ($\text{TF}$)
  - Total de Casos de teste que revelaram falhas ($\text{TCTRF}$)
  - Total de Gastos com Teste ($\text{TGT}$)
  - Tempo de correção do BUG ($\text{TCB}$)
  - Gasto com Correção do BUG ($\text{TGCB}$)
  - Total de Bugs Corrigidos ($\text{TBC}$)

---

### Slide 7 *(Página 4)*

#### Métricas de Testes

- **Métricas de Execução/Progresso:**

$$\text{TCT} = \text{TCTE} + \text{TCTNE}$$

$$\text{Razão Execução dos Testes} = \frac{\text{TCTNE}}{\text{TCTE}}$$

$$\%\text{ Conclusão dos Testes} = \frac{\text{TCTE}}{\text{TCT}}$$

*(No slide: `TCT = TCTE + TCTNE`, `Razão Execução dos Testes = TCTNE / TCTE`, `% Conclusão dos Testes = TCTE / TCT`)*

- **Métricas de Custo:**

$$\text{Custo Médio para Expor Falha} = \frac{\text{TGT}}{\text{TF}}$$

$$\text{Custo Médio para Corrigir BUG} = \frac{\sum \text{TGCB}}{\text{TBC}}$$

*(No slide: `Custo Médio para Expor Falha = TGT / TF`, `Custo Médio para Corrigir BUG = ∑ TGCB / TBC`)*

---

### Slide 8 *(Página 4)*

#### Métricas de Testes

- **Métricas de Eficácia e Eficiência:**

$$\text{Efetividade Casos de Teste} = \frac{\text{TCTRF}}{\text{TCTE}}$$

$$\text{Eficácia dos Testes} = \frac{\text{TF}}{\text{TCTE}}$$

$$\text{Tempo Médio de Reparo (MTTR)} = \frac{\sum \text{TCB}}{\text{TBC}}$$

*(No slide: `Efetividade Casos de Teste = TCTRF / TCTE`, `Eficácia dos Testes = TF / TCTE`, `Tempo Médio de Reparo (MTTR) = ∑ TCB / TBC`)*

- **Observação destacada em vermelho:**
  > **MTTR GERAL e por TIPO DE BUG**

---

### Slide 9 *(Página 5)*

#### Métricas de Testes

- **Algumas Métricas de Teste oriundas do monitoramento de Defeitos:**
  - **Tempo de Vida do Defeito (*Defect Age*):**
    - Tempo decorrido entre o defeito ser aberto e encerrado
  - **Retrabalho ($\text{Rt}$):**
    $$\text{Rt} = \frac{\text{Defeitos reabertos}}{\text{Total Defeitos}}$$
  - **Razão de Defeitos por Severidade:**
    $$\text{Razão de Defeitos por Severidade} = \frac{\text{Total Defeitos por severidade}}{\text{Total Defeitos}}$$
  - ***Gap* de defeitos:**
    - Diferença entre defeitos abertos *(no slide: "aberto")* e fechados

---

### Slide 10 *(Página 5)*

#### Métricas de Testes

- **Algumas Métricas de Teste oriundas do monitoramento de Defeitos:**
  - **Razão de Defeitos por Tipo de Erro Humano:**
    $$\text{Razão de Defeitos por Tipo de Erro Humano} = \frac{\text{Total Defeitos Tipo de Erro}}{\text{Total Defeitos}}$$
    - **Destaque em vermelho:** **(Tipo Erro é a causa-raiz = Erro no Teste, de Dados, na Codificação, no Design, etc..)**
  - **Densidade de Defeitos ($\text{DD}$):**
    $$\text{DD} = \frac{\text{Defeitos}}{\text{KLOC}} \quad (\text{\textit{Kilo line of code}})$$
    - **Destaque em vermelho:** **DD pode ser obtido de Todo o software / por módulo / por componente / por pacote / por serviço / por classe / etc....**

---

### Slide 11 *(Página 6)*

#### Análise de Métricas — Severidade de Defeitos

- Contar total e a porcentagem de defeitos por tipo:
  - interruptores, críticos, não-críticos e estéticos

- Grande número relativo de defeitos **interruptores** e/ou **críticos** deve ser investigado na perspectiva da arquitetura do software:
  - Classes / Módulo / Biblioteca / Pacote
  - APIs e Serviços (internos e Externos)
  - BackEnd, FrontEnd, Acesso a Dados?
  - Etc..

- Identifica-se as seções *(no slide: "sessões")* arquiteturais propensas a erros

---

### Slide 12 *(Página 6)*

#### Análise de Métricas — Severidade de Defeitos

- Contar total e a porcentagem de defeitos por tipo:
  - interruptores, críticos, não-críticos e estéticos

- Grande número relativo de defeitos **interruptores** e/ou **críticos** deve ser investigado em conjunto com a causa-raiz e origem (erro humano):
  - No controle de qualidade (revisões/inspeções ineficientes?)
  - Problemas no teste (casos de teste mal projetados, erro no oráculo?)
  - Problemas de Desenvolvimento? De Design (UI/UX/Dados)? Problemas na Arquitetura?

- Origem detectada, ações de melhoria tomadas

---

### Slide 13 *(Página 7)*

#### Análise de Métricas — Rastreamento de Defeitos

- Mostra a incidência de defeitos no tempo
- Acumulados e por período
  - Defeitos Reportados por Iteração/Sprint/Fase
  - Defeitos Reportados no projeto (acumulados)

- Comportamento Normal:
  - A curva cumulativa no projeto esperada deve crescer rapidamente no início dele e estabilizar-se com a passagem do tempo.
  - Já a Curva por Sprint/iteração/ciclo deve ter forma de parábola

- Curvas diferentes devem ter causas investigadas

---

### Slide 14 *(Página 7)*

#### Análise de Métricas — Rastreamento de Defeitos

Análises providas pelas métricas de defeitos podem ser realizadas em diferentes recortes de dados:
- Pelo total de defeitos
- Seccionada pela severidade de defeito
- Seccionada pelo tipo de erro humano

**Descrição do gráfico (*Rasteramento de Defeitos* [sic]):**
- **Eixo horizontal ($x$):** Iterações `1`, `2`, `3`, `4`, `5`, `6`.
- **Eixo vertical ($y$):** Quantidade de defeitos de `0` a `60` (marcas de 10 em 10).
- **Séries plotadas:**
  - **Cumulativo** (linha azul escura com losangos): cresce rapidamente no início e tende à estabilização — aproximadamente `(1, 0)`, `(2, 10)`, `(3, 23)`, `(4, 35)`, `(5, 45)`, `(6, 49)`.
  - **por Iteração** (linha magenta com quadrados): formato aproximado de parábola com concavidade para baixo — aproximadamente `(1, 0)`, `(2, 10)`, `(3, 13)`, `(4, 12)`, `(5, 10)`, `(6, 4)`.
- **Observação em vermelho abaixo do gráfico:**
  > **No gráfico do exemplo acima, por falta de indicação contrária, infere-se que o recorte dos dados é pelo total de defeitos**

---

### Slide 15 *(Página 8)*

#### Análise de Métricas — Rastreamento de Defeitos

Qual análise do indicador obtido do cenário abaixo?

**Cenário:** A Curva (por iteração/sprint) em tendência descendente (*burnout*) e estabilidade de novos *bugs* na cumulativa:

**Fato:** Número de novos defeitos diminui a cada *sprint*

**Conclusões?**

---

### Slide 16 *(Página 8)*

#### Análise de Métricas — Rastreamento de Defeitos

Qual análise do indicador obtido do cenário abaixo?

**Cenário:** A Curva (por iteração/sprint) em tendência descendente (*burnout*) e estabilidade de novos *bugs* na cumulativa:

**Fato:** Número de novos defeitos diminui a cada *sprint*

**Conclusões?**
- Equipe errando menos e processo/métodos melhor executados.

OU

- Estratégias de controle de qualidade (teste e/ou revisões/inspeções) não estão mais se mostrando eficazes para os novos defeitos (ou aqueles que ainda permanecem não descobertos) a cada *sprint*?

---

### Slide 17 *(Página 9)*

#### Análise de Métricas — *Gap* de defeitos

- Responde uma Pergunta sempre desejada: Qual é o *gap* (diferença) entre o número de defeitos descobertos (reportados) e os já corrigidos?

- Por que fazer esta pergunta?
  - Indica a capacidade e/ou disponibilidade da equipe de desenvolvimento em corrigir defeitos
  - Aumento progressivo do *gap* indica falta de recursos (ou menor prioridade) na equipe para corrigi-los
  - Pode ser observada por recortes de dados, principalmente por severidade e/ou tipo de defeito:
    - **Severidade:** interruptores, críticos e não-críticos
    - **Causa:** Erro de dados, de codificação, de modelagem

---

### Slide 18 *(Página 9)*

#### Análise de Métricas — *Gap* de Defeitos

- Além de acompanhar os defeitos novos e cumulativos, deve-se acompanhar os defeitos corrigidos por *sprint* (linha laranja, abaixo)

$$\text{Gap} = \text{Nº defeitos abertos} - \text{nº defeitos corrigidos}$$

  - *Gap* progressivamente em queda indica que o número de defeitos residuais está diminuindo
  - Indicador de latência de defeitos (tempo de "existência")

- O que significa alta latência?
  - Dificuldade de Correção
  - Falta de Tempo ou recursos da equipe para corrigir *bugs*?
- Latência precisa ser a mesma por tipo de *bug*?

**Descrição do gráfico (*Gap e Acumulados - Defeitos Estéticos*):**
- **Eixo horizontal ($x$):** Sprints de `0` a `6` (pontos plotados de `1` a `5`).
- **Eixo vertical ($y$):** Quantidade de `0` a `12` (marcas de 2 em 2).
- **Séries plotadas:**
  - **Estéticos Novos** (linha azul): `(1, 1)`, `(2, 3)`, `(3, 4)`, `(4, 2)`, `(5, 0)`.
  - **Estéticos Corrigidos** (linha laranja): `(1, 0)`, `(2, 1)`, `(3, 2)`, `(4, 4)`, `(5, 3)`.
  - **Estéticos Acumulado** (linha cinza): `(1, 1)`, `(2, 4)`, `(3, 8)`, `(4, 10)`, `(5, 10)`.
- **Destaque no gráfico:** No Sprint `4`, uma seta vertical bidirecional entre a linha laranja (`4`) e a linha cinza (`10`) indica **`GAP no Sprint 4`**.

---

### Slide 19 *(Página 10)*

#### Métricas vs. lições aprendidas

- Documentar todas as lições aprendidas
  - Vícios e erros (humanos) recorrentes do time de *(desenvolvimento — texto truncado no slide como "do time de")*
  - Erros de teste (melhorar rendimento da equipe nas atividades de teste)
  - Novos tipos de defeitos
  - Relações de causa e efeito descobertas:
    - Defeito $\rightarrow$ Falha
    - Erro Humano $\rightarrow$ Defeitos

- Realimentação das atividades de qualidade
  - Modificação na estratégia de teste
  - *Checklists* de revisão
  - Sequência e procedimentos de revisão


---


