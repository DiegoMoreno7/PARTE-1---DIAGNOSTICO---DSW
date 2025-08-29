//Filtrado de elementos en un arreglo: Crea un arreglo de números y filtra los elementos 
// para mostrar solo aquellos que sean mayores que un valor dado por el usuario.
const readline = require('readline');

function Actividad6(){
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    rl.question("Escribe un numero: ", (valor) => {
        const numero = parseInt(valor, 10);

        if (isNaN(numero)) {
            console.log("Por favor, introduce un número válido.");
            rl.close();
            return;
        }

        let valores = [5, 20, 45, 50, 67, 80, 91, 100];
        let mayores = valores.filter(v => v > numero);

        console.log("Numeros mayores a " + numero + ": " + mayores);
        rl.close();
    });
}

Actividad6();
