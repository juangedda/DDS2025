import React, { useState } from 'react'

// función consultar vendría de consulta en un prop en <Filtro consultar={filtrar}></Filtro>

export default function Filtro({consultar}) { // se puede pasar x props una función
    const [texto, setTexto] = useState()

    const cuandoCambia = (e) => {
        setTexto(e.target.value)
    } // función handle para onChange, en español sería cuandoCambia

    const handleOnClick = () => {
        consultar(texto)
    }
    
    return (
        <div className='card'>
            <div className='card-body'>
                <form>
                    <div classname="row mb-3">
                        <label htmlFor="exampleInputEmail1" classname="form-label">Filtrar por nombre</label>
                        <input type="text" onChange={(e) => {cuandoCambia(e)}} className="form-control" i/>
                    </div>
                    <button type="submit" className="btn btn-primary" onClick={handleOnClick()}>Filtrar</button>
                </form>

            </div>
        </div>
    )
}
