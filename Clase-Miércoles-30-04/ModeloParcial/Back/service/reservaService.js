import { Reserva } from "../models/reservasModel.js";
import { Op } from "sequelize";

async function getAll(){ // Async pq trabaja con modelos importadors de models
    return await Reserva.findAll({}) // select * from Reservas
}

async function getAllByJugador(jugador){
    return await Reserva.findAll({
        where: {
            nombre: { [Op.like]: `${jugador}%` } // busca el nombre q empiece con el nombre del jugador con el % al final, $ es una cadena variable q permite buscar la cadena del jugador q se busca
        }
    }) // select * from Reservas where nombre like el nombre de la variable ingresada
} 


export default{
    getAll,
    getAllByJugador
}