import React from "react";

export default function Tabla() {
  return (
    <>
      <table className="table table-dark table-striped">
        <thead>
          <tr>
            <th scope="col">Código</th>
            <th scope="col">Nombre</th>
            <th scope="col">Marca</th>
            <th scope="col">Stock</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>A</td>
            <td>ACME</td>
            <td>100</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
