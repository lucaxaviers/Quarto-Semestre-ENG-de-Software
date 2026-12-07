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

