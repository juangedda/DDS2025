import express from "express"
import * as dotenv from "dotenv" //importa toda la libería de dotenv con el nombre dotenv
import { tokenSign, verifyToken } from "./utils/handlerJWT.js"
import {authMiddleware} from "./middleware/auth.js"

const result = dotenv.config({path: "./src/.env"}) // configuracion del dotenv y los datos sacados del .env

if (result.error) {
    console.log("Error al cargar archivo .env")
}
console.log("Variables de entorno cargadas", result.parsed)


const app = express()
const port = 3000

app.use(express.json())

//Endpoints

//log in
app.post("/login", async (req, res) => {
    try{
        // antes de el tokenSign, se debe ir a la base de datos
        const {data} = req.body
        const {usuario} = req.body
        const {rol} = req.body

        const token = await tokenSign(usuario, rol, data)

        res.json(token)
    }
    catch(error){
        console.log(error)
        res.status(500).send("Error")
    }
})

// POSTMAN --> Para hacer una petición del tipo post, donde se manda un body del objeto con sus propiedades (usiario, rol, data)

app.get("/test", (req, res) => {
    //Obtener el token
    const token = req.headers.authorization?.split(" ").pop
    if(token){
        const verify = verifyToken(token)
        console.log("El response del verify es: ",verify)
        if(verify){
            // SI se cumple la verificación hace lo q se desee
            res.send("Hola")
        } else {
            res.status(401).send("Token no válido")
        }
    } else {
        res.status(401).send("error")
    }
})

app.get("/test2", authMiddleware, (req, res) => {
    // Si el usuario está autentificado pq paso las validaciones del middleware, hace lo siguiente
    res.status(200).send("Hola desde test2 con todo validado")
})

app.listen(port, async () => {
    console.log("Escuchando en el puerto 3000")
}) 