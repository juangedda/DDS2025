import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from "react-hook-form"
import service from "../service/serviceAjusteStock.js"
import ConsultaAjuste from './ConsultaAjuste.jsx'

export default function Registro() {
    const [action, setAction] = useState("R")
    const [rows, setRows] = useState([])
    const {register, handleSubmit, formState: { errors }} = useForm()

    const onSubmit = async(data)=>{
        await service.saveAjusteStock(data)
        await loadData()
        setAction('C')
    }

    const loadData = async()=>{
        const data = await service.getAjusteStock()
        setRows(data)
    }

    const onVolver = ()=>{
        setAction('R')
    }

    const onConsulta = () => {
        loadData()
        setAction("C")
    }

    return (
        <>
            <div className='container'>
                {
                    action === "R" && (
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <h3>Registro de Ajustes de Stock</h3>
                            <div className='form-group'>
                                <label htmlFor="Producto_id">ID del Producto:</label>
                                <input type="number" className="form-control" id="Producto_id"  {...register("Producto_id", { required: 'Este campo es requerido' })}/>
                                {errors.Producto_id && <span className='error'>{errors.Producto_id.message}</span>}
                            </div>
                            
                            <div className='form-group'>
                                <label htmlFor="Fecha">Fecha:</label>
                                <input type="date" className="form-control" id="Fecha"  {...register("Fecha", { required: 'Este campo es requerido' })}/>
                                {errors.Fecha && <span className='error'>{errors.Fecha.message}</span>}
                            </div>

                            <div className='form-group'>
                                <label htmlFor="Motivo">Motivo</label>
                                <input type="text" className="form-control" id="Motivo"  {...register("Motivo", { required: 'Este campo es requerido' })}/>
                                {errors.Motivo && <span className='error'>{errors.Motivo.message}</span>}
                            </div>

                            <div className='form-group'>
                                <label htmlFor="CantidadAjuste">Cantidad del Ajuste:</label>
                                <input type="number" className="form-control" id="CantidadAjuste"  {...register("CantidadAjuste", { required: 'Este campo es requerido' })}/>
                                {errors.CantidadAjuste && <span className='error'>{errors.CantidadAjuste.message}</span>}
                            </div>

                            <div className="form-group text-center mt-3">
                                <button type="submit" className="btn btn-primary mx-1">Registrar</button>
                                <button type="reset" className="btn btn-secondary mx-1">Limpiar</button>
                                <Link className="btn btn-danger" to="/">Cancelar</Link>
                                <button className="btn btn-success mx-1" onClick={onConsulta}>Ir a Consultas</button>
                            </div>
                        </form>
                    )
                }
                {
                    action === 'C' && (
                        <ConsultaAjuste rows = {rows} onVolver={onVolver}></ConsultaAjuste>
                    )
                }
            </div>
        </>
    )
}