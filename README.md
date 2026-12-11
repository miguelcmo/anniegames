# AnnieGames

Portal de juegos para niños pequeños. Abre el proyecto con un servidor HTTP local, por ejemplo `python -m http.server 8000`, y entra a http://localhost:8000. Tailwind CSS 4 se carga desde Play CDN y necesita conexión a internet. El sitio se publica como archivos estáticos en Vercel.

| Archivo | Responsabilidad |
| --- | --- |
| `index.html` | Portada, navegación global y tema compartido de Tailwind. |
| `platform.js` | Tarjetas del catálogo, navegación y plantilla de partida. |
| `games.js` | Registro de juegos con identificador, título, icono, descripción y función de inicio. |
| `games/` | Un módulo por juego. Cada módulo administra sus reglas y el estado de la partida. |

## Agregar un juego

1. Crea un módulo en `games/` que exporte una función de inicio con el argumento `{ app, openGame }`.
2. Llama a `openGame(instrucciones, contenido)` con una instrucción corta y el HTML del juego. El título viene del catálogo. Usa HTML controlado por el código y `textContent` para datos variables.
3. Registra el módulo en `games.js` con un identificador único en minúsculas. La plataforma crea su tarjeta y su enlace directo mediante el hash.
4. Usa botones con texto o un nombre accesible, mensajes de turno y resultado en una región `role="status"` y un botón para reiniciar. Mantén el estado dentro de la función de inicio para que cada entrada al juego arranque una partida nueva.
5. Verifica que se pueda abrir desde el catálogo y por enlace directo, completar una partida, reiniciar y volver a la portada con el teclado y en una pantalla pequeña.
