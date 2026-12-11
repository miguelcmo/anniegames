import { randomItem } from "../platform.js";

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]
];

export function triqui({ app, openGame }) {
  openGame("Pon tres marcas en fila para ganar.", `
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

