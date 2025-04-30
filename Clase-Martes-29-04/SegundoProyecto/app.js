import express from "express"
import articulosRoute from "./routes/articulos.js"
import usuariosRoute from "./routes/usuarios.js"

const app = express()
const port = 3001

app.use(express.json())

app.use("/api", articulosRoute)

app.use("/api", usuariosRoute)





app.listen(port, () => {
    console.log("Server runneando")
})

// APP --> ROUTE --> SERVICE --> OTRO LADO (Js que se conecte a la BD, JS que se conecte a API externa, etc)