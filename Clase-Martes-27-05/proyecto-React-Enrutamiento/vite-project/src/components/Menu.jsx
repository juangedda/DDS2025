import React from "react"
import { Link } from "react-router-dom"

export default function Menu(){
    return(
        <div className="d-flex flex-column bg-light vh-100 p3" style={{width: "250px"}}>
            <h4 className="text-center mb-4">Menú</h4>
            <ul className="nav flex-column">
                <li className="nav-item mb-2">
                    <Link to="/" className="nav-link text-dark">
                        <i className="bi bi-house-door-fill me-2"></i>
                        Home
                    </Link>
                </li>
                <li className="nav-item mb-2">
                    <Link to="/about" className="nav-link text-dark">
                        <i className="bi bi-info-circle-fill me-2"></i>
                        About
                    </Link>
                </li>
                <li className="nav-item mb-2">
                    <Link to="/contact" className="nav-link text-dark">
                        <i className="bi bi-envelope-fill me-2"></i>
                        Contact
                    </Link>
                </li>
                <li className="nav-item mb-2">
                    <Link to="/tiempo" className="nav-link text-dark">
                        <i className="bi bi-cloud-fill me-2"></i>
                        Tiempo
                    </Link>
                </li>
                <li className="nav-item mb-2">
                    <Link to="/Productos" className="nav-link text-dark">
                        <i className="bi bi-shop me-2"></i>
                        Productos
                    </Link>
                </li>
            </ul>
        </div>
    )
}