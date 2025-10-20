// ===================================
// script.js - Lógica de Navegación y JUEGO
// ===================================

// Diccionario de Temas y Palabras
const GAME_DICTIONARY = {
    "futbolistas": [
        "Wayne Rooney", 
        "Marcus Rashford",
        "Bukayo Saka", 
        "Harry Kane", 
        "Cole Palmer",
        "Steven Gerrard", 
        "Kieran Trippier", 
        "James Rodríguez", 
        "Luis Díaz", 
        "Dayro Moreno",
        "Juan Fernando Quintero",
        "Mario Yepes",
        "Daniel Muñoz",
        "Sandro Tonali",
        "Gianluigi Buffon", 
        "Paolo Maldini", 
        "Francesco Totti", 
        "David Raya", 
        "David Ospina", 
        "Wojciech Szczęsny", 
        "Zinedine Zidane", 
        "Ousmane Dembélé", 
        "Karim Benzema", 
        "Samuel Umtiti",
        "Antoine Griezmann", 
        "Manuel Neuer", 
        "Thomas Müller", 
        "David Beckham", 
        "Antonio Rüdiger", 
        "Jamal Musiala",
        "Franz Beckenbauer", 
        "Cristiano Ronaldo", 
        "Eusébio", 
        "Nuno Mendes",
        "Vitinha",
        "Luís Figo", 
        "Rúben Dias",
        "Bruno Fernandes", 
        "Ricardo Quaresma", 
        "Diogo Jota", 
        "Didier Drogba", 
        "Thierry Henry", 
        "Ronaldinho", 
        "Ronaldo Nazário", 
        "Roberto Carlos", 
        "Neymar Jr", 
        "Ángel Di María", 
        "Juan Román Riquelme", 
        "Lionel Messi", 
        "Franco Mastantuono", 
        "Alejandro Garnacho", 
        "Nicolás Otamendi", 
        "Cristian 'Cuti' Romero", 
        "Lisandro Martínez",
        "Emiliano 'Dibu' Martínez", 
        "Diego Maradona", 
        "Carlos Tévez", 
        "Paulo Dybala", 
        "Lautaro Martínez", 
        "Rodrigo De Paul", 
        "Leandro Paredes", 
        "Thibaut Courtois", 
        "Iker Casillas", 
        "Sergio Ramos", 
        "Carles Puyol", 
        "Xavi Hernández", 
        "Pedri", 
        "Andrés Iniesta", 
        "Sergio Busquets", 
        "David Villa",
        "Gerard Piqué", 
        "Pelé",
        "Alfredo Di Stéfano",
        "George Best",
        "Zlatan Ibrahimović",
        "Kaká",
        
        // 🚨 ACTUALIZACIONES DE FUTBOLISTAS 🚨
        // ELIMINADOS: Dennis Bergkamp, Ryan Giggs, Michael Owen
        // AÑADIDOS (Actualidad):
        "João Cancelo",
        "João Félix",
        "Erling Haaland",
        "Kylian Mbappé",
        "Jude Bellingham",
        "Vinícius Júnior",
        "Kevin De Bruyne",
        "Mohamed Salah",
        "Heung-min Son",
        "Robert Lewandowski",
        "Antony",
        "Cubarsi",
        "Kounde",
        "Nico Williams",
        "Van Dijk",
        "Valverde",
        "Declan Rice",
        "Gyokeres",
        "Donaruma"
        
    ],
};

// ====================================================================
// VARIABLES DE ESTADO GLOBAL DEL JUEGO
// ====================================================================
let gameSettings = {};
let playerRoles = [];
let currentPlayer = 1;
let usedWords = []; 
let currentSecretWord = ""; 

// ====================================================================
// FUNCIÓN PRINCIPAL DE NAVEGACIÓN (Se mantiene igual)
// ====================================================================

