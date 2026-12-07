# Sintaxe Pura de POO (Sem Aplicação)

Este guia e os arquivos desta pasta contêm a **sintaxe pura, direta e sem regras de negócio aplicadas** (sem Fila, Pilha ou métodos específicos). É o esqueleto sintático exato para memorizar e aplicar em qualquer estrutura na prova escrita.

---

## 1. Sintaxe de Interface Genérica (Polimorfismo de Contrato)

Arquivo: [`NomeDaInterface.java`](file:///c:/Users/lucas/Downloads/Faculdade/Java/Sintaxe/NomeDaInterface.java)

* Métodos de interface não têm corpo `{ }` (terminam com `;`).
* Têm sempre `throws Exception` se puderem dar erro.
* **NUNCA coloque `@Override` dentro da interface** (dá erro de compilação, pois você está criando o método e não sobrescrevendo).

```java
public interface NomeDaInterface<X> {
    void guardeItem(X valor) throws Exception;
    X getItem() throws Exception;
    void removaItem() throws Exception;
}
```

---

## 2. Sintaxe da Classe Genérica Base (Superclasse)

Arquivo: [`Superclasse.java`](file:///c:/Users/lucas/Downloads/Faculdade/Java/Sintaxe/Superclasse.java)

* Em Java **não** se pode fazer `new X[capacidade]`. Cria-se sempre `new Object[capacidade]` e faz-se o cast `(X)` ou usa-se o `Clonador`.

```java
public class Superclasse<X> implements NomeDaInterface<X>, Cloneable {
    protected Object[] elemento;
    protected int ultimo = -1;

    // 1. Construtor com parâmetro
    public Superclasse(int tamanhoMaximo) throws Exception {
        if (tamanhoMaximo <= 0)
            throw new Exception("Tamanho invalido");
        this.elemento = new Object[tamanhoMaximo];
    }

    // 2. Construtor de cópia
    public Superclasse(Superclasse<X> modelo) throws Exception {
        if (modelo == null)
            throw new Exception("Modelo ausente");

        this.elemento = new Object[modelo.elemento.length];
        this.ultimo = modelo.ultimo;

        Clonador<X> clonador = new Clonador<X>();
        for (int i = 0; i <= modelo.ultimo; i++) {
            this.elemento[i] = clonador.clone((X) modelo.elemento[i]);
        }
    }

    // Métodos da interface
    @Override
    public void guardeItem(X valor) throws Exception {
        if (valor == null)
            throw new Exception("Valor ausente");
        if (this.ultimo == this.elemento.length - 1)
            throw new Exception("Cheio");

        this.ultimo++;
        Clonador<X> clonador = new Clonador<X>();
        this.elemento[this.ultimo] = clonador.clone(valor);
    }

    @Override
    public X getItem() throws Exception {
        if (this.ultimo == -1)
            throw new Exception("Vazio");

        Clonador<X> clonador = new Clonador<X>();
        return clonador.clone((X) this.elemento[0]);
    }

    @Override
    public void removaItem() throws Exception {
        if (this.ultimo == -1)
            throw new Exception("Vazio");

        this.elemento[this.ultimo] = null;
        this.ultimo--;
    }

    // 3. clone()
    @Override
    public Object clone() {
        Superclasse<X> ret = null;
        try {
            ret = new Superclasse<X>(this);
        } catch (Exception erro) {}
        return ret;
    }

    // 4. equals()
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

    // 5. hashCode()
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

    // 6. toString()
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

## 3. Sintaxe de Herança (`extends` + `super` + Métodos Obrigatórios)

### Caso A: A filha NÃO tem atributos novos (Speedrun de Prova)
Arquivo: [`Subclasse.java`](file:///c:/Users/lucas/Downloads/Faculdade/Java/Sintaxe/Subclasse.java)

```java
public class Subclasse<X> extends Superclasse<X> implements Cloneable {

    // Construtor normal
    public Subclasse(int tamanhoMaximo) throws Exception {
        super(tamanhoMaximo);
    }

    // Construtor de cópia (OBRIGATÓRIO)
    public Subclasse(Subclasse<X> modelo) throws Exception {
        super(modelo);
    }

    // equals (OBRIGATÓRIO para barrar classes diferentes no getClass)
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null) return false;
        if (this.getClass() != obj.getClass()) return false;

        return super.equals(obj);
    }

    // clone (OBRIGATÓRIO para devolver new Subclasse)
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

### Caso B: A filha TEM um atributo novo
Arquivo: [`SubclasseComAtributo.java`](file:///c:/Users/lucas/Downloads/Faculdade/Java/Sintaxe/SubclasseComAtributo.java)

```java
public class SubclasseComAtributo<X> extends Superclasse<X> implements Cloneable {

    private int attrNovo;

    // Construtor normal:
    public SubclasseComAtributo(int tamanhoMaximo) throws Exception {
        super(tamanhoMaximo);
        this.attrNovo = 0;
    }

    // No Construtor de Cópia:
    public SubclasseComAtributo(SubclasseComAtributo<X> modelo) throws Exception {
        super(modelo);
        if (modelo == null)
            throw new Exception("Modelo ausente");
        this.attrNovo = modelo.attrNovo; // Se for objeto mutável: clonador.clone(modelo.attrNovo)
    }

    // No equals:
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null) return false;
        if (this.getClass() != obj.getClass()) return false;
        if (!super.equals(obj)) return false;

        SubclasseComAtributo<?> outro = (SubclasseComAtributo<?>) obj;
        if (this.attrNovo != outro.attrNovo) return false; // Se objeto: !this.attrNovo.equals(outro.attrNovo)
        return true;
    }

    // No hashCode:
    @Override
    public int hashCode() {
        int ret = super.hashCode();
        ret = 7 * ret + Integer.valueOf(this.attrNovo).hashCode(); // Se objeto: this.attrNovo.hashCode()
        if (ret < 0) ret = -ret;
        return ret;
    }

    // No toString:
    @Override
    public String toString() {
        return super.toString() + " - " + this.attrNovo;
    }

    // clone:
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

## 4. Sintaxe de Polimorfismo

* **Polimorfismo de Inclusão (Subtipagem):**
  Uma variável do tipo da Interface ou da Superclasse recebe uma instância da Subclasse:
  ```java
  NomeDaInterface<String> ref1 = new Subclasse<String>(10);
  Superclasse<String>     ref2 = new Subclasse<String>(10);
  ```

* **Polimorfismo Paramétrico (Generics `<X>` e Curinga `<?>`):**
  A mesma classe aceita qualquer tipo (`Superclasse<String>`, `Superclasse<Integer>`). No `equals`, usa-se `<?>` no cast:
  ```java
  Superclasse<?> outro = (Superclasse<?>) obj;
  ```

* **Polimorfismo de Sobrecarga (Overloading) vs. Sobrescrita (Overriding):**
  * **Sobrecarga:** Vários construtores/métodos com o mesmo nome e parâmetros diferentes (`Superclasse(int tam)` e `Superclasse(Superclasse<X> modelo)`).
  * **Sobrescrita:** Redefinir na subclasse um método idêntico ao da mãe (`@Override` em `equals`, `clone`, `toString`, `hashCode`).

---

## 5. Lista Anti-Desconto

1. **Esquecer `<X>` no cabeçalho:**
   * Errado: `public class Subclasse<X> extends Superclasse`
   * Certo: `public class Subclasse<X> extends Superclasse<X> implements Cloneable`

2. **Esquecer de clonar na entrada (`guardeItem`) e saída (`getItem`):**
   * Usar o `Clonador<X>` para guardar cópia defensiva no vetor e para devolver cópia.

3. **Esquecer de limpar a posição do vetor na remoção:**
   * Fazer `this.elemento[this.ultimo] = null;` antes de `this.ultimo--;`.

4. **Colocar `throws Exception` no Sexteto:**
   * NUNCA colocar `throws Exception` em `equals`, `hashCode`, `toString` ou `clone`.

5. **Validar parâmetros na primeira linha:**
   * `if (param == null) throw new Exception("...");`
   * `if (tam <= 0) throw new Exception("...");`

6. **Atenção ao `@Override`:**
   * **Na interface:** NUNCA coloque `@Override` nos métodos da interface (dá erro de compilação).
   * **Na classe implementadora ou subclasse:** É opcional na escrita à mão. Se estiver com pouco tempo, pode omitir `@Override` e focar na assinatura `public ...` e na lógica.
