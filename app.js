// Número máximo que se puede generar
let numeroMaximo = 10;

// Lista para guardar los números ya sorteados
let listaNumerosSorteados = [];

// Número aleatorio del 1 al numeroMaximo
let numeroSecreto = generarNumeroSecreto();

// Inicializamos el contador de intentos
let intentos = 1;

console.log("Número secreto generado:", numeroSecreto); // Ver en consola para pruebas

// Función para cambiar el texto de cualquier elemento HTML
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

// Función que se ejecuta al hacer clic en "Verificar"
function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    console.log("Número ingresado por el usuario:", numeroDeUsuario);
    console.log("Tipo de dato ingresado:", typeof numeroDeUsuario);
    console.log("Tipo de dato del número secreto:", typeof numeroSecreto);
    console.log("¿Son iguales?", numeroDeUsuario === numeroSecreto);
    console.log("Intentos hasta ahora:", intentos);

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `¡Acertaste el número en ${intentos} ${intentos === 1 ? 'intento' : 'intentos'}!`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        intentos++;

        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor.');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor.');
        }
        limpiarCaja();
    }

    return;
}

// Limpia el campo input
function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

// Genera un número secreto sin repetir usando recursividad controlada
function generarNumeroSecreto() {
    // Validación para evitar bucle infinito
    if (listaNumerosSorteados.length === numeroMaximo) {
        asignarTextoElemento('p', '¡Ya se sortearon todos los números posibles!');
        document.getElementById('reiniciar').setAttribute('disabled', true);
        return;
    }

    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto(); // Recursión si el número ya fue sorteado
    } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
}

// Función que reinicia el juego
function reiniciarJuego() {
    limpiarCaja();
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;

    console.log("Nuevo número secreto generado:", numeroSecreto); // Nuevo número

    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
    document.getElementById('reiniciar').setAttribute('disabled', true);
}

// Texto inicial del juego
asignarTextoElemento('h1', 'Juego del número secreto');
asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
