import fs from 'fs/promises'

const ruta = './personas.json'

async function cargarPersonas() {
  const datos = await fs.readFile(ruta, 'utf-8');
  return JSON.parse(datos)
}

function calcularPromedio(vector){
    const cant = vector.length
    let total = 0
    vector.forEach(element => {
        total += element.edad
    });

    if (cant != 0 && total != 0){
        return Math.round(total / cant, 0)
    } else {
        console.log("No se obtuvo alguno de los datos necesarios")
        return 0
    }
}

const datos = await cargarPersonas()
const prom = calcularPromedio(datos)
console.log(prom)

function encontrarMenorEdad(vector) { 
    let menoresEdad = []

    let minimo = vector[0].edad

    vector.forEach(x => {
        if (x.edad < minimo){
            minimo = x.edad
        }
    })

    vector.forEach(x => {
        if (x.edad === minimo){
            menoresEdad.push(x)
        }
    })
    
    return menoresEdad
}


let menorEdad = encontrarMenorEdad(datos)
console.log(menorEdad)

function encontrarGomez(vector){
    let gomez = []

    vector.forEach(x => {
        if (x.apellido === "GOMEZ"){
            gomez.push(x)
        }
    })

    let nombres = gomez.map(x => x.nombre)
    nombres.sort()


    let nombresDesdeN = []
    let comenzar = false

    for (let nombre of nombres) {
        if (comenzar || nombre[0].toUpperCase() === 'N') {
            comenzar = true
            nombresDesdeN.push(nombre)
        }
    }

    return nombresDesdeN
}

let gomezOrdenados = encontrarGomez(datos)
console.log(gomezOrdenados)


function sumaEdadesParImpar(vector){
    let suma = 0

    vector.forEach(x => {
        if ((x.nombre.length % 2) === 0 && (x.apellido.length % 2) != 0){
            suma += x.edad
        }
    })

    return suma
}

let suma = sumaEdadesParImpar(datos)
console.log(suma)

function objetoJsonCantidades(vector) {
    let mayores = 0
    let menores = 0
    let primeraMitad = 0
    let segundaMitad = 0

    vector.forEach(x => {
        if (x.edad > 18) {
            mayores += 1
        } else {
            menores+= 1
        }

        let primeraLetra = x.apellido[0].toUpperCase()
        if (primeraLetra >= 'A' && primeraLetra <= 'L') {
            primeraMitad += 1
        } else if (primeraLetra >= 'M' && primeraLetra <= 'Z') {
            segundaMitad += 1
        }
    })

    const valores = {
        mayores,
        menores,
        primeraMitad,
        segundaMitad
    }

    return valores
}

const valores = objetoJsonCantidades(datos)
console.log(valores)

function objetoJsonApellidos(vector) {
    let castillo = 0
    let diaz = 0
    let ferrer = 0
    let pino = 0
    let romero = 0

    vector.forEach(x => {
        if (x.apellido === "CASTILLO") {
            castillo += 1
        } else if (x.apellido === "DIAZ") {
            diaz += 1
        } else if (x.apellido === "FERRER") {
            ferrer += 1
        } else if (x.apellido === "PINO") {
            pino += 1
        } else if (x.apellido === "ROMERO") {
            romero += 1
        }
    })

    const valores = {
        castillo,
        diaz,
        ferrer,
        pino,
        romero
    }

    return valores
}

const cantidadesApellidos = objetoJsonApellidos(datos)
console.log(cantidadesApellidos)