"use strict";

const app = document.querySelector("#app");
const home = app.innerHTML;
const randomItem = items => items[Math.floor(Math.random() * items.length)];

function openGame(title, instructions, content) {
  app.innerHTML = `<section class="panel">
    <h1 tabindex="-1">${title}</h1><p>${instructions}</p>${content}
  </section>`;
  app.querySelector("h1").focus();
}

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]
];

function triqui() {
  openGame("Triqui", "Pon tres marcas en fila para ganar.", `
    <div class="actions" aria-label="Modo de juego">
      <button id="solo" type="button">🤖 Contra el robot</button>
      <button id="duo" type="button">👥 Dos jugadores</button>
    </div>
    <p class="status" role="status"></p>
    <div class="board" role="group" aria-label="Tablero de triqui">
      ${Array.from({length: 9}, (_, index) => `<button class="cell" type="button" data-cell="${index}"></button>`).join("")}
    </div>
    <button type="button" class="primary" id="again">Volver a jugar</button>`);

  const cells = [...app.querySelectorAll(".cell")];
  const status = app.querySelector(".status");
  const solo = app.querySelector("#solo");
  const duo = app.querySelector("#duo");
  let board, turn, robot;

  function render() {
    const line = winningLines.find(([a,b,c]) => board[a] && board[a] === board[b] && board[b] === board[c]);
    const finished = Boolean(line) || board.every(Boolean);
    solo.setAttribute("aria-pressed", robot);
    duo.setAttribute("aria-pressed", !robot);
    solo.classList.toggle("primary", robot);
    duo.classList.toggle("primary", !robot);

    cells.forEach((cell, index) => {
      const mark = board[index];
      cell.textContent = mark;
      cell.className = `cell ${mark.toLowerCase()}`;
      cell.classList.toggle("win", Boolean(line?.includes(index)));
      cell.disabled = finished || Boolean(mark);
      cell.setAttribute("aria-label", `Casilla ${index + 1}, ${mark || "vacía"}`);
    });

    if (line) {
      const winner = board[line[0]];
      status.textContent = robot
        ? (winner === "X" ? "¡Ganaste! 🎉" : "Ganó el robot 🤖")
        : `¡Ganó ${winner}! 🎉`;
    } else if (finished) {
      status.textContent = "¡Empate! 🤝";
    } else {
      status.textContent = robot ? "Tu turno · X" : `Turno de ${turn}`;
    }
    return finished;
  }

  function reset() {
    board = Array(9).fill("");
    turn = "X";
    render();
  }

  cells.forEach((cell, index) => cell.addEventListener("click", () => {
    board[index] = turn;
    turn = turn === "X" ? "O" : "X";
    if (render() || !robot) return;
    const empty = [...board.keys()].filter(position => !board[position]);
    board[randomItem(empty)] = "O";
    turn = "X";
    render();
  }));
  solo.onclick = () => { robot = true; reset(); };
  duo.onclick = () => { robot = false; reset(); };
  app.querySelector("#again").onclick = reset;
  solo.onclick();
}

const words = [
  ["GATO", "🐱", "Dice miau"], ["PERRO", "🐶", "Dice guau"],
  ["LUNA", "🌙", "Se ve en el cielo de noche"], ["SOL", "☀️", "Nos da luz y calor"],
  ["PATO", "🦆", "Dice cuac"], ["FRESA", "🍓", "Fruta roja con punticos"],
  ["PEZ", "🐟", "Nada en el agua"], ["PIÑA", "🍍", "Fruta con corona"],
  ["CASA", "🏠", "Lugar donde vivimos"], ["VACA", "🐄", "Dice muu"]
];

