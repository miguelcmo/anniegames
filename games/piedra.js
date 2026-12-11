const moves = [
  { name: "Piedra", icon: "✊" },
  { name: "Papel", icon: "✋" },
  { name: "Tijera", icon: "✌️" }
];

export function piedra({ app, openGame }) {
  openGame("Toca una mano para jugar contra el robot.", `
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

