import { where, Op } from "sequelize";
import sequelize from "../models/database.js";

const getAll = async () => {
  const resultado = await sequelize.models.Reservas.findAll({
    attributes: [
      "Id",
      "Dni",
      "FechaIngreso",
      "FechaSalida",
      "TipoEstadia",
      "Huespedes",
    ],
    order: [["FechaIngreso", "ASC"]],
  });
  return resultado.map((p) => {
    return {
      id: p.dataValues.Id,
      Dni: p.dataValues.Dni,
      FechaIngreso: p.dataValues.FechaIngreso,
      FechaSalida: p.dataValues.FechaSalida,
      TipoEstadia: p.dataValues.TipoEstadia,
      Huespedes: p.dataValues.Huespedes,
    };
  });
};

const create = async (reserva) => {
  const resultado = await sequelize.models.Reservas.create({
    Dni: reserva.Dni,
    FechaIngreso: reserva.FechaIngreso,
    FechaSalida: reserva.FechaSalida,
    TipoEstadia: reserva.TipoEstadia,
    Huespedes: reserva.Huespedes,
  });

  return {
    Id: resultado.dataValues.Id,
  };
};

async function updateReserva(id, data) {
  const response = await sequelize.models.Reservas.findByPk(id);
  if (!response) return null;
  return await response.update(data);
}

async function deleteReserva(id) {
  const response = await sequelize.models.Reservas.findByPk(id);
  if (!response) return null;
  await response.destroy();
  return response;
}

async function getByDni(dni) {
  return await sequelize.models.Reservas.findAll({
    where: { Dni: { [Op.like]: `%${dni}%` } },
  });
}

export default {
  getAll,
  create,
  updateReserva,
  deleteReserva,
  getByDni
};
