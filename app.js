let numeroSecreto = 0;
let intentos = 1;
let listaNumerosSorteados = [];
let numeroMaximo = 10

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*10)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    if (listaNumerosSorteados.length==numeroMaximo) {
        asignarTextoElemento('p','ya se sortearon todos los números');
    } else {
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);

    console.log(numeroSecreto);
    console.log(numeroUsuario);
    console.log(numeroSecreto==numeroUsuario);

    if (numeroUsuario===numeroSecreto) {
        asignarTextoElemento('p',`Acertaste el numero en ${intentos} ${(intentos===1)?'vez':'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');    
    } else {
        if (numeroUsuario>numeroSecreto) {
            asignarTextoElemento('p','El número secreto es menor');
        } else {
            asignarTextoElemento('p','El números secreto es mayor');
        }
        intentos = intentos + 1;
        console.log(intentos);
        limpiarCaja();
    }
    return;
}

function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto');
    asignarTextoElemento('p','Colocar un número del 1 al 10');
    numeroSecreto=generarNumeroSecreto();
    intentos=1;
}

function limpiarCaja () {
    document.querySelector('#valorUsuario').value = "";
    /*let valorCaja = document.querySelector('#valorUsuario');
    valorCaja.value = "";*/
}

function reiniciarJuego () {
    limpiarCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled','true')
}

condicionesIniciales();