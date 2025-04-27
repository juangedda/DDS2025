import seedrandom from "seedrandom"

// Inicializar el generador con la semilla dada
const rng = seedrandom('1763519');

// Generar un millón de números aleatorios enteros
const totalNumbers = 1000000;
let numbers = [];

for (let i = 0; i < totalNumbers; i++) {
  numbers.push(rng.int32());
}

// Variables para requerimientos
let positivos = 0;
let negativos = 0;

let restoEspecifico = 0; // resto 0, 3, 5, o 6 al dividir por 7

let anteultimoDigitoContador = Array(10).fill(0); // índices 0 al 9

let menorValor = Number.MAX_SAFE_INTEGER;
let posicionMenor = -1;

let mismoSignoAnterior = 0;

let sumaSeisDigitos = 0;
let cantidadSeisDigitos = 0;

// Procesar todos los números
for (let i = 0; i < totalNumbers; i++) {
  const num = numbers[i];

  // Positivos / negativos
  if (num > 0) positivos++;
  else if (num < 0) negativos++;

  // Resto al dividir por 7
  const resto = Math.abs(num % 7);
  if ([0, 3, 5, 6].includes(resto)) restoEspecifico++;

  // Anteúltimo dígito (decenas)
  const numAbs = Math.abs(num);
  if (numAbs >= 10) {
    const decenas = Math.floor((numAbs % 100) / 10);
    anteultimoDigitoContador[decenas]++;
  } else {
    anteultimoDigitoContador[0]++; // si tiene un solo dígito, lo consideramos como decenas = 0
  }

  // Menor valor y su posición
  if (num < menorValor) {
    menorValor = num;
    posicionMenor = i + 1; // posición comienza en 1
  }

  // Mismo signo que el anterior
  if (i > 0) {
    const signoActual = Math.sign(num);
    const signoAnterior = Math.sign(numbers[i - 1]);
    if (signoActual === signoAnterior) mismoSignoAnterior++;
  }

  // Números con exactamente 6 dígitos (en valor absoluto)
  const longitud = numAbs.toString().length;
  if (longitud === 6) {
    sumaSeisDigitos += num;
    cantidadSeisDigitos++;
  }
}

// Promedio redondeado de los números con exactamente 6 dígitos
let promedioSeisDigitos = cantidadSeisDigitos > 0 ? Math.round(sumaSeisDigitos / cantidadSeisDigitos) : 0;

// Salida de resultados
console.log("Cantidad de positivos:", positivos);
console.log("Cantidad de negativos:", negativos);

console.log("Cantidad con resto 0, 3, 5 o 6 al dividir por 7:", restoEspecifico);

console.log("Contadores por anteúltimo dígito (decenas):", JSON.stringify(anteultimoDigitoContador));

console.log("Menor valor:", menorValor);
console.log("Posición del menor valor:", posicionMenor);

console.log("Cantidad de veces con mismo signo que el anterior:", mismoSignoAnterior);

console.log("Promedio redondeado de números con 6 dígitos:", promedioSeisDigitos);
