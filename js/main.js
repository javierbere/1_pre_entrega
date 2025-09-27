let seguir = true
let adivino = false
const intentos = []

const analisis = function (numero_secreto, numero_propuesto){
  if (numero_propuesto === numero_secreto){
        alert ("Haz adivinado el numero secreto")
        adivino = true
        } else if (numero_propuesto<numero_secreto){
        alert ("El numero secreto es mayor")
        } else{
        alert ("El numero secreto es menor")}
}

const calculoPuntaje = function (intentos){
  let puntaje = 11 - intentos.length
  alert ("Tu puntaje fue de: " + puntaje)
}

const numerosArriesgados = function (intentos){
  alert ("Los numeros arriesgados fueron: " + intentos.join (" - "))
}
while (seguir) {
    let menu = parseInt(prompt("Ingrese 1 para ver las instrucciones, 2 para jugar o 3 para salir:"))
    switch (menu) {
        case 1:
            alert("Jugador 1 pone un numero secreto entre 0 y 99\nJugador 2 tiene 10 intentos para adivinarlo,\nsolo con las pistas de si el numero secreto es\nmayor o menor que el numero ingresado.");
            break
        case 2:
            alert("¡A jugar!")
            let numero_secreto = parseInt(prompt("Jugador 1, ingrese un número secreto entre 0 y 99:"))
            while (intentos.length<10 && !adivino) {
              let numero_propuesto = parseInt(prompt("Jugador 2, ingrese un número (entre 0 y 99):"))
              analisis (numero_secreto, numero_propuesto)
              intentos.push (numero_propuesto)
            }
            calculoPuntaje (intentos)
            numerosArriesgados (intentos)
            break
        case 3:
            alert("¡Hasta luego!")
            seguir = false
            break  
        default:
            alert("Opción no válida. Intente de nuevo.")
            break
    }
}