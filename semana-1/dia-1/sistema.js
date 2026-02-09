const path = require("path"); 
const os = require("os"); 

console.log('Separador del sistema: ', path.sep);
console.log('Ruta absoluta: ', path.resolve('saludo.txt'));
console.log('Extension: ', path.extname('archivos.js'));

console.log('Memoria libre: ', os.freemem() / 1024 / 1024, 'MB'); 
console.log('Sistema operativo: ', os.platform());