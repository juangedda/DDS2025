import React from 'react'

export default function Filtro() {


    return (
        <div className='card' style={{ width: 200 }}>
            <div className='card-body'>
                <form>
                    <div classname="row mb-3">
                        <label htmlFor="exampleInputEmail1" classname="form-label">Filtrar por nombre</label>
                        <input type="text" className="form-control" i/>
                    </div>
                    <button type="submit" className="btn btn-primary">Filtrar</button>
                </form>

            </div>
        </div>
    )
}
