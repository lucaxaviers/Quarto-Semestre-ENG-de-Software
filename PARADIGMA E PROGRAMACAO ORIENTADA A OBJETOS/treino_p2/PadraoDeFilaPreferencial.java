public interface PadraoDeFilaPreferencial <X>
{
    // Faça aqui a assinatura do método guardeItem que recebe um X valor e lança Exception
    public void guardeItem (X valor) throws Exception;

    // Faça aqui a assinatura do método getItem que retorna um X e lança Exception
    public X getItem () throws Exception;
    
    // Faça aqui a assinatura do método removaItem que não retorna nada e lança Exception
    public void removaItem () throws Exception;
}