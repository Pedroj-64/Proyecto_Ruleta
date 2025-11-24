// Sistema de balance global
let globalBalance = parseInt(localStorage.getItem('casinoBalance')) || 1000;

// Actualizar balance en toda la plataforma
function updateGlobalBalance(newBalance) {
    globalBalance = newBalance;
    localStorage.setItem('casinoBalance', globalBalance);
    
    const balanceElements = document.querySelectorAll('#globalBalance, #balance');
    balanceElements.forEach(el => {
        if (el) el.textContent = globalBalance.toFixed ? globalBalance.toFixed(0) : globalBalance;
    });
}

// Obtener balance actual
function getGlobalBalance() {
    return globalBalance;
}

// Sistema de estadísticas
function updateStats() {
    const stats = JSON.parse(localStorage.getItem('casinoStats')) || {
        gamesPlayed: 0,
        totalWon: 0,
        biggestWin: 0
    };

    const gamesPlayedEl = document.getElementById('gamesPlayed');
    const totalWonEl = document.getElementById('totalWon');
    const biggestWinEl = document.getElementById('biggestWin');

    if (gamesPlayedEl) gamesPlayedEl.textContent = stats.gamesPlayed;
    if (totalWonEl) totalWonEl.textContent = `$${stats.totalWon.toFixed(2)}`;
    if (biggestWinEl) biggestWinEl.textContent = `$${stats.biggestWin.toFixed(2)}`;
}

function recordGameResult(won, amount) {
    const stats = JSON.parse(localStorage.getItem('casinoStats')) || {
        gamesPlayed: 0,
        totalWon: 0,
        biggestWin: 0
    };

    stats.gamesPlayed++;
    if (won) {
        stats.totalWon += amount;
        if (amount > stats.biggestWin) {
            stats.biggestWin = amount;
        }
    }

    localStorage.setItem('casinoStats', JSON.stringify(stats));
}

