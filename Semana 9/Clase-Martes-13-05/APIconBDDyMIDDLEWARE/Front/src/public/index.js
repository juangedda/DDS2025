function recuperarReservas(nombreJugador) {
    var url = "";
  
    if (nombreJugador === "") {
      url = "http://127.0.0.1:3000/reservas";
    } else {
      url = "http://127.0.0.1:3000/reservas?jugador=" + nombreJugador;
    }
  
    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error("wawawawawa" + res.status);
        } else {
          return res.json();
        }
      })
      .then((data) => {
        const cuerpoTabla = document.getElementById("cuerpoTablaReserva");
        cuerpoTabla.innerHTML = "";
        data.forEach((x) => {
          const fecha = new Date(x.fechaReserva);
          const row = `<tr>
              <td>${x.idReserva}</td>
              <td>${
                fecha.getFullYear() +
                "/" +
                (fecha.getMonth() + 1) +
                "/" +
                fecha.getDate() +
                "-" +
                fecha.getHours()
              }</td>
              <td>${x.nombreJugador}</td>
              <td>${x.numeroCancha}</td>
              <td>${x.cantidadHoras}</td>
              <td>${x.pagada ? "Si" : "No"}</td>
              <td>${
                x.importe
                  ? x.importe.toLocaleString("es-AR", {
                      style: "currency",
                      currency: "ARS",
                    })
                  : ""
              }</td>
              </tr>`;
          cuerpoTabla.innerHTML += row;
        });
      })
      .catch((error) => {
        console.log(error);
      });
  }
  