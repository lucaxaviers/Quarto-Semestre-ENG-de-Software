package jogo;

public class Marca implements Cloneable
{
    private char simbolo; // Caractere da marca ('X' ou 'O')

    // Construtor: valida se o simbolo e 'X' ou 'O'
    public Marca (char smb) throws Exception
    {
        if (smb != 'X' && smb != 'O')
            throw new Exception ("Simbolo invalido");

        this.simbolo = smb;
    }

    // Retorna o simbolo
    public char getSimbolo ()
    {
        return this.simbolo;
    }

    // Retorna o simbolo em formato String
    @Override
    public String toString ()
    {
        return "" + this.simbolo;
    }

    // Compara se duas marcas sao iguais
    @Override
    public boolean equals (Object obj)
    {
        if (obj == this) return true;
        if (obj == null) return false;

        if (obj.getClass() != this.getClass()) return false;
        Marca m = (Marca)obj;

        if (this.simbolo != m.simbolo) return false;

        return true;
    }

    // Calcula o codigo hash
    @Override
    public int hashCode ()
    {
        int retorno = 1;

        retorno = retorno * 2 + ((Character)this.simbolo).hashCode();

        if (retorno < 0) retorno = -retorno;
        return retorno;
    }

    // Construtor de copia
    public Marca (Marca modelo) throws Exception
    {
        if (modelo == null)
            throw new Exception ("Modelo ausente");

        this.simbolo = modelo.simbolo;
    }

    // Gera uma copia (clone) da marca
    @Override
    public Object clone ()
    {
        Marca retorno = null;

        try
        {
            retorno = new Marca (this);
        }
        catch (Exception erro)
        {} // sei que nao vai dar erro

        return retorno;
    }
}