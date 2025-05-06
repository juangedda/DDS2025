import Reserva from "../models/modelsReservas.js";
import { Op } from "sequelize";

async function getAll() {
  return await Reserva.findAll({
    order: [
      ["fechaReserva", "ASC"],
      ["numeroCancha", "ASC"],
    ],
  });
}

async function getAllByJugador(jugador) {
  return await Reserva.findAll({
    where: { nombreJugador: { [Op.startsWith]: jugador } },
    order: [
      ["fechaReserva", "ASC"],
      ["numeroCancha", "ASC"],
    ],
  });
}

export default {
    getAll,
    getAllByJugador
}

