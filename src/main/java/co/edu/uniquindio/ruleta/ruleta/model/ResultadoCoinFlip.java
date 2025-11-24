package co.edu.uniquindio.ruleta.ruleta.model;

public class ResultadoCoinFlip {
    private String resultado; // "Cara" o "Cruz"
    private boolean gano;
    private double ganancia;
    private String mensaje;

    public ResultadoCoinFlip() {}

    public ResultadoCoinFlip(String resultado, boolean gano, double ganancia, String mensaje) {
        this.resultado = resultado;
        this.gano = gano;
        this.ganancia = ganancia;
        this.mensaje = mensaje;
    }

    public String getResultado() {
        return resultado;
    }

    public void setResultado(String resultado) {
        this.resultado = resultado;
    }

    public boolean isGano() {
        return gano;
    }

    public void setGano(boolean gano) {
        this.gano = gano;
    }

    public double getGanancia() {
        return ganancia;
    }

    public void setGanancia(double ganancia) {
        this.ganancia = ganancia;
    }

    public String getMensaje() {
        return mensaje;
    }

    public void setMensaje(String mensaje) {
        this.mensaje = mensaje;
    }
}
