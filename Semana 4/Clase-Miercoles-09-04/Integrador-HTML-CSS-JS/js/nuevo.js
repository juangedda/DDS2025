const $btn = document.getElementById("btn-aceptar")

$btn.addEventListener("click", registrarAuto)

function registrarAuto(){
    //Obtener objetos del DOM
    const $txtMarca = document.getElementById("marca")
    const $txtModelo = document.getElementById("modelo")
    const $txtAño = document.getElementById("año")
    const $txtPrecio = document.getElementById("precio")

    //Tomar datos del DOM
    let marca = $txtMarca.value
    let modelo = $txtModelo.value
    let año = $txtAño.value
    let precio = $txtPrecio.value

    //Validar cada dato según el tipo

    //Crear objeto auto
    const nuevo = {
        marca: marca,
        modelo: modelo,
        año: año,
        precio: precio
    }

    // Recuperar datos del local storage
    const data = JSON.parse(localStorage.getItem('data')) || []
    
    // Agregar objeto nuevo
    data.push(nuevo)

    // Agregar los datos a la local storage
    localStorage.setItem('data', JSON.stringify(data))

    // Redirigir a la otra página
    alert("Se registró el auto con éxito")
    window.location.href="../index.html"
}