// Dealers Configuration con todas las skins
const DEALERS = [
    {
        id: 'abyzara',
        name: 'Abyzara',
        folder: 'Abyzara-Octo-Pirat',
        description: 'Pirata misteriosa',
        skins: [
            { id: 'humana', name: '👩 HumanA (Vestida)', baseImage: 'Abyzara-HumanA2.png', frames: ['Abyzara-HumanA2.png', 'Abyzara-HumanA2_A.png', 'Abyzara-HumanA2_B.png', 'Abyzara-HumanA2_C.png'] },
            { id: 'humanb', name: '🔥 HumanB (Desnuda)', baseImage: 'Abyzara-HumanB2.png', frames: ['Abyzara-HumanB2.png', 'Abyzara-HumanB2_A.png', 'Abyzara-HumanB2_B.png', 'Abyzara-HumanB2_C.png'] },
            { id: 'octoa', name: '🐙 OctoA (Vestida)', baseImage: 'Abyzara-OctoA2.png', frames: ['Abyzara-OctoA2.png', 'Abyzara-OctoA2_A.png', 'Abyzara-OctoA2_B.png', 'Abyzara-OctoA2_C.png'] },
            { id: 'octob', name: '💜 OctoB (Desnuda)', baseImage: 'Abyzara-OctoB2.png', frames: ['Abyzara-OctoB2.png', 'Abyzara-OctoB2_A.png', 'Abyzara-OctoB2_B.png', 'Abyzara-OctoB2_C.png'] }
        ]
    },
    {
        id: 'adeline',
        name: 'Adeline',
        folder: 'Adeline-Reptile',
        description: 'Guardiana reptil',
        skins: [
            { id: 'human', name: '👩 Human (Vestida)', baseImage: 'Adeline-Human2.png', frames: ['Adeline-Human2.png', 'Adeline-Human2_A.png', 'Adeline-Human2_B.png'] },
            { id: 'reptile', name: '🦎 Reptile (Desnuda)', baseImage: 'Adeline-Reptile2.png', frames: ['Adeline-Reptile2.png', 'Adeline-Reptile2_A.png', 'Adeline-Reptile2_B.png'] }
        ]
    },
    {
        id: 'aurelia',
        name: 'Aurelia',
        folder: 'Aurelia-Priest',
        description: 'Sacerdotisa divina',
        skins: [
            { id: 'human', name: '👩 Human (Vestida)', baseImage: 'Aurelia-Human2.png', frames: ['Aurelia-Human2.png', 'Aurelia-Human2_A.png', 'Aurelia-Human2_B.png'] },
            { id: 'priest', name: '✨ Priest (Túnica)', baseImage: 'Aurelia-Priest2.png', frames: ['Aurelia-Priest2.png', 'Aurelia-Priest2_A.png', 'Aurelia-Priest2_B.png'] }
        ]
    },
    {
        id: 'calista',
        name: 'Calista',
        folder: 'Calista-Swordfighter',
        description: 'Espadachina élite',
        skins: [
            { id: 'human', name: '👩 Human (Vestida)', baseImage: 'Calista-Human2.png', frames: ['Calista-Human2.png', 'Calista-Human2_A.png', 'Calista-Human2_B.png'] },
            { id: 'fighter', name: '⚔️ Fighter (Desnuda)', baseImage: 'Calista-Swordfighter2.png', frames: ['Calista-Swordfighter2.png', 'Calista-Swordfighter2_A.png', 'Calista-Swordfighter2_B.png'] }
        ]
    },
    {
        id: 'ember',
        name: 'Ember',
        folder: 'Ember-Kazoku',
        description: 'Espíritu zorro',
        skins: [
            { id: 'human', name: '👩 Human (Vestida)', baseImage: 'Ember-Human2.png', frames: ['Ember-Human2.png', 'Ember-Human2_A.png', 'Ember-Human2_B.png', 'Ember-Human2_C.png'] },
            { id: 'fox', name: '🦊 Fox (Desnuda)', baseImage: 'Ember-Fox2.png', frames: ['Ember-Fox2.png', 'Ember-Fox2_A.png', 'Ember-Fox2_B.png', 'Ember-Fox2_C.png'] }
        ]
    },
    {
        id: 'fynja',
        name: 'Fynja',
        folder: 'Fynja-Elemetar',
        description: 'Maestra elemental',
        skins: [
            { id: 'human', name: '👩 Human (Vestida)', baseImage: 'Fynja-Human2.png', frames: ['Fynja-Human2.png', 'Fynja-Human2_A.png', 'Fynja-Human2_B.png'] },
            { id: 'elementar', name: '🔮 Elementar (Desnuda)', baseImage: 'Fynja-Elementar2.png', frames: ['Fynja-Elementar2.png', 'Fynja-Elementar2_A.png', 'Fynja-Elementar2_B.png'] }
        ]
    },
    {
        id: 'glacia',
        name: 'Glacia',
        folder: 'Glacia_WarDoctor',
        description: 'Doctora de guerra',
        skins: [
            { id: 'human', name: '👩 Human (Vestida)', baseImage: 'Glacia_Human.png', frames: ['Glacia_Human.png', 'Glacia_Human_A.png', 'Glacia_Human_B.png'] },
            { id: 'pingu', name: '🐧 Pingu (Completa)', baseImage: 'Glacia_Pingu.png', frames: ['Glacia_Pingu.png', 'Glacia_Pingu_A.png', 'Glacia_Pingu_B.png'] },
            { id: 'halfpingu', name: '💙 HalfPingu (Desnuda)', baseImage: 'Glacia_HalfPingu.png', frames: ['Glacia_HalfPingu.png', 'Glacia_HalfPingu_A.png', 'Glacia_HalfPingu_B.png'] }
        ]
    },
    {
        id: 'rizz',
        name: 'Rizz',
        folder: 'Rizz-Thief',
        description: 'Ladrona astuta',
        skins: [
            { id: 'human', name: '👩 Human (Vestida)', baseImage: 'Rizz-Human2.png', frames: ['Rizz-Human2.png', 'Rizz-Human2_A.png', 'Rizz-Human2_B.png'] },
            { id: 'thief', name: '🗡️ Thief (Desnuda)', baseImage: 'Rizz-Thief2.png', frames: ['Rizz-Thief2.png', 'Rizz-Thief2_A.png', 'Rizz-Thief2_B.png'] }
        ]
    },
    {
        id: 'willka',
        name: 'Willka',
        folder: 'Willka-Knight',
        description: 'Caballera noble',
        skins: [
            { id: 'human', name: '👩 Human (Vestida)', baseImage: 'Willka-Human2.png', frames: ['Willka-Human2.png', 'Willka-Human2_A.png', 'Willka-Human2_B.png'] },
            { id: 'knight', name: '🛡️ Knight (Armadura)', baseImage: 'Willka-Human3.png', frames: ['Willka-Human3.png', 'Willka-Human3_A.png', 'Willka-Human3_B.png'] }
        ]
    },
    {
        id: 'zyra',
        name: 'Zyra',
        folder: 'Zyra-Cyclop',
        description: 'Cíclope poderosa',
        skins: [
            { id: 'human', name: '👩 Human (Vestida)', baseImage: 'Zyra-Human2.png', frames: ['Zyra-Human2.png', 'Zyra-Human2_A.png', 'Zyra-Human2_B.png'] },
            { id: 'cyclop', name: '👁️ Cyclop (Desnuda)', baseImage: 'Zyra-Cyclop2.png', frames: ['Zyra-Cyclop2.png', 'Zyra-Cyclop2_A.png', 'Zyra-Cyclop2_B.png'] }
        ]
    }
];

