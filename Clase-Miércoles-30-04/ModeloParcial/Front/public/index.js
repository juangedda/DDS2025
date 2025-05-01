async function recuperarReservas() {
    const $jugador = document.getElementById("jugador")
    const nombreJugador = $jugador.value.trim()
    const $tbody = document.getElementById("tbody")
    let url = "http://localhost:3001/reservas"

    if (nombreJugador){
        url = url + "?jugador=" + nombreJugador
    }
    const respuesta = await fetch(url)
    const data = respuesta.json()


    // cargar dinamicamente la tabla
    data.forEach(x => {
        $tbody.innerHTML += `
        <tr>
            <td>${element.id}</td>
            <td>${element.jugador}</td>
            <td>${element.cancha}</td>
            <td>${element.pagada?"SI":"NO"}</td>
        </tr>
        `
    });


}