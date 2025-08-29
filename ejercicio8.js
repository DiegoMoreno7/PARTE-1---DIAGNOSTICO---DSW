// Búsqueda de elementos en un arreglo: Crea un arreglo de nombres y dada una cadena con un 
// nombre verifica si ese nombre está presente en el arreglo y muestra un mensaje apropiado.
const readline = require('readline');

function Actividad8(){
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    let nombres = ["Jorge","Pedro","Julian","Goku","Diego","Saul","Raul","Benito","Matute","Sebastian",
        "Carlos","Kevin","Dante", "Luis","Angel"];

    rl.question("Escribe un nombre: ", (nombre) => {
        const nombreBuscado = nombre.toLowerCase();
        const nombresMinuscula = nombres.map(n => n.toLowerCase());

        if (nombresMinuscula.includes(nombreBuscado)) {
            console.log("El nombre '"+nombre+"' se encuentra dentro del arreglo.");
        } else {
            console.log("El nombre '"+nombre+"' no se encuentra dentro del arreglo.");
        }
        rl.close();
    });
}

Actividad8();
