const express = require('express'); 
const app = express(); 
const PORT  = 4000;

//Middleware para parsear JSON (Lo veremos mañana)
app.use(express.json()); 

//Datos iniciales en memoria
let libros = [
    {id : 1, titulo : "El quijote", autor : "Miguel de cervantes", anio : 1605}, 
    {id : 2, titulo : "Cien años de soledad", autor : "Gabriel Garcia Marquez", anio : 1967}, 
    {id : 3, titulo : "1987", autor : "George Orwell", anio : 1949}, 
]

//Ruta raiz con documentacion 
app.get('/', (req, res) => {
    res.send(
        `
            <h1>API Biblioteca - Día 2</h1>
            <h2>Endpoints disponible:</h2>
            <ul>
                <li><strong>GET /libros</strong>- Listar todos los libros</li>
                <li><strong>GET /libros/:id</strong>- Obtener libros por id</li>
                <li><strong>POST /libros</strong>- Agregar un nuevo libro</li>
                <li><strong>PUT /libros/:id</strong>- Actualizar libro</li>
                <li><strong>DELETE /libros/:id</strong>- Eliminar libro</li>
            </ul>
            <p>Usa post man , thunder client, o curl par probar los enpoints</p>
        `
    );
});

//GET de todos los libros
app.get('/libros', (req, res) => {
    res.json({
        count : libros.length, 
        libros : libros
    })
})

//GET de los libros por id 
app.get('/libros/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const libro = libros.find(lib => lib.id === id)

    if(!libro) res.status(400).json({error : `El libro con el id(${id}) no fue encontrado`}); 

    res.json(libro)
})

//POST crear libro
app.post('/libros', (req, res) => {
    const nuevoLibro = {
        id : libros.length + 1, 
        titulo : req.body.titulo, 
        autor : req.body.autor, 
        anio : req.body.anio
    };
    libros.push(nuevoLibro);
    res.status(201).json({
        mensaje : "Libro creado exitosamente", 
        libro : nuevoLibro
    })
})


