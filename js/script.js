document.addEventListener("DOMContentLoaded", function() {
  let bingo = document.getElementById("bingo");
  let numeros = [];
  let i, j;

  // Crear números del 1 al 65
  for (i = 1; i <= 65; i++) {
    numeros.push(i);
  }

  // Mezclar números
  numeros.sort(function() {
    return Math.random() - 0.5;
  });

  // Crear tablero 5x5
  let pos = 0;
  for (i = 0; i < 5; i++) {
    for (j = 0; j < 5; j++) {
      let celda = document.createElement("div");
      celda.className = "cell";
      celda.textContent = numeros[pos];
      bingo.appendChild(celda);
      pos++;
    }
  }

  // Cambiar el centro por una X
  bingo.children[12].textContent = "X";
});