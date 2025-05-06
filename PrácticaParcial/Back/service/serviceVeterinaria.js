import { Paciente } from "../models/modelsVeterinaria.js";
import { Op } from "sequelize";

async function getAll() {
  return await Paciente.findAll();
}

async function getAllByPropietario(propietario) {
  return await Paciente.findAll({
    where: {
      propietario: { [Op.like]: `${propietario}` },
    },
  });
}

async function getPacienteById(id) {
  return await Paciente.findOne({
    where: {
      idPaciente: { [Op.like]: `${id}` },
    },
  });
}

/* async function actualizarPacientePorId(id, nombreMascota, propietario, telefono) {
    const pac = await getPacienteById(id)

    if (!pac){
        console.log("No se encontró un paciente con esa id.")
    }else{
        pac.nombreMascota = nombreMascota
        pac.propietario = propietario
        pac.telefono = telefono

        await pac.save()
    }
}

async function borrarPacientePorId(id) {
    const pac = await getPacienteById(id)

    if (!pac){
        console.log("No se encontró un paciente con esa id.")
    }else{
        await pac.destroy()
    }
}
*/

export default {
  getAll,
  getAllByPropietario,
  getPacienteById,
};
