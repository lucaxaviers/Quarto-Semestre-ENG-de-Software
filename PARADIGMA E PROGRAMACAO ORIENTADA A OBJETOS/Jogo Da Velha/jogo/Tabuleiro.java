package jogo;

public class Tabuleiro implements Cloneable
{
    // Matriz 3x3 que guarda as marcas do tabuleiro (inicia com null)
    private Marca matriz [][];

    // Construtor: cria a matriz 3x3 vazia
    public Tabuleiro ()
    {
        this.matriz = new Marca [3][3];
    }

    // Verifica se ha marca na linha e coluna indicada
    public boolean haMarcaNaPosicao (int lin, int col) throws Exception
    {
        if (lin < 0 || lin > 2 || col < 0 || col > 2)
            throw new Exception ("posicao invalida");

        return this.matriz[lin][col] != null;
    }

    // Retorna a marca que esta na linha e coluna indicada
    public Marca getMarcaNaPosicao (int lin, int col) throws Exception
    {
        if (lin < 0 || lin > 2 || col < 0 || col > 2)
            throw new Exception ("posicao invalida");

        return this.matriz[lin][col];
    }

    // Coloca uma marca na posicao (linha, coluna)
    public void setMarcaNaPosicao (Marca mrc, int lin, int col) throws Exception
    {
        if (lin < 0 || lin > 2 || col < 0 || col > 2)
            throw new Exception ("posicao invalida");

        if (mrc == null)
            throw new Exception ("marca ausente");

        // Guarda uma copia da marca
        this.matriz[lin][col] = (Marca)mrc.clone();
    }

    // Retorna o tabuleiro formatado para impressao na tela
    @Override
    public String toString ()
    {
        String retorno = "    0   1   2\n";
        retorno += "  +---+---+---+\n";
        for (int lin = 0; lin < 3; lin++)
        {
            retorno += lin + " |";
            for (int col = 0; col < 3; col++)
            {
                retorno += " " + (this.matriz[lin][col] == null ? " " : this.matriz[lin][col].toString()) + " |";
            }
            retorno += "\n  +---+---+---+\n";
        }
        return retorno;
    }

    // Compara se dois tabuleiros sao iguais
    @Override
    public boolean equals (Object obj)
    {
        if (obj == this) return true;
        if (obj == null) return false;

        if (obj.getClass() != this.getClass()) return false;
        Tabuleiro outro = (Tabuleiro)obj;

        // Compara cada posicao da matriz
        for (int lin = 0; lin < 3; lin++)
            for (int col = 0; col < 3; col++)
            {
                if (this.matriz[lin][col] == null && outro.matriz[lin][col] != null) return false;
                if (this.matriz[lin][col] != null && outro.matriz[lin][col] == null) return false;
                if (this.matriz[lin][col] != null && !this.matriz[lin][col].equals(outro.matriz[lin][col])) return false;
            }

        return true;
    }

    // Calcula o codigo hash do tabuleiro
    @Override
    public int hashCode ()
    {
        int retorno = 1;

        for (int lin = 0; lin < 3; lin++)
            for (int col = 0; col < 3; col++)
            {
                if (this.matriz[lin][col] != null)
                    retorno = retorno * 2 + this.matriz[lin][col].hashCode();
                else
                    retorno = retorno * 2;
            }

        if (retorno < 0) retorno = -retorno;
        return retorno;
    }

    // construtor de copia
    public Tabuleiro (Tabuleiro modelo) throws Exception
    {
        if (modelo == null)
            throw new Exception ("modelo ausente");

        this.matriz = new Marca [3][3];

        for (int lin = 0; lin < 3; lin++)
            for (int col = 0; col < 3; col++)
            {
                if (modelo.matriz[lin][col] != null)
                    this.matriz[lin][col] = (Marca)modelo.matriz[lin][col].clone();
                else
                    this.matriz[lin][col] = null;
            }
    }

    // Metodo clone
    @Override
    public Object clone ()
    {
        Tabuleiro retorno = null;

        try
        {
            retorno = new Tabuleiro (this);
        }
        catch (Exception erro)
        {} // sei que nao vai dar erro

        return retorno;
    }
}