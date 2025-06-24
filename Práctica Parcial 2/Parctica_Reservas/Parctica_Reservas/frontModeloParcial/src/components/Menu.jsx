import React from "react";
import { Link } from "react-router-dom";

export default function Menu({ onConsulta }) {
  return (
    <>
      <div className="container">
        <h3>Parcial Modelo 2</h3>
        <h5>Registro de Reservas de Hotel</h5>
        <nav className="navbar navbar-light bg-light">
          <Link className="btn btn-primary" to="/registro">
            Registrar reserva
          </Link>
        </nav>
        <nav>
          <button className="btn btn-success " onClick={onConsulta}>
            Ir a consultas
          </button>
        </nav>
      </div>
    </>
  );
}
