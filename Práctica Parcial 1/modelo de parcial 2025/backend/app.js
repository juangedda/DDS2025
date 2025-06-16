import router from "./routes/routesEvento.js";
import data from "./data/conexionBDD.js"
import sequelize from "./data/conexionBDD.js";
import express from "express"
import cors from "cors"
import Evento from "./models/modelsEvento.js";


const app = express();
app.use(express.json())
app.use(cors());
app.use(router)

async function insertarDatosBDD() {
  await data.sync({force: true})
  await Evento.bulkCreate([
    {
      nombreEvento: "calors",
      fechaEvento: new Date,
      lugarEvento: "san vicente",
      enlaceEvento: "a"
    },
    {
      nombreEvento: "marcos",
      fechaEvento: new Date,
      lugarEvento: "san vicente",
      enlaceEvento: "a"
    },
    {
      nombreEvento: "victoria",
      fechaEvento: new Date,
      lugarEvento: "carlos paz"
    },
    {
      nombreEvento: "paco",
      fechaEvento: new Date,
      lugarEvento: "pedro",
      enlaceEvento: "b"
    }
  ])
}


insertarDatosBDD().then(() => {
  app.listen(3001, ()=>{
    console.log('API lista en puerto 3001')
  })
})


