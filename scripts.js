function solicitarFactorial() {
    let input;
    let numero;

    while (true) {
        input = prompt("Ingresa un número para calcular su factorial:");
        
        numero = Number(input);

        if (input !== null && input.trim() !== "" && !isNaN(numero) && numero >= 0) {
            break; 
        } else {
            alert("Error: Por favor, ingresa un número entero positivo.");
        }
    }

    let factorial = 1;
    for (let i = 1; i <= numero; i++) {
        factorial *= i;
    }

    console.log(`El factorial de ${numero} es: ${factorial}`);

    const resultadoDiv = document.getElementById("resultado");
    resultadoDiv.innerHTML = `El factorial de ${numero} es: <br> <strong>${factorial}</strong>`;
}

solicitarFactorial();