import React, {useEffect, useState} from "react";
import productService from "../services/productService";

export default function productList(){
    const [products, setProducts] = useState([])
    
    useEffect(() => {
        productService.getAll().then(setProducts)
    }, [])

    return(
     <div className="container mt-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="mb-0 text-center">Lista de Productos</h2>
            <button className="btn btn-success">Agregar Producto</button>
        </div>
        <div className="table-responsive">
            <table className="table table-stripped table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Descripción</th>
                        <th>Precio</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => {
                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>{product.desc}</td>
                            <td>{product.price}</td>
                        </tr>
                    })}
                </tbody>
            </table>
        </div>
     </div>   
    )
}