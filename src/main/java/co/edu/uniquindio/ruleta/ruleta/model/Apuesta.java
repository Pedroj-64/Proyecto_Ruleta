package co.edu.uniquindio.ruleta.ruleta.model;

public class Apuesta {
    private TipoApuesta tipo;
    private Integer numero; // Solo para tipo NUMERO
    private double monto;

    public Apuesta() {}

    public Apuesta(TipoApuesta tipo, Integer numero, double monto) {
        this.tipo = tipo;
        this.numero = numero;
        this.monto = monto;
    }

    public TipoApuesta getTipo() {
        return tipo;
    }

    public void setTipo(TipoApuesta tipo) {
        this.tipo = tipo;
    }

    public Integer getNumero() {
        return numero;
    }

    public void setNumero(Integer numero) {
        this.numero = numero;
    }

    public double getMonto() {
        return monto;
    }

    public void setMonto(double monto) {
        this.monto = monto;
    }
}
