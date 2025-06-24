import React from "react";
import { Link } from "react-router-dom";

export default function Consulta({ rows, onVolver, setItem, setAction, onEliminar, onMenu, handleFiltrarChange, handleFiltrarClick}) {
  

  const handleModificar = (item) => {
    setItem(item)
    setAction("M")
  }

  const handleEliminar = (data)=>{
    onEliminar(data)
  }

  

  

  return (
    <>
      <div className="container">
        <h5>Consulta</h5>
        <div className="card shadow-sm py-1 mt-5">
                <div className="card-body">
                    <form className="row g-2 align-items-center">
                        <div className="col-md-11">
                            <input
                                type="text"
                                onChange={handleFiltrarChange} //sincronizar el estado filtro con el input
                                className="form-control"
                                placeholder="Buscar reserva por dni..."
                                name="filtro"
                            />
                        </div>
                        <div className="col-md-1">
                            <button onClick={handleFiltrarClick} type="button" className="btn btn-primary w-100">
                                Filtrar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Dni</th>
              <th>Fecha ingreso</th>
              <th>Fecha salida</th>
              <th>Tipo de servicio</th>
              <th>Huespedes</th>
              <th>Modificar</th>
              <th>Eliminar</th>
            </tr>
          </thead>
          <tbody>
            {rows && rows.map((e, index) => {
                return (
                  <tr key={index + 1}>
                    <td>{e.Dni}</td>
                    <td>{e.FechaIngreso}</td>
                    <td>{e.FechaSalida}</td>
                    <td>{e.TipoEstadia}</td>
                    <td>{e.Huespedes}</td>
                    <td>
                      <button className="btn btn-primary" onClick={() => {handleModificar(e)}}>Modificar</button>
                    </td>
                    <td>
                      <button className="btn btn-danger" onClick={()=>{handleEliminar(e)}}>Eliminar</button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
        <button className="btn btn-secondary" onClick={onVolver}>
          Volver
        </button>
        <button className="btn btn-primary" onClick={onMenu}>
          Menu
        </button>
      </div>
    </>
  );
}
