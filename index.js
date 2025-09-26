function operacion(tipo) {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let resultado = 0;

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("resultado").innerText = "Resultado: Por favor ingresa ambos números.";
        return;
    }

    switch(tipo) {
        case 'suma':
            resultado = num1 + num2;
            break;
        case 'resta':
            resultado = num1 - num2;
            break;
        case 'multiplicacion':
            resultado = num1 * num2;
            break;
        case 'division':
            if (num2 === 0) {
                document.getElementById("resultado").innerText = "Resultado: No se puede dividir entre 0.";
                return;
            }
            resultado = num1 / num2;
            break;
        default:
            resultado = "Operación no válida";
    }

    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}
