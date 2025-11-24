const API_URL = 'http://localhost:8080/api/ruleta';

let historial = [];
let girando = false;
let apuestasActivas = [];

// Orden de números en una ruleta europea real
const ordenRuleta = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];

// Elementos del DOM
const numeroGanadorElement = document.getElementById('numeroGanador');
const resultadoInfoElement = document.getElementById('resultadoInfo');
const montoInput = document.getElementById('montoInput');
const montoDisplay = document.getElementById('montoDisplay');
const historialNumerosElement = document.getElementById('historialNumeros');
const listaApuestasElement = document.getElementById('listaApuestas');
const contadorApuestasElement = document.getElementById('contadorApuestas');
const btnGirar = document.getElementById('btnGirar');
const bolitaElement = document.getElementById('bolita');

// Sonidos usando Howler.js
let sonidos = {
    spin: null,
    win: null,
    lose: null,
    chip: null,
    ball: null,
    ambient: null
};

// Inicializar sonidos
function inicializarSonidos() {
    try {
        // Sonido de giro de ruleta (usando frecuencias)
        sonidos.ambient = new Howl({
            src: ['data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBjeP1fHNfC0GJ3vK8dqTQwsVYbjq7KpXFApDnd/yuXMfBjaL0/DLgC8HKHzJ8dqWRAwVXbfp66xZFQpBm93yuXMgBjaL0fDLgjEHKH7K8dqXRQwUW7Xo66xbFgo/mdz...'],
            loop: true,
            volume: 0.3
        });

        sonidos.chip = new Howl({
            src: ['data:audio/wav;base64,UklGRjIAAABXQVZFZm10IBAAAAABAAEARB8AAIg+AAACABAAZGF0YQ4AAACAgICAgICAgICAgICA'],
            volume: 0.5
        });
    } catch (e) {
        console.log('Sonidos no disponibles');
    }
}

// Actualizar display del monto
montoInput.addEventListener('input', (e) => {
    montoDisplay.textContent = e.target.value;
});

// Agregar apuesta a la lista
function agregarApuesta(tipoApuesta) {
    if (girando) {
        mostrarMensaje('⏳ La ruleta está girando...', 'info');
        return;
    }

    const monto = parseFloat(montoInput.value);
    const balance = getGlobalBalance();
    
    if (monto > balance) {
        mostrarMensaje('❌ Balance insuficiente', 'perdida');
        return;
    }

    const apuesta = {
        tipo: tipoApuesta,
        numero: null,
        monto: monto,
        id: Date.now()
    };

    apuestasActivas.push(apuesta);
    updateGlobalBalance(balance - monto);
    
    if (sonidos.chip) sonidos.chip.play();
    actualizarListaApuestas();
    mostrarMensaje(`✅ Apuesta agregada: ${tipoApuesta} - $${monto}`, 'ganancia');
}

// Agregar apuesta a número específico
function agregarApuestaNumero() {
    if (girando) {
        mostrarMensaje('⏳ La ruleta está girando...', 'info');
        return;
    }

    const numeroInput = document.getElementById('numeroEspecifico');
    const numero = parseInt(numeroInput.value);
    const monto = parseFloat(montoInput.value);
    const balance = getGlobalBalance();

    if (isNaN(numero) || numero < 0 || numero > 36) {
        mostrarMensaje('❌ Ingresa un número válido (0-36)', 'perdida');
        return;
    }

    if (monto > balance) {
        mostrarMensaje('❌ Balance insuficiente', 'perdida');
        return;
    }

    const apuesta = {
        tipo: 'NUMERO',
        numero: numero,
        monto: monto,
        id: Date.now()
    };

    apuestasActivas.push(apuesta);
    updateGlobalBalance(balance - monto);
    
    if (sonidos.chip) sonidos.chip.play();
    actualizarListaApuestas();
    mostrarMensaje(`✅ Apuesta agregada: Número ${numero} - $${monto}`, 'ganancia');
    numeroInput.value = '';
}

