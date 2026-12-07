package Exercicios.Facil;

// Implemente a classe Circulo que implementa Cloneable
public class Circulo implements Cloneable{

    // Declare os atributos privados centro (Ponto2D) e raio (double)
    private Ponto2D centro;
    private double raio;

    // Implemente o construtor normal que recebe centro e raio (valide null, raio <= 0 e faça cópia defensiva)
    public Circulo(Ponto2D centro, double raio) throws Exception{
        if(centro == null){
            throw new Exception(" Centro nulo!");
        }
        if(raio <= 0){
            throw new Exception(" Raio tem que ser maior que zero");
        }

        this.centro = (Ponto2D) centro.clone();
        this.raio = raio;
    }

    // Implemente o construtor de cópia que recebe um Circulo modelo
    public Circulo(Circulo modelo) throws Exception{
        if(modelo == null){
            throw new Exception(" Modelo nulo");
        }
        
        this.centro = (Ponto2D) modelo.centro.clone();
        this.raio = modelo.raio;
    }

    // Implemente o método de consulta getCentro (com cópia defensiva)
    public Ponto2D getCentro(){
        return (Ponto2D) this.centro.clone();
    }

    // Implemente o método de consulta getRaio
    public double getRaio(){
        return this.raio;
    }

    // Implemente o método calcularArea
    public double calcularArea(){
        return (this.raio * this.raio) * 3.14;
    }

    // Implemente o método inflar que recebe deltaRaio
    public void inflar(double deltaRaio) throws Exception{
        if(deltaRaio + this.raio <= 0){
            throw new Exception("Novo raio é menor ou igual a zero");
        }
        this.raio += deltaRaio;
    }

    // Implemente o método toString
    @Override 
    public String toString(){
        String ret = "";

        ret += "Circulo" 
        + "Raio:" + this.raio 
        + "Centro" + this.centro;

        return ret;

    }

    // Implemente o método equals
    @Override 
    public boolean equals(Object obj){
        if(this == obj) return true;
        if(obj == null) return false;
        if(this.getClass() != obj.getClass()) return false;

        Circulo outro = (Circulo) obj;

        if(this.centro.equals(outro.centro) && this.raio == outro.raio) return true;

        return false;
    }   

    // Implemente o método hashCode
    @Override 
    public int hashCode(){
        int ret = 7;

        ret = ret * 7 + centro.hashCode();
        ret = ret * 7 + ((Double) this.raio).hashCode();

        if (ret < 0) ret = -ret;
        return ret;
    }

    // Implemente o método clone
    @Override 
    public Object clone(){
        Circulo ret = null;
        try{
            ret = new Circulo (this);
        }catch (Exception erro){}

        return ret;
    }
}