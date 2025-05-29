import React from 'react'

export default function Formulario({setModo}) {

    const handleOnClick = () => {
        setModo("Consulta")
    }

  return (
    <>
        <div>Formulario</div>
        <button className='btn btn-secondary' onClick={handleOnClick}>Cancelar</button>
    </>
    
  )
}
