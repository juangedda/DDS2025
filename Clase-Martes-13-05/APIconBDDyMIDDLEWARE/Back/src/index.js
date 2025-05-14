import Express from "express";
import Cors from "cors";
import data from "./data/conexionBDD.js";
import sequelize from "./data/conexionBDD.js";
import Reserva from "./models/modelsReservas.js";
import router from "./routes/routesReservas.js";

const app = Express();
app.use(Express.json());
app.use(Cors());
app.use(router);

async function insertarDatosBDD() {
  await data.sync({ force: true });
  await Reserva.bulkCreate([
    {
      fechaReserva: "2025-04-28 13:00",
      nombreJugador: "Tomás Brenner",
      numeroCancha: 1,
      pagada: true,
      importe: 50000,
    },
    {
      fechaReserva: "2025-04-28 13:00",
      nombreJugador: "walter",
      numeroCancha: 2,
      pagada: false,
    },
    {
      fechaReserva: "2025-04-28 13:00",
      nombreJugador: "enrique",
      numeroCancha: 22,
      pagada: true,
      importe: 500,
    },
  ]);
}

insertarDatosBDD().then(() => {
  app.listen(3000, async () => {
    await sequelize.sync();
    console.log("Escuchando en el puerto 3000");
  });
});
