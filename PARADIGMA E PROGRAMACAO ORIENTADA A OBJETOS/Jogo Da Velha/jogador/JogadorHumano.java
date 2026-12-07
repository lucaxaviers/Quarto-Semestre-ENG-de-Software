package jogador;

import jogo.Marca;
import jogo.Tabuleiro;
import java.io.*;

public class JogadorHumano implements Jogador, Cloneable
{
    private Marca          marca     = null; // Marca escolhida ('X' ou 'O')
    private Tabuleiro      tabDoJogo = null; // Tabuleiro do jogo
    private BufferedReader teclado   = new BufferedReader
                                        (new InputStreamReader
                                        (System.in));

    // Construtor: o jogador escolhe se quer 'X' ou 'O'
    public JogadorHumano (Tabuleiro tab) throws Exception
    {
        if (tab == null)
            throw new Exception ("Tabuleiro ausente");

        this.tabDoJogo = tab;

        // Pede para o usuario digitar X ou O
        char escolha = ' ';
        do
        {
            System.out.print ("Escolha sua marca (X ou O): ");
            try
            {
                String linha = this.teclado.readLine();
                if (linha != null && linha.trim().length() > 0)
                    escolha = Character.toUpperCase(linha.trim().charAt(0));
            }
            catch (IOException erro)
            {}

            if (escolha != 'X' && escolha != 'O')
                System.out.println ("Marca invalida! Digite X ou O.");
        }
        while (escolha != 'X' && escolha != 'O');

        this.marca = new Marca (escolha);
    }

    // Construtor: recebe o tabuleiro e a marca ja sorteada/definida
    public JogadorHumano (Tabuleiro tab, Marca mrc) throws Exception
    {
        if (tab == null)
            throw new Exception ("Tabuleiro ausente");

        if (mrc == null)
            throw new Exception ("Marca ausente");

        this.tabDoJogo = tab;
        this.marca     = (Marca)mrc.clone();

        System.out.println ("Sua marca e: " + this.marca);
    }

    // Retorna a marca do jogador
    public Marca getMarca ()
    {
        return this.marca;
    }

    // Solicita e executa a jogada do usuario
    public void facaSuaJogada ()
    {
        // Exibe o estado atual do tabuleiro
        System.out.println ("\nTabuleiro atual:");
        System.out.println (this.tabDoJogo);
        System.out.println ("Sua vez de jogar (" + this.marca + ")!");

        int lin = -1, col = -1;
        boolean jogadaValida = false;

        // Repete ate que o usuario informe uma casa livre e valida
        do
        {
            try
            {
                System.out.print ("Digite a linha (0, 1 ou 2): ");
                String strLin = this.teclado.readLine();
                lin = Integer.parseInt(strLin.trim());

                System.out.print ("Digite a coluna (0, 1 ou 2): ");
                String strCol = this.teclado.readLine();
                col = Integer.parseInt(strCol.trim());

                if (lin < 0 || lin > 2 || col < 0 || col > 2)
                {
                    System.out.println ("Linha ou coluna invalida! Use valores entre 0 e 2.");
                }
                else if (this.tabDoJogo.haMarcaNaPosicao(lin, col))
                {
                    System.out.println ("Posicao ja ocupada! Escolha outra.");
                }
                else
                {
                    this.tabDoJogo.setMarcaNaPosicao(this.marca, lin, col);
                    jogadaValida = true;
                }
            }
            catch (NumberFormatException erro)
            {
                System.out.println ("Entrada invalida! Por favor, digite numeros inteiros (0, 1 ou 2).");
            }
            catch (Exception erro)
            {
                System.out.println ("Erro na jogada: " + erro.getMessage());
            }
        }
        while (!jogadaValida);
    }

    // Mensagem exibida em caso de vitoria
    public void vcGanhou ()
    {
        System.out.println ("\n" + this.tabDoJogo);
        System.out.println ("Parabens! Voce ganhou!");
    }

    // Mensagem exibida em caso de derrota
    public void vcPerdeu ()
    {
        System.out.println ("\n" + this.tabDoJogo);
        System.out.println ("Que pena! Voce perdeu!");
    }

    // Mensagem exibida em caso de empate (velha)
    public void deuVelha ()
    {
        System.out.println ("\n" + this.tabDoJogo);
        System.out.println ("Deu velha! O jogo terminou empatado.");
    }

    // Pergunta se o jogador quer disputar mais uma partida
    public boolean querMaisUmaPartida ()
    {
        char resp = ' ';
        do
        {
            try
            {
                System.out.print ("Deseja jogar mais uma partida? (S/N): ");
                String linha = this.teclado.readLine();
                if (linha != null && linha.trim().length() > 0)
                    resp = Character.toUpperCase(linha.trim().charAt(0));
            }
            catch (IOException erro)
            {}

            if (resp != 'S' && resp != 'N')
                System.out.println ("Opcao invalida! Digite S para Sim ou N para Nao.");
        }
        while (resp != 'S' && resp != 'N');

        return resp == 'S';
    }

    @Override
    public String toString ()
    {
        return "Jogador Humano (marca: " + this.marca + ")";
    }

    @Override
    public boolean equals (Object obj)
    {
        if (obj == this) return true;
        if (obj == null) return false;

        if (obj.getClass() != this.getClass()) return false;
        JogadorHumano outro = (JogadorHumano)obj;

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
    public JogadorHumano (JogadorHumano modelo) throws Exception
    {
        if (modelo == null)
            throw new Exception ("modelo ausente");

        this.marca     = modelo.marca;
        this.tabDoJogo = modelo.tabDoJogo;
        this.teclado   = new BufferedReader (new InputStreamReader (System.in));
    }

    // Metodo clone
    @Override
    public Object clone ()
    {
        JogadorHumano retorno = null;

        try
        {
            retorno = new JogadorHumano (this);
        }
        catch (Exception erro)
        {} // sei que nao vai dar erro

        return retorno;
    }
}