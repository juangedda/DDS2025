import React, { useState } from 'react'
import Tabla from './Tabla'
import Registro from "./Registro"

export default function ParcialUno() {
    const [accion, setAccion] = useState("Consulta")
    const [items, setItems] = useState([])


    return (
    <>
        <div className='Container'>

            {
                /* RENDERIZADO CONDICIONAL */
                accion === "Consulta" && (<Tabla setAccion={setAccion} items = {items} setItems={setItems}></Tabla>)
            }
            {
                accion !== "Consulta" && (<Registro setAccion={setAccion}></Registro>)
            }
        </div>
    </>
    
  )
}
