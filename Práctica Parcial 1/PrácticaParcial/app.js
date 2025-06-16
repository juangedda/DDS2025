import Express from "express";
import { sequelize } from "./Back/data/conexionBDD.js";
import router from "./Back/routes/routesVeterinaria.js";
import Cors from "cors";
import { Paciente } from "./Back/models/modelsVeterinaria.js";
import service from "./Back/service/serviceVeterinaria.js";

const app = Express();
app.use(Cors());
app.use(router); // el servicio res tiene rutas
app.use(Express.json());

app.listen(3000, async () => {
  console.log("Sincronizando con la BDD");
  await sequelize.sync();
  console.log("Escuchando en puerto 3000");
});
