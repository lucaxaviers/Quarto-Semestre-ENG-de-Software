package Exercicios.Facil;

public class Main {
    public static void main(String[] args) {
        // 1. Criando um novo objeto com o construtor normal (x = 3, y = 5)
        Ponto2D p1 = new Ponto2D(3, 5);

        // 2. Imprimindo (chama automaticamente o toString)
        System.out.println("Ponto 1: " + p1);

        // 3. Modificando as coordenadas via método de negócio
        p1.deslocar(2, -1);
        System.out.println("Ponto 1 apos deslocar: " + p1);

        // 4. Criando uma cópia usando o método clone()
        // (exige cast (Ponto2D) porque clone() retorna Object)
        Ponto2D p2 = (Ponto2D) p1.clone();
        System.out.println("Ponto 2 (clone de p1): " + p2);

        // 5. Testando igualdade com equals
        System.out.println("p1 eh igual a p2? " + p1.equals(p2));
    }
}