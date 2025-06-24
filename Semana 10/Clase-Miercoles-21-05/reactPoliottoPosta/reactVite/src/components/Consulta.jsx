import React, { useEffect, useState } from 'react'
import Tabla from './Tabla'
import Filtro from './FIltro'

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

    const filtrar = (filtro) => {
        const filtrados = filas.filter((x) => {
                x.nombre.includes(filtro)
            })
        setFilas(filtrados)
    }
    
    return (
    <div className='container'>
        <Filtro consultar={filtrar}></Filtro>
        <Tabla filas={filas}></Tabla>
    </div>
    ) //devolvemos adentro del contenedor los componentes, que al crearlos en jsx se vuelven etiquetas nuevas de HTML
}
