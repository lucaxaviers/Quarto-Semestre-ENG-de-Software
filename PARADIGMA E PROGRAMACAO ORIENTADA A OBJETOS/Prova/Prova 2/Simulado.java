// 1. Interface Genérica (1,5 pts)
public interface PadraoDeFilaPrioritaria<T> {
    public void guardeUmItem(T info, int prioridade) throws Exception;
    public T removaUmItem() throws Exception;
    public boolean isVazia();
}

// 2. Classe Genérica Derivada (8,5 pts)
public class FilaPrioritariaConsultavel<T> extends FilaPrioritaria<T> implements Cloneable {

    // Construtores apropriados (1,5 pts)
    public FilaPrioritariaConsultavel(int capacidadeInicial) throws Exception {
        super(capacidadeInicial);
    }

    public FilaPrioritariaConsultavel(FilaPrioritariaConsultavel<T> modelo) throws Exception {
        super(modelo);
    }

    // Quantidade atual de itens na fila (1,0 pt)
    public int getQuantidadeDeItens() {
        return this.ultimo + 1;
    }

    // Retorna clone da informação (T) de maior prioridade (2,0 pts)
    public T getItemDeMaiorPrioridade() throws Exception {
        if (this.ultimo == -1) {
            throw new Exception("Fila vazia");
        }

        int posMaior = 0;
        for (int i = 1; i <= this.ultimo; i++) {
            if (this.elemento[i].getPrioridade() > this.elemento[posMaior].getPrioridade()) {
                posMaior = i;
            }
        }

        Clonador<T> clonador = new Clonador<T>();
        return clonador.clone(this.elemento[posMaior].getInfo());
    }

    // Verifica se a informação (T) existe na fila (1,5 pts)
    public boolean contemInfo(T info) throws Exception {
        if (info == null) {
            throw new Exception("Informacao ausente");
        }

        for (int i = 0; i <= this.ultimo; i++) {
            if (this.elemento[i].getInfo().equals(info)) {
                return true;
            }
        }

        return false;
    }

    // Reimplementação com redução do vetor à metade (1,5 pts)
    @Override
    public T removaUmItem() throws Exception {
        T retorno = super.removaUmItem();

        int metade = this.elemento.length / 2;
        if ((this.ultimo + 1) <= this.elemento.length * 0.25 && metade >= this.capacidadeInicial) {
            Item<T>[] novo = (Item<T>[]) new Item[metade];
            for (int i = 0; i <= this.ultimo; i++) {
                novo[i] = this.elemento[i];
            }
            this.elemento = novo;
        }

        return retorno;
    }

    // Único método obrigatório necessário da subclasse sem atributos novos (1,0 pt)
    @Override
    public Object clone() {
        FilaPrioritariaConsultavel<T> ret = null;
        try {
            ret = new FilaPrioritariaConsultavel<T>(this);
        } catch (Exception erro) {}
        return ret;
    }
}