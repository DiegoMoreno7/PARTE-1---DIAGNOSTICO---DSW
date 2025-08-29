//Suma de elementos de un arreglo: Crea un arreglo de números y calcula la suma de todos sus elementos.
function Actividad5(){
let numeros = [];
let acumulador = 0;
    for(let i = 1; i <= 5; i++){
        numeros[i] = parseInt((Math.random()*100));
        console.log("Numero: " + numeros[i]);

        acumulador += numeros[i];
    }
    console.log("Suma: "+acumulador);
}

Actividad5();