// para armar el esqueleto de un componente: escribir rcf ---> enter

import React, { useState } from 'react'

export default function Tabla({filas}) {
    // variables de estado

    const [totalFilas, setTotalFilas] = useState(0) 
    /* desestructuración del array: [var, funCIonVar]
       useState() lleva adentro de los parentesis el valor inicial */


    // funciones handle (manejadoras de eventos)

    /* Si la tabla tuviera un filtro de ordenamiento por campo, o una exportación a PDF son funciones handle */

    // funciones auxiliares


    /* HTML con JS (JSX). Instalar dependencia de bootstrap react en caso de querer usar plantillas bootstrap
       npm i react-bootstrap
       HTML to JSX (extensión) ---> click derecho y convertir en caso de copiar y pegar directo de bootstrap 
       
       Si el HTML tiene llaves adentro, ahí se escribe JS */
    return (
    <>
        <table className='table table-dark table-striped'>
            <thead>
                <tr>
                    <th scope="col">Código</th>
                    <th scope="col">Nombre</th>
                    <th scope="col">Marca</th>
                    <th scope="col">Stock</th>
                </tr>
            </thead>
            <tbody>
                {filas.length > 0 &&
                    (
                        filas.map((e, indice) => {
                            return (
                                <tr key={indice}>
                                    <td>{e.codigo}</td>
                                    <td>{e.nombre}</td>
                                    <td>{e.marca}</td>
                                    <td>{e.stock}</td>
                                </tr>
                            ) // dibujo dinámico de las filas de la tabla. El Map devuelve una colección proveniente de la colección. O sea que devuelve los datos de cada fila en una colección de HTML
                        })
                    )

                }
            </tbody>
        </table>
    </>
    ) // lo que se devuelve, se hace adentro de paréntesis
}

/* 
<></> ---> div vacío, todo lo que tenga este html lo tendrá el div superior a este (el root o divs inferiores a este) 
todo lo que se quiere dibujar va en un solo div 

BOOTSTRAP EN REACT

Se usa className para los nombres de los componentes que usan bootstrap
*/