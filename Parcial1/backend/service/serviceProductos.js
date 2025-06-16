import Producto from "../models/modelsProductos.js"
import { Op, where } from "sequelize"

async function getAllSinReposicion(){
    return await Producto.findAll({
        where: {a_reponer: false}
    })
}

async function getAllByNombre(nombreProducto){
    return await Producto.findAll({
        where: {
            a_reponer: false,
            nombreProducto: {[Op.like]: `%${nombreProducto}`}
        }
    })
}

export default {getAllSinReposicion, getAllByNombre}