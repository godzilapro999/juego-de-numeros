const secreto = Math.floor(Math.random() * 10) + 1;
const boton = document.getElementById("btnAdivinar");

boton.addEventListener("click", function() {
    const numero = document.getElementById("entrada").value;
    const resultado = document.getElementById("resultado");
    if (numero == secreto) {
        resultado.textContent = "¡Correcto!";
    } else {
        resultado.textContent = "Incorrecto. Intenta de nuevo.";
    }
});
