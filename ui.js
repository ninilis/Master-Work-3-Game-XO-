window.addEventListener('load', startGame);

let boardEl = document.getElementById('board');
let modalEl = document.getElementById('modal');
let resetButtons = document.getElementsByClassName('reset');

for (let btn of resetButtons) {
    btn.addEventListener('click', function () {
        if (!modalEl.classList.contains('hidden')) {
            modalEl.classList.add('hidden');
        }
        startGame();
    });
}

boardEl.addEventListener('click', function (event) {
    let targetClasses = event.target.classList;
    let targetData = event.target.dataset;
    if (targetClasses.contains('field') && !targetClasses.contains('busy')) {
        click(Number(targetData.row), Number(targetData.col));
    }
});

// Обновила функцию, чтобы она различала победу и ничью
function showWinner(winner) {
    let header = modalEl.getElementsByTagName('h2')[0];
    if (winner === -1) {
        header.textContent = `🤝 Ничья! 🤝`;
    } else {
        header.textContent = `🍾 Победил игрок №${winner + 1}! 🍾`;
    }
    // Запускаем салют
    launchFireworks();
    modalEl.classList.remove('hidden');
}

function renderBoard(board) {
    const fields = [];
    for (let [i, row] of board.entries()) {
        for (let [j, value] of row.entries()) {
            fields.push(`
        <div class="field ${value ? 'busy' : 'free'}" 
            data-row="${i}" 
            data-col="${j}"
            style="grid-row:${i + 1};grid-column:${j + 1};"
        >
          ${value || ''}
        </div>
      `);
        }
    }
    boardEl.innerHTML = fields.join('');
}

//Эффекты. Генерирует "искры" вокруг центра:
function launchFireworks() {
    const container = document.getElementById('fireworks-container');
    const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF', '#FFFFFF'];

    for (let i = 0; i < 50; i++) {
        const firework = document.createElement('div');
        firework.className = 'firework';

        // случайный цвет
        const color = colors[Math.floor(Math.random() * colors.length)];
        firework.style.backgroundColor = color;

        // случайный размер (радиус)
        const size = Math.random() * 4 + 2; // от 2px до 6px
        firework.style.width = `${size}px`;
        firework.style.height = `${size}px`;

        // случайное направление и расстояние
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 150 + 50; // радиус взрыва
        const dx = Math.cos(angle) * distance + 'px';
        const dy = Math.sin(angle) * distance + 'px';

        // случайный масштаб для взрыва
        const scaleFactor = Math.random() * 1.5 + 0.5; // от 0.5 до 2

        firework.style.setProperty('--dx', dx);
        firework.style.setProperty('--dy', dy);
        firework.style.setProperty('--scale', scaleFactor);

        container.appendChild(firework);

        // Удаляем искру после окончания анимации
        firework.addEventListener('animationend', () => {
            firework.remove();
        });
    }
}
