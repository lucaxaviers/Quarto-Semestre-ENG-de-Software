public interface PadraoDePiha<X>{
    
    public void guardeItem(X valor) throws Exception;
    public X getItem() throws Exception;
    public void removerItem() throws Exception;

}