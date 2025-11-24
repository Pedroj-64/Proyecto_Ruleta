package co.edu.uniquindio.ruleta.ruleta.controller;

import co.edu.uniquindio.ruleta.ruleta.model.EstadoBlackjack;
import co.edu.uniquindio.ruleta.ruleta.service.BlackjackService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/blackjack")
@CrossOrigin(origins = "*")
public class BlackjackController {

    @Autowired
    private BlackjackService blackjackService;

    @PostMapping("/iniciar")
    public EstadoBlackjack iniciar(@RequestBody Map<String, Object> request) {
        String sessionId = (String) request.get("sessionId");
        double apuesta = ((Number) request.get("apuesta")).doubleValue();
        return blackjackService.iniciarPartida(sessionId, apuesta);
    }

    @PostMapping("/hit")
    public EstadoBlackjack hit(@RequestBody Map<String, Object> request) {
        String sessionId = (String) request.get("sessionId");
        double apuesta = ((Number) request.get("apuesta")).doubleValue();
        return blackjackService.hit(sessionId, apuesta);
    }

    @PostMapping("/stand")
    public EstadoBlackjack stand(@RequestBody Map<String, Object> request) {
        String sessionId = (String) request.get("sessionId");
        double apuesta = ((Number) request.get("apuesta")).doubleValue();
        return blackjackService.stand(sessionId, apuesta);
    }
}
