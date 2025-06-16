import Express from "express"
import Cors from "cors"
import data from "./data/conexionBDD.js"
import sequelize from "./data/conexionBDD.js"
import Conjunto from "./models/modelsProductos.js"
import router from "./routes/routesProductos.js"

const app = Express()
app.use(Express.json())
app.use(Cors())
app.use(router)

// Creé la base de datos porque me daba error al leer la propuesta para el parcial y no encontré la solución

async function insertarDatosBDD(){
    await data.sync({force: true})
    await Conjunto.bulkCreate([
        {
          nombreProducto: "Aceite",
          marcaProducto: "x",
          tipoProducto: 1,
          precioProducto: 1000,
          a_reponer: false
        },
        {
          nombreProducto: "Repuestos",
          marcaProducto: "y",
          tipoProducto: 2,
          precioProducto: 100000,
          a_reponer: false
        },
        {
          nombreProducto: "Aceites 4",
          marcaProducto: "y",
          tipoProducto: 4,
          precioProducto: 1000,
          a_reponer: true
        },
        {
          nombreProducto: "Insumos",
          marcaProducto: "z",
          tipoProducto: 3,
          precioProducto: 5000,
          a_reponer: false
        }
    ])
}

insertarDatosBDD().then(() => {
  app.listen(3001, ()=>{
    console.log('API lista en puerto 3001')
  })
})