// Actualizar lista de apuestas
function actualizarListaApuestas() {
    listaApuestasElement.innerHTML = '';
    contadorApuestasElement.textContent = `(${apuestasActivas.length})`;
    
    apuestasActivas.forEach((apuesta, index) => {
        const div = document.createElement('div');
        div.className = 'apuesta-item';
        
        const info = document.createElement('div');
        info.className = 'apuesta-info';
        
        const tipo = apuesta.tipo === 'NUMERO' ? `Número ${apuesta.numero}` : apuesta.tipo;
        info.innerHTML = `
            <div class="apuesta-tipo">${tipo}</div>
            <div class="apuesta-monto">$${apuesta.monto.toFixed(2)}</div>
        `;
        
        const btnEliminar = document.createElement('button');
        btnEliminar.className = 'btn-eliminar-apuesta';
        btnEliminar.textContent = '❌';
        btnEliminar.onclick = () => eliminarApuesta(apuesta.id);
        
        div.appendChild(info);
        div.appendChild(btnEliminar);
        listaApuestasElement.appendChild(div);
    });
    
    btnGirar.disabled = apuestasActivas.length === 0;
}

// Eliminar una apuesta
function eliminarApuesta(id) {
    const apuesta = apuestasActivas.find(a => a.id === id);
    if (apuesta) {
        const balance = getGlobalBalance();
        updateGlobalBalance(balance + apuesta.monto);
        apuestasActivas = apuestasActivas.filter(a => a.id !== id);
        actualizarListaApuestas();
    }
}

// Limpiar todas las apuestas
function limpiarApuestas() {
    if (girando) return;
    
    let balance = getGlobalBalance();
    apuestasActivas.forEach(apuesta => {
        balance += apuesta.monto;
    });
    
    apuestasActivas = [];
    updateGlobalBalance(balance);
    actualizarListaApuestas();
    mostrarMensaje('🗑️ Todas las apuestas eliminadas', 'info');
}

// Girar la ruleta con todas las apuestas activas
async function girarRuletaConApuestas() {
    if (girando || apuestasActivas.length === 0) return;
    
    girando = true;
    deshabilitarBotones(true);
    
    // Reproducir sonido ambiental
    if (sonidos.ambient) sonidos.ambient.play();

    try {
        // Girar la ruleta (solo necesitamos saber el número ganador)
        const response = await fetch(`${API_URL}/girar`);
        const resultado = await response.json();
        
        // Animar la ruleta con bolita
        await animarRuletaConBolita(resultado.numero);
        
        // Procesar todas las apuestas
        let gananciaTotal = 0;
        let gananciasIndividuales = [];
        
        for (const apuesta of apuestasActivas) {
            const responseApuesta = await fetch(`${API_URL}/apostar`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(apuesta)
            });
            
            const resultadoApuesta = await responseApuesta.json();
            
            if (resultadoApuesta.gano) {
                gananciaTotal += resultadoApuesta.ganancia;
                gananciasIndividuales.push({
                    tipo: apuesta.tipo === 'NUMERO' ? `Número ${apuesta.numero}` : apuesta.tipo,
                    ganancia: resultadoApuesta.ganancia
                });
            }
        }
        
        // Actualizar balance
        const balance = getGlobalBalance();
        updateGlobalBalance(balance + gananciaTotal);
        
        // Registrar resultado
        recordGameResult(gananciaTotal > 0, gananciaTotal);
        
        // Mostrar resultado
        mostrarResultadoMultiple(resultado, gananciaTotal, gananciasIndividuales);
        
        // Agregar al historial
        agregarAlHistorial(resultado);
        
        // Animaciones de ganancia
        if (gananciaTotal > 0) {
            crearAnimacionGanancia(gananciaTotal);
        }
        
        // Limpiar apuestas
        apuestasActivas = [];
        actualizarListaApuestas();

    } catch (error) {
        console.error('Error al procesar las apuestas:', error);
        mostrarMensaje('❌ Error al conectar con el servidor', 'perdida');
        
        // Devolver apuestas al balance
        let balance = getGlobalBalance();
        apuestasActivas.forEach(apuesta => {
            balance += apuesta.monto;
        });
        apuestasActivas = [];
        updateGlobalBalance(balance);
        actualizarListaApuestas();
    } finally {
        if (sonidos.ambient) sonidos.ambient.stop();
        girando = false;
        deshabilitarBotones(false);
    }
}