function ahorcado() {
  openGame("Ahorcado", "Mira la pista y toca las letras.", `
    <p id="clue"></p>
    <p id="balloons"></p>
    <div class="word" role="group"></div>
    <p class="status" role="status"></p>
    <div class="keys" role="group" aria-label="Letras">
      ${[..."ABCDEFGHIJKLMNÑOPQRSTUVWXYZ"].map(letter => `<button type="button">${letter}</button>`).join("")}
    </div>
    <button type="button" id="again" class="primary">Otra palabra</button>`);

  const keys = [...app.querySelectorAll(".keys button")];
  const status = app.querySelector(".status");
  const slots = app.querySelector(".word");
  const balloons = app.querySelector("#balloons");
  let word, tries, guessed;

  function render(message) {
    const visible = [...word].map(letter => guessed.has(letter) || tries === 0 ? letter : "");
    const won = [...word].every(letter => guessed.has(letter));
    slots.innerHTML = visible.map(letter => `<span aria-hidden="true">${letter || "&nbsp;"}</span>`).join("");
    slots.setAttribute("aria-label", visible.map(letter => letter || "letra oculta").join(", "));
    balloons.textContent = `${"🎈".repeat(tries)} ${tries} intentos`;
    balloons.setAttribute("aria-label", `${tries} intentos restantes`);
    status.textContent = won ? `¡Descubriste la palabra ${word}! 🎉`
      : tries === 0 ? `La palabra era ${word}. ¡Juguemos otra vez!` : message;
    keys.forEach(key => { key.disabled = won || tries === 0 || guessed.has(key.textContent); });
  }

  function reset() {
    const [answer, emoji, clue] = randomItem(words.filter(([candidate]) => candidate !== word));
    word = answer;
    tries = 6;
    guessed = new Set();
    app.querySelector("#clue").textContent = `${emoji} ${clue}`;
    render("Escoge una letra.");
  }

  keys.forEach(key => key.addEventListener("click", () => {
    const letter = key.textContent;
    guessed.add(letter);
    const correct = word.includes(letter);
    if (!correct) tries--;
    render(correct ? `¡Bien! Hay ${letter}.` : `Prueba otra letra. La ${letter} se fue con un globo.`);
  }));
  app.querySelector("#again").onclick = reset;
  reset();
}

const moves = [
  { name: "Piedra", icon: "✊" },
  { name: "Papel", icon: "✋" },
  { name: "Tijera", icon: "✌️" }
];

function piedra() {
  openGame("Piedra, papel o tijera", "Toca una mano para jugar contra el robot.", `
    <div class="moves" role="group" aria-label="Jugadas">
      ${moves.map(({name, icon}) => `<button type="button"><span aria-hidden="true">${icon}</span>${name}</button>`).join("")}
    </div>
    <div role="status" aria-atomic="true">
      <p id="match"></p><p class="status"></p><p class="score"></p>
    </div>
    <button type="button" id="again" class="primary">Reiniciar marcador</button>`);

  const match = app.querySelector("#match");
  const status = app.querySelector(".status");
  const score = app.querySelector(".score");
  let playerPoints, robotPoints;

  function showScore() {
    score.textContent = `Tú ${playerPoints} · Robot ${robotPoints}`;
  }

  function reset() {
    playerPoints = robotPoints = 0;
    match.textContent = "";
    status.textContent = "¡Escoge tu jugada!";
    showScore();
  }

  app.querySelectorAll(".moves button").forEach((button, player) => {
    button.addEventListener("click", () => {
      const robot = Math.floor(Math.random() * moves.length);
      const outcome = (player - robot + moves.length) % moves.length;
      if (outcome === 1) playerPoints++;
      if (outcome === 2) robotPoints++;
      match.textContent = `Tú: ${moves[player].name} · Robot: ${moves[robot].name}`;
      status.textContent = ["¡Empate! 🤝", "¡Ganaste! 🎉", "Ganó el robot 🤖"][outcome];
      showScore();
    });
  });
  app.querySelector("#again").onclick = reset;
  reset();
}

const routes = new Map([["#triqui", triqui], ["#ahorcado", ahorcado], ["#piedra", piedra]]);
function navigate() {
  const game = routes.get(location.hash);
  if (game) {
    game();
  } else {
    app.innerHTML = home;
    const heading = app.querySelector("h1");
    heading.tabIndex = -1;
    heading.focus();
  }
}
window.addEventListener("hashchange", navigate);
if (location.hash) navigate();

