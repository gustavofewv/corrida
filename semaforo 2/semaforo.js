const img = document.getElementById('img');
const seletor = document.getElementById('seletor');

let colorIndex = 0;
let intervalId = null;

const nextIndex = () => {
    colorIndex = colorIndex < 2 ? ++colorIndex : 0;
}

const turnOn = {
    red: () => img.src = './img/vermelho.png',
    yellow: () => img.src = './img/amarelo.png',
    green: () => img.src = './img/verde.png',
    automatic: () => intervalId = setInterval(changeColor, 1500)
}

const changeColor = () => {
    const colors = ['green', 'yellow', 'red'];
    const color = colors[colorIndex];
    turnOn[color]();
    nextIndex();
}

const stopAutomatic = () => {
    clearInterval(intervalId);
}

const trafficLight = (event) => {
    stopAutomatic();
    const selected = event.target.value;
    if (selected) {
        turnOn[selected]();
    } else {
        img.src = './img/desligado.png';
    }
}

seletor.addEventListener('change', trafficLight);