import jogo.*;
import jogador.*;
import java.io.*;

public class Velha
{
    public static void main (String args [])
    {
        Tabuleiro           tabDoJogo;

        Jogador             jogador  = null;
        JogadorHumano       jogadorH = null;
        JogadorAutomatico   jogadorA = null;

        AnalistaSituacional analista;

        // Sorteia quem comeca a primeira partida
        boolean jogadorHumanoComeca = (int)(Math.random()*2) == 0;

        // Loop de partidas
        do
        {
            try
            {
                // Cria um novo tabuleiro vazio para a partida
                tabDoJogo = new Tabuleiro ();

                // Instancia os dois jogadores conforme quem comeca jogando
                if (jogadorHumanoComeca)
                {
                    jogadorH = new JogadorHumano (tabDoJogo);
                    jogadorA = new JogadorAutomatico
                              (tabDoJogo,
                               new Marca(jogadorH.getMarca().getSimbolo()=='X'?'O':'X'));
                }
                else
                {
                    jogadorA = new JogadorAutomatico (tabDoJogo);
                    jogadorH = new JogadorHumano
                              (tabDoJogo,
                               new Marca(jogadorA.getMarca().getSimbolo()=='X'?'O':'X'));
                }

                // Cria o analista para verificar o fim de jogo
                analista = new AnalistaSituacional (tabDoJogo);

                // Define quem faz a primeira jogada
                if (jogadorHumanoComeca)
                    jogador=jogadorH;
                else
                    jogador=jogadorA;

                // Loop de jogadas da partida atual
                do
                {
                    jogador.facaSuaJogada();

                    // Alterna o turno entre humano e bot
                    if (jogador==jogadorH)
                        jogador=jogadorA;
                    else
                        jogador=jogadorH;
                }
                while (!analista.fimDeJogo());

                // Verifica o resultado final da partida
                Marca vencedor = analista.getMarcaDoVencedor();

                if (vencedor != null && vencedor.equals(jogadorH.getMarca()))
                    jogadorH.vcGanhou ();
                else
                    if (vencedor != null && vencedor.equals(jogadorA.getMarca()))
                        jogadorH.vcPerdeu ();
                    else
                        jogadorH.deuVelha ();

                // Inverte quem comeca na proxima partida
                jogadorHumanoComeca = !jogadorHumanoComeca;
            }
            catch (Exception e)
            {}
        }
        while (jogadorH.querMaisUmaPartida());
    }
}