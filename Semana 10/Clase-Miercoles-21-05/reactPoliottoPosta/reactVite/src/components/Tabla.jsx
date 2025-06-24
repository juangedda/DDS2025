// para armar el esqueleto de un componente: escribir rcf ---> enter

import React, { useEffect, useState } from 'react'

export default function Tabla({filas}) {
    // variables de estado

    const [totalFilas, setTotalFilas] = useState(0) 
    /* desestructuración del array: [var, funCIonVar]
       useState() lleva adentro de los parentesis el valor inicial */


    // funciones handle (manejadoras de eventos)

    /* Si la tabla tuviera un filtro de ordenamiento por campo, o una exportación a PDF son funciones handle */

    useEffect(() => {
        setTotalFilas(filas.length)
    }) // cuando se dibuje el componente, se ejecuta este hook y nos devuelve la variable de estado inicializada con la cant de filas

    // funciones auxiliares


    /* HTML con JS (JSX). Instalar dependencia de bootstrap react en caso de querer usar plantillas bootstrap
       npm i react-bootstrap y en el index.html copiar:
       <link
            rel="stylesheet"
            href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
            integrity="sha384-T3c6CoIi6uLrA9TneNEoa7RxnatzjcDSCmG1MXxSR1GAsXEV/Dwwykc2MPK8M2HN"
            crossorigin="anonymous"
        />

        (sacado de la página react bootstrap)

       HTML to JSX (extensión) ---> click derecho y convertir en caso de copiar y pegar directo de bootstrap

       Es preferible usar componentes de React Bootstrap antes que los de bootstrap, aunque también los toma si cambiamos
       el class por className
       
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
                    {filas.length === 0 &&
                        (
                            <tr>
                                <td colSpan={4}>{"No hay registros disponibles"}</td>
                            </tr>
                        )}
                </tbody>
            </table>
            <div className='text-end'>Total de registros: {totalFilas}</div>
        </>
    ) // lo que se devuelve, se hace adentro de paréntesis
}

/* 
<></> ---> div vacío, todo lo que tenga este html lo tendrá el div superior a este (el root o divs inferiores a este) 
todo lo que se quiere dibujar va en un solo div 

BOOTSTRAP EN REACT

Se usa className para los nombres de los componentes que usan bootstrap
*/