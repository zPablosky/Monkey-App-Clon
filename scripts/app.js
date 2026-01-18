// ... (Tus selecciones de DOM se mantienen igual)
const $container_Home = document.querySelector('.container_Home');
const $container_Category = document.querySelector('.container_Category');
const $container_Game = document.querySelector('.container_Game');
const $buttonStartGame = document.querySelector('.buttonStartGame');
const $navbarReturnHome = document.querySelector('.navbarReturnHome');
const $exit_game = document.querySelector('.exit_game');
const $title_Game = document.querySelector('.title_Game');
const $time_Game = document.querySelector('.time_Game');
const $container_Text = document.querySelector('.container_Text');
const $word_Correct = document.querySelector('.word_Correct');
const $word_Incorrect = document.querySelector('.word_Incorrect');
const $wordPorcentaje = document.querySelector('.wordPorcentaje');

import {activeStylesModals} from '/scripts/optionsModals.js'
import {activeStartButton} from '/scripts/optionsModals.js'
import {activeGameModal} from '/scripts/optionsModals.js'
import {renderCardContainer} from '/scripts/category.js'


let indexCurrentLetter = 0;
let countWordsIncorrect = 0;
let agreeLengthLetter = 0;
let agreeLetter = [];
let tiempo_restante = 0;
let interval = null;
let gameStarted = false; // Nueva bandera para controlar el estado

// 1. FUNCIÓN DE RESET (Vital para que no se mezclen las categorías)
function resetGame() {
    clearInterval(interval);
    interval = null;
    indexCurrentLetter = 0;
    countWordsIncorrect = 0;
    $container_Text.innerHTML = '';
    $word_Correct.textContent = '0';
    $word_Incorrect.textContent = '0';
    $wordPorcentaje.textContent = '0';
    gameStarted = false;
}

async function activeApi() {
    const api = await fetch('/api/api.json');
    const apiJson = await api.json();
    return apiJson.categorias_monkey_test;
}

async function renderCardsCategoryApi() {
    const dataApi = await activeApi();
    renderCardContainer('.containerCardsCategory', dataApi);
    cardAgreeAddListener(dataApi);
}

function cardAgreeAddListener(data) {
    const $cardSelectCategory = document.querySelectorAll('.card_Category');
    
    $cardSelectCategory.forEach((card, i) => {
        card.addEventListener('click', () => {
            resetGame(); // Limpiamos todo antes de empezar
            
            $title_Game.textContent = data[i].titulo;
            $time_Game.textContent = data[i].segundos_estimados;
            tiempo_restante = parseInt(data[i].segundos_estimados);

            createLettersOfContainer(i, data);
            activeGameModal($container_Home, $container_Category, $container_Game);
        });
    });
}

function createLettersOfContainer(i, data) {
    const text = data[i].texto;
    agreeLetter = text.split(''); // Convertimos el string en array
    agreeLengthLetter = agreeLetter.length;

    for (const char of agreeLetter) {
        const createWord = document.createElement('span');
        createWord.className = 'letter';
        createWord.textContent = char;
        $container_Text.appendChild(createWord);
    }
}

// 2. LÓGICA DE TECLADO MEJORADA (Con Backspace)
window.addEventListener('keydown', (event) => {
    // Solo actuar si el contenedor de juego es visible
    if ($container_Game.classList.contains('hidden')) return; 
    if (tiempo_restante <= 0 && gameStarted) return;

    const tecla = event.key;
    const letters = document.querySelectorAll('.letter');

    // Iniciar cronómetro en la primera tecla presionada
    if (!gameStarted && tecla.length === 1) {
        startTimer();
        gameStarted = true;
    }

    // Lógica para Borrar (Backspace)
    if (tecla === 'Backspace' && indexCurrentLetter > 0) {
        indexCurrentLetter--;
        const letterToReset = letters[indexCurrentLetter];
        
        // Si borramos una que era incorrecta, restamos al contador
        if (letterToReset.classList.contains('letter_Incorrect')) {
            countWordsIncorrect = Math.max(0, countWordsIncorrect - 1);
        }

        letterToReset.classList.remove('letter_Correct', 'letter_Incorrect');
        updateStatistics();
        return;
    }

    // Lógica para escribir letras normales
    if (tecla.length === 1 && indexCurrentLetter < agreeLengthLetter) {
        const letraCorrecta = agreeLetter[indexCurrentLetter];
        
        if (tecla === letraCorrecta) {
            letters[indexCurrentLetter].classList.add('letter_Correct');
        } else {
            letters[indexCurrentLetter].classList.add('letter_Incorrect');
            countWordsIncorrect++;
        }
        
        indexCurrentLetter++;
        updateStatistics();
    }
});

function startTimer() {
    if (interval) clearInterval(interval);
    
    interval = setInterval(() => {
        tiempo_restante--;
        $time_Game.textContent = tiempo_restante;

        if (tiempo_restante <= 0) {
            clearInterval(interval);
            // Aquí podrías disparar el modal de resultados finales
        }
    }, 1000);
}

function updateStatistics() {
    $word_Correct.textContent = indexCurrentLetter;
    $word_Incorrect.textContent = countWordsIncorrect;

    let porcentaje = (indexCurrentLetter / agreeLengthLetter) * 100;
    $wordPorcentaje.textContent = Math.round(porcentaje) || 0;
}

// BOTONES DE NAVEGACIÓN

activeStylesModals($container_Home, $container_Category, $container_Game)

$buttonStartGame.addEventListener('click', () => {
    activeStartButton($container_Home, $container_Category, $container_Game)
 })
 
$exit_game.addEventListener('click', () => {
    resetGame();
    activeStylesModals($container_Home, $container_Category, $container_Game);
});

$navbarReturnHome.addEventListener('click', () => {
    resetGame();
    activeStylesModals($container_Home, $container_Category, $container_Game);
});


renderCardsCategoryApi();