// Animar la ruleta con bolita
function animarRuletaConBolita(numeroFinal) {
    return new Promise((resolve) => {
        numeroGanadorElement.textContent = '?';
        
        const ruletaWheel = document.getElementById('ruletaWheel');
        
        // Calcular rotación final para que el número caiga en el indicador
        const indexNumero = ordenRuleta.indexOf(numeroFinal);
        const anguloSegmento = 360 / ordenRuleta.length;
        const anguloFinal = -(indexNumero * anguloSegmento); // Negativo porque gira en sentido contrario
        const rotacionTotal = 2520 + anguloFinal; // 7 vueltas completas + ajuste
        
        // Aplicar rotación
        ruletaWheel.style.transform = `rotate(${rotacionTotal}deg)`;
        
        // Iniciar animación de ruleta y bolita
        ruletaWheel.classList.add('girando');
        bolitaElement.classList.add('girando');
        
        setTimeout(() => {
            ruletaWheel.classList.remove('girando');
            bolitaElement.classList.remove('girando');
            
            numeroGanadorElement.textContent = numeroFinal;
            
            // Colorear el número ganador
            const color = obtenerColorNumero(numeroFinal);
            if (color === 'rojo') {
                numeroGanadorElement.style.color = '#ff4444';
            } else if (color === 'negro') {
                numeroGanadorElement.style.color = '#ffffff';
            } else {
                numeroGanadorElement.style.color = '#4caf50';
            }
            
            resolve();
        }, 6000);
    });
}

// Mostrar resultado de múltiples apuestas
function mostrarResultadoMultiple(resultado, gananciaTotal, gananciasIndividuales) {
    const emoji = gananciaTotal > 0 ? '🎉' : '😔';
    const clase = gananciaTotal > 0 ? 'ganancia' : 'perdida';
    
    let mensaje = `${emoji} <strong>Número: ${resultado.numero} (${resultado.color.toUpperCase()})</strong><br><br>`;
    
    if (gananciaTotal > 0) {
        mensaje += `<span class="${clase}" style="font-size: 1.5em;">¡GANASTE! +$${gananciaTotal.toFixed(2)}</span><br><br>`;
        mensaje += '<div style="font-size: 0.9em; margin-top: 10px;">Desglose:<br>';
        gananciasIndividuales.forEach(g => {
            mensaje += `💰 ${g.tipo}: +$${g.ganancia.toFixed(2)}<br>`;
        });
        mensaje += '</div>';
    } else {
        const totalApostado = apuestasActivas.reduce((sum, a) => sum + a.monto, 0);
        mensaje += `<span class="${clase}">Perdiste -$${totalApostado.toFixed(2)}</span>`;
    }
    
    resultadoInfoElement.innerHTML = mensaje;
}

// Crear animación de ganancia con monedas
function crearAnimacionGanancia(ganancia) {
    const container = document.getElementById('coinAnimationContainer');
    
    // Mostrar cantidad ganada en grande
    const moneyBurst = document.createElement('div');
    moneyBurst.className = 'money-burst';
    moneyBurst.textContent = `+$${ganancia.toFixed(2)}`;
    moneyBurst.style.left = '50%';
    moneyBurst.style.top = '50%';
    moneyBurst.style.transform = 'translate(-50%, -50%)';
    container.appendChild(moneyBurst);
    
    setTimeout(() => moneyBurst.remove(), 1500);
    
    // Crear monedas cayendo
    const numMonedas = Math.min(Math.floor(ganancia / 10) + 5, 30);
    
    for (let i = 0; i < numMonedas; i++) {
        setTimeout(() => {
            const coin = document.createElement('div');
            coin.className = 'coin';
            coin.textContent = '💰';
            coin.style.left = `${Math.random() * 100}%`;
            coin.style.top = '0';
            coin.style.animationDelay = `${Math.random() * 0.5}s`;
            
            container.appendChild(coin);
            
            setTimeout(() => coin.remove(), 2000);
        }, i * 50);
    }
}

// Mostrar mensaje temporal
function mostrarMensaje(mensaje, tipo) {
    resultadoInfoElement.innerHTML = `<span class="${tipo}">${mensaje}</span>`;
}



// Agregar al historial
function agregarAlHistorial(resultado) {
    historial.unshift(resultado);
    if (historial.length > 15) {
        historial.pop();
    }
    
    actualizarHistorialUI();
}

