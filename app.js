// Variables
let listaNumeroSorteado = [];
let numeroSecreto = 0;
let intentos = 1;
let numeroMaximo = 10;

// Condiciones iniciales del Juego
function condicionesInit() {
    limpiarCaja();
    asignarTexto('h1', 'Bienvenido al mundo Dev');
    asignarTexto('p', 'Indica un número del 1 al ' + numeroMaximo);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

//Generador del número aleatorio
function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    //se han sorteado todos los números
    if (listaNumeroSorteado.length == numeroMaximo) {
        asignarTexto('p','Ya se han sorteado todos los números!')
    } else {
        if (listaNumeroSorteado.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumeroSorteado.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

//Textos en la Pantalla
function asignarTexto(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

// Intendos del Usuario
function intentoUsuario() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);

    if (numeroSecreto === numeroUsuario) {
        asignarTexto('p', `Acertaste el número en ${intentos} ${(intentos === 1 ? 'vez ' : 'veces')}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroUsuario > numeroSecreto) {
            asignarTexto('p', 'El número secreto es menor');
        } else {
            asignarTexto('p', 'El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
}

// Limpiar la caja cada que se Pulse Nuevo juego
function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

//se lleva a condiones iniciales
function reiniciarJuego() {
    condicionesInit();
}

condicionesInit();