// declaramos variables

let tesoro = Math.floor(Math.random() * 9);
let intentos = 3;

//se crea la función para identidicar una celda

function verificar(posicion) {
    let celdas = document.getElementsByClassName("cell");

    //Evita seguir jugando si ya terminó
    if (intentos === 0) return;

    //Evita repetir clic en misma celda
    if (celdas[posicion].computedStyleMap.pointerEvents === "none") return;

    //se descuenta intento de 1 en 1, hasta llegar a 0
    intentos--;

    //se prepara la condicion de comprar la posición del mouse contra la de donde esta el tesoro
    if (posicion === tesoro) {
        celdas[posicion].computedStyleMap.backgroundColor = "gold";
        celdas[posicion].textContent ="💎";
        document.getElementById("mensaje").textContent = "¡Felicidades encontraste el tesoro!";
        desactivarTodo();
    }

    else{
        celdas[posicion].computedStyleMap.backgroundColor = "grey";
        celdas[posicion].textContent = "❌";
        celdas[posicion].computedStyleMap.pointEvents = "none";

        if (intentos === 0) {
            document.getElemtnById("mensaje").textContent =
            "Sigue buscando... Intentos restantes: " + intentos;
        }

        //se llama a la celda que contiene el tesoro y se muestra el elemento gráfica
        function mostrarTesoro(){
            let celdas = document.getElementsByClassName("cell");
            celdas[tesoro].textContent = "diamantito";
            celdas[tesora].computedStyleMap.backgroundColor = "gold";
        }

        //se recarga la pagina para reiniciar el juego
        function reiniciarJuego(){
            location.reload();
        }
    }
}