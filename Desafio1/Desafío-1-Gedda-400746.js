import seedrandom from "seedrandom"

var random = seedrandom(1763519)

let numerosAleatorios = Array.from({ length: 1000000 }, () => random.int32())

console.log("Cantidad de positivos: ", numerosAleatorios.filter(value => value > 0).length)
console.log("Cantidad de negativos: ", numerosAleatorios.filter(value => value < 0).length)

let restoCero = numerosAleatorios.filter(value => value % 7 == 0).length
let restoTres = numerosAleatorios.filter(value => value % 7 == 3).length
let restoCinco = numerosAleatorios.filter(value => value % 7 == 5).length
let restoSeis = numerosAleatorios.filter(value => value % 7 == 6).length

console.log("Cantidad de números cuyo resto al dividirlos en 7 es igual a 0: ", restoCero)
console.log("Cantidad de números cuyo resto al dividirlos en 7 es igual a 3: ", restoTres)
console.log("Cantidad de números cuyo resto al dividirlos en 7 es igual a 5: ", restoCinco)
console.log("Cantidad de números cuyo resto al dividirlos en 7 es igual a 6: ", restoSeis)

let sumaRestos = restoCero + restoTres + restoCinco + restoSeis

console.log("Cantidad de números cuyo resto al dividirlos en 7 es igual a 0, 3, 5 y 6: ", sumaRestos)

function obtenerAnteultimo(num){
    let numeroCadena = num.toString()
    let anteultDig = parseInt(numeroCadena[numeroCadena.length - 2])
    return anteultDig
}

function contarIndiceAnteultimo(vector){
    let cont = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    vector.forEach((x) => {
        let anteultimoDigito = obtenerAnteultimo(x)
        cont[anteultimoDigito] += 1
    })
    return cont
    }

let contador = contarIndiceAnteultimo(numerosAleatorios)
contador.forEach((x, i) => {console.log("Cantidad de números con el anteúltimo dígito ", i, " igual a su indice: ", x)})

console.log("Valores obtenidos: {" + contador.join(", ") + "}")

function obtenerMenorValor(vector) {
    let menorValor = Infinity
    let posicion = -1

    vector.forEach((x, i) => {
        if (x < menorValor) {
            menorValor = x
            posicion = i + 1
        }
    });

    return [menorValor, posicion]
}

let [menorValor, posicion] = obtenerMenorValor(numerosAleatorios)

console.log("Menor valor del arreglo:", menorValor, ". En la posición:", posicion)

function contarSignosIguales(vector){
    let cont2 = 0
    let anterior = null

    vector.forEach(x => {
        let valActual = Math.sign(x)
        if (anterior != null){
            let valAnterior = Math.sign(anterior)
            if (valActual == valAnterior){
                cont2 += 1
            }
        }
        anterior = x
    })

    return cont2
}

let contadorSignosIguales = contarSignosIguales(numerosAleatorios)

console.log("Cantidad de valores con el mismo signo: ", contadorSignosIguales)


function valoresSeisDig(vector){
    let valoresConSeisDig = vector.filter(x => Math.abs(x) >= 100000 && Math.abs(x) <= 999999)
    return valoresConSeisDig
}

function promSeisDig(vector){
    let cantidad = 0
    let sumatoria = 0

    vector.forEach(x => {
        cantidad += 1
        sumatoria += x
    })

    let prom = Math.round(sumatoria / cantidad)

    return prom
}

let arraySeisDig = valoresSeisDig(numerosAleatorios)
let promedioSeisDig = promSeisDig(arraySeisDig)

console.log("Promedio de los valores de seis dígitos: ", promedioSeisDig)