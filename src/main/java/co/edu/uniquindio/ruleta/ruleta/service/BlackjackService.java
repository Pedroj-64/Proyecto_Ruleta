package co.edu.uniquindio.ruleta.ruleta.service;

import co.edu.uniquindio.ruleta.ruleta.model.Carta;
import co.edu.uniquindio.ruleta.ruleta.model.EstadoBlackjack;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class BlackjackService {

    private final SecureRandom random = new SecureRandom();
    private final Map<String, List<Carta>> mazos = new ConcurrentHashMap<>();
    private final Map<String, EstadoBlackjack> partidas = new ConcurrentHashMap<>();

    /**
     * Inicia una nueva partida de Blackjack
     */
    public EstadoBlackjack iniciarPartida(String sessionId, double apuesta) {
        // Crear y barajar mazo
        List<Carta> mazo = crearMazo();
        Collections.shuffle(mazo, random);
        mazos.put(sessionId, mazo);

        // Repartir cartas iniciales
        List<Carta> manoJugador = new ArrayList<>();
        List<Carta> manoDealer = new ArrayList<>();

        manoJugador.add(sacarCarta(sessionId));
        manoDealer.add(sacarCarta(sessionId));
        manoJugador.add(sacarCarta(sessionId));
        manoDealer.add(sacarCarta(sessionId));

        EstadoBlackjack estado = new EstadoBlackjack();
        estado.setManoJugador(manoJugador);
        estado.setManoDealer(manoDealer);
        estado.setPuntosJugador(calcularPuntos(manoJugador));
        estado.setPuntosDealer(calcularPuntos(manoDealer));
        estado.setDealerOculto(true);
        estado.setJuegoTerminado(false);

        // Verificar Blackjack natural
        if (estado.getPuntosJugador() == 21) {
            estado.setDealerOculto(false);
            estado.setJuegoTerminado(true);
            if (estado.getPuntosDealer() == 21) {
                estado.setResultado("Empate - Blackjack en ambos");
                estado.setGanancia(apuesta);
            } else {
                estado.setResultado("¡BLACKJACK! Ganaste");
                estado.setGanancia(apuesta * 2.5);
            }
        }

        partidas.put(sessionId, estado);
        return estado;
    }

    /**
     * El jugador pide otra carta (Hit)
     */
    public EstadoBlackjack hit(String sessionId, double apuesta) {
        EstadoBlackjack estado = partidas.get(sessionId);
        if (estado == null || estado.isJuegoTerminado()) {
            throw new IllegalStateException("No hay partida activa");
        }

        estado.getManoJugador().add(sacarCarta(sessionId));
        int puntos = calcularPuntos(estado.getManoJugador());
        estado.setPuntosJugador(puntos);

        if (puntos > 21) {
            estado.setJuegoTerminado(true);
            estado.setDealerOculto(false);
            estado.setResultado("Te pasaste. Dealer gana");
            estado.setGanancia(0);
        }

        return estado;
    }

    /**
     * El jugador se planta (Stand)
     */
    public EstadoBlackjack stand(String sessionId, double apuesta) {
        EstadoBlackjack estado = partidas.get(sessionId);
        if (estado == null || estado.isJuegoTerminado()) {
            throw new IllegalStateException("No hay partida activa");
        }

        estado.setDealerOculto(false);

        // El dealer saca cartas hasta tener 17 o más
        while (estado.getPuntosDealer() < 17) {
            estado.getManoDealer().add(sacarCarta(sessionId));
            estado.setPuntosDealer(calcularPuntos(estado.getManoDealer()));
        }

        // Determinar ganador
        int puntosJugador = estado.getPuntosJugador();
        int puntosDealer = estado.getPuntosDealer();

        estado.setJuegoTerminado(true);

        if (puntosDealer > 21) {
            estado.setResultado("Dealer se pasó. ¡Ganaste!");
            estado.setGanancia(apuesta * 2);
        } else if (puntosJugador > puntosDealer) {
            estado.setResultado("¡Ganaste!");
            estado.setGanancia(apuesta * 2);
        } else if (puntosJugador < puntosDealer) {
            estado.setResultado("Dealer gana");
            estado.setGanancia(0);
        } else {
            estado.setResultado("Empate");
            estado.setGanancia(apuesta);
        }

        return estado;
    }

    /**
     * Crear un mazo de 52 cartas
     */
    private List<Carta> crearMazo() {
        List<Carta> mazo = new ArrayList<>();
        String[] palos = {"Corazones", "Diamantes", "Tréboles", "Picas"};
        String[] valores = {"A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"};
        int[] valoresNumericos = {11, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 10, 10};

        for (String palo : palos) {
            for (int i = 0; i < valores.length; i++) {
                mazo.add(new Carta(palo, valores[i], valoresNumericos[i]));
            }
        }

        return mazo;
    }

    /**
     * Sacar una carta del mazo
     */
    private Carta sacarCarta(String sessionId) {
        List<Carta> mazo = mazos.get(sessionId);
        if (mazo == null || mazo.isEmpty()) {
            mazo = crearMazo();
            Collections.shuffle(mazo, random);
            mazos.put(sessionId, mazo);
        }
        return mazo.remove(0);
    }

    /**
     * Calcular puntos de una mano, ajustando Ases si es necesario
     */
    private int calcularPuntos(List<Carta> mano) {
        int puntos = 0;
        int ases = 0;

        for (Carta carta : mano) {
            puntos += carta.getValorNumerico();
            if (carta.getValor().equals("A")) {
                ases++;
            }
        }

        // Ajustar ases de 11 a 1 si es necesario
        while (puntos > 21 && ases > 0) {
            puntos -= 10;
            ases--;
        }

        return puntos;
    }

    /**
     * Limpiar partida
     */
    public void limpiarPartida(String sessionId) {
        partidas.remove(sessionId);
        mazos.remove(sessionId);
    }
}
