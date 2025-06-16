const tipos = [
    {id:1, descripcion: 'Aceites'},
    {id:2, descripcion: 'Respuestos'},
    {id:3, descripcion: 'Insumos Maquinaria'},
    {id:4, descripcion: 'Aceites'}
]

async function recuperarProductos() {
    const $nombreProducto = document.getElementById("nombreProducto")
    const nombreProducto = $nombreProducto.value.trim()
    const $tbody = document.getElementById("productos")
    $tbody.innerHTML = ""
    let url = "http://localhost:3001/productos"

    if (nombreProducto){
        url = url + "?nombreProducto=" + nombreProducto
    }
    const respuesta = await fetch(url)
    const data = await respuesta.json()


    data.forEach(x => {
        const tipo = tipos.find(t => t.id === x.tipoProducto)
        const tipoDescripcion = tipo ? tipo.descripcion : "Desconocido"


        $tbody.innerHTML += `
        <tr>
            <td>${x.nombreProducto}</td>
            <td>${tipoDescripcion}</td>
            <td>${x.precioProducto}</td>
            <td>${x.marcaProducto}</td>
            <td>${x.a_reponer? "Sí" : "No"}</td>
        </tr>
        `
    });


}

