import React, { useState } from 'react'
import axios from "axios"

export default function Tabla({setAccion, items, setItems}) {
    const [filtro, setFiltro] = useState("")

    const handleOnClick = () => {
        setAccion("R")
    }

    const handleFiltrarClick = async () => {
        // llamar a la API y llenar la tabla

        let url = "http://localhost:4000/productos/"

        if(filtro){
            url = url + filtro
        }

        try {
            const {data} = await axios.get(url);
            setItems(data)
           } catch (error) {
            console.error('Error al obtener los datos:', error);
            throw error;
        }
        
    }

    const handleFiltrarChange = (event) => {setFiltro(event.target.value)}

  return (
    <>
    <div className="card shadow-sm py-1">
        <div className="card-body">
            <form className="row g-2 align-items-center">
                <div className="col-md-11">
                    <input onChange={handleFiltrarChange} type="text" className="form-control" placeholder="Buscar productos por nombre..." name="filtro" />
                </div>
                <div className="col-md-1">
                    <button onClick={handleFiltrarClick} type="button" className="btn btn-primary w-100">
                        Filtrar
                    </button>
                </div>
            </form>
        </div>
    </div>
    <table className="table table-striped container-xl mt-3">
        <thead>
            <tr>
                <th scope="col">Nombre</th>
                <th scope="col">Tipo</th>
                <th scope="col">Precio</th>
                <th scope="col">Marca</th>
                <th scope="col">A reponer</th>
            </tr>
        </thead>
        <tbody>
            {
                items.map((elemento, indice) => {
                    return(
                        <tr key={indice}>
                            <td>{elemento.nombre}</td>
                            <td>{elemento.tipo}</td>
                            <td>{elemento.precio}</td>
                            <td>{elemento.marca}</td>
                            <td>{elemento.a_reponer==="N" ? "No" : "Sí"}</td>
                        </tr>
                    )
                })
            }
        </tbody>
    </table>
    <button onClick={handleOnClick} className='btn btn-success'>Nuevo</button>
    </>
  )
}
