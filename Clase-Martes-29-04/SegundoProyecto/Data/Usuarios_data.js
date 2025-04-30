import { Usuarios } from "../models/Usuarios";
import fetch from "node-fetch"

async function obtenerUsuarios(){
    const result = []

    try{
        const promesa = await fetch(url) //funciona como get

        const data = await promesa.json //devuelve el resultado de la API en formato json, receta para hacer siempre este tipo de procesos

        data.forEach(element => {
            const postAux = new Usuarios()
            postAux.id = element.id
            postAux.nombre = element.nombre

            result.push(postAux)
        });
    } catch (error){
        console.log("Error", error)
    }
}