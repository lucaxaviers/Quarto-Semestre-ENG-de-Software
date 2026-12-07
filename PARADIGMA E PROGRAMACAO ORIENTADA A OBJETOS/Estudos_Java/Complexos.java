public class Complexos {
    private int a;
    private int b;

    public Complexos(int a, int b) {
        this.a = a;
        this.b = b;
    }

    public Complexos mais(Complexos outro) {
        int novoComplexoA = this.a + outro.a;
        int novoComplexoB = this.b + outro.b;
        return new Complexos(novoComplexoA, novoComplexoB);
    }

    public Complexos menos(Complexos outro) {
        int novoComplexoA = this.a - outro.a;
        int novoComplexoB = this.b - outro.b;
        return new Complexos(novoComplexoA, novoComplexoB);
    }

    public Complexos vezes(Complexos outro) {
        int novoComplexoA = (this.a * outro.a) - (this.b * outro.b);
        int novoComplexoB = (this.a * outro.b) + (outro.a * this.b);
        return new Complexos(novoComplexoA, novoComplexoB);
    }

    public Complexos divididoPor(Complexos outro) throws Exception {
        int divisor = (outro.a * outro.a) + (outro.b * outro.b);
        if (divisor == 0) {
            throw new Exception("Denominador igual a 0");
        }
        int novoComplexoA = ((this.a * outro.a) + (this.b * outro.b)) / divisor;
        int novoComplexoB = ((outro.a * this.b) - (this.a * outro.b)) / divisor;
        return new Complexos(novoComplexoA, novoComplexoB);
    }

    @Override
    public String toString() {
        if (b >= 0) {
            return a + "+" + b + "i";
        } else {
            return a + "" + b + "i";
        }
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null) return false;
        if (this.getClass() != obj.getClass()) return false;
        Complexos outro = (Complexos) obj;
        return this.a == outro.a && this.b == outro.b;
    }

    @Override
    public int hashCode() {
        int ret = 31;
        ret = ret * 31 + a;
        ret = ret * 31 + b;
        return ret;
    }
}