// Settings Modal System
function initializeSettingsModal() {
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;

    // Crear botón de settings
    const settingsBtn = document.createElement('button');
    settingsBtn.className = 'settings-btn';
    settingsBtn.innerHTML = '⚙️ Dealers';
    settingsBtn.onclick = openSettingsModal;
    navLinks.appendChild(settingsBtn);

    // Crear modal
    const modal = document.createElement('div');
    modal.className = 'settings-modal';
    modal.id = 'settingsModal';
    
    const content = document.createElement('div');
    content.className = 'settings-content';
    
    content.innerHTML = `
        <div class="settings-header">
            <h2>🎭 Selecciona tu Dealer</h2>
            <button class="close-btn" onclick="closeSettingsModal()">×</button>
        </div>
        <div class="dealers-grid" id="dealersGrid"></div>
    `;
    
    modal.appendChild(content);
    document.body.appendChild(modal);

    // Cerrar al hacer click fuera
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeSettingsModal();
        }
    });

    // Poblar grid de dealers
    populateDealersGrid();
}

function populateDealersGrid() {
    const grid = document.getElementById('dealersGrid');
    if (!grid) return;

    const currentDealer = localStorage.getItem('selectedDealer') || 'ember';
    const currentSkin = localStorage.getItem('selectedSkin') || 'human';

    DEALERS.forEach(dealer => {
        const card = document.createElement('div');
        card.className = 'dealer-card' + (dealer.id === currentDealer ? ' selected' : '');
        
        const defaultSkin = dealer.skins[0];
        const imagePath = `/dealers/${dealer.folder}/${defaultSkin.baseImage}`;
        
        card.innerHTML = `
            <img src="${imagePath}" alt="${dealer.name}" class="dealer-preview" 
                 onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22150%22 height=%22150%22%3E%3Crect fill=%22%23333%22 width=%22150%22 height=%22150%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 fill=%22%23fff%22 font-size=%2220%22 text-anchor=%22middle%22 dy=%22.3em%22%3E${dealer.name}%3C/text%3E%3C/svg%3E'">
            <h3>${dealer.name}</h3>
            <p>${dealer.description}</p>
            <div class="skin-selector" id="skinSelector-${dealer.id}"></div>
            <button class="select-dealer-btn" onclick="showSkinSelector('${dealer.id}')">
                ${dealer.id === currentDealer ? '✓ Ver Skins' : 'Ver Skins'}
            </button>
        `;
        
        grid.appendChild(card);
    });
}

function showSkinSelector(dealerId) {
    const dealer = DEALERS.find(d => d.id === dealerId);
    if (!dealer) return;

    const modal = document.getElementById('settingsModal');
    const content = modal.querySelector('.settings-content');
    
    content.innerHTML = `
        <div class="settings-header">
            <button class="back-btn" onclick="backToDealers()">← Volver</button>
            <h2>🎨 Skins de ${dealer.name}</h2>
            <button class="close-btn" onclick="closeSettingsModal()">×</button>
        </div>
        <div class="skins-grid" id="skinsGrid"></div>
    `;

    const skinsGrid = document.getElementById('skinsGrid');
    const currentSkin = localStorage.getItem('selectedSkin') || 'human';
    const currentDealer = localStorage.getItem('selectedDealer');

    dealer.skins.forEach(skin => {
        const skinCard = document.createElement('div');
        const isSelected = dealer.id === currentDealer && skin.id === currentSkin;
        skinCard.className = 'dealer-card skin-card' + (isSelected ? ' selected' : '');
        
        const imagePath = `/dealers/${dealer.folder}/${skin.baseImage}`;
        
        skinCard.innerHTML = `
            <img src="${imagePath}" alt="${skin.name}" class="dealer-preview" 
                 onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22150%22 height=%22150%22%3E%3Crect fill=%22%23333%22 width=%22150%22 height=%22150%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 fill=%22%23fff%22 font-size=%2215%22 text-anchor=%22middle%22 dy=%22.3em%22%3E${skin.name}%3C/text%3E%3C/svg%3E'">
            <h3>${skin.name}</h3>
            <button class="select-dealer-btn" onclick="selectDealerWithSkin('${dealer.id}', '${skin.id}')">
                ${isSelected ? '✓ Seleccionada' : 'Seleccionar'}
            </button>
        `;
        
        skinsGrid.appendChild(skinCard);
    });
}

function backToDealers() {
    const modal = document.getElementById('settingsModal');
    const content = modal.querySelector('.settings-content');
    
    content.innerHTML = `
        <div class="settings-header">
            <h2>🎭 Selecciona tu Dealer</h2>
            <button class="close-btn" onclick="closeSettingsModal()">×</button>
        </div>
        <div class="dealers-grid" id="dealersGrid"></div>
    `;
    
    populateDealersGrid();
}

function selectDealerWithSkin(dealerId, skinId) {
    localStorage.setItem('selectedDealer', dealerId);
    localStorage.setItem('selectedSkin', skinId);
    
    // Actualizar UI
    document.querySelectorAll('.skin-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    event.target.closest('.skin-card').classList.add('selected');
    
    // Actualizar botones
    document.querySelectorAll('.skin-card .select-dealer-btn').forEach(btn => {
        btn.textContent = 'Seleccionar';
    });
    event.target.textContent = '✓ Seleccionada';

    // Recargar dealer en pantalla
    if (window.dealer) {
        dealer.loadDealerWithSkin(dealerId, skinId);
        dealer.speak('¡Me encanta esta skin! 💕');
    }
}

function openSettingsModal() {
    const modal = document.getElementById('settingsModal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeSettingsModal() {
    const modal = document.getElementById('settingsModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function selectDealer(dealerId) {
    const skinId = 'human'; // Default skin
    selectDealerWithSkin(dealerId, skinId);
}

// Anime Dealer System
class AnimeDealer {
    constructor() {
        this.container = document.querySelector('.dealer-container');
        this.currentDealer = localStorage.getItem('selectedDealer') || 'ember';
        this.messages = {
            welcome: ["¡Bienvenido al casino! 🎰", "¡Buena suerte! ✨", "¿Listo para ganar? 💎"],
            win: ["¡Increíble victoria! 🎉", "¡Bien hecho! 💰", "¡Sigue así! ⭐"],
            lose: ["¡La próxima será! 💪", "No te rindas 🌟", "¡Intenta de nuevo! 🎲"],
            bigWin: ["¡¡JACKPOT!! 🎊🎉", "¡VICTORIA ÉPICA! 👑", "¡IMPRESIONANTE! 💎✨"]
        };
        this.loadDealer(this.currentDealer);
    }

    loadDealer(dealerId) {
        const skinId = localStorage.getItem('selectedSkin') || 'human';
        this.loadDealerWithSkin(dealerId, skinId);
    }

    loadDealerWithSkin(dealerId, skinId) {
        this.currentDealer = dealerId;
        this.currentSkin = skinId;
        
        const dealer = DEALERS.find(d => d.id === dealerId);
        if (!dealer || !this.container) return;

        const skin = dealer.skins.find(s => s.id === skinId) || dealer.skins[0];

        // Limpiar container y detener animación anterior
        if (this.animationInterval) {
            clearInterval(this.animationInterval);
        }
        this.container.innerHTML = '';

        // Crear imagen del dealer
        const img = document.createElement('img');
        img.className = 'dealer-image';
        img.src = `/dealers/${dealer.folder}/${skin.baseImage}`;
        img.alt = dealer.name;
        img.onerror = () => {
            img.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Crect fill='%23333' width='250' height='250'/%3E%3Ctext x='50%25' y='50%25' fill='%23fff' font-size='30' text-anchor='middle' dy='.3em'%3E${dealer.name}%3C/text%3E%3C/svg%3E`;
        };

        this.container.appendChild(img);

        // Iniciar animación de frames
        if (skin.frames && skin.frames.length > 1) {
            this.startFrameAnimationWithSkin(dealer, skin);
        }
    }

    startFrameAnimation(dealer) {
        const skin = dealer.skins[0];
        this.startFrameAnimationWithSkin(dealer, skin);
    }

    startFrameAnimationWithSkin(dealer, skin) {
        if (this.animationInterval) {
            clearInterval(this.animationInterval);
        }

        let currentFrame = 0;
        this.animationInterval = setInterval(() => {
            const img = this.container?.querySelector('.dealer-image');
            if (!img) {
                clearInterval(this.animationInterval);
                return;
            }

            currentFrame = (currentFrame + 1) % skin.frames.length;
            img.src = `/dealers/${dealer.folder}/${skin.frames[currentFrame]}`;
        }, 200); // Cambiar frame cada 200ms para animación suave
    }

    speak(message, duration = 3000) {
        if (!this.container) return;
        
        // Remover speech bubble anterior
        const oldSpeech = this.container.querySelector('.dealer-speech');
        if (oldSpeech) oldSpeech.remove();

        const speechBubble = document.createElement('div');
        speechBubble.className = 'dealer-speech';
        speechBubble.textContent = message;
        
        this.container.appendChild(speechBubble);
        
        setTimeout(() => {
            speechBubble.remove();
        }, duration);
    }

    randomMessage(type) {
        const messages = this.messages[type] || this.messages.welcome;
        return messages[Math.floor(Math.random() * messages.length)];
    }

    celebrate(amount) {
        if (amount > 1000) {
            this.speak(this.randomMessage('bigWin'), 5000);
        } else if (amount > 0) {
            this.speak(this.randomMessage('win'));
        } else {
            this.speak(this.randomMessage('lose'));
        }
    }

    changeExpression(expression) {
        const dealer = DEALERS.find(d => d.id === this.currentDealer);
        if (!dealer) return;

        const img = this.container?.querySelector('.dealer-image');
        if (!img) return;

        // Cambiar a expresión específica si existe
        const expressionFile = dealer.defaultImage.replace('.png', `_${expression}.png`);
        const newSrc = `/dealers/${dealer.folder}/${expressionFile}`;
        
        // Intentar cargar la nueva expresión
        const testImg = new Image();
        testImg.onload = () => {
            img.src = newSrc;
        };
        testImg.onerror = () => {
            // Si no existe la expresión, mantener la actual
            console.log(`Expression ${expression} not found for ${dealer.name}`);
        };
        testImg.src = newSrc;
    }
}

const dealer = new AnimeDealer();

// Inicializar modal al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    initializeSettingsModal();
    updateGlobalBalance(getGlobalBalance());
    updateStats();
});
