import React from 'react'

export default function Registro({setAccion}) {
  const handleOnCancelarClick = () => {
    setAccion("Consulta")
}

const handleOnAceptarClick = () => {
  setAccion("Consulta")
}


  return (
    <>
      <form>
        <div className="form-group">
          <label >Nombre</label>
          <input type="text" className="form-control"/>
        </div>
        <div className="form-group">
          <label >Tipo</label>
          <select className='form-control'>
            <option value={1}>Aceites</option>
            <option value={2}>Repuestos</option>
            <option value={3}>Insumos Maquinaria</option>
            <option value={4}>Varios</option>
          </select>
        </div>
        <div className="form-group">
          <label >Precio</label>
          <input type="number" className="form-control"/>
        </div>
        <div className="form-group">
          <label >Marca</label>
          <input type="text" className="form-control"/>
        </div>
        <div className="form-group">
          <label >Para Reponer?</label>
          <select className='form-control'>
            <option value={"S"}>Sí</option>
            <option value={"N"}>No</option>
          </select>
        </div>
      </form>
      <div>
        <button onClick={handleOnAceptarClick} className='btn btn-primary'>Aceptar</button>
        <button onClick={handleOnCancelarClick}  className='btn btn-secondary'>Cancelar</button>
      </div>
    </>
  )
}
