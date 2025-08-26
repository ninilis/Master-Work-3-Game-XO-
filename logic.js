//Переменные для хранения состояния игры
let players = ['x', 'o'];
let activePlayer = 0; //индекс в массиве players (0 или 1)
let playBoard = [];

//Какой игрок сейчас ходит
function updatePlayerTurn() {
    const turnElement = document.getElementById('player-turn');
    if (turnElement) {
        // Добавляем класс для анимации
        turnElement.classList.add('changing');

        // Обновляем текст
        turnElement.textContent = `Ходит: игрок ${activePlayer + 1} (${players[activePlayer].toUpperCase()})`;

        // Убираем класс после анимации
        setTimeout(() => {
            turnElement.classList.remove('changing');
        }, 300);
    }
}

function startGame() {
    playBoard = [
        ['','',''],
        ['','',''],
        ['','',''],
    ];
    activePlayer = 0;
    renderBoard(playBoard);
    updatePlayerTurn();
}

function click(row, col) {
    if (playBoard[row][col] === '') {
        playBoard[row][col] = players[activePlayer]; // здесь будет проверка победы и смена игрока
        renderBoard(playBoard);

        // Проверяем победу
        if (checkWinner(row, col)) {
            showWinner(activePlayer);
            return;
        }
        // Проверяем ничью
        if (checkDraw()) {
            showWinner(-1); // -1 означает ничью
            return;
        }
        activePlayer = (activePlayer + 1) % 2;  // Если не победил - передаем ход следующему игроку
        // (activePlayer + 1) % 2 Переключает игрока между 0 и 1
        // Если activePlayer = 0 → (0+1)%2 = 1
        // если activePlayer = 1 → (1+1)%2 = 0
        updatePlayerTurn();
    }
}

function checkWinner(row, col) {
    //Проверка по строке, столбцу, главной диагонали, побочной диагонали

    // Проверка строки
    let winInRow = true;
    for (let i = 0; i < 3; i++) {
        if (playBoard[row][i] !== players[activePlayer]) {
            winInRow = false;
            break;
        }
    }
    if (winInRow) return true;

    // Проверка столбца
    let winInCol = true;
    for (let i = 0; i < 3; i++) {
        if (playBoard[i][col] !== players[activePlayer]) {
            winInCol = false;
            break;
        }
    }
    if (winInCol) return true;

    // Проверка главной диагонали
    if (row === col) {
        let winInMainDiagonal = true;
        for (let i = 0; i < 3; i++) {
            if (playBoard[i][i] !== players[activePlayer]) {
                winInMainDiagonal = false;
                break;
            }
        }
        if (winInMainDiagonal) return true;
    }

    // Проверка побочной диагонали
    if (row + col === 2) {
        let winInSecondaryDiagonal = true;
        for (let i = 0; i < 3; i++) {
            if (playBoard[i][2 - i] !== players[activePlayer]) {
                winInSecondaryDiagonal = false;
                break;
            }
        }
        if (winInSecondaryDiagonal) return true;
    }

    return false; // Если ни одна проверка не прошла — победителя нет
}

// Ничья наступает, когда все ячейки заполнены, но нет победителя.
function checkDraw() {
    for (let i=0; i<3; i++) { // Перебираем строки
        for (let j=0; j<3; j++) { // Перебираем столбцы в каждой строке
            if(playBoard[i][j] === '') { // Проверяем ячейку [строка, столбец]
                return false; // Есть пустая ячейка — ничья невозможна
            }
        }
    }
    return true; // Все ячейки заполнены — ничья
}