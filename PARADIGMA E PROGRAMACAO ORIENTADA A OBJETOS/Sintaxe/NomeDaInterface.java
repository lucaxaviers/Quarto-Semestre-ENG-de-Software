// DICA DE PROVA: DENTRO da interface NUNCA coloque @Override (dá erro de compilação)!
public interface NomeDaInterface<X> {
    void guardeItem(X valor) throws Exception;
    X getItem() throws Exception;
    void removaItem() throws Exception;
}
