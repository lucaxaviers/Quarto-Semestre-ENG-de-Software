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
    // DICA DE PROVA: @Override na classe é OPCIONAL no papel!
    // O André NÃO desconta se omitir. Se faltar tempo, pule a linha do @Override.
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

