const arrayNumeros = [1, 35, 6, 54, 13, 3, 24]
console.log(arrayNumeros)
console.log("primer elemento: ", arrayNumeros[0])

arrayNumeros.push(55)
console.log("Aregamos el 55", arrayNumeros)

arrayNumeros.unshift(11)
console.log("Aregamos el 11 al principio", arrayNumeros)
console.log("Cant. de elementos", arrayNumeros.length)