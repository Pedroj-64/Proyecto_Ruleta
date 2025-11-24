package co.edu.uniquindio.ruleta.ruleta.model;

public class Carta {
    private String palo;  // Corazones, Diamantes, Tréboles, Picas
    private String valor; // A, 2-10, J, Q, K
    private int valorNumerico;

    public Carta() {}

    public Carta(String palo, String valor, int valorNumerico) {
        this.palo = palo;
        this.valor = valor;
        this.valorNumerico = valorNumerico;
    }

    public String getPalo() {
        return palo;
    }

    public void setPalo(String palo) {
        this.palo = palo;
    }

    public String getValor() {
        return valor;
    }

    public void setValor(String valor) {
        this.valor = valor;
    }

    public int getValorNumerico() {
        return valorNumerico;
    }

    public void setValorNumerico(int valorNumerico) {
        this.valorNumerico = valorNumerico;
    }

    public String getRepresentacion() {
        String simboloPalo = "";
        switch (palo) {
            case "Corazones": simboloPalo = "♥"; break;
            case "Diamantes": simboloPalo = "♦"; break;
            case "Tréboles": simboloPalo = "♣"; break;
            case "Picas": simboloPalo = "♠"; break;
        }
        return valor + simboloPalo;
    }
}
