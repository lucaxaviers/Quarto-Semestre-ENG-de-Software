public class FilaPreferencialConsultavel <X> extends FilaGenerica <X> implements PadraoDeFilaPreferencial <X>, Cloneable
{
    // Faça aqui o construtor normal que recebe tamanhoMaximo e chama o super(tamanhoMaximo)
    public FilaPreferencialConsultavel(int tamanhoMaximo) throws Exception{
        super(tamanhoMaximo);
    }
    
    // Faça aqui o método int getQuantidade() que retorna a quantidade de itens válidos na fila
    public int getQuantidade(){
        return ultimo + 1;
    }
    
    // Faça aqui o método boolean isVazia() que retorna true se ultimo == -1
    public boolean isVazia(){
        return this.ultimo == -1;
    }
    
    // Faça aqui a sobrescrita dos métodos da interface (guardeItem, getItem, removaItem) apenas repassando a chamada para o supercorrespondente
    @Override 
    public void guardeItem(X valor) throws Exception{
        super.guardeItem(valor);
    }

    @Override 
    public X getItem() throws Exception{
        super.getItem();
    }

    @Override 
    public void removaItem() throws Exception{
        super.removaItem();
    }
    
    // Faça aqui o construtor de cópia chamando super(modelo)
    public FilaPreferencialConsultavel(FilaPreferencialConsultavel <X> modelo) throws Exception{
        super(modelo);
    }
    
    // Faça aqui o método clone() sobrescrito utilizando try-catch e chamando o construtor de cópia
    @Override 
    public Object clone(){
        FilaPreferencialConsultavel <X> ret = null;

        try{
            ret = new FilaPreferencialConsultavel<X>(this);
        }catch (Exception erro){}
        
        return ret;
    }
}

