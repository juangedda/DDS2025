import express from "express";
import service from "../service/serviceVeterinaria.js";

const router = express.Router();

router.get("/pacientes", async (req, res) => {
  let v = null;

  const propietario = req.query.propietario;

  if (propietario) {
    v = await service.getAllByPropietario(propietario);
  } else {
    v = await service.getAll();
  }

  res.json(v);
});

router.get("/pacientes/:idPaciente", async (req, res) => {
  let v = null;

  const idPaciente = req.params.idPaciente;

  if (idPaciente) {
    v = await service.getPacienteById(idPaciente);
  } else {
    console.log("No se encontró un paciente con la ID");
  }

  res.json(v);
});

export default router;
