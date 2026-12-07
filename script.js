const typedMessage = document.getElementById("typedMessage");
const errorMessage = document.getElementById("errorMessage");
const cursor = document.getElementById("cursor");

const part1 = "Error, ";
const part2 = "El repositorio se ha eliminado de esta y todas las vidas.";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runErrorAnimation() {
  await sleep(500);

  // Escribe "Error, "
  for (let i = 0; i < part1.length; i++) {
    typedMessage.textContent += part1[i];
    await sleep(85);
  }

  // Pequeño sacudón glitch tras "Error,"
  errorMessage.classList.add("glitch-hit");
  await sleep(450);
  errorMessage.classList.remove("glitch-hit");

  // Escribe el resto del mensaje
  for (let i = 0; i < part2.length; i++) {
    typedMessage.textContent += part2[i];
    await sleep(58);
  }

  // Último destello sutil al completar y queda fijo
  await sleep(350);
  errorMessage.classList.add("glitch-hit");
  await sleep(360);
  errorMessage.classList.remove("glitch-hit");

  await sleep(500);
  cursor.classList.add("done");
}

window.addEventListener("DOMContentLoaded", runErrorAnimation);
