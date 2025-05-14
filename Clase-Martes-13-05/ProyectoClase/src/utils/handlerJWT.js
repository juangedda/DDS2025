import jwt from "jsonwebtoken"
import * as dotenv from "dotenv"

//Generar token de usuario

const tokenSign = async(usuario, rol, data) => {
    const token = jwt.sign({
        usuario: usuario,
        rol: rol,
        data: data
    },process.env.KEYTOKEN, {expiresIn: "1h"}) //crear archivo .env para las claves, ahí obtenemos el valor de la KEYTOKEN creada en ese archivo
    return token
}

const verifyToken = async (tokenJWT) => {
    try{
        return jwt.verify(tokenJWT, process.env.KEYTOKEN)
    }
    catch(error){
        console.log("Error")
        return false
    }
} 

export {tokenSign, verifyToken}