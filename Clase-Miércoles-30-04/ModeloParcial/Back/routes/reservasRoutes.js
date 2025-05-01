import express from "express"
import service from "../service/reservaService.js"

const router = express.Router()

router.get("/reservas", async (req, res) => { //ruta, callback de la ruta
    const reservas = await service.getAll()
    // res.status(200).json(reservas)
    res.json(reservas) // por default devuelte un codigo 200 (salió todo bien)
})

export default router
