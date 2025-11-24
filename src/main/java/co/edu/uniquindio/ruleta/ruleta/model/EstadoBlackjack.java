package co.edu.uniquindio.ruleta.ruleta.model;

import java.util.List;

public class EstadoBlackjack {
    private List<Carta> manoJugador;
    private List<Carta> manoDealer;
    private int puntosJugador;
    private int puntosDealer;
    private boolean juegoTerminado;
    private String resultado;
    private double ganancia;
    private boolean dealerOculto; // Si la segunda carta del dealer está oculta

    public EstadoBlackjack() {}

    public List<Carta> getManoJugador() {
        return manoJugador;
    }

    public void setManoJugador(List<Carta> manoJugador) {
        this.manoJugador = manoJugador;
    }

    public List<Carta> getManoDealer() {
        return manoDealer;
    }

    public void setManoDealer(List<Carta> manoDealer) {
        this.manoDealer = manoDealer;
    }

    public int getPuntosJugador() {
        return puntosJugador;
    }

    public void setPuntosJugador(int puntosJugador) {
        this.puntosJugador = puntosJugador;
    }

    public int getPuntosDealer() {
        return puntosDealer;
    }

    public void setPuntosDealer(int puntosDealer) {
        this.puntosDealer = puntosDealer;
    }

    public boolean isJuegoTerminado() {
        return juegoTerminado;
    }

    public void setJuegoTerminado(boolean juegoTerminado) {
        this.juegoTerminado = juegoTerminado;
    }

    public String getResultado() {
        return resultado;
    }

    public void setResultado(String resultado) {
        this.resultado = resultado;
    }

    public double getGanancia() {
        return ganancia;
    }

    public void setGanancia(double ganancia) {
        this.ganancia = ganancia;
    }

    public boolean isDealerOculto() {
        return dealerOculto;
    }

    public void setDealerOculto(boolean dealerOculto) {
        this.dealerOculto = dealerOculto;
    }
}
