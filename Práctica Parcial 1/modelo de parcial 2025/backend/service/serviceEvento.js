import Evento from "../models/modelsEvento.js";
import { Op, where } from "sequelize";

async function getAll() {
    return await Evento.findAll()
}

async function getAllByLugar(lugarEvento) {
    return await Evento.findAll({
        where: {lugarEvento: {[Op.like]: `${lugarEvento}`}}
    })
}

export default {getAll, getAllByLugar}