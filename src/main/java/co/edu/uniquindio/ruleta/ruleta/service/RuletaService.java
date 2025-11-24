package co.edu.uniquindio.ruleta.ruleta.service;

import co.edu.uniquindio.ruleta.ruleta.model.Apuesta;
import co.edu.uniquindio.ruleta.ruleta.model.ResultadoRuleta;
import co.edu.uniquindio.ruleta.ruleta.model.TipoApuesta;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

@Service
public class RuletaService {

    private final SecureRandom random = new SecureRandom();

    // Números rojos en una ruleta europea estándar
    private static final Set<Integer> NUMEROS_ROJOS = new HashSet<>(Arrays.asList(
            1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36
    ));

    // Números negros (los demás excepto el 0)
    private static final Set<Integer> NUMEROS_NEGROS = new HashSet<>(Arrays.asList(
            2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35
    ));

    /**
     * Gira la ruleta y devuelve un número aleatorio entre 0 y 36
     * Ruleta europea con un solo 0 (ventaja de la casa: 2.7%)
     */
    public int girarRuleta() {
        return random.nextInt(37); // 0 a 36
    }

    /**
     * Determina el color del número
     */
    public String obtenerColor(int numero) {
        if (numero == 0) {
            return "verde";
        } else if (NUMEROS_ROJOS.contains(numero)) {
            return "rojo";
        } else {
            return "negro";
        }
    }

    /**
     * Procesa una apuesta y devuelve el resultado
     */
    public ResultadoRuleta procesarApuesta(Apuesta apuesta) {
        int numeroGanador = girarRuleta();
        String color = obtenerColor(numeroGanador);
        
        boolean gano = verificarApuesta(apuesta, numeroGanador);
        double ganancia = 0;

        if (gano) {
            ganancia = calcularGanancia(apuesta);
        }

        String mensaje = gano ? 
                "¡Felicidades! Ganaste $" + String.format("%.2f", ganancia) :
                "Perdiste. Mejor suerte la próxima vez.";

        return new ResultadoRuleta(numeroGanador, color, ganancia, gano, mensaje);
    }

    /**
     * Verifica si una apuesta ganó según el número que salió
     */
    private boolean verificarApuesta(Apuesta apuesta, int numero) {
        switch (apuesta.getTipo()) {
            case NUMERO:
                return apuesta.getNumero() != null && apuesta.getNumero() == numero;
            
            case ROJO:
                return NUMEROS_ROJOS.contains(numero);
            
            case NEGRO:
                return NUMEROS_NEGROS.contains(numero);
            
            case PAR:
                return numero != 0 && numero % 2 == 0;
            
            case IMPAR:
                return numero != 0 && numero % 2 != 0;
            
            case BAJO:
                return numero >= 1 && numero <= 18;
            
            case ALTO:
                return numero >= 19 && numero <= 36;
            
            case DOCENA1:
                return numero >= 1 && numero <= 12;
            
            case DOCENA2:
                return numero >= 13 && numero <= 24;
            
            case DOCENA3:
                return numero >= 25 && numero <= 36;
            
            case COLUMNA1:
                return numero >= 1 && numero <= 36 && (numero - 1) % 3 == 0;
            
            case COLUMNA2:
                return numero >= 1 && numero <= 36 && (numero - 2) % 3 == 0;
            
            case COLUMNA3:
                return numero >= 1 && numero <= 36 && numero % 3 == 0;
            
            default:
                return false;
        }
    }

    /**
     * Calcula la ganancia según el tipo de apuesta y el monto
     * Pagos de ruleta europea estándar
     */
    private double calcularGanancia(Apuesta apuesta) {
        double monto = apuesta.getMonto();
        
        switch (apuesta.getTipo()) {
            case NUMERO:
                return monto * 35; // Pago 35:1
            
            case ROJO:
            case NEGRO:
            case PAR:
            case IMPAR:
            case BAJO:
            case ALTO:
                return monto * 2; // Pago 1:1
            
            case DOCENA1:
            case DOCENA2:
            case DOCENA3:
            case COLUMNA1:
            case COLUMNA2:
            case COLUMNA3:
                return monto * 3; // Pago 2:1
            
            default:
                return 0;
        }
    }

    /**
     * Obtiene información de todos los números de la ruleta
     */
    public String[][] obtenerTablaRuleta() {
        String[][] tabla = new String[37][2];
        for (int i = 0; i <= 36; i++) {
            tabla[i][0] = String.valueOf(i);
            tabla[i][1] = obtenerColor(i);
        }
        return tabla;
    }
}
