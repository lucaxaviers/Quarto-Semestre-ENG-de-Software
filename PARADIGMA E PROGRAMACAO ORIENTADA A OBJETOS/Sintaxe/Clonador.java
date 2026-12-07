import java.lang.reflect.*;

/**
 * Classe utilitária Clonador para cópias defensivas em classes genéricas.
 * Em provas, quando o enunciado diz "Considere implementada a classe Clonador",
 * você apenas a instancia e usa:
 *     Clonador<X> clonador = new Clonador<X>();
 *     X copia = clonador.clone(objetoOriginal);
 */
public class Clonador<X> {

    public X clone(X x) {
        if (x == null) {
            return null;
        }

        Class<?> classe = x.getClass();
        Class<?>[] tpsParmsForms = null;
        Method metodo = null;

        try {
            metodo = classe.getMethod("clone", tpsParmsForms);
        } catch (NoSuchMethodException erro) {
            // Caso a classe não implemente clone público, devolve o próprio objeto
            return x;
        }

        Object[] parmsReais = null;
        X ret = null;

        try {
            ret = (X) metodo.invoke(x, parmsReais);
        } catch (InvocationTargetException | IllegalAccessException erro) {
            return x;
        }

        return ret;
    }
}

