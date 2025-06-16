import service from "../service/serviceEvento.js"
import Express from "express"

const router = Express.Router()

router.get("/evento", async (req, res) => {
    const lugarEvento = req.query.lugarEvento

    if (lugarEvento != undefined && lugarEvento != ""){
        const data = await service.getAllByLugar(lugarEvento)
        res.json(data)
    } else {
        const data = await service.getAll()
        res.json(data)
    }
})

export default router