const arrayNumeros = [1, 35, 6, 54, 13, 3, 24]

arrayNumeros.forEach(e => console.log(e))

const mayores50 = arrayNumeros.filter(e => e > 50)
console.log("Mayores de 50", mayores50)

const preciosActualizados = arrayNumeros.map(e => e * 1.30)