import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

// Crear componente saludo (ahora en carpeta components/saludo)

import Saludo from './components/saludo/Saludo';

// Ejercicio que nos dieron de crear un cuadrito del clima (falta terminar)

import Tiempo from './components/tiempo/tiempo';

//HOOK ---> variable con su función setter

function App() {

  const [contador, setContador] = useState(0) //creo un contador por medio de una funcion setContador, definiendolo por medio de un hook "useState" que lo inicializa con un valor 0



  return (
    <div>
      <h1>Mi primer app con React</h1>
      <Saludo nombre="Estudiantes"></Saludo>
      <p>Has hecho click {contador} veces</p>
      <button onClick={() => setContador(contador + 1)}>Incrementar contador</button>

      <Tiempo ciudad=""></Tiempo>
    </div>
  );
}

export default App;
