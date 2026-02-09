//1.Importar Express(CommonJS - mas comun en node.js)
const express = require('express'); 

//2.Creamos la aplicacion express 
const app = express(); 

//3. Definimos el puerto 
const PORT = 3000; 

//4.Ruta mas simple - GET en raiz
app.get('/', (req, res) => {
    res.send("¡Hola mundo desde express!🚀")
})

//5. Ruta con html (Hypertext Markup Language)
app.get('/bienvenida', (req, res) => {
    res.send(
        `
        <h1>Bienvenido a mi api</h1>
        <p>Esta es mi primera api con express</p>
        <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/bienvenida">Bienvenida</a></li>
            <li><a href="/api/info">Info api</a></li>
            <li><a href="/saludo/juan">Saludo persononalizado</a></li>
        </ul>
        `
    );
});

//6. Ruta que devuelve JSON
app.get('/api/info', (req, res) => {
    res.json({
        proyecto : 'Aprendiendo Express - Dia 2', 
        autor : 'NicoDev',
        fecha : new Date().toISOString(),
        rutas_disponibles : ['/', '/bienvenida', '/api/info', '/saludo/:nombre']
    });
});

//7. Iniciamos el servidor 
app.listen(PORT, () => {
    console.log(`✅ Servidor Express escuchando en`); 
    console.log(`Local : http://localhost:${PORT}`);
    console.log(`Network : http://192.168.0.213:${PORT}`);
     console.log(`\n📝 Presiona Ctrl+C para detener el servidor`);
})

