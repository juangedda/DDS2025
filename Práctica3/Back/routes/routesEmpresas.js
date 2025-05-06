import express from "express";
import service from "../service/serviceEmpresas.js";

const router = express.Router();

router.get("/empresas", async (req, res) => {
  let v = null;

  const razonSocial = req.query.razonSocial;

  if (razonSocial != undefined && razonSocial != "") {
    const v = await service.getAllByRazonSocial(razonSocial);
    res.json(v);
  } else {
    const v = await service.getAll();
    res.json(v);
  }
});

export default router;
