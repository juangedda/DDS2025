import express from "express"
import service from "../service/reservaService.js"

const router = express.Router()

/*
 Modelo base que devuelve todo, o lo de un jugador especifico si lo tiene:


router.get("/reservas", async (req, res) => { //ruta, callback de la ruta
    const reservas = await service.getAll()
    res.status(200).json(reservas)
    res.json(reservas) // por default devuelte un codigo 200 (salió todo bien)
})

*/



// ENDPOINT GET:/reservas ---> permite obtener las reservas de canchas de padel según un parámetro por query llamado jugador
router.get("/reservas", async (req, res) => { //ruta, callback de la ruta
    let v = null

    // const {jugador} = req.query ---> desestructuración del obj
    const jugador = req.query.jugador

    if(jugador){
        v = await service.getAllByJugador(jugador)
    }else{
        v = await service.getAll()
    }

    res.json(v)
})

// si quiero todas las reservas del jugador Acme ---> localhost:3001/reservas?jugador=Acme gracias al query string definido arriba



export default router
