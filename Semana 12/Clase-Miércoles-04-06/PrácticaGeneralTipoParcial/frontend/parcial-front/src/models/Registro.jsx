import axios from 'axios'
import React, { useState } from 'react'

export default function Registro({setAccion}) {
  const [nombre, setNombre] = useState("")
  const [tipo, setTipo] = useState(1)
  const [precio, setPrecio] = useState(0)
  const [marca, setMarca] = useState("")
  const [aReponer, setAReponer] = useState("N")


  const handleOnCancelarClick = async () => {
    // Validar primero y luego llamar al post

    const data = {
      nombre: nombre,
      marca: marca,
      tipo: tipo,
      precio: precio,
      a_reponer: aReponer
    }

    const response = await axios.post("http://localhost:4000/productos", data)
    if(response.status === 200){
      alert("Registrado con éxito")
      setAccion("Consulta")
    }
}

const handleOnAceptarClick = () => {
  setAccion("Consulta")
}


  return (
    <>
    <h5>Nuevo Producto</h5>
      <form style={{width: 500}}>
        <div className="form-group">
          <label >Nombre</label>
          <input onChange={(e) => {setNombre(e.target.value)}} type="text" className="form-control"/>
        </div>
        <div className="form-group">
          <label >Tipo</label>
          <select onChange={(e) => {setTipo(e.target.value)}} className='form-control'>
            <option value={1}>Aceites</option>
            <option value={2}>Repuestos</option>
            <option value={3}>Insumos Maquinaria</option>
            <option value={4}>Varios</option>
          </select>
        </div>
        <div className="form-group">
          <label >Precio</label>
          <input onChange={(e) => {setPrecio(e.target.value)}} type="number" className="form-control"/>
        </div>
        <div className="form-group">
          <label >Marca</label>
          <input onChange={(e) => {setMarca(e.target.value)}} type="text" className="form-control"/>
        </div>
        <div className="form-group">
          <label>Para Reponer?</label>
          <select onChange={(e) => {setAReponer(e.target.value)}} className='form-control'>
            <option value={"S"}>Sí</option>
            <option value={"N"}>No</option>
          </select>
        </div>
      </form>
      <div>
        <button onClick={handleOnAceptarClick} className='btn btn-primary mt-3'>Aceptar</button>
        <button onClick={handleOnCancelarClick}  className='btn btn-secondary mt-3'>Cancelar</button>
      </div>
    </>
  )
}
