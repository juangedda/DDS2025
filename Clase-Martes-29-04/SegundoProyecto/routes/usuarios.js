import { Router } from "express"
import { getUsuariosById } from "../service/usuarios.js"

const router = Router()

router.get("/usuarios/:id", getUsuariosById)

export default router