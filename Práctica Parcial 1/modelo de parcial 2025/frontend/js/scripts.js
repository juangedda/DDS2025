async function recuperarEventos() {
    const $lugarEvento = document.getElementById("lugarEvento")
    const nombreLugar = $lugarEvento.value.trim()
    const $tbody = document.getElementById("events")
    $tbody.innerHTML = ""
    let url = "http://localhost:3001/evento"

    if (nombreLugar){
        url = url + "?lugarEvento=" + nombreLugar
    }
    const respuesta = await fetch(url)
    const data = await respuesta.json()


    // cargar dinamicamente la tabla
    data.forEach(x => {

        $tbody.innerHTML += `
        <tr>
            <td>${x.idEvento}</td>
            <td>${x.nombreEvento}</td>
            <td>${x.fechaEvento}</td>
            <td>${x.lugarEvento}</td>
            <td>${x.enlaceEvento}</td>
        </tr>
        `
    });


}