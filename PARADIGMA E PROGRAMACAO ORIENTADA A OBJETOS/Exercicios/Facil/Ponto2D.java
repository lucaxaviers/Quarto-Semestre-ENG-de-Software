package Exercicios.Facil;
// Implemente a classe Ponto2D que implementa Cloneable
public class Ponto2D implements Cloneable
{
    // Declare os atributos privados inteiros x e y
    private int x;
    private int y;

    // Implemente o construtor normal que recebe x e y
    public Ponto2D(int x, int y){
        this.x = x;
        this.y = y;
    }

    // Implemente o construtor de cópia que recebe um Ponto2D modelo
    public Ponto2D(Ponto2D modelo) throws Exception{

        if(modelo == null){
            throw new Exception("Nulo");
        }

        this.x = modelo.x;
        this.y = modelo.y;
    }

    // Implemente o método de consulta getX
    public int getX(){
        return this.x;
    }

    // Implemente o método de consulta getY
    public int getY(){
        return this.y;
    }

    // Implemente o método deslocar que recebe deltaX e deltaY
    public void deslocar(int deltaX, int deltaY) {
        this.x += deltaX; 
        this.y += deltaY; 
    }

    // Implemente o método toString
    @Override
    public String toString(){
        String ret = "";

        ret += "X:" + this.x + ", Y:" + this.y;

        return ret;
    }


    // Implemente o método equals
    @Override 
    public boolean equals(Object obj){
        if(this == obj)return true;
        if(obj == null)return false;
        if(this.getClass() != obj.getClass()) return false;

        Ponto2D outro = (Ponto2D) obj;

        return this.x == outro.x && this.y == outro.y;
        
    }

    // Implemente o método hashCode
    @Override 
    public int hashCode(){
        int ret = 7;
        ret = ret * 7 +  this.x;
        ret = ret * 7 +  this.y;

        if (ret < 0) ret = -ret;
        return ret;
    }

    // Implemente o método clone
    @Override 
    public Object clone(){
        Ponto2D ret = null;

        try{
            ret = new Ponto2D(this);
        }catch (Exception erro){}

        return ret;
    }
}