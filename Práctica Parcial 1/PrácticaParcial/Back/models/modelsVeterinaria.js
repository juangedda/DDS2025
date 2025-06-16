import { sequelize } from "../data/conexionBDD.js";
import { DataTypes } from "sequelize";

export const Paciente = sequelize.define(
  "Paciente",
  {
    idPaciente: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },

    nombreMascota: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    propietario: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    telefono: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    timestamps: false,
    sequelize,
  }
);
