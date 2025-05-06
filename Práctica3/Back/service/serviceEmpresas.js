import Empresa from "../models/modelsEmpresas.js";
import { Op } from "sequelize";

async function getAll() {
  return await Empresa.findAll();
}

async function getAllByRazonSocial(razonSocial) {
  return await Empresa.findAll({
    where: {
      razonSocial: { [Op.like]: `${razonSocial}` },
    },
  });
}


export default {
    getAll,
    getAllByRazonSocial
}