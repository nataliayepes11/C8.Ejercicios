const prompt = require (`prompt-sync`)();

// Pedimos al usuario que ingrese dos númneros
let primerNum = parseFloat(prompt("Ingrese el primer número: "));
let segundoNum = parseFloat(prompt("Ingrese el segundo número: "));

// Cálculo de la suma de ambos números
let suma = primerNum + segundoNum;

// Mostrar el resultado de la suma en la terminal
console.log("La suma de los números es: "+ suma);
