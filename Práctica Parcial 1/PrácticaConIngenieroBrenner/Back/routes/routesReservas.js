import service from "../service/serviceReservas.js";
import Express, { Router } from "express";

const router = Express.Router();

router.get("/reservas", async (req, res) => {
  if (req.query.jugador != undefined && req.query.jugador != "") {
    const data = await service.getAllByJugador(req.query.jugador);
    res.json(data);
  } else {
    const data = await service.getAll();
    res.json(data);
  }
});

export default router
