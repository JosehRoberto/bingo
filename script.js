const TOTAL_NUMBERS = 80;

const currentNumberEl = document.getElementById("current-number");
const drawBtn = document.getElementById("draw-btn");
const resetBtn = document.getElementById("reset-btn");
const statusTextEl = document.getElementById("status-text");
const drawnListEl = document.getElementById("drawn-list");

let availableNumbers = [];
let drawnNumbers = [];

function formatNumber(num) {
  return String(num).padStart(2, "0");
}

function initRound() {
  availableNumbers = Array.from({ length: TOTAL_NUMBERS }, (_, i) => i + 1);
  drawnNumbers = [];

  currentNumberEl.textContent = "--";
  drawnListEl.innerHTML = "";
  drawBtn.disabled = false;
  updateStatus();
}

function updateStatus() {
  const remaining = availableNumbers.length;
  if (remaining === 0) {
    statusTextEl.textContent = "Todos os 80 números foram sorteados!";
  } else if (remaining === 1) {
    statusTextEl.textContent = "Resta 1 número";
  } else {
    statusTextEl.textContent = `Restam ${remaining} números`;
  }
}

function renderDrawnList() {
  const sorted = [...drawnNumbers].sort((a, b) => a - b);
  drawnListEl.innerHTML = "";

  for (const num of sorted) {
    const listItem = document.createElement("li");
    listItem.className = "drawn-item";
    listItem.textContent = formatNumber(num);
    drawnListEl.appendChild(listItem);
  }
}

function drawNumber() {
  if (availableNumbers.length === 0) {
    return;
  }

  const randomIndex = Math.floor(Math.random() * availableNumbers.length);
  const [selected] = availableNumbers.splice(randomIndex, 1);
  drawnNumbers.push(selected);

  currentNumberEl.textContent = formatNumber(selected);
  renderDrawnList();

  if (availableNumbers.length === 0) {
    drawBtn.disabled = true;
  }

  updateStatus();
}

drawBtn.addEventListener("click", drawNumber);
resetBtn.addEventListener("click", initRound);

initRound();
