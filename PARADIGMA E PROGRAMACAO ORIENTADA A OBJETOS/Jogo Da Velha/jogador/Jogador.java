package jogador;

import jogo.Marca;

// Interface comum que define as acoes de qualquer jogador
public interface Jogador
{
    // Retorna a marca do jogador ('X' ou 'O')
    Marca getMarca ();

    // Executa a jogada da vez no tabuleiro
    void facaSuaJogada ();
}