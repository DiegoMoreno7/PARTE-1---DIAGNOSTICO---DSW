// 2. Reversión de cadena: Dada una frase y luego muestra la misma frase pero con las palabras en orden inverso 
function invertirFrase(frase) {
  return frase.split(" ").reverse().join(" ");
}
console.log("Reversión de cadena:", invertirFrase("Hola mundo como estas"));
