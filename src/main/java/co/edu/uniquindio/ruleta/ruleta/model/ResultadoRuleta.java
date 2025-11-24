package co.edu.uniquindio.ruleta.ruleta.model;

public class ResultadoRuleta {
    private int numero;
    private String color;
    private double ganancia;
    private boolean gano;
    private String mensaje;

    public ResultadoRuleta() {}

    public ResultadoRuleta(int numero, String color, double ganancia, boolean gano, String mensaje) {
        this.numero = numero;
        this.color = color;
        this.ganancia = ganancia;
        this.gano = gano;
        this.mensaje = mensaje;
    }

    public int getNumero() {
        return numero;
    }

    public void setNumero(int numero) {
        this.numero = numero;
    }

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public double getGanancia() {
        return ganancia;
    }

    public void setGanancia(double ganancia) {
        this.ganancia = ganancia;
    }

    public boolean isGano() {
        return gano;
    }

    public void setGano(boolean gano) {
        this.gano = gano;
    }

    public String getMensaje() {
        return mensaje;
    }

    public void setMensaje(String mensaje) {
        this.mensaje = mensaje;
    }
}
