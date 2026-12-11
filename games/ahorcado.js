import { randomItem } from "../platform.js";

const words = [
  ["GATO", "🐱", "Dice miau"], ["PERRO", "🐶", "Dice guau"],
  ["LUNA", "🌙", "Se ve en el cielo de noche"], ["SOL", "☀️", "Nos da luz y calor"],
  ["PATO", "🦆", "Dice cuac"], ["FRESA", "🍓", "Fruta roja con punticos"],
  ["PEZ", "🐟", "Nada en el agua"], ["PIÑA", "🍍", "Fruta con corona"],
  ["CASA", "🏠", "Lugar donde vivimos"], ["VACA", "🐄", "Dice muu"]
];

export function ahorcado({ app, openGame }) {
  openGame("Mira la pista y toca las letras.", `
    <p id="clue" class="text-xl"></p>
    <div class="balloon-row" aria-hidden="true">
      ${Array.from({ length: 6 }, () => '<span class="balloon">🎈</span>').join("")}
    </div>
    <p id="balloons" class="font-bold"></p>
    <div class="word" role="group"></div>
    <p class="status" role="status"></p>
    <div class="keys" role="group" aria-label="Letras">
      ${[..."ABCDEFGHIJKLMNÑOPQRSTUVWXYZ"].map(letter => `<button type="button">${letter}</button>`).join("")}
    </div>
    <button type="button" id="again" class="primary">Otra palabra</button>`);

  app.querySelector(".panel").classList.add("reading-game");
  const balloonSlots = [...app.querySelectorAll(".balloon")];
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
    balloonSlots.forEach((balloon, index) => {
      const lost = index >= tries;
      balloon.dataset.lost = String(lost);
      balloon.textContent = lost ? "−" : "🎈";
    });
    balloons.textContent = tries === 1 ? "Queda 1 globo" : `Quedan ${tries} globos`;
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
    render(correct ? `¡Bien! Hay ${letter}.` : `No hay ${letter}. Queda${tries === 1 ? "" : "n"} ${tries} globo${tries === 1 ? "" : "s"}.`);
  }));
  app.querySelector("#again").onclick = reset;
  reset();
}