function cambiarPantalla(idNuevaPantalla, direccion = 'adelante') {
    const pantallas = document.querySelectorAll('.game-screen');
    let pantallaActual = document.querySelector('.active-screen');

    const botones = document.querySelectorAll('button');
    botones.forEach(btn => btn.disabled = true);

    // Ocultar la pantalla actual
    if (pantallaActual) {
        pantallaActual.classList.remove('active-screen');
        pantallaActual.style.transitionDuration = '0.3s';
        if (direccion === 'adelante') {
            pantallaActual.style.transform = 'translateX(-100%)';
        } else {
            pantallaActual.style.transform = 'translateX(100%)';
        }
    }

    // Mostrar la nueva pantalla
    const nuevaPantalla = document.getElementById(idNuevaPantalla);

    setTimeout(() => {
        if (nuevaPantalla) {
            nuevaPantalla.style.transitionDuration = '0.5s'; 
            
            if (direccion === 'adelante') {
                 nuevaPantalla.style.transform = 'translateX(100%)'; 
            } else {
                 nuevaPantalla.style.transform = 'translateX(-100%)'; 
            }

            setTimeout(() => {
                nuevaPantalla.classList.add('active-screen');
                nuevaPantalla.style.transform = 'translateX(0)';
                // Re-habilitar botones después de la transición
                setTimeout(() => {
                    botones.forEach(btn => btn.disabled = false);
                }, 500); 
            }, 50); 
        }
    }, 100); 
}

// ====================================================================
// LÓGICA DEL JUEGO (Se mantiene la lógica de reinicio y aleatoriedad)
// ====================================================================

function selectSecretWord(theme) {
    const allWords = GAME_DICTIONARY[theme];
    
    let availableWords = allWords.filter(word => !usedWords.includes(word));

    if (availableWords.length === 0) {
        usedWords = [];
        availableWords = allWords;
        alert("¡Alerta! Se han usado todas las palabras disponibles. El historial de palabras se ha reiniciado.");
    }

    const randomIndex = Math.floor(Math.random() * availableWords.length);
    const word = availableWords[randomIndex];
    
    usedWords.push(word);
    
    return word;
}


function startNewGame(settings, restart = false) {
    if (!restart) {
        gameSettings = settings; 
    }
    
    playerRoles = [];
    currentPlayer = 1;
    const { numPlayers, numImpostors, theme } = gameSettings;
    
    currentSecretWord = selectSecretWord(theme);

    const players = Array.from({ length: numPlayers }, (_, i) => i + 1);
    
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }
    
    shuffleArray(players);
    const impostors = players.slice(0, numImpostors);
    
    for (let i = 1; i <= numPlayers; i++) {
        const isImpostor = impostors.includes(i);
        playerRoles.push({
            id: i,
            role: isImpostor ? "IMPOSTOR" : currentSecretWord,
            isImpostor: isImpostor,
            seen: false, 
            isRevealed: false 
        });
    }

    updateGameScreen();
}

function updateGameScreen() {
    const roleDisplay = document.getElementById('player-role-display');
    const turnIndicator = document.getElementById('player-turn-indicator');
    const cardContent = document.querySelector('#screen-game-start .card-content');
    const cardCover = document.getElementById('card-cover');
    const btnAction = document.getElementById('btn-action-role');
    const btnNext = document.getElementById('btn-next-turn');
    
    const currentPlayerRole = playerRoles[currentPlayer - 1];
    
    // 1. INDICADOR DE TURNO
    turnIndicator.textContent = `TURNO JUGADOR ${currentPlayer}`;

    // 2. ESTADO DE LA CARTA
    roleDisplay.textContent = currentPlayerRole.role; 
    cardContent.classList.remove('is-impostor');
    if (currentPlayerRole.isImpostor) {
        cardContent.classList.add('is-impostor');
    }
    
    // 3. ESTADO DEL COVER AZUL (siempre tapado al inicio del turno)
    cardCover.classList.remove('hidden'); 

    // 4. ESTADO DE BOTONES
    btnNext.disabled = true; 
    btnAction.disabled = false;
    btnAction.textContent = "MOSTRAR";
    
    // El último jugador cambia el texto del botón
    if (currentPlayer === gameSettings.numPlayers) {
        btnNext.textContent = "TERMINAR RONDA";
    } else {
        btnNext.textContent = "SIGUIENTE TURNO";
    }

    // Si ya vio, deshabilitar MOSTRAR y habilitar OCULTAR/SIGUIENTE
    if (currentPlayerRole.seen) {
        btnAction.disabled = true; 
        btnAction.textContent = "VISTO"; 
        btnNext.disabled = false; 
    }
}

