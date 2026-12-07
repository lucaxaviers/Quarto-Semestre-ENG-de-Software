public class SubclasseComAtributo<X> extends Superclasse<X> implements Cloneable {

    private int attrNovo;

    // Construtor normal
    public SubclasseComAtributo(int tamanhoMaximo) throws Exception {
        super(tamanhoMaximo);
        this.attrNovo = 0;
    }

    // Construtor de cópia:
    public SubclasseComAtributo(SubclasseComAtributo<X> modelo) throws Exception {
        super(modelo);
        if (modelo == null)
            throw new Exception("Modelo ausente");
        this.attrNovo = modelo.attrNovo; // Se for objeto mutável: clonador.clone(modelo.attrNovo)
    }

    // equals:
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

    // hashCode:
    @Override
    public int hashCode() {
        int ret = super.hashCode();
        ret = 7 * ret + Integer.valueOf(this.attrNovo).hashCode(); // Se objeto: this.attrNovo.hashCode()
        if (ret < 0) ret = -ret;
        return ret;
    }

    // toString:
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

