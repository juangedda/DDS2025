import React, { useState } from 'react'

export default function Formulario({setModo, onAceptar}) {

    const [nombre, setNombre] = useState("")
    const [marca, setMarca] = useState("")
    const [stock, setStock] = useState(0)
    
    const handleOnClick = () => {
        setModo("Consulta")
    }

    const handleOnAceptar = () => {
        onAceptar({
            nombre: nombre,
            marca: marca,
            stock: stock
        })
    }

  return (
    <>
        <h5>Nuevo Producto</h5>
        <form className='text-start' style={{width: 500}}>
            <div className="form-group">
                <label htmlFor="formGroupExampleInput">Nombre</label>
                <input onChange={(e) => setNombre(e.target.value)} type="text" class="form-control" placeholder="Ingresar Nombre de Producto"/>
            </div>
            <div className="form-group">
                <label htmlFor="formGroupExampleInput2">Marca</label>
                <input onChange={(e) => setMarca(e.target.value)} type="text" class="form-control" placeholder="Ingrese Marca"/>
            </div>
            <div className="form-group">
                <label htmlFor="formGroupExampleInput2">Stock</label>
                <input onChange={(e) => setStock(e.target.value)} type="number" class="form-control" placeholder="Ingrese Stock Inicial"/>
            </div>
        </form>
        <div>
            <button className='btn btn-primary mt-3' onClick={handleOnAceptar}>Aceptar</button> {/* Debe validar los datos, agregar el elemento y volver al estado consulta */}
            <button className='btn btn-secondary mt-9' onClick={handleOnClick}>Cancelar</button>
        </div>
    </>
    
  )
}