// Actualizar UI del historial
function actualizarHistorialUI() {
    historialNumerosElement.innerHTML = '';
    
    historial.forEach(resultado => {
        const div = document.createElement('div');
        div.className = 'historial-numero';
        div.textContent = resultado.numero;
        
        const color = obtenerColorNumero(resultado.numero);
        if (color === 'rojo') {
            div.style.background = '#c41e3a';
        } else if (color === 'negro') {
            div.style.background = '#000';
        } else {
            div.style.background = '#0f7e0f';
        }
        
        historialNumerosElement.appendChild(div);
    });
}

// Obtener color del número
function obtenerColorNumero(numero) {
    const rojos = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
    
    if (numero === 0) return 'verde';
    return rojos.includes(numero) ? 'rojo' : 'negro';
}

// Deshabilitar/habilitar botones
function deshabilitarBotones(disabled) {
    const botones = document.querySelectorAll('.btn-apuesta');
    botones.forEach(btn => btn.disabled = disabled);
    montoInput.disabled = disabled;
}

// Crear los números visuales de la ruleta con SVG
function crearNumerosRuleta() {
    const svg = document.getElementById('numerosRuletaSVG');
    if (!svg) return;
    
    const totalNumeros = ordenRuleta.length;
    const radio = 200; // Centro a 200,200
    const anchoSegmento = (360 / totalNumeros);
    
    ordenRuleta.forEach((numero, index) => {
        const angulo = (360 / totalNumeros) * index;
        const anguloRad1 = (angulo - anchoSegmento/2) * Math.PI / 180;
        const anguloRad2 = (angulo + anchoSegmento/2) * Math.PI / 180;
        
        // Crear segmento de pastel
        const x1 = 200 + Math.cos(anguloRad1) * 70;  // Radio interno
        const y1 = 200 + Math.sin(anguloRad1) * 70;
        const x2 = 200 + Math.cos(anguloRad1) * radio;  // Radio externo
        const y2 = 200 + Math.sin(anguloRad1) * radio;
        const x3 = 200 + Math.cos(anguloRad2) * radio;
        const y3 = 200 + Math.sin(anguloRad2) * radio;
        const x4 = 200 + Math.cos(anguloRad2) * 70;
        const y4 = 200 + Math.sin(anguloRad2) * 70;
        
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const d = `M ${x1},${y1} L ${x2},${y2} A ${radio},${radio} 0 0,1 ${x3},${y3} L ${x4},${y4} A 70,70 0 0,0 ${x1},${y1} Z`;
        path.setAttribute('d', d);
        
        const color = obtenerColorNumero(numero);
        if (color === 'rojo') {
            path.setAttribute('fill', '#c41e3a');
        } else if (color === 'negro') {
            path.setAttribute('fill', '#000000');
        } else {
            path.setAttribute('fill', '#0f7e0f');
        }
        
        path.setAttribute('stroke', '#ffd700');
        path.setAttribute('stroke-width', '1');
        
        svg.appendChild(path);
        
        // Agregar texto del número
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        const textAngulo = angulo * Math.PI / 180;
        const textX = 200 + Math.cos(textAngulo) * 135;
        const textY = 200 + Math.sin(textAngulo) * 135;
        
        text.setAttribute('x', textX);
        text.setAttribute('y', textY);
        text.setAttribute('fill', 'white');
        text.setAttribute('font-size', '16');
        text.setAttribute('font-weight', 'bold');
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'middle');
        text.setAttribute('transform', `rotate(${angulo}, ${textX}, ${textY})`);
        text.textContent = numero;
        
        svg.appendChild(text);
    });
}

// Cargar tabla de números al inicio
async function cargarTablaNumerosRuleta() {
    try {
        const response = await fetch(`${API_URL}/info`);
        const tabla = await response.json();
        
        const contenedor = document.getElementById('tablaNumerosRuleta');
        
        tabla.forEach(([numero, color]) => {
            const btn = document.createElement('button');
            btn.className = `numero-btn numero-${color}`;
            btn.textContent = numero;
            btn.onclick = () => {
                document.getElementById('numeroEspecifico').value = numero;
            };
            contenedor.appendChild(btn);
        });
    } catch (error) {
        console.error('Error al cargar la tabla de números:', error);
    }
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    inicializarSonidos();
    actualizarListaApuestas();
    cargarTablaNumerosRuleta();
    crearNumerosRuleta();
    
    // Mensaje del dealer
    if (window.casinoDealer) {
        window.casinoDealer.speak('¡Bienvenido a la ruleta! 🎡');
    }
});
