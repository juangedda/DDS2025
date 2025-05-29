import React, { useEffect, useState } from 'react'
//import Tabla from './Tabla'
//import Filtro from './Filtro'
import Formulario from './Formulario'

export default function Consulta() {
    const [filas, setFilas] = useState([])
    const [modo, setModo] = useState("Consulta")

    useEffect(() => {
        const data = consultarDatos()
        setFilas(data)
    }, [])

    const filtrar = (filtro) => {
        const filtradas = filas.filter((x) => {
            return x.nombre.includes(filtro)
        })
        setFilas(filtradas)
    }

    const handleOnClick = () => {
        setModo("Crear")
    }


    const consultarDatos = () => {
        return [
            { codigo: 1, nombre: 'TEST', marca: 'Acme', stock: 20 },
            { codigo: 2, nombre: 'TEST 2', marca: 'Acme', stock: 0 },
            { codigo: 3, nombre: 'TEST 3', marca: 'Acme', stock: 5 }
        ]
    }

    const onAceptar = (data) => {
        setFilas([...filas, data]) // le pasa el vector, copia del anterior (... representan su estado anterior), y el elem nuevo
        setModo("Consulta")
    } 

    return (
        <div className='container'>
            {/*<Filtro consultar={filtrar}></Filtro>
            <Tabla filas={filas}></Tabla>*/}

            {
                modo === "Consulta" && (
                    <>
                        <div className='text-end'>
                            <button onClick={handleOnClick} className='btn btn-primary'>Nuevo</button>
                        </div>
            
                        <table className="table">
                            <thead>
                                <tr>
                                    <th scope="col">#</th>
                                    <th scope="col">Nombre</th>
                                    <th scope="col">Marca</th>
                                    <th scope="col">Stock</th>
                                </tr>
                            </thead>
                        <tbody>
                            {consultarDatos().map((e, i)=>{
                                return (
                                    <tr key={i}>
                                        <td>{e.codigo}</td>
                                        <td>{e.nombre}</td>
                                        <td>{e.marca}</td>
                                        <td>{e.stock}</td>
                                    </tr>
                                )
                            })
                            }
                        </tbody>
                    </table>
                </>
                )
            }

            {
                modo !== "Consulta" && (
                    <Formulario setModo={setModo} onAceptar={onAceptar}></Formulario>
                )
            }
        </div>
    )
}
