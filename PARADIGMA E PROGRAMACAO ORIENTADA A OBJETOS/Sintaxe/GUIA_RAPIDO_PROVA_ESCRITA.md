# Guia Rápido de Bolso para Prova Escrita (Sintaxe Pura)

Use esta folha para memorização rápida da sintaxe pura sem aplicação específica.

---

## ⚡ Regras Anti-Desconto

1. **Vetor Genérico NÃO existe em Java:**
   * Escreva SEMPRE: `this.elemento = new Object[capacidade];`
2. **Cabeçalho de Herança:**
   * Escreva SEMPRE: `public class Subclasse<X> extends Superclasse<X> implements Cloneable`
3. **Quarteto Sagrado não joga Exception:**
   * `equals`, `hashCode`, `toString` e `clone` **NUNCA** têm `throws Exception`.
4. **Remoção pede limpeza:**
   * `this.elemento[this.ultimo] = null;` antes de `this.ultimo--;`
5. **Cópia Defensiva:**
   * `Clonador<X> clonador = new Clonador<X>();`
   * Entrada: `this.elemento[this.ultimo] = clonador.clone(valor);`
   * Saída: `return clonador.clone((X) this.elemento[0]);`
6. **Onde usar ou NÃO usar `@Override`:**
   * **Na Interface:** **NUNCA** coloque `@Override` (dá erro de compilação!).
   * **Na Classe/Subclasse:** É opcional na prova escrita. Se o tempo estiver curto, pode omitir `@Override` e escrever direto `public ...` sem perder ponto.

---

## 📝 1. Interface
```java
public interface NomeDaInterface<X> {
    void guardeItem(X valor) throws Exception;
    X getItem() throws Exception;
    void removaItem() throws Exception;
}
```

---

## 📝 2. Construtor de Cópia (Superclasse)
```java
public Superclasse(Superclasse<X> modelo) throws Exception {
    if (modelo == null) throw new Exception("Modelo ausente");

    this.elemento = new Object[modelo.elemento.length];
    this.ultimo = modelo.ultimo;

    Clonador<X> clonador = new Clonador<X>();
    for (int i = 0; i <= modelo.ultimo; i++) {
        this.elemento[i] = clonador.clone((X) modelo.elemento[i]);
    }
}
```

---

## 📝 3. O Sexteto Sagrado na Superclasse
```java
// CLONE
@Override
public Object clone() {
    Superclasse<X> ret = null;
    try {
        ret = new Superclasse<X>(this);
    } catch (Exception erro) {}
    return ret;
}

// EQUALS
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

// HASHCODE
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

// TOSTRING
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
```

---

## 📝 4. Herança SEM Atributos Novos (Caso A - Speedrun)
```java
public class Subclasse<X> extends Superclasse<X> implements Cloneable {

    public Subclasse(int tamanhoMaximo) throws Exception {
        super(tamanhoMaximo);
    }

    public Subclasse(Subclasse<X> modelo) throws Exception {
        super(modelo);
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null) return false;
        if (this.getClass() != obj.getClass()) return false;
        return super.equals(obj);
    }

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

## 📝 5. Herança COM Atributo Novo (Caso B - `private int attrNovo;`)
* **Construtor de Cópia:** `super(modelo); this.attrNovo = modelo.attrNovo;`
* **clone():** instancia `new SubclasseComAtributo<X>(this)`
* **equals():**
  ```java
  if (this == obj) return true;
  if (obj == null) return false;
  if (this.getClass() != obj.getClass()) return false;
  if (!super.equals(obj)) return false;

  SubclasseComAtributo<?> outro = (SubclasseComAtributo<?>) obj;
  if (this.attrNovo != outro.attrNovo) return false;
  return true;
  ```
* **hashCode():**
  ```java
  int ret = super.hashCode();
  ret = 7 * ret + Integer.valueOf(this.attrNovo).hashCode();
  if (ret < 0) ret = -ret;
  return ret;
  ```
* **toString():** `return super.toString() + " - " + this.attrNovo;`

---

## 📝 6. Polimorfismo nas Perguntas Teóricas
* **Inclusão:** `NomeDaInterface<String> ref = new Subclasse<String>(10);`
* **Paramétrico:** `<X>` para o tipo genérico e `<?>` no casting do `equals`.
* **Sobrecarga (Overloading):** Vários construtores com assinaturas diferentes na mesma classe (`Superclasse(int)` e `Superclasse(Superclasse<X>)`).
* **Sobrescrita (Overriding):** Redefinição de métodos com `@Override` (`equals`, `clone`, `toString`, `hashCode`).
