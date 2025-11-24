package co.edu.uniquindio.ruleta.ruleta.controller;

import co.edu.uniquindio.ruleta.ruleta.model.Apuesta;
import co.edu.uniquindio.ruleta.ruleta.model.ResultadoRuleta;
import co.edu.uniquindio.ruleta.ruleta.service.RuletaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ruleta")
@CrossOrigin(origins = "*")
public class RuletaController {

    @Autowired
    private RuletaService ruletaService;

    /**
     * Gira la ruleta sin apuesta (solo para ver el número)
     */
    @GetMapping("/girar")
    public ResultadoRuleta girar() {
        int numero = ruletaService.girarRuleta();
        String color = ruletaService.obtenerColor(numero);
        return new ResultadoRuleta(numero, color, 0, false, "Número: " + numero);
    }

    /**
     * Procesa una apuesta y devuelve el resultado
     */
    @PostMapping("/apostar")
    public ResultadoRuleta apostar(@RequestBody Apuesta apuesta) {
        return ruletaService.procesarApuesta(apuesta);
    }

    /**
     * Obtiene la información de todos los números de la ruleta
     */
    @GetMapping("/info")
    public String[][] obtenerInfo() {
        return ruletaService.obtenerTablaRuleta();
    }
}
