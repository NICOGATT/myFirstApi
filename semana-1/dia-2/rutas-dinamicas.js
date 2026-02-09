const express = require('express'); 
const app = express(); 
const PORT = 3001; 

//Ruta con parametro 
app.get('/saludo/:nombre', (req, res) => {
    const nombre = req.params.nombre;
    res.send(`¡Hola ${nombre}! 👋`);
}); 

//Multiples parametros 

app.get('/usuario/:id/:accion', (req, res) => {
    const {id, accion} = req.params 
    res.json({
        usuario_id : id,
        accion_solicitada : accion, 
        mensaje : `Ejecutando ${accion} para usuario ${id}`, 
        timestamp: Date.now()
    });
}); 

//Parametros opcionales 
app.get('/producto', (req, res) => {
    res.send('Mostrando todos los productos')
})
app.get('/producto/:categoria', (req,res) => {
    const {categoria} = req.params;
    res.send(`Mostrando prodcutos de categoria: ${categoria}`);
})

//Query parameters
app.get('/buscar', (req, res) => {
    const {q, limit = 10, page = 1} = req.params; 
    if(!q){
        return res.status(400).json({
            error : 'Parametro "q" es requerido', 
            ejemplo : '/buscar?q=express&limit=5&page=2'
        });
    }

    res.json({
        query : q, 
        limit : parseInt(limit), 
        page : parseInt(page), 
        resultado : [
            `Resultado 1 para "${q}"`, 
            `Resultado 2 para "${q}"` 
        ],
        mensaje : 'Estos son resultados simulados'
    })
})

app.listen(PORT, () => {
    console.log(`🚀 Servidor de rutas en http://localhost:${PORT}`);
    console.log('\n🌐 Prueba estas rutas:');
    console.log(`   http://localhost:${PORT}/saludo/Maria`);
    console.log(`   http://localhost:${PORT}/usuario/123/profile`);
    console.log(`   http://localhost:${PORT}/producto/tecnologia`);
    console.log(`   http://localhost:${PORT}/producto`);
    console.log(`   http://localhost:${PORT}/buscar?q=nodejs&limit=3`);
    console.log(`http://localhost:${PORT}/producto`)
})