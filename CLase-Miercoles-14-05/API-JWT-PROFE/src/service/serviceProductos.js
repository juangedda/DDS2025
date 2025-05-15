import Producto from "../models/productos.js";
import { Op } from "sequelize";

async function getAllByID(id) {
  return await Producto.findAll({
    where: { id: { [Op.like]: `${id}%` } },
  });
}

export {
    getAllByID
}