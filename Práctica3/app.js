import Express from "express";
import Cors from "cors";
import data from "./Back/data/conexionBD.js";
import sequelize from "./Back/data/conexionBD.js";
import router from "./Back/routes/routesEmpresas.js";
import Empresa from "./Back/models/modelsEmpresas.js";

const app = Express();
app.use(Express.json());
app.use(Cors());
app.use(router);

async function insertarDatosBDD() {
  await data.sync({ force: true });
  await Empresa.bulkCreate([
    { nombreEmpresa: "Google", razonSocial: "no sé xD" },
    { nombreEmpresa: "carlos", razonSocial: "no sé xD" },
    { nombreEmpresa: "anahí", razonSocial: "panaderia" },
  ]);
}

insertarDatosBDD().then(() => {
  app.listen(3002, async () => {
    await sequelize.sync();
    console.log("Escuchando en el puerto 3002");
  });
});
