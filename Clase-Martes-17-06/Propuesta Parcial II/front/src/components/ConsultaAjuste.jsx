import React from "react";
import { Link } from "react-router-dom";

export default function Consulta({ rows, onVolver }) {
    return (
        <>
            <div className="container">
                <h5>Consulta de Ajustes de Stock</h5>
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Id del Producto</th>
                            <th>Fecha</th>
                            <th>Motivo</th>
                            <th>Cantidad de Ajuste</th>
                            <th>Stock Anterior</th>
                            <th>Stock Nuevo</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows && rows.map((e, index) => {
                            return (
                                <tr key={index + 1}>
                                    <td>{e.Producto_id}</td>
                                    <td>{e.Fecha}</td>
                                    <td>{e.Motivo}</td>
                                    <td>{e.CantidadAjuste}</td>
                                </tr>
                            );
                            })}
                    </tbody>
                </table>
                <button className="btn btn-secondary" onClick={onVolver}>Volver</button>
                <Link className="btn btn-primary" to="/">Volver al menu</Link>
            </div>
        </>
    )
}