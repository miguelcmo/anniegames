import { mountPlatform } from "./platform.js";
import { triqui } from "./games/triqui.js";
import { ahorcado } from "./games/ahorcado.js";
import { piedra } from "./games/piedra.js";

mountPlatform(document.querySelector("#app"), [
  { id: "triqui", title: "Triqui", icon: "❌ ⭕", description: "Haz una fila de tres.", color: "mint", start: triqui },
  { id: "ahorcado", title: "Ahorcado", icon: "🎈", description: "Descubre la palabra secreta.", color: "peach", start: ahorcado },
  { id: "piedra", title: "Piedra, papel o tijera", icon: "✊ ✋ ✌️", description: "Escoge una jugada y reta al robot.", color: "blue", start: piedra }
]);
