import sequelize from "../data/conexionBD.js";
import { DataTypes } from "sequelize";

const Empresa = sequelize.define(
  "empresas",
  {
    idEmpresa: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    nombreEmpresa: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [1, 30] },
    },
    razonSocial: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    timestamps: false,
  }
);


export default Empresa