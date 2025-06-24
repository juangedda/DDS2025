/*Clase encargada de llamar a la API, obtener un resultado y devolverlo
Para llamar a una imagen externa se debe instalar el paquete node-fetch --> npm i mode fetch, aparecerá en "dependences" 
y creará una carpeta Node_modules, al aparecer acá si borramos una carpeta (importante al mometo de subir el proyecto a git pq pesa mucho),
vamos a poder poner luego npm install y volver a instalar todas las dependencias */

import {Posts} from "../models/Posts.js"
import fetch from "node-fetch"

async function obtenerPosts(){
    const result = []
    const url = "https://jsonplaceholder.typicode.com/posts"

    try{
        const promesa = await fetch(url) //funciona como get

        const data = await promesa.json //devuelve el resultado de la API en formato json, receta para hacer siempre este tipo de procesos

        data.forEach(element => {
            const postAux = new Posts()
            postAux.body = element.body
            postAux.id = element.id
            postAux.title = element.title // crea los datos del eelemnto actual

            result.push(postAux) // agrega al array el resultado
        });
    } catch (error){
        console.log("Error", error)
    }
}

export default{
    obtenerPosts
}
