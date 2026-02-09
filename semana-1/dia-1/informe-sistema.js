const os = require("os"); 
const fs = require("fs"); 
const path = require("path"); 

function generarInforme() {
    const informe = `
    ====== Informe del sistema ======
    Fecha : ${new Date().toLocaleString()}
    Sistema : ${os.platform()} ${os.arch()}
    Version : ${os.version()}

    MEMORIA : 
    - Total : ${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)}GB
    - Libre : ${(os.freemem() / 1024 / 1024/ 1024).toFixed(2)} GB
    - En uso : ${((os.totalmem() - os.freemem()) / os.totalmem() * 100).toFixed(1)}%

    CPU : 
    - Arquitecura : ${os.arch()}
    - Nucleos : ${os.cpus().length}
    - Modelo : ${os.cpus()[0].model}

    USUARIO : 
    - Nombre : ${os.userInfo().username}
    - Directorio : ${os.homedir()}

    =====================================
    `

    console.log(informe)

    //1.Preguntamos si existe dicha carpeta "informes"
    const nombreDeLaCarpeta = path.join(__dirname, "informes")
    if(!fs.existsSync(nombreDeLaCarpeta)) {
        fs.mkdirSync(nombreDeLaCarpeta)
        console.log("La carpeta ha sido creada con efecto")
    } else {
        console.log("La carpeta ya fue creada")
    }
    //2. Guardar cada informe con fecha en el nombre. 
    for(let i = 1; i < 5; i++){
        const nombreDeArchivo = `${new Date().toISOString().split('T')[0]}_${i}.txt`// Para obtener el dia 
        const rutaCompleta = path.join(__dirname, 'informes', nombreDeArchivo)
        fs.writeFileSync(rutaCompleta, informe)
    }
    console.log("Se han listado los 5 elementos"); 

    //3. Listar los ultimos 5 informes
    const archivos = fs.readdirSync(nombreDeLaCarpeta)
    const ultimosCinco = archivos.splice(-5).reverse(); 
    console.log("==== Ultimos 5 informes ====")
    ultimosCinco.forEach((archivo, index) => {
        console.log(`${index + 1}_${archivo}`)
    })
    
}

generarInforme()

