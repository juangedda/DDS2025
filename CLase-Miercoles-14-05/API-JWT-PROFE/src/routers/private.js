import express, { Router } from "express";
import { Usuario } from '../models/usuarios.js'
import { Producto } from '../models/productos.js'
import { autorizar } from "../middlewares/autorizarJwt.js";

export const router = Router()
router.use(autorizar)

router.get('/productos',async (req, res) => {
    const productos = await Producto.findAll({})
    res.json(productos)
})

router.get('/usuarios', validarAdmin, async (req, res) => {
    const list = await Usuario.findAll({})
    res.json(list)
})

/* Ruta extra para obtener productos por ID (solución mía)
Creé el serviceProductos, que no existía

import {getAllByID} from "../service/serviceProductos.js"


router.get('/productos/:id',async (req, res) => {
    if (req.params.id != undefined && req.params.id != "") {
        const productos = await getAllByID(req.params.id);
        res.json(productos)
    } else {
    const productos = await Producto.findAll({})
    res.json(productos)
    }
}) */


// Ruta extra para obtener un producto por ID (solución profe)
router.get('/productos/:id',async (req, res) => {
    try{
        const {id} = req.params //desestructuración del objeto, busca el param con el nombre id

        const prod = await Producto.findOne({where: {id: id}})

        if (!prod){
            res.status(404).json({mensaje: "Producto inexistente"})
        } else {
            res.json(prod)
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({mensaje: "Error interno"})
    }
})  

async function validarAdmin(req, res, next){
    //
    const id = req.body.id
    //buscar el rol del usuario 
    //validar si NO tiene rol = "ADMIN" --> cierro request con 403
    //caso contrario next()

    const user = await Usuario.findOne({
        where: {
            id: id
        }
    })
    
    if(user){
        if(user.rol !== "admin") //esto es código duro, se podría consultar otra tabla de la base por ej.
        {
            res.status(403)
            res.send({mensaje: 'Usuario sin permisos'})
        }else{
            next()
        }
    }

}