    public class Fracao{
        int a;
        int b;

        public Fracao(int numerador, int denominador) throws Exception{
            if(denominador == 0){
                throw new Exception("Denominador igual a zero");
            }
            this.a = numerador;
            this.b = denominador;
        }

        public Fracao mais(Fracao outra){
            int novoNumerador = (this.a * outro.b) + (outro.a * this.b);
            int novoDenominador = (this.b * outro.b);

            return new Fracao(novoNumerador, novoDenominador); 
        }

        public Fracao menos(Fracao outro){
            int novoNumerador = (this.a * outro.b) - (outro.a * this.b);
            int novoDenominador = this.b * outro.b;

            return new Fracao(novoNumerador, novoDenominador); 
        }

        public Fracao vezes(Fracao outro)
    }