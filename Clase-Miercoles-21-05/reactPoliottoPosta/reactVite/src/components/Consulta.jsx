import React, { useEffect, useState } from 'react'
import Tabla from './Tabla'

export default function Consulta() {
    const [filas, setFilas] = useState([])
    
    useEffect(() => {
        const data = consultarDatos()
        setFilas(data)
    }, [])

    const consultarDatos = () => {
        return [
            {codigo: 1, nombre: "test", marca: "acme", stock: 20},
            {codigo: 2, nombre: "test2", marca: "acme", stock: 100},
            {codigo: 3, nombre: "test3", marca: "acme", stock: 50}
        ]
    }

    return (
    <div className='container'>
        <Tabla filas={filas}></Tabla>
    </div>
    ) //devolvemos adentro del contenedor los componentes, que al crearlos en jsx se vuelven etiquetas nuevas de HTML
}
