package jogador;

import jogo.Marca;
import jogo.Tabuleiro;

public class JogadorAutomatico implements Jogador, Cloneable
{
    private Marca     marca     = null; // Marca do jogador automatico ('X' ou 'O')
    private Tabuleiro tabDoJogo = null; // Referencia do tabuleiro

    // Construtor: sorteia aleatoriamente 'X' ou 'O'
    public JogadorAutomatico (Tabuleiro tab) throws Exception
    {
        if (tab == null)
            throw new Exception ("Tabuleiro ausente");

        this.tabDoJogo = tab;

        // Sorteio da marca: 0 -> 'X', 1 -> 'O'
        if ((int)(Math.random()*2) == 0)
            this.marca = new Marca ('X');
        else
            this.marca = new Marca ('O');
    }

    // Construtor: recebe o tabuleiro e a marca ja definida
    public JogadorAutomatico (Tabuleiro tab, Marca mrc) throws Exception
    {
        if (tab == null)
            throw new Exception ("Tabuleiro ausente");

        if (mrc == null)
            throw new Exception ("Marca ausente");

        this.tabDoJogo = tab;
        this.marca = (Marca)mrc.clone();
    }

    // Retorna a marca do jogador
    public Marca getMarca ()
    {
        return this.marca;
    }

    // Inteligencia artificial: decide onde colocar a marca
    public void facaSuaJogada ()
    {
        try
        {
            // Descobre a marca do adversario
            Marca adv = new Marca (this.marca.getSimbolo() == 'X' ? 'O' : 'X');

            // 1) TENTANDO GANHAR: completa uma linha, coluna ou diagonal com 2 marcas proprias
            
            // Tentando ganhar na linha 0
            if (!this.tabDoJogo.haMarcaNaPosicao(0,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(0,1) && this.tabDoJogo.getMarcaNaPosicao(0,1).equals(this.marca) &&
                 this.tabDoJogo.haMarcaNaPosicao(0,2) && this.tabDoJogo.getMarcaNaPosicao(0,2).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,0);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,0) && this.tabDoJogo.getMarcaNaPosicao(0,0).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(0,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(0,2) && this.tabDoJogo.getMarcaNaPosicao(0,2).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,1);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,0) && this.tabDoJogo.getMarcaNaPosicao(0,0).equals(this.marca) &&
                 this.tabDoJogo.haMarcaNaPosicao(0,1) && this.tabDoJogo.getMarcaNaPosicao(0,1).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(0,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,2);
            else
            // Tentando ganhar na linha 1
            if (!this.tabDoJogo.haMarcaNaPosicao(1,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(this.marca) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,2) && this.tabDoJogo.getMarcaNaPosicao(1,2).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,0);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(1,0) && this.tabDoJogo.getMarcaNaPosicao(1,0).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,2) && this.tabDoJogo.getMarcaNaPosicao(1,2).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,1);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(1,0) && this.tabDoJogo.getMarcaNaPosicao(1,0).equals(this.marca) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,2);
            else
            // Tentando ganhar na linha 2
            if (!this.tabDoJogo.haMarcaNaPosicao(2,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,1) && this.tabDoJogo.getMarcaNaPosicao(2,1).equals(this.marca) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,2) && this.tabDoJogo.getMarcaNaPosicao(2,2).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,0);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(2,0) && this.tabDoJogo.getMarcaNaPosicao(2,0).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,2) && this.tabDoJogo.getMarcaNaPosicao(2,2).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,1);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(2,0) && this.tabDoJogo.getMarcaNaPosicao(2,0).equals(this.marca) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,1) && this.tabDoJogo.getMarcaNaPosicao(2,1).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,2);
            else
            // Tentando ganhar na coluna 0
            if (!this.tabDoJogo.haMarcaNaPosicao(0,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,0) && this.tabDoJogo.getMarcaNaPosicao(1,0).equals(this.marca) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,0) && this.tabDoJogo.getMarcaNaPosicao(2,0).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,0);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,0) && this.tabDoJogo.getMarcaNaPosicao(0,0).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,0) && this.tabDoJogo.getMarcaNaPosicao(2,0).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,0);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,0) && this.tabDoJogo.getMarcaNaPosicao(0,0).equals(this.marca) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,0) && this.tabDoJogo.getMarcaNaPosicao(1,0).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,0))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,0);
            else
            // Tentando ganhar na coluna 1
            if (!this.tabDoJogo.haMarcaNaPosicao(0,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(this.marca) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,1) && this.tabDoJogo.getMarcaNaPosicao(2,1).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,1);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,1) && this.tabDoJogo.getMarcaNaPosicao(0,1).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,1) && this.tabDoJogo.getMarcaNaPosicao(2,1).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,1);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,1) && this.tabDoJogo.getMarcaNaPosicao(0,1).equals(this.marca) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,1))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,1);
            else
            // Tentando ganhar na coluna 2
            if (!this.tabDoJogo.haMarcaNaPosicao(0,2) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,2) && this.tabDoJogo.getMarcaNaPosicao(1,2).equals(this.marca) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,2) && this.tabDoJogo.getMarcaNaPosicao(2,2).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,2);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,2) && this.tabDoJogo.getMarcaNaPosicao(0,2).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,2) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,2) && this.tabDoJogo.getMarcaNaPosicao(2,2).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,2);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,2) && this.tabDoJogo.getMarcaNaPosicao(0,2).equals(this.marca) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,2) && this.tabDoJogo.getMarcaNaPosicao(1,2).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,2);
            else
            // Tentando ganhar na diagonal principal
            if (!this.tabDoJogo.haMarcaNaPosicao(0,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(this.marca) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,2) && this.tabDoJogo.getMarcaNaPosicao(2,2).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,0);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,0) && this.tabDoJogo.getMarcaNaPosicao(0,0).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,2) && this.tabDoJogo.getMarcaNaPosicao(2,2).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,1);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,0) && this.tabDoJogo.getMarcaNaPosicao(0,0).equals(this.marca) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,2);
            else
            // Tentando ganhar na diagonal secundaria
            if (!this.tabDoJogo.haMarcaNaPosicao(0,2) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(this.marca) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,0) && this.tabDoJogo.getMarcaNaPosicao(2,0).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,2);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,2) && this.tabDoJogo.getMarcaNaPosicao(0,2).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,0) && this.tabDoJogo.getMarcaNaPosicao(2,0).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,1);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,2) && this.tabDoJogo.getMarcaNaPosicao(0,2).equals(this.marca) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,0))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,0);
            else
            // 2) TENTANDO BLOQUEAR VITORIA DO ADVERSARIO (se ele tiver 2 marcas alinhadas)
            
            // Tentando atrapalhar vitoria na linha 0
            if (!this.tabDoJogo.haMarcaNaPosicao(0,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(0,1) && this.tabDoJogo.getMarcaNaPosicao(0,1).equals(adv) &&
                 this.tabDoJogo.haMarcaNaPosicao(0,2) && this.tabDoJogo.getMarcaNaPosicao(0,2).equals(adv))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,0);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,0) && this.tabDoJogo.getMarcaNaPosicao(0,0).equals(adv) &&
                !this.tabDoJogo.haMarcaNaPosicao(0,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(0,2) && this.tabDoJogo.getMarcaNaPosicao(0,2).equals(adv))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,1);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,0) && this.tabDoJogo.getMarcaNaPosicao(0,0).equals(adv) &&
                 this.tabDoJogo.haMarcaNaPosicao(0,1) && this.tabDoJogo.getMarcaNaPosicao(0,1).equals(adv) &&
                !this.tabDoJogo.haMarcaNaPosicao(0,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,2);
            else
            // Tentando atrapalhar vitoria na linha 1
            if (!this.tabDoJogo.haMarcaNaPosicao(1,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(adv) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,2) && this.tabDoJogo.getMarcaNaPosicao(1,2).equals(adv))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,0);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(1,0) && this.tabDoJogo.getMarcaNaPosicao(1,0).equals(adv) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,2) && this.tabDoJogo.getMarcaNaPosicao(1,2).equals(adv))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,1);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(1,0) && this.tabDoJogo.getMarcaNaPosicao(1,0).equals(adv) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(adv) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,2);
            else
            // Tentando atrapalhar vitoria na linha 2
            if (!this.tabDoJogo.haMarcaNaPosicao(2,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,1) && this.tabDoJogo.getMarcaNaPosicao(2,1).equals(adv) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,2) && this.tabDoJogo.getMarcaNaPosicao(2,2).equals(adv))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,0);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(2,0) && this.tabDoJogo.getMarcaNaPosicao(2,0).equals(adv) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,2) && this.tabDoJogo.getMarcaNaPosicao(2,2).equals(adv))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,1);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(2,0) && this.tabDoJogo.getMarcaNaPosicao(2,0).equals(adv) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,1) && this.tabDoJogo.getMarcaNaPosicao(2,1).equals(adv) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,2);
            else
            // Tentando atrapalhar vitoria na coluna 0
            if (!this.tabDoJogo.haMarcaNaPosicao(0,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,0) && this.tabDoJogo.getMarcaNaPosicao(1,0).equals(adv) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,0) && this.tabDoJogo.getMarcaNaPosicao(2,0).equals(adv))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,0);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,0) && this.tabDoJogo.getMarcaNaPosicao(0,0).equals(adv) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,0) && this.tabDoJogo.getMarcaNaPosicao(2,0).equals(adv))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,0);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,0) && this.tabDoJogo.getMarcaNaPosicao(0,0).equals(adv) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,0) && this.tabDoJogo.getMarcaNaPosicao(1,0).equals(adv) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,0))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,0);
            else
            // Tentando atrapalhar vitoria na coluna 1
            if (!this.tabDoJogo.haMarcaNaPosicao(0,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(adv) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,1) && this.tabDoJogo.getMarcaNaPosicao(2,1).equals(adv))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,1);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,1) && this.tabDoJogo.getMarcaNaPosicao(0,1).equals(adv) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,1) && this.tabDoJogo.getMarcaNaPosicao(2,1).equals(adv))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,1);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,1) && this.tabDoJogo.getMarcaNaPosicao(0,1).equals(adv) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(adv) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,1))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,1);
            else
            // Tentando atrapalhar vitoria na coluna 2
            if (!this.tabDoJogo.haMarcaNaPosicao(0,2) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,2) && this.tabDoJogo.getMarcaNaPosicao(1,2).equals(adv) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,2) && this.tabDoJogo.getMarcaNaPosicao(2,2).equals(adv))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,2);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,2) && this.tabDoJogo.getMarcaNaPosicao(0,2).equals(adv) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,2) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,2) && this.tabDoJogo.getMarcaNaPosicao(2,2).equals(adv))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,2);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,2) && this.tabDoJogo.getMarcaNaPosicao(0,2).equals(adv) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,2) && this.tabDoJogo.getMarcaNaPosicao(1,2).equals(adv) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,2);
            else
            // Tentando atrapalhar vitoria na diagonal principal
            if (!this.tabDoJogo.haMarcaNaPosicao(0,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(adv) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,2) && this.tabDoJogo.getMarcaNaPosicao(2,2).equals(adv))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,0);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,0) && this.tabDoJogo.getMarcaNaPosicao(0,0).equals(adv) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,2) && this.tabDoJogo.getMarcaNaPosicao(2,2).equals(adv))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,1);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,0) && this.tabDoJogo.getMarcaNaPosicao(0,0).equals(adv) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(adv) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,2);
            else
            // Tentando atrapalhar vitoria na diagonal secundaria
            if (!this.tabDoJogo.haMarcaNaPosicao(0,2) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(adv) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,0) && this.tabDoJogo.getMarcaNaPosicao(2,0).equals(adv))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,2);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,2) && this.tabDoJogo.getMarcaNaPosicao(0,2).equals(adv) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,0) && this.tabDoJogo.getMarcaNaPosicao(2,0).equals(adv))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,1);
            else
            if ( this.tabDoJogo.haMarcaNaPosicao(0,2) && this.tabDoJogo.getMarcaNaPosicao(0,2).equals(adv) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(adv) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,0))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,0);
            else
            // 3) JOGADA DE FUTURO: se temos 1 marca e as outras duas posicoes estao livres
            
            // Tentando jogada de futuro na linha 0
            if ( this.tabDoJogo.haMarcaNaPosicao(0,0) && this.tabDoJogo.getMarcaNaPosicao(0,0).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(0,1) &&
                !this.tabDoJogo.haMarcaNaPosicao(0,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,1);
            else
            if (!this.tabDoJogo.haMarcaNaPosicao(0,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(0,1) && this.tabDoJogo.getMarcaNaPosicao(0,1).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(0,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,0);
            else
            if (!this.tabDoJogo.haMarcaNaPosicao(0,0) &&
                !this.tabDoJogo.haMarcaNaPosicao(0,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(0,2) && this.tabDoJogo.getMarcaNaPosicao(0,2).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,0);
            else
            // Tentando jogada de futuro na linha 1
            if ( this.tabDoJogo.haMarcaNaPosicao(1,0) && this.tabDoJogo.getMarcaNaPosicao(1,0).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,1) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,1);
            else
            if (!this.tabDoJogo.haMarcaNaPosicao(1,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,0);
            else
            if (!this.tabDoJogo.haMarcaNaPosicao(1,0) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,2) && this.tabDoJogo.getMarcaNaPosicao(1,2).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,0);
            else
            // Tentando jogada de futuro na linha 2
            if ( this.tabDoJogo.haMarcaNaPosicao(2,0) && this.tabDoJogo.getMarcaNaPosicao(2,0).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,1) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,1);
            else
            if (!this.tabDoJogo.haMarcaNaPosicao(2,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,1) && this.tabDoJogo.getMarcaNaPosicao(2,1).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,0);
            else
            if (!this.tabDoJogo.haMarcaNaPosicao(2,0) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,2) && this.tabDoJogo.getMarcaNaPosicao(2,2).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 2,0);
            else
            // Tentando jogada de futuro na coluna 0
            if ( this.tabDoJogo.haMarcaNaPosicao(0,0) && this.tabDoJogo.getMarcaNaPosicao(0,0).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,0) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,0))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,0);
            else
            if (!this.tabDoJogo.haMarcaNaPosicao(0,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,0) && this.tabDoJogo.getMarcaNaPosicao(1,0).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,0))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,0);
            else
            if (!this.tabDoJogo.haMarcaNaPosicao(0,0) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,0) && this.tabDoJogo.getMarcaNaPosicao(2,0).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,0);
            else
            // Tentando jogada de futuro na coluna 1
            if ( this.tabDoJogo.haMarcaNaPosicao(0,1) && this.tabDoJogo.getMarcaNaPosicao(0,1).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,1) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,1))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,1);
            else
            if (!this.tabDoJogo.haMarcaNaPosicao(0,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,1))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,1);
            else
            if (!this.tabDoJogo.haMarcaNaPosicao(0,1) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,1) && this.tabDoJogo.getMarcaNaPosicao(2,1).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,1);
            else
            // Tentando jogada de futuro na coluna 2
            if ( this.tabDoJogo.haMarcaNaPosicao(0,2) && this.tabDoJogo.getMarcaNaPosicao(0,2).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,2) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,2);
            else
            if (!this.tabDoJogo.haMarcaNaPosicao(0,2) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,2) && this.tabDoJogo.getMarcaNaPosicao(1,2).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,2);
            else
            if (!this.tabDoJogo.haMarcaNaPosicao(0,2) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,2) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,2) && this.tabDoJogo.getMarcaNaPosicao(2,2).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,2);
            else
            // Tentando jogada de futuro na diagonal principal
            if ( this.tabDoJogo.haMarcaNaPosicao(0,0) && this.tabDoJogo.getMarcaNaPosicao(0,0).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,1) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,1);
            else
            if (!this.tabDoJogo.haMarcaNaPosicao(0,0) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,2))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,0);
            else
            if (!this.tabDoJogo.haMarcaNaPosicao(0,0) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,2) && this.tabDoJogo.getMarcaNaPosicao(2,2).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,1);
            else
            // Tentando jogada de futuro na diagonal secundaria
            if ( this.tabDoJogo.haMarcaNaPosicao(0,2) && this.tabDoJogo.getMarcaNaPosicao(0,2).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,1) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,0))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,1);
            else
            if (!this.tabDoJogo.haMarcaNaPosicao(0,2) &&
                 this.tabDoJogo.haMarcaNaPosicao(1,1) && this.tabDoJogo.getMarcaNaPosicao(1,1).equals(this.marca) &&
                !this.tabDoJogo.haMarcaNaPosicao(2,0))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 0,2);
            else
            if (!this.tabDoJogo.haMarcaNaPosicao(0,2) &&
                !this.tabDoJogo.haMarcaNaPosicao(1,1) &&
                 this.tabDoJogo.haMarcaNaPosicao(2,0) && this.tabDoJogo.getMarcaNaPosicao(2,0).equals(this.marca))
                 this.tabDoJogo.setMarcaNaPosicao(this.marca, 1,1);
            else
            // 4) CASO NENHUMA REGRA SE APLIQUE: joga na primeira casa que estiver livre
            {
                boolean jogou = false;
                for (int lin = 0; lin < 3 && !jogou; lin++)
                {
                    for (int col = 0; col < 3 && !jogou; col++)
                    {
                        if (!this.tabDoJogo.haMarcaNaPosicao(lin, col))
                        {
                            this.tabDoJogo.setMarcaNaPosicao(this.marca, lin, col);
                            jogou = true;
                        }
                    }
                }
            }
        }
        catch (Exception erro)
        {} // Nao lanca erro pois as posicoes foram checadas
    }

    @Override
    public String toString ()
    {
        return "Jogador Automatico (marca: " + this.marca + ")";
    }

    @Override
    public boolean equals (Object obj)
    {
        if (obj == this) return true;
        if (obj == null) return false;

        if (obj.getClass() != this.getClass()) return false;
        JogadorAutomatico outro = (JogadorAutomatico)obj;

        if (this.marca == null && outro.marca != null) return false;
        if (this.marca != null && outro.marca == null) return false;
        if (this.marca != null && !this.marca.equals(outro.marca)) return false;

        if (this.tabDoJogo == null && outro.tabDoJogo != null) return false;
        if (this.tabDoJogo != null && outro.tabDoJogo == null) return false;
        if (this.tabDoJogo != null && !this.tabDoJogo.equals(outro.tabDoJogo)) return false;

        return true;
    }

    @Override
    public int hashCode ()
    {
        int retorno = 1;

        if (this.marca != null)
            retorno = retorno * 2 + this.marca.hashCode();

        if (this.tabDoJogo != null)
            retorno = retorno * 2 + this.tabDoJogo.hashCode();

        if (retorno < 0) retorno = -retorno;
        return retorno;
    }

    // construtor de copia
    public JogadorAutomatico (JogadorAutomatico modelo) throws Exception
    {
        if (modelo == null)
            throw new Exception ("modelo ausente");

        this.marca     = modelo.marca;
        this.tabDoJogo = modelo.tabDoJogo;
    }

    // Metodo clone
    @Override
    public Object clone ()
    {
        JogadorAutomatico retorno = null;

        try
        {
            retorno = new JogadorAutomatico (this);
        }
        catch (Exception erro)
        {} // sei que nao vai dar erro

        return retorno;
    }
}