/* import { sequelize } from "./Back/data/conexionDB.js";
import { Reserva } from "./Back/models/reservasModel.js";

console.log("Creando base de datos")
await sequelize.sync({force: true}) //si no está el modelo lo fuerza y lo crea
console.log("BDD creada")

PARA COMPROBAR SI ESTÀ BIEN HECHA
*/


import express from "express"
import { sequelize } from "./Back/data/conexionDB.js"
import router from "./Back/routes/reservasRoutes.js"
import cors from "cors"

const app = express()
app.use(cors())
app.use(router) // el servicio res tiene rutas

app.listen(3001, async () => {
    console.log("Sincronizando con la BDD")
    await sequelize.sync()
    console.log("Escuchando en puerto 3001")
})
