# GUIA DEFINITIVO PRÉ-PROVA: POO EM JAVA
> **Material de Revisão Rápida para Leitura Pré-Prova (Foco em Prova Escrita à Mão - Prof. André)**  
> *Herança, Classes Genéricas, Métodos Obrigatórios (Sexteto Sagrado), Polimorfismo e Cópia Defensiva.*

---

## 📑 SUMÁRIO
1. [Regras de Ouro & Checklist Anti-Desconto (Decore antes de entrar)](#1-regras-de-ouro--checklist-anti-desconto)
2. [Pilar 1: Interface Genérica (Polimorfismo de Contrato)](#pilar-1-interface-genérica)
3. [Pilar 2: Superclasse Genérica & O Sexteto Sagrado](#pilar-2-superclasse-genérica--o-sexteto-sagrado)
4. [Pilar 3: Herança e Subclasses (Caso A: Speedrun vs Caso B: Com Atributo)](#pilar-3-herança-e-subclasses)
5. [Pilar 4: Polimorfismo Teórico e Prático (As 3 Formas que Caem na Prova)](#pilar-4-polimorfismo-teórico-e-prático)
6. [Pilar 5: O Uso Exato da Classe Clonador](#pilar-5-o-uso-exato-da-classe-clonador)
7. [Roteiro Passo a Passo para Escrever na Prova em 15 Minutos](#roteiro-passo-a-passo-para-a-prova)

---

# 1. Regras de Ouro & Checklist Anti-Desconto

Antes de encostar a caneta na folha, tenha estas 7 regras gravadas na memória:

1. **Vetor Genérico NÃO existe em Java:**
   * ❌ **ERRADO:** `this.elemento = new X[tam];` *(Não compila devido à Erasura de Tipos!)*
   * ✅ **CERTO:** `this.elemento = new Object[tam];`
2. **Generic no Cabeçalho de Herança:**
   * ❌ **ERRADO:** `public class Subclasse<X> extends Superclasse`
   * ✅ **CERTO:** `public class Subclasse<X> extends Superclasse<X> implements Cloneable`
3. **Cópia Defensiva Obrigatória:**
   * Na entrada (`guardeItem`): clone o item antes de salvar no vetor.
   * Na saída (`getItem`): clone o item antes de entregar para quem chamou.
   * No construtor de cópia: clone cada elemento do vetor modelo.
4. **Limpeza de Memória na Remoção:**
   * Ao remover: `this.elemento[this.ultimo] = null;` antes de `this.ultimo--;`. *(Evita vazamento de memória para o Garbage Collector).*
5. **Sem Exceptions no Quarteto de Object:**
   * `equals()`, `hashCode()`, `toString()` e `clone()` **NUNCA** têm `throws Exception` na assinatura. No `clone()`, trate internamente com `try/catch`.
6. **Regra do `@Override`:**
   * **Na Interface:** ❌ **NUNCA** coloque `@Override` (dá erro de compilação!).
   * **Na Classe / Subclasse:** É opcional na prova escrita no papel. Se o tempo estiver curto, pule a linha do `@Override` e escreva direto a assinatura `public ...`.
7. **`getClass()` no `equals()`:**
   * ❌ **ERRADO:** `if (!(obj instanceof Superclasse))` *(Aceita subclasses, violando o princípio da simetria!)*
   * ✅ **CERTO:** `if (this.getClass() != obj.getClass()) return false;`

---

# Pilar 1: Interface Genérica

A interface define o **contrato** que qualquer implementação futura deve seguir. Ela representa o **Polimorfismo de Contrato**.

### Regras Sintáticas:
* Os métodos **não possuem chaves `{ }`**; terminam sempre com ponto e vírgula (`;`).
* Devem declarar `throws Exception` em todos os métodos sujeitos a falhas (fila vazia, fila cheia, dado inválido).
* **NUNCA use `@Override` dentro de uma interface.**

### Código Padrão para Prova:
```java
public interface NomeDaInterface<X> {
    void guardeItem(X valor) throws Exception;
    X getItem() throws Exception;
    void removaItem() throws Exception;
}
```

---

# Pilar 2: Superclasse Genérica & O Sexteto Sagrado

A Superclasse é a estrutura que implementa a interface e armazena os dados físicos. Ela deve implementar obrigatoriamente `Cloneable` e os métodos de `Object`.

### 1. Declaração e Atributos Protegidos
```java
public class Superclasse<X> implements NomeDaInterface<X>, Cloneable {
    protected Object[] elemento;
    protected int ultimo = -1; // -1 significa estrutura vazia
```

---

### 2. Construtor com Parâmetro
* **Validação:** sempre valide tamanho menor ou igual a zero na primeira linha.
* **Instanciação:** use `new Object[tamanhoMaximo]`.
```java
    public Superclasse(int tamanhoMaximo) throws Exception {
        if (tamanhoMaximo <= 0)
            throw new Exception("Tamanho invalido");

        this.elemento = new Object[tamanhoMaximo];
        this.ultimo = -1;
    }
```

---

### 3. Construtor de Cópia (Deep Copy)
* **Objetivo:** Criar um objeto novo, com um vetor novo, contendo cópias independentes dos objetos do modelo.
* **Erro fatal:** Fazer `this.elemento = modelo.elemento` copia apenas o ponteiro (cópia rasa) e zera a questão!
```java
    public Superclasse(Superclasse<X> modelo) throws Exception {
        if (modelo == null)
            throw new Exception("Modelo ausente");

        this.elemento = new Object[modelo.elemento.length];
        this.ultimo = modelo.ultimo;

        Clonador<X> clonador = new Clonador<X>();
        for (int i = 0; i <= modelo.ultimo; i++) {
            // Cópia profunda de cada elemento via Clonador
            this.elemento[i] = clonador.clone((X) modelo.elemento[i]);
        }
    }
```

---

### 4. Métodos de Negócio da Interface

#### A) Inserção com Cópia Defensiva (`guardeItem`)
```java
    public void guardeItem(X valor) throws Exception {
        if (valor == null)
            throw new Exception("Valor ausente");
        if (this.ultimo == this.elemento.length - 1)
            throw new Exception("Capacidade esgotada");

        this.ultimo++;
        // Cópia defensiva na entrada: o mundo externo não altera o que está guardado
        Clonador<X> clonador = new Clonador<X>();
        this.elemento[this.ultimo] = clonador.clone(valor);
    }
```

#### B) Recuperação com Cópia Defensiva (`getItem`)
```java
    public X getItem() throws Exception {
        if (this.ultimo == -1)
            throw new Exception("Estrutura vazia");

        // Cópia defensiva na saída: quem recebe não corrompe o dado interno
        Clonador<X> clonador = new Clonador<X>();
        return clonador.clone((X) this.elemento[0]);
    }
```

#### C) Remoção com Limpeza de Referência (`removaItem`)
```java
    public void removaItem() throws Exception {
        if (this.ultimo == -1)
            throw new Exception("Estrutura vazia");

        // Deslocamento para a esquerda (exemplo de fila):
        for (int i = 0; i < this.ultimo; i++) {
            this.elemento[i] = this.elemento[i + 1];
        }

        // LIMPEZA OBRIGATÓRIA: permite ao Garbage Collector liberar a memória
        this.elemento[this.ultimo] = null;
        this.ultimo--;
    }
```

---

### 5. O Sexteto Sagrado (Métodos de Object)

#### Método 1: `clone()`
* Instancia a si próprio chamando o construtor de cópia.
* Captura a exceção em bloco `try/catch` vazio, pois temos certeza de que `this` nunca é nulo.
```java
    @Override
    public Object clone() {
        Superclasse<X> ret = null;
        try {
            ret = new Superclasse<X>(this);
        } catch (Exception erro) {} // Sei que não vai dar erro
        return ret;
    }
```

#### Método 2: `equals(Object obj)`
Passo a passo rigoroso:
1. Testa se as referências são idênticas (`this == obj`).
2. Testa se o objeto passado é nulo (`obj == null`).
3. Testa se pertencem à **mesma classe exata** (`this.getClass() != obj.getClass()`).
4. Faz o cast usando o curinga `<?>` (`Superclasse<?> outro = (Superclasse<?>) obj;`).
5. Compara a quantidade de elementos (`this.ultimo != outro.ultimo`).
6. Percorre o vetor comparando elemento por elemento com `.equals()`.
```java
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null) return false;
        if (this.getClass() != obj.getClass()) return false;

        Superclasse<?> outro = (Superclasse<?>) obj;
        if (this.ultimo != outro.ultimo) return false;

        for (int i = 0; i <= this.ultimo; i++) {
            if (!this.elemento[i].equals(outro.elemento[i]))
                return false;
        }
        return true;
    }
```

#### Método 3: `hashCode()`
Passo a passo:
1. Inicia um número primo positivo (ex: `int ret = 7;`).
2. Multiplica o acumulador pelo primo e soma o hash do atributo primitivo encapsulado (`Integer.valueOf(this.ultimo).hashCode()`).
3. Percorre o vetor somando o hash de cada elemento.
4. Se o resultado for negativo (overflow de int), inverte o sinal: `if (ret < 0) ret = -ret;`.
```java
    @Override
    public int hashCode() {
        int ret = 7;
        ret = 7 * ret + Integer.valueOf(this.ultimo).hashCode();

        for (int i = 0; i <= this.ultimo; i++) {
            ret = 7 * ret + this.elemento[i].hashCode();
        }

        if (ret < 0) ret = -ret;
        return ret;
    }
```

#### Método 4: `toString()`
Monta a representação textual no formato `[elem0, elem1, elem2]`:
```java
    @Override
    public String toString() {
        if (this.ultimo == -1) return "[]";

        String ret = "[";
        for (int i = 0; i < this.ultimo; i++) {
            ret += this.elemento[i] + ", ";
        }
        ret += this.elemento[this.ultimo] + "]";
        return ret;
    }
}
```

---

# Pilar 3: Herança e Subclasses

## Caso A: A Subclasse NÃO possui atributos novos (SPEEDRUN DE PROVA)
> **Situação:** A questão pede para criar uma subclasse que apenas adiciona novos métodos ou comportamentos sem criar novas variáveis de instância.

### O que você DEVE escrever:
* **Construtor normal:** repassa para `super(tam);`.
* **Construtor de cópia:** repassa para `super(modelo);`.
* **`equals()`:** verifica `getClass()` e delega com `return super.equals(obj);`.
* **`clone()`:** instancia `new Subclasse<X>(this);`.
* **DICA DE OURO:** `hashCode()` e `toString()` **NÃO precisam ser reescritos**! (A herança já resolve tudo perfeitamente).

```java
public class Subclasse<X> extends Superclasse<X> implements Cloneable {

    // 1. Construtor normal
    public Subclasse(int tamanhoMaximo) throws Exception {
        super(tamanhoMaximo);
    }

    // 2. Construtor de cópia
    public Subclasse(Subclasse<X> modelo) throws Exception {
        super(modelo);
    }

    // 3. equals (Obrigatório para barrar classes diferentes no getClass)
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null) return false;
        if (this.getClass() != obj.getClass()) return false;

        return super.equals(obj);
    }

    // 4. clone (Obrigatório para retornar instância de Subclasse)
    @Override
    public Object clone() {
        Subclasse<X> ret = null;
        try {
            ret = new Subclasse<X>(this);
        } catch (Exception erro) {}
        return ret;
    }

    // DICA DE TEMPO: toString() e hashCode() NÃO precisam ser reescritos 
    // se não houver atributo novo (ou faz apenas return super.toString() / super.hashCode())
    @Override
    public int hashCode() {
        return super.hashCode();
    }

    @Override
    public String toString() {
        return super.toString();
    }
}
```

---

## Caso B: A Subclasse POSSUI atributos novos
> **Situação:** A subclasse declara uma nova variável (ex: `private int attrNovo;` ou um objeto `private MeuTipo extra;`).

### Regras de Encadeamento com `super`:
1. **No construtor de cópia:** chame `super(modelo);` e depois copie o atributo novo (`this.attrNovo = modelo.attrNovo;`).
2. **No `equals()`:** teste `if (!super.equals(obj)) return false;` antes de comparar o atributo novo.
3. **No `hashCode()`:** comece com `int ret = super.hashCode();` e adicione o hash do novo atributo.
4. **No `toString()`:** comece com `super.toString() + " - " + this.attrNovo;`.
5. **No `clone()`:** devolve `new SubclasseComAtributo<X>(this);`.

```java
public class SubclasseComAtributo<X> extends Superclasse<X> implements Cloneable {

    private int attrNovo;

    // Construtor normal
    public SubclasseComAtributo(int tamanhoMaximo) throws Exception {
        super(tamanhoMaximo);
        this.attrNovo = 0;
    }

    // Construtor de cópia
    public SubclasseComAtributo(SubclasseComAtributo<X> modelo) throws Exception {
        super(modelo);
        if (modelo == null) throw new Exception("Modelo ausente");
        this.attrNovo = modelo.attrNovo; // Se objeto mutável: clonador.clone(modelo.attrNovo)
    }

    // equals
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null) return false;
        if (this.getClass() != obj.getClass()) return false;
        if (!super.equals(obj)) return false; // Compara tudo da mãe primeiro

        SubclasseComAtributo<?> outro = (SubclasseComAtributo<?>) obj;
        if (this.attrNovo != outro.attrNovo) return false; // Se objeto: !this.attrNovo.equals(...)
        return true;
    }

    // hashCode
    @Override
    public int hashCode() {
        int ret = super.hashCode(); // Começa com o hash da mãe
        ret = 7 * ret + Integer.valueOf(this.attrNovo).hashCode();
        if (ret < 0) ret = -ret;
        return ret;
    }

    // toString
    @Override
    public String toString() {
        return super.toString() + " - Attr: " + this.attrNovo;
    }

    // clone
    @Override
    public Object clone() {
        SubclasseComAtributo<X> ret = null;
        try {
            ret = new SubclasseComAtributo<X>(this);
        } catch (Exception erro) {}
        return ret;
    }
}
```

---

# Pilar 4: Polimorfismo Teórico e Prático

Em provas teóricas e práticas, o **Polimorfismo** aparece de 3 maneiras exatas:

### 1. Polimorfismo de Inclusão (Subtipagem)
Uma variável referencial declarada com o tipo de uma **Interface** ou **Superclasse** pode armazenar uma instância de qualquer **Subclasse**:
```java
// A referência é da interface ou da superclasse, mas a instância real é da filha:
NomeDaInterface<String> ref1 = new Subclasse<String>(10);
Superclasse<String>     ref2 = new Subclasse<String>(10);
```

### 2. Polimorfismo Paramétrico (Generics `<X>` e Curinga `<?>`)
* **Generics (`<X>`):** Uma única classe funciona para qualquer tipo de dado sem reescrever código (`Fila<String>`, `Fila<Integer>`).
* **Curinga (`<?>`):** No `equals()`, permite fazer o cast para aceitar instâncias de qualquer tipo parametrizado:
```java
Superclasse<?> outro = (Superclasse<?>) obj;
```

### 3. Sobrecarga (*Overloading*) vs. Sobrescrita (*Overriding*)
* **Sobrecarga (Estática / Tempo de Compilação):** Métodos ou construtores com o mesmo nome na mesma classe, mas com listas de parâmetros diferentes:
  * `public Superclasse(int tamanho)`
  * `public Superclasse(Superclasse<X> modelo)`
* **Sobrescrita (Dinâmica / Tempo de Execução - Dynamic Binding):** Redefinição de um método herdado na classe filha mantendo rigorosamente a mesma assinatura:
  * `@Override public Object clone()`
  * `@Override public boolean equals(Object obj)`

---

# Pilar 5: O Uso Exato da Classe Clonador

O enunciado da prova do André sempre declara:
> *"Podem considerar implementada e usar livremente a classe `Clonador`."*

Você **NÃO precisa implementar o `Clonador`**. Você só precisa saber as **duas linhas de uso**:

```java
Clonador<X> clonador = new Clonador<X>();
this.elemento[indice] = clonador.clone(objeto);
```

### Por que ele é necessário?
Em Java, o método `clone()` da classe `Object` é protegido (`protected`). Se você tentar escrever `x.clone()`, o código **não compila**. O `Clonador` usa reflexão em tempo de execução para invocar o método `clone()` público do objeto concreto.

---

# Roteiro Passo a Passo para a Prova

Siga este passo a passo cronológico para gabaritar a prova em menos de 15 minutos:

1. **Passo 1 (Interface):** Escreva `public interface PadraoDe...<X>`, declare os métodos sem corpo `{ }`, terminando com `;` e com `throws Exception`. **Sem `@Override`**.
2. **Passo 2 (Superclasse):**
   * Escreva `public class Superclasse<X> implements PadraoDe...<X>, Cloneable`.
   * Declare `protected Object[] elemento;` e `protected int ultimo = -1;`.
   * Escreva o construtor com `new Object[tam];`.
   * Escreva o construtor de cópia com `Clonador<X>` e laço de repetição.
   * Escreva os métodos de negócio usando cópia defensiva e lembrando do `this.elemento[this.ultimo] = null;` na remoção.
3. **Passo 3 (Sexteto Sagrado na Superclasse):**
   * Escreva `clone()` com `try/catch`.
   * Escreva `equals()` com `this == obj`, `obj == null`, `getClass()`, cast `<?>` e laço.
   * Escreva `hashCode()` com base 7 e multiplicação acumulada.
   * Escreva `toString()`.
4. **Passo 4 (Subclasse):**
   * Escreva `public class Subclasse<X> extends Superclasse<X> implements Cloneable`.
   * Chame `super(tam);` no construtor normal.
   * Chame `super(modelo);` no construtor de cópia.
   * Escreva `equals()` e `clone()`.
   * Se não houver atributo novo, **poupe tempo** e não reescreva `hashCode()` nem `toString()`!

---
*Boa prova! Mantenha a calma, preste atenção aos pequenos detalhes defensivos e garanta sua nota 10!*

