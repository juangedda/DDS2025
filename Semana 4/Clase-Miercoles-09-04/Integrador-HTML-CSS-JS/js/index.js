/*Cuando se carga el contenido del DOM, hacemos que se invoque a la función para que cargue la grilla
document.addEventListener("DOMContentLoaded", cargarData) Es una función de orden superior, pq es una función q llama a otra

function cargarData(){

} 

Método 1 para realizarlo */

// Método 2 más rápido con ARROW FUNCTION, pq solo la usa la escucha de evento y luego no se usa +
document.addEventListener("DOMContentLoaded", ()=>{
    /*const data = [
        {marca: "Renault", modelo: "Sandero", año: "2015", precio: 15000000},
        {marca: "Fiat", modelo: "600", año: "1990", precio: 50000000},
        { marca: 'Chevrolet', modelo: 'Cruze', año: 2019, precio: 23000000 },
        { marca: 'Citroen', modelo: 'C3', año: 2021, precio: 17000000 },
        { marca: 'Fiat', modelo: 'Cronos', año: 2023, precio: 21500000 }
    ]*/ // Vector de objetos
    const data = JSON.parse(localStorage.getItem("data")) || [] //nos permite sacar la data del local storage (datos que se encuentran guardados en la web)
    /* || [] --> indica que si está undefined la data, devuelta una lista vacía, es la manera simplificada de:
    const data = JSON.parse(localStorage.getItem("data")) == undefined ?[]:JSON.parse(localStorage.getItem("data")) 
    que es un if/else simplificado */

    /*Si tira un error --> debuguear con f12 y buscar el punto de interrupción */

    /*localStorage.setItem('data'), JSON.stringify({marca:'ACME, modelo:'Acme', año: 2015, precio: 0}))
    localStorage.getItem('data') 
    Permite que se cargue por la consola de la página web el dato y quede en la memoria de la web luego 
    Nos deja manejar el DOM, y hacer una grilla dinámica */

    const $tbody = document.getElementById("tabla-autos")
    data.forEach(x => {
        $tbody.innerHTML += `
            <row>
                <td>${x.marca}</td>
                <td>${x.modelo}</td>
                <td>${x.año}</td>
                <td>${x.precio}</td>
            </row>
        ` //Nos permite que se cree en el tbody todo el árbol con los datos sin tener que hacerlo 1x1, sacando los datos específicos necesarios de la variable en cada caso
    })
})



