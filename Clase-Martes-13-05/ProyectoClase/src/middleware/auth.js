// MIDDLEWARE DE AUTENTICACIÓN, capa intermedia que sirve para tener las validaciones para los endpoints
import {verifyToken} from "../utils/handlerJWT.js"


const authMiddleware = async (req, res, next) => {
    try{
        // si no tengo header de autenticacion, debe iniciar sesión
        if (!req.headers.authorization){
            return res.status(401).send("SIN TOKEN")
        }

        const token = req.headers.authorization.split(" ").pop
        const dataToken = await verifyToken(token)
        if (!dataToken){
            return res.status(401).send("TOKEN INVALIDO")
        }
    }
    catch(error){
        console.log(error)
        res.status(500).send("Error al autenticar usuario")
    }
}

export  {authMiddleware}