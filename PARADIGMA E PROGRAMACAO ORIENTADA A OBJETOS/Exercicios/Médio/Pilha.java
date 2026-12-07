package Exercicios.Médio;

// Implemente a classe Pilha<X> que implementa Cloneable
public class Pilha<X> implements Cloneable{    // Declare os atributos privados: elementos (Object[]), topo (int) e capacidade (int)

    private Object[] elementos;
    private int topo;
    private int capacidade;
    // Implemente o construtor que recebe a capacidade (valide <= 0)
    public Pilha(int capacidade) throws Exception{
        if(capacidade <= 0){
            throw new Exception("Capacidade menor ou igual a zero!");
        }
        this.capacidade = capacidade;
        this.topo = 0;
        this.elementos = new Object[capacidade];
        
    }

    // Implemente o construtor padrão sem parâmetros (capacidade padrão ex: 10)
    public Pilha(){
        this.capacidade = 10;
        this.topo = 0;
        this.elementos = new Object[this.capacidade];
    }

    // Implemente o construtor de cópia que recebe uma Pilha<X> modelo
    public Pilha(Pilha<X> modelo) throws Exception{
        if(modelo == null){
            throw new Exception(" Modelo tem que ser passado!");
        }

        this.elementos = new Object[modelo.capacidade];
        this.capacidade = modelo.capacidade;
        this.topo = modelo.topo;

        for(int i = 0; i < modelo.topo; i++){
            this.elementos[i] = modelo.elementos[i];
        }
    }

    // Implemente o método guarde (push) que recebe X item (valide null e trate pilha cheia)
    public void guarde(X item) throws Exception{
        if(item == null){
            throw new Exception(" Item nulo!");
        }

        if(this.topo == this.capacidade){
            throw new Exception("Pilha cheia!");
        }

        this.elementos[this.topo] = item;
        this.topo++;  
    }

    // Implemente o método recupere (peek) que retorna o elemento do topo (trate pilha vazia)
    public X recupere() throws Exception{
        if(this.topo == 0){
            throw new Exception(" Pilha vazia!");
        }
        
        return (X) this.elementos[this.topo - 1];

    }

    // Implemente o método jogueFora (pop) que remove o elemento do topo (trate pilha vazia)
    public void jogueFora() throws Exception{
        if(this.topo == 0){
            throw new Exception(" Pilha vazia!");
        }

        this.topo--;
        this.elementos[this.topo] = null;
    }

    // Implemente o método isVazia
    public boolean isVazia(){
        return this.topo == 0;
    }

    // Implemente o método isCheia
    public boolean isCheia(){
        return this.topo == this.capacidade;
    }

    // Implemente o método toString
    @Override
    public String toString(){
        String ret = "";
        
        if(topo != 0){
            ret += " Os elementos da Pilha são: ";
            for(int i = 0; i < this.topo; i++){
                ret += " " + elementos[i];
            }
        }else{
            ret += " Pilha vazia!";
        }    
        return  ret;
    }

    // Implemente o método equals
    @Override 
    public boolean equals(Object obj){
        if(obj == null) return false;
        if(obj == this) return true;
        if(this.getClass() != obj.getClass()) return false;

        Pilha<?> outro = (Pilha<?>) obj;

        if(this.capacidade != outro.capacidade || this.topo != outro.topo) return false;

        for(int i = 0; i < this.topo; i++){
            if(!this.elementos[i].equals(outro.elementos[i])){
                return false;
            }   
        }

        return true;
    }   

    // Implemente o método hashCode
    @Override 
    public int hashCode(){
        int ret = 7;

        ret = ret * 7 + ((Integer) this.topo).hashCode();
        ret = ret * 7 + ((Integer) this.capacidade).hashCode();

        for(int i = 0; i < this.topo; i++){
            ret = ret * 7 * this.elementos[i].hashCode();
        }

        if(ret < 0){
            ret = -ret;
        }

        return ret;
    }

    // Implemente o método clone
    public Object clone(){
        Pilha<X> ret = null;

        try{
            ret = new Pilha<X> (this);
        }catch (Exception erro){}

        return ret;
    }   

}