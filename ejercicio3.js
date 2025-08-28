// 3. Palindromo: Dada una palabra y verifica si es un palindromo (es decir, si se lee igual de adelante hacia
// atrás que de atrás hacia adelante).
function palindromo(palabra) {
    const palabraLimpia = palabra.replace(/[\W_]/g, "").toLowerCase();
    const palabraInvertida = palabraLimpia.split("").reverse().join("");
    return palabraLimpia === palabraInvertida ? palabra + " es un palíndromo" : palabra + " no es un palíndromo";
}

console.log(palindromo("anita lava la tia"));
