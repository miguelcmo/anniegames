export const randomItem = items => items[Math.floor(Math.random() * items.length)];

export function mountPlatform(app, games) {
  const home = app.innerHTML;
  const catalog = document.createElement("nav");
  catalog.className = "cards";
  catalog.setAttribute("aria-label", "Juegos");

  for (const { id, title, icon, description, color } of games) {
    const card = document.createElement("a");
    card.className = `card ${color}`;
    card.href = `#${id}`;
    card.innerHTML = '<span class="art" aria-hidden="true"></span><h2></h2><p></p><span class="play" aria-hidden="true">Jugar →</span>';
    card.querySelector(".art").textContent = icon;
    card.querySelector("h2").textContent = title;
    card.querySelector("p").textContent = description;
    catalog.append(card);
  }

  function focusHeading() {
    const heading = app.querySelector("h1");
    heading.tabIndex = -1;
    heading.focus();
  }

  function openGame(title, instructions, content) {
    app.innerHTML = `<section class="panel" aria-labelledby="game-title">
      <a class="back" href="#inicio">← Todos los juegos</a>
      <h1 id="game-title"></h1>
      <p class="instructions"></p>
      ${content}
    </section>`;
    app.querySelector("#game-title").textContent = title;
    app.querySelector(".instructions").textContent = instructions;
    focusHeading();
  }

  function navigate() {
    const game = games.find(({ id }) => location.hash === `#${id}`);
    if (game) {
      document.title = `${game.title} · AnnieGames`;
      game.start({ app, openGame: (instructions, content) => openGame(game.title, instructions, content) });
    } else {
      document.title = "AnnieGames · Juegos para peques";
      app.innerHTML = home;
      app.append(catalog);
      if (location.hash) focusHeading();
    }
  }

  window.addEventListener("hashchange", navigate);
  navigate();
}
