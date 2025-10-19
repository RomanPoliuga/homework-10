const output1 = document.getElementById("task1");
let count = 0;

const intervalId = setInterval(() => {
  count++;
  output1.innerHTML += `<p>Повідомлення №${count}</p>`;
  if (count >= 5) {
    clearInterval(intervalId);
    output1.innerHTML += `<p><b>Інтервал зупинено!</b></p>`;
  }
}, 1000);

const container = document.getElementById("task2");

for (let i = 0; i < 3; i++) {
  const box = document.createElement("div");
  box.style.width = "50px";
  box.style.height = "50px";
  box.style.backgroundColor = ["red", "green", "blue"][i];
  box.style.position = "relative";
  container.appendChild(box);

  let size = 50;
  let direction = 1;

  setInterval(() => {
    size += direction * 5;
    if (size >= 100 || size <= 40) direction *= -1;
    box.style.width = size + "px";
    box.style.height = size + "px";
  }, 200);
}

const startBtn = document.getElementById("startGame");
const gameArea = document.getElementById("gameArea");
const scoreDisplay = document.getElementById("score");

let score = 0;
let gameInterval;
let gameTime = 10;

startBtn.addEventListener("click", () => {
  score = 0;
  scoreDisplay.textContent = "Очки: 0";
  gameArea.innerHTML = "";

  gameInterval = setInterval(spawnCircle, 800);

  setTimeout(() => {
    clearInterval(gameInterval);
    gameArea.innerHTML = "";
    alert(`Гру завершено! Ваш результат: ${score}`);
  }, gameTime * 1000);
});

function spawnCircle() {
  const circle = document.createElement("div");
  circle.classList.add("circle");
  circle.style.left = Math.random() * 360 + "px";
  circle.style.top = Math.random() * 260 + "px";
  gameArea.appendChild(circle);

  circle.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = `Очки: ${score}`;
    circle.remove();
  });

  setTimeout(() => circle.remove(), 800);
}

const input = document.getElementById("seconds");
const btn = document.getElementById("startTimer");
const msg = document.getElementById("message");

btn.addEventListener("click", () => {
  const time = parseInt(input.value);
  if (isNaN(time) || time <= 0) {
    msg.textContent = "Введіть коректне число секунд!";
    return;
  }

  msg.textContent = `Очікуємо ${time} секунд...`;

  setTimeout(() => {
    msg.textContent = " Час вийшов!";
  }, time * 1000);
});