// ====================================================================
// LÓGICA DE INICIO Y MANEJO DE EVENTOS
// ====================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Referencias a botones y elementos
    const btnJugar = document.getElementById('btn-jugar');
    const btnSetupBackIcon = document.getElementById('btn-setup-back-icon');
    // const btnOpciones = document.getElementById('btn-opciones'); // ❌ ELIMINADO
    const btnOptionsBack = document.getElementById('btn-options-back');
    const btnIniciarJuego = document.getElementById('btn-iniciar-juego');
    const btnGameExit = document.getElementById('btn-game-exit'); 
    
    // Botones de la Partida
    const btnActionRole = document.getElementById('btn-action-role');
    const btnNextTurn = document.getElementById('btn-next-turn');
    const cardCover = document.getElementById('card-cover');
    
    // Botones de la Pantalla Final
    const btnRestartGame = document.getElementById('btn-restart-game');
    const btnBackToMenu = document.getElementById('btn-back-to-menu');


    const numPlayersInput = document.getElementById('num-players');
    const numImpostorsInput = document.getElementById('num-impostors');


    // ------------------------------------
    // LÓGICA DE NAVEGACIÓN
    // ------------------------------------
    
    // Botón JUGAR ahora va directo a la Configuración de Partida
    btnJugar.addEventListener('click', () => {
        cambiarPantalla('screen-setup', 'adelante');
    });

    btnSetupBackIcon.addEventListener('click', () => {
        cambiarPantalla('screen-home', 'atras');
    });
    
    // Este botón ya no es accesible desde el menú principal, solo para completar el flujo:
    btnOptionsBack.addEventListener('click', () => {
        cambiarPantalla('screen-home', 'atras');
    });
    
    // btnOpciones.addEventListener('click', () => { ... }); // ❌ ELIMINADO

    btnGameExit.addEventListener('click', () => {
        const confirmExit = confirm("¿Estás seguro de que quieres salir de la partida y volver al menú?");
        if (confirmExit) {
            cambiarPantalla('screen-home', 'atras');
        }
    });

    // ------------------------------------
    // LÓGICA DEL BOTÓN INICIAR JUEGO (ARRANQUE)
    // ------------------------------------
    btnIniciarJuego.addEventListener('click', () => {
        
        const numPlayers = parseInt(numPlayersInput.value);
        const numImpostors = parseInt(numImpostorsInput.value);
        const theme = document.getElementById('game-theme').value;
        
        if (numPlayers < 3 || numPlayers > 20 || isNaN(numPlayers) || numImpostors >= numPlayers || numImpostors < 1 || isNaN(numImpostors)) {
            alert("¡Error de configuración! Revisa Jugadores (3-20) e Impostores (Menos que jugadores).");
            return;
        }
        
        const settings = { numPlayers, numImpostors, theme };
        startNewGame(settings, false); 
        cambiarPantalla('screen-game-start', 'adelante');
    });

    // ------------------------------------
    // LÓGICA DE MOSTRAR / OCULTAR
    // ------------------------------------
    
    btnActionRole.addEventListener('click', () => {
        if (btnActionRole.textContent === "MOSTRAR") {
            // MODO MOSTRAR
            cardCover.classList.add('hidden');
            btnActionRole.textContent = "OCULTAR";
            btnActionRole.disabled = false;
            document.getElementById('btn-next-turn').disabled = true;

        } else if (btnActionRole.textContent === "OCULTAR") {
            // MODO OCULTAR
            
            playerRoles[currentPlayer - 1].seen = true;
            cardCover.classList.remove('hidden');
            
            btnActionRole.disabled = true; 
            btnActionRole.textContent = "VISTO";
            
            document.getElementById('btn-next-turn').disabled = false; 
        }
    });
    
    cardCover.addEventListener('click', () => {
        if (btnActionRole.textContent === "MOSTRAR" && !btnActionRole.disabled) {
            btnActionRole.click();
        }
    });


    // ------------------------------------
    // LÓGICA DE SIGUIENTE TURNO / TERMINAR RONDA
    // ------------------------------------
    
    btnNextTurn.addEventListener('click', () => {
        if (currentPlayer < gameSettings.numPlayers) {
            // Siguiente Jugador
            currentPlayer++;
            updateGameScreen();
        } else {
            // TERMINAR RONDA (Último jugador)
            document.getElementById('final-word-display').querySelector('.highlight-text').textContent = currentSecretWord;
            document.getElementById('summary-impostor-count').querySelector('.highlight-text').textContent = gameSettings.numImpostors;
            
            cambiarPantalla('screen-summary', 'adelante');
        }
    });

    // ------------------------------------
    // LÓGICA DE PANTALLA DE RESUMEN
    // ------------------------------------
    
    // VOLVER AL MENÚ
    btnBackToMenu.addEventListener('click', () => {
        usedWords = [];
        cambiarPantalla('screen-home', 'atras');
    });

    // VOLVER A JUGAR (con misma configuración y palabra no repetida)
    btnRestartGame.addEventListener('click', () => {
        startNewGame(gameSettings, true); 
        cambiarPantalla('screen-game-start', 'atras');
    });
});