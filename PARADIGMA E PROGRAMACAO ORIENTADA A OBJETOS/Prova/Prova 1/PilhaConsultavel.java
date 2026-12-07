public class PilhaConsultavel<X> extends Pilha<X> implements Cloneable {
    
    public PilhaConsultavel(int tamanhoInicial) throws Exception {
        super(tamanhoInicial);
    }

    public PilhaConsultavel(PilhaConsultavel<X> modelo) throws Exception {
        super(modelo);
    }

    public int getQuantidade() {
        return topo + 1;
    }

    public boolean isCheia() {
        return topo + 1 == elemento.length;
    }

    public X getFundo() throws Exception {
        if (topo == -1) {
            throw new Exception("Pilha vazia");
        }

        Clonador<X> clonador = new Clonador<X>();
        return clonador.clone(elemento[0]);
    }

    public int contarOcorrencias(X valor) throws Exception {
        if (valor == null) {
            throw new Exception("Valor ausente");
        }

        int cont = 0;
        // i <= topo garante a leitura até o último elemento válido
        for (int i = 0; i <= topo; i++) {
            if (elemento[i].equals(valor)) {
                cont++;
            }
        }
        
        return cont;
    }

    @Override 
    public Object clone() {
        PilhaConsultavel<X> ret = null;
        try {
            ret = new PilhaConsultavel<X>(this);
        } catch (Exception erro) {}

        return ret;
    }
}