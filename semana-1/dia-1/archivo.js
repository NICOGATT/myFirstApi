const fs = require("fs");

//Escribir archivo; 
fs.writeFileSync("saludo.txt", "Hola desde Node.js - Día 1");

//Leer archivo; 
const contenido = fs.readFileSync("saludo.txt", "utf-8"); 
console.log("Contenido del archivo", contenido)