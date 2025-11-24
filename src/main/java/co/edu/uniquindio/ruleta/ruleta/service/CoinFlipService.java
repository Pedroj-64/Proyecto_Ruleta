package co.edu.uniquindio.ruleta.ruleta.service;

import co.edu.uniquindio.ruleta.ruleta.model.ResultadoCoinFlip;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;

@Service
public class CoinFlipService {

    private final SecureRandom random = new SecureRandom();

    /**
     * Lanza la moneda y determina el resultado
     */
    public ResultadoCoinFlip lanzarMoneda(String eleccion, double apuesta) {
        // Lanzar moneda (50/50)
        String resultado = random.nextBoolean() ? "Cara" : "Cruz";
        
        boolean gano = resultado.equalsIgnoreCase(eleccion);
        double ganancia = gano ? apuesta * 2 : 0;
        
        String mensaje = gano ? 
                "¡Ganaste! Cayó " + resultado :
                "Perdiste. Cayó " + resultado;

        return new ResultadoCoinFlip(resultado, gano, ganancia, mensaje);
    }
}
