import React from 'react'
import { Link } from 'react-router-dom'

export default function Principal() {
    return (
        <>
            <div className="container">
                <h3>Parcial Modelo 2</h3>
                <h5>Registro de Ajustes de Stock</h5>
                <nav className="navbar navbar-light bg-light">
                    <Link className="btn btn-primary" to="/ajuste">Registrar Ajuste de Stock</Link>
                </nav>
            </div>
        </>

    )
}