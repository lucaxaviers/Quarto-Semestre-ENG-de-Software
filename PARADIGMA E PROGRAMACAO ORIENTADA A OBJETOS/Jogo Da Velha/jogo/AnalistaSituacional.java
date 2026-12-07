package jogo;

public class AnalistaSituacional implements Cloneable
{
    private Tabuleiro tabDoJogo; // Tabuleiro monitorado

    // Construtor: recebe o tabuleiro a ser analisado
    public AnalistaSituacional (Tabuleiro tab) throws Exception
    {
        if (tab == null)
            throw new Exception ("tabuleiro ausente");

        this.tabDoJogo = tab;
    }

    // Verifica se ha vencedor em linhas, colunas ou diagonais
    // Retorna a marca vencedora ou null quando nao houver vencedor
    public Marca getMarcaDoVencedor ()
    {
        try
        {
            // Verificando as 3 linhas
            for (int lin = 0; lin < 3; lin++)
            {
                if (this.tabDoJogo.haMarcaNaPosicao(lin, 0) &&
                    this.tabDoJogo.haMarcaNaPosicao(lin, 1) &&
                    this.tabDoJogo.haMarcaNaPosicao(lin, 2))
                {
                    Marca m0 = this.tabDoJogo.getMarcaNaPosicao(lin, 0);
                    Marca m1 = this.tabDoJogo.getMarcaNaPosicao(lin, 1);
                    Marca m2 = this.tabDoJogo.getMarcaNaPosicao(lin, 2);

                    if (m0.equals(m1) && m1.equals(m2))
                        return m0;
                }
            }

            // Verificando as 3 colunas
            for (int col = 0; col < 3; col++)
            {
                if (this.tabDoJogo.haMarcaNaPosicao(0, col) &&
                    this.tabDoJogo.haMarcaNaPosicao(1, col) &&
                    this.tabDoJogo.haMarcaNaPosicao(2, col))
                {
                    Marca m0 = this.tabDoJogo.getMarcaNaPosicao(0, col);
                    Marca m1 = this.tabDoJogo.getMarcaNaPosicao(1, col);
                    Marca m2 = this.tabDoJogo.getMarcaNaPosicao(2, col);

                    if (m0.equals(m1) && m1.equals(m2))
                        return m0;
                }
            }

            // Verificando a diagonal principal: (0,0), (1,1), (2,2)
            if (this.tabDoJogo.haMarcaNaPosicao(0, 0) &&
                this.tabDoJogo.haMarcaNaPosicao(1, 1) &&
                this.tabDoJogo.haMarcaNaPosicao(2, 2))
            {
                Marca m0 = this.tabDoJogo.getMarcaNaPosicao(0, 0);
                Marca m1 = this.tabDoJogo.getMarcaNaPosicao(1, 1);
                Marca m2 = this.tabDoJogo.getMarcaNaPosicao(2, 2);

                if (m0.equals(m1) && m1.equals(m2))
                    return m0;
            }

            // Verificando a diagonal secundaria: (0,2), (1,1), (2,0)
            if (this.tabDoJogo.haMarcaNaPosicao(0, 2) &&
                this.tabDoJogo.haMarcaNaPosicao(1, 1) &&
                this.tabDoJogo.haMarcaNaPosicao(2, 0))
            {
                Marca m0 = this.tabDoJogo.getMarcaNaPosicao(0, 2);
                Marca m1 = this.tabDoJogo.getMarcaNaPosicao(1, 1);
                Marca m2 = this.tabDoJogo.getMarcaNaPosicao(2, 0);

                if (m0.equals(m1) && m1.equals(m2))
                    return m0;
            }
        }
        catch (Exception erro)
        {}

        return null; // Nenhum vencedor encontrado no momento
    }

    // Verifica se todas as 9 posicoes estao preenchidas
    private boolean tabuleiroCheio ()
    {
        try
        {
            for (int lin = 0; lin < 3; lin++)
                for (int col = 0; col < 3; col++)
                    if (!this.tabDoJogo.haMarcaNaPosicao(lin, col))
                        return false;

            return true;
        }
        catch (Exception erro)
        {
            return false;
        }
    }

    // Informa se o jogo chegou ao fim (vitoria ou empate)
    public boolean fimDeJogo ()
    {
        // Se ha vencedor, o jogo terminou
        if (this.getMarcaDoVencedor() != null)
            return true;

        // Se o tabuleiro encheu, deu empate (velha)
        if (this.tabuleiroCheio())
            return true;

        return false;
    }

    @Override
    public String toString ()
    {
        return this.tabDoJogo.toString();
    }

    @Override
    public boolean equals (Object obj)
    {
        if (obj == this) return true;
        if (obj == null) return false;

        if (obj.getClass() != this.getClass()) return false;
        AnalistaSituacional outro = (AnalistaSituacional)obj;

        if (this.tabDoJogo == null && outro.tabDoJogo != null) return false;
        if (this.tabDoJogo != null && outro.tabDoJogo == null) return false;
        if (this.tabDoJogo != null && !this.tabDoJogo.equals(outro.tabDoJogo)) return false;

        return true;
    }

    @Override
    public int hashCode ()
    {
        int retorno = 1;

        if (this.tabDoJogo != null)
            retorno = retorno * 2 + this.tabDoJogo.hashCode();

        if (retorno < 0) retorno = -retorno;
        return retorno;
    }

    // construtor de copia
    public AnalistaSituacional (AnalistaSituacional modelo) throws Exception
    {
        if (modelo == null)
            throw new Exception ("modelo ausente");

        this.tabDoJogo = modelo.tabDoJogo;
    }

    // Metodo clone
    @Override
    public Object clone ()
    {
        AnalistaSituacional retorno = null;

        try
        {
            retorno = new AnalistaSituacional (this);
        }
        catch (Exception erro)
        {} // sei que nao vai dar erro

        return retorno;
    }
}