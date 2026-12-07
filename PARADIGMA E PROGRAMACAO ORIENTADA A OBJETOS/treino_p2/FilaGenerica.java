package treino_p2;

// O "implements Cloneable" na frente da classe funciona como um alvará ou uma permissão oficial.
// Ele avisa o Java: "Os objetos desta classe aceitam ser copiados/clonados na memória com segurança".
public class FilaGenerica <X> implements Cloneable
{
    // =========================================================================
    // 1. OS ATRIBUTOS (As "gavetas" físicas e os ponteiros de controle)
    // =========================================================================
    
    // O que é o elemento[]? É o nosso vetor físico onde guardamos os dados.
    // Usamos 'protected' (e nunca 'private') para que a classe filha (que vai dar 'extends FilaGenerica') 
    // consiga enxergar e mexer diretamente neste vetor sem precisar de métodos extras.
    protected X   elemento[];
    
    // O que é o ultimo? É um ponteiro numérico (cursor) que aponta para o índice do último elemento válido.
    // Começa em -1 porque, no momento em que a fila nasce, ela está TOTALMENTE VAZIA (sem gavetas ocupadas).
    protected int ultimo;
    
    // O que é o tamanhoInicial? Guarda o tamanho mínimo com que a fila foi criada.
    // Serve de "piso de segurança": quando a fila começar a esvaziar, usaremos este número 
    // para garantir que ela nunca encolhe para um tamanho menor do que o original da criação.
    protected int tamanhoInicial;

    // =========================================================================
    // 2. O MÉTODO PRIVADO "redimensioneSe" (O truque do vetor elástico)
    // =========================================================================
    
    // POR QUE PRECISAMOS DISTO? Em Java, um vetor comum tem tamanho fixo. Se ele lotar e tentarmos 
    // meter mais um item, o programa rebenta. Este método serve para esticar (dobrar) ou encolher (reduzir) o vetor.
    private void redimensioneSe (float fator)
    {
        // PERGUNTA: Por que criamos um "Object[] novo" e não um "X[] novo"?
        // Porque o Java proíbe estritamente criar vetores usando o tipo genérico direto ('new X[...]'). 
        // A regra de ouro é: criamos primeiro um vetor cru do tipo "Object" (que aceita tudo) 
        // e logo a seguir fazemos a conversão (*cast*).
        // 
        // PERGUNTA: Para que serve o "Math.round(...)"?
        // É o arredondamento matemático. Como multiplicar o tamanho atual por um número quebrado 
        // (ex: 4 * 2.0F) pode dar quebrado, o Math.round garante que o resultado é um número inteiro limpo.
        Object[] novo = new Object [Math.round (this.elemento.length * fator)];

        // O LAÇO DE CÓPIA: Varre o vetor antigo item por item e copia os dados válidos (de 0 até ultimo) 
        // para dentro do vetor novo, independentemente de ser String, int, Reserva, etc.
        for (int i = 0; i <= this.ultimo; i++)
        {
            novo[i] = this.elemento[i];
        }
        
        // O CAST E O REDIRECIONAMENTO DE PONTEIRO:
        // Como o vetor 'novo' nasceu como Object[], fazemos o cast explícito para (X[]). 
        // Logo em seguida, jogamos isso para o 'this.elemento'. 
        // Por que fazemos isto? Porque a variável 'novo' é local e morre assim que o método acaba! 
        // Ao fazermos 'this.elemento = (X[]) novo;', nós salvamos o vetor novo, fazendo com que o 
        // atributo oficial da classe passe a apontar para ele (que agora é maior), garantindo 
        // que a fila continue a atualizar e a funcionar conforme o programa roda.
        this.elemento = (X[]) novo;
    }

    // =========================================================================
    // 3. O CONSTRUTOR NORMAL (O nascimento da Fila)
    // =========================================================================
    
    // QUANDO USAS? Quando escreves na Main: FilaGenerica<String> f = new FilaGenerica<String>(4);
    public FilaGenerica (int tamanhoInicial) throws Exception
    {
        // Validação defensiva: se o utilizador tentar criar uma fila com tamanho inválido (<= 0), 
        // recusamos de imediato lançando uma Exception.
        if (tamanhoInicial <= 0)
        {
            throw new Exception ("Tamanho inicial inválido");
        }

        // 'this.' diferencia o atributo da classe (lá de cima) do parâmetro que veio nos parênteses.
        this.tamanhoInicial = tamanhoInicial;
        this.elemento       = (X[]) new Object [tamanhoInicial]; // Aloca o vetor físico na memória
        this.ultimo         = -1; // -1 significa: "Ainda não há ninguém na fila"
    }
    
    // =========================================================================
    // 4. O MÉTODO "guardeItem" (Enfileirar / FIFO: First In, First Out)
    // =========================================================================
    
    // QUANDO USAS? Para inserir um novo elemento no final da fila.
    public void guardeItem (X valor) throws Exception
    {
        // Validação: proíbe valores nulos para evitar falhas no sistema.
        if (valor == null)
        {
            throw new Exception ("Valor nulo");
        }

        // VERIFICAÇÃO DE LOTAÇÃO: Se o cursor 'ultimo' encostou na última gaveta disponível 
        // do vetor (.length - 1), a fila está cheia! Chamamos o redimensioneSe com 2.0F para DOBRAR o tamanho.
        if (this.ultimo == this.elemento.length - 1)
        {
            this.redimensioneSe (2.0F);
        }

        // Avança o cursor para a próxima gaveta livre
        this.ultimo++;

        // A CÓPIA DEFENSIVA COM O CLONADOR:
        // Por que fazemos isto? Se guardarmos um objeto mutável diretamente, quem criou o objeto 
        // lá na Main pode alterá-lo por referência e corromper os dados de dentro da fila.
        // O "instanceof Cloneable" pergunta: "Este objeto aceita ser clonado?"
        // Se a resposta for SIM, instanciamos a "máquina de xerox" (Clonador<X>) lá dentro do método, 
        // tiramos uma cópia de segurança e guardamos a CÓPIA. Se for imutável, guardamos direto.
        if (valor instanceof Cloneable)
        {
            Clonador<X> clonador = new Clonador<X> ();
            this.elemento[this.ultimo] = clonador.clone (valor);
        }
        else
        {
            this.elemento[this.ultimo] = valor;
        }
    }
    
    // =========================================================================
    // 5. O MÉTODO "getItem" (Consultar quem está na frente)
    // =========================================================================
    
    // QUANDO USAS? Para ver quem está no início da fila (posição 0) SEM O REMOVER de lá.
    // O tipo de retorno é X (genérico), pois a fila pode guardar qualquer tipo de dado.
    public X getItem () throws Exception
    {
        // Se a fila estiver vazia (cursor em -1), não há nada para consultar.
        if (this.ultimo == -1)
        {
            throw new Exception ("Fila vazia");
        }

        X valor = this.elemento[0]; // O primeiro da fila está sempre no índice 0
    
        // Protegemos o retorno com o Clonador caso o objeto seja mutável (Cloneable)
        if (valor instanceof Cloneable)
        {
            Clonador<X> clonador = new Clonador<X> ();
            return clonador.clone (valor);
        }

        return valor;
    }
    
    // =========================================================================
    // 6. O MÉTODO "removaItem" (Desenfileirar / Puxar para a esquerda)
    // =========================================================================
    
    // QUANDO USAS? Quando o primeiro elemento sai da fila (atendimento).
    public void removaItem () throws Exception
    {
        if (this.ultimo == -1)
        {
            throw new Exception ("Fila vazia");
        }

        // O DESLOCAMENTO (Puxar para a esquerda): 
        // Como a posição 0 ficou livre, todos dão um passo em frente (o item 1 vai para o 0, o 2 vai para o 1...).
        for (int i = 0; i < this.ultimo; i++)
        {
            this.elemento[i] = this.elemento[i + 1];
        }        

        // Limpa a última posição que ficou duplicada com 'null' e recua o cursor 'ultimo' uma casa para trás.
        this.elemento[this.ultimo] = null;
        this.ultimo--;

        // REDUÇÃO INTELIGENTE DE MEMÓRIA: Se o vetor físico for maior que o tamanho inicial mínimo 
        // E a quantidade de elementos ocupados cair para 25% ou menos, encolhemos o vetor pela metade (0.5F) 
        // para não desperdiçar espaço na RAM.
        if (this.elemento.length > this.tamanhoInicial &&
            (this.ultimo + 1) <= Math.round (this.elemento.length * 0.25F))
        {
            this.redimensioneSe (0.5F);
        }
    }

    // =========================================================================
    // 7. O SEXTETO SAGRADO (toString, equals, hashCode, Construtor de Cópia e Clone)
    // =========================================================================

    @Override
    public String toString ()
    {
        String ret = "Início [ ";
        for (int i = 0; i <= this.ultimo; i++)
        {
            ret += this.elemento[i] + (i < this.ultimo ? ", " : " ");
        }
        ret += "] Fim";
        return ret;
    }

    @Override
    public boolean equals (Object obj)
    {
        if (this == obj) return true;
        if (obj == null) return false;
        if (this.getClass () != obj.getClass ()) return false;

        FilaGenerica<X> outro = (FilaGenerica<X>) obj;

        if (this.ultimo         != outro.ultimo)         return false;
        if (this.tamanhoInicial != outro.tamanhoInicial) return false;

        for (int i = 0; i <= this.ultimo; i++)
        {
            if (!this.elemento[i].equals (outro.elemento[i]))
                return false;
        }

        return true;
    }

    @Override
    public int hashCode ()
    {
        int ret = 1;

        ret = ret * 2 + ((Integer) this.ultimo).hashCode ();
        ret = ret * 2 + ((Integer) this.tamanhoInicial).hashCode ();

        for (int i = 0; i <= this.ultimo; i++)
        {
            ret = ret * 2 + this.elemento[i].hashCode ();
        }

        if (ret < 0) ret = -ret;
        return ret;
    }

    // O CONSTRUTOR DE CÓPIA:
    // QUANDO USAS? Para criar um clone estrutural perfeito. Em vez de começarmos do zero, 
    // recebemos uma fila "modelo" por parâmetro e clonamos os dados dela para dentro de 'this'.
    public FilaGenerica (FilaGenerica<X> modelo) throws Exception
    {
        if (modelo == null)
        {
            throw new Exception ("Modelo ausente");
        }

        this.tamanhoInicial = modelo.tamanhoInicial;
        this.ultimo         = modelo.ultimo;
        this.elemento       = (X[]) new Object [modelo.elemento.length]; // Cria vetor novo idêntico ao do modelo

        Clonador<X> clonador = new Clonador<X> ();

        // Copia item por item, aplicando a cópia defensiva profunda (deep copy) caso o objeto seja mutável
        for (int i = 0; i <= modelo.ultimo; i++)
        {
            if (modelo.elemento[i] instanceof Cloneable)
            {
                this.elemento[i] = clonador.clone (modelo.elemento[i]);
            }
            else
            {
                this.elemento[i] = modelo.elemento[i];
            }
        }
    }

    // O MÉTODO CLONE():
    // QUANDO USAS? É a ponte padrão exigida pelo Java. Ele NÃO tem lógica de cópia própria; 
    // a única função dele é acionar o Construtor de Cópia passando o 'this' (o objeto atual) 
    // por dentro de um bloco try-catch abafado, retornando um 'Object'.
    @Override
    public Object clone ()
    {
        FilaGenerica<X> ret = null;

        try
        {
            ret = new FilaGenerica<X> (this); // Aciona o construtor de cópia acima
        }
        catch (Exception erro)
        {
            // Vazio de propósito: garante que o clone nunca propaga exceções para fora
        }

        return ret;
    }
}