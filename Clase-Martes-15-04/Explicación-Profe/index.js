//Apuntes sobre el package.json en carpeta, se tiene que hacer eso primero para arrancar

/* en scripts se puede crear un script específico para q arranque siempre el main sin ejecutarlo con: 
"start" =  */


// Con los servicios exportados, se pueden importar en el index

import servicio from "./Service/Service";

(async function main(){ //una función será asíncrona cuando tiene que usar documentos
    console.log("Ingresando al Main...")
    const posts = await servicio.obtenerPosts //sin el await post será undefined pq la función es asíncrona y va a seguir para abajo en lugar de esperar a que busque lo necesario en la API
    console.log("*****************")
    console.log(posts) //deben estar exportados al package.json para usarlos, donde debe ser especificado "type" = "module"
})() //función auto-invocable


/* para ejecutar se debe hacer node index en terminal, si hay errores se pueden hacer console logs para ver dónde está el error */