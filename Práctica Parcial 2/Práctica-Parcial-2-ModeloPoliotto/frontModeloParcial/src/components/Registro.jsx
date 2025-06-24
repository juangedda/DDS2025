import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from "react-hook-form"
import service from "../service/reservaService.js"
import Consulta from './Consulta.jsx'
import Modificador from './Modificador.jsx'
import axios from "axios"

export default function Registro() {
  const [action, setAction] = useState("R")
  const [rows, setRows] = useState([])
  const [item, setItem] = useState(null)
  const [filtro, setFiltro] = useState("")

  const {register, handleSubmit, formState: { errors }} = useForm()

  const onGuardar = async (data) => {
      if (!item?.id) {
        alert("ID de reserva no definido");
        return;
      }

      try {
        const response = await axios.put(
          `http://localhost:3001/reservas/${item.id}`,
          data
        );
        if (response.status === 200) {
          alert("Actualizado con éxito");
          setAction("C");
        }
      } catch (error) {
        console.error(error);
        alert("Ocurrió un error al actualizar la reserva");
      }
  }

    const onSubmit = async(data)=>{
        await service.saveReserva(data)
        await loadData()
        setAction('C')
    }

    const loadData = async()=>{
        const data = await service.getReservas()
        setRows(data)
    }

    const onVolver = ()=>{
      setAction('R')
    }

    const onConsulta = () => {
      loadData()
      setAction("C")
    }

    const onEliminar = async (data) => {
      try {
        const response = await axios.delete(`http://localhost:3001/reservas/${data.id}`)
        if (response.status === 200) {
          alert("Eliminado con éxito");
          loadData()
        }
      } catch (error) {
        console.error(error);
        alert("Ocurrió un error al eliminar la reserva");
      }
    };

    const onFiltroChange = (e) => {
      setFiltro(e.target.value);
    };
    
    const onFiltrar = async () => {
      try {
        const data = await service.getReservasFiltradas(filtro);
        setRows(data);
      } catch (error) {
        console.error("Error al obtener los datos:", error);
      }
    }

  return (
    <>
        <div className='container'>
            {
              action === "R" && (
                <form onSubmit={handleSubmit(onSubmit)}>
                    <h3>Registro de Reserva</h3>
                    <div className='form-group'>
                          <label htmlFor="Dni">DNI</label> {/* EL ID TIENE QUE SER IGUAL QUE COMO FIGURA EN EL BACK EN EL SERVICE*/}
                          <input type="text" className="form-control" id="Dni"  {...register("Dni", { required: 'Este campo es requerido' })}/>
                          {errors.Dni && <span className='error'>{errors.Dni.message}</span>}
                    </div>
                    <div className='form-group'>
                          <label htmlFor="FechaIngreso">Fecha de Ingreso:</label>
                          <input type="date" className="form-control" id="FechaIngreso"  {...register("FechaIngreso", { required: 'Este campo es requerido' })}/>
                          {errors.FechaIngreso && <span className='error'>{errors.FechaIngreso.message}</span>}
                    </div>
                    <div className='form-group'>
                          <label htmlFor="FechaSalida">Fecha de Salida:</label>
                          <input type="date" className="form-control" id="FechaSalida"  {...register("FechaSalida", { required: 'Este campo es requerido' })}/>
                          {errors.FechaSalida && <span className='error'>{errors.FechaSalida.message}</span>}
                    </div>
                    <div className='form-group'>
                          <label htmlFor="TipoEstadia">Tipo de Estadía</label>
                          <select className="form-control" id="TipoEstadia" {...register("TipoEstadia", { required: 'Este campo es requerido' })}>
                              <option value="Pension completa">Pensión completa</option>
                              <option value="Media pensión">Media Pensión</option>
                              <option value="Solo estadía">Solo estadía</option>
                          </select>
                          {errors.TipoEstadia && <span className='error'>{errors.TipoEstadia.message}</span>}
                    </div>
                    <div className='form-group'>
                          <label htmlFor="Huespedes">Huespedes:</label>
                          <input type="number" className="form-control" id="Huespedes"  {...register("Huespedes", { required: 'Este campo es requerido' })}/>
                          {errors.Huespedes && <span className='error'>{errors.Huespedes.message}</span>}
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
                <Consulta rows = {rows} onVolver={onVolver} setItem={setItem} setAction={setAction} onEliminar={onEliminar} onFiltrar={onFiltrar} onFiltroChange={onFiltroChange}></Consulta>
              )
            }
            {
              action === 'M' && (
                <Modificador item={item} setAction={setAction} onGuardar={onGuardar}></Modificador>
              )
            }
        </div>
    </>
  )
}
