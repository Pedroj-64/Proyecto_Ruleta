package co.edu.uniquindio.ruleta.ruleta.controller;

import co.edu.uniquindio.ruleta.ruleta.model.ResultadoCoinFlip;
import co.edu.uniquindio.ruleta.ruleta.service.CoinFlipService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/coinflip")
@CrossOrigin(origins = "*")
public class CoinFlipController {

    @Autowired
    private CoinFlipService coinFlipService;

    @PostMapping("/lanzar")
    public ResultadoCoinFlip lanzar(@RequestBody Map<String, Object> request) {
        String eleccion = (String) request.get("eleccion");
        double apuesta = ((Number) request.get("apuesta")).doubleValue();
        return coinFlipService.lanzarMoneda(eleccion, apuesta);
    }
}
