const prompt = require (`prompt-sync`)();

// Solicitar al usuario que ingrese su nombre
let nombre = prompt ("¿Cómo te llamás? ");

// Muestre un saludo personalizado usando el nombre asignado
console.log("Hola, " + nombre + "! ¿Qué onda? ");
