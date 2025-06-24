import express from "express";
import service from "./src/services/reservas.service.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

app.get("/reservas", async (req, res) => {
  try {
    if (req.query.dni != undefined && req.query.dni != "") {
      const reservas = await service.getByDni(req.query.dni);
      res.json(reservas);
    } else {
      const reservas = await service.getAll();
      res.json(reservas);
    }
  } catch (Error) {
    res.status(500).send({ mensaje: "Ha ocurrido un error interno." });
  }
});

app.post("/reservas", async (req, res) => {
  try {
    const reservaId = await service.create(req.body);
    return res.json(reservaId);
  } catch (error) {
    console.log(error);
    res.status(500).send({ mensaje: "Ha ocurrido un error interno." });
  }
});

app.put("/reservas/:id", async (req, res) => {
  try {
    const actualizar = await service.updateReserva(req.params.id, req.body);
    if (actualizar) {
      res.json(actualizar);
    } else {
      res.status(400).json.send({ mensaje: "Error" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({ mensaje: "Ha ocurrido un error interno." });
  }
});

app.delete("/reservas/:id", async (req, res) => {
  const eliminado = await service.deleteReserva(req.params.id);
  if (eliminado) {
    res.json(eliminado);
  } else {
    res.status(404).json({ message: "Reserva no encontrada" });
  }
});

app.listen(3001, () => {
  console.log("Servidor iniciado en el puerto 3001");
});
