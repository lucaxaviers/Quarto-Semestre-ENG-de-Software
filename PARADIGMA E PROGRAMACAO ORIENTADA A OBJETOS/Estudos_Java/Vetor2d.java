public class Vetor2d{
    int x;
    int y;

    public Vetor2d(int a, int b){
        this.x = a;
        this.y = b;
    }

    public Vetor2d mais(Vetor2d outro){
        int novoX = this.x + outro.x;
        int novoY = this.y + outro.y;

        return new Vetor2d(novoX, novoY);
    }

    public Vetor2d menos(Vetor2d outro){
        int novoX = this.x - outro.x;
        int novoY = this.y - outro.y;

        return new Vetor2d(novoX, novoY);
    }

    public Vetor2d vezes(int k){
        int novoX = this.x * k;
        int novoY = this.y * k;

        return new Vetor2d(novoX, novoY);
    }

    public Vetor2d divididoPor(int k) throws Exception{
        if(k == 0){
            throw new Exception("Denominador igual a zero");
        }

        int novoX = this.x/k;
        int novoY = this.y/k;

        return new Vetor2d(novoX, novoY);
    }

    @Override
    public String toString(){
        String ret = "";
        ret += "(" + this.x + "," + this.y + ")";

        return ret;
    }

    @Override
    public boolean equals(Object obj){
        if(obj == this) return true;
        if(obj == null) return false;
        if(this.getClass() != obj.getClass()) return false;

        Vetor2d outro = (Vetor2d) obj;

        if(this.x != outro.x) return false;
        if(this.y != outro.y) return false;

        return true;
    }

    @Override
    public int hashCode(){
        int ret = 31;
        ret = ret * 31 + this.x;
        ret = ret * 31 + this.y;

        return ret;
    }
}