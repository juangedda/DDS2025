import { Router } from "express"
import { getArticuloById } from "../service/articulos.js"

const router = Router()

router.get("/articulos/:id", getArticuloById)

export default router