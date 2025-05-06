import sequelize from "../data/conexionBDD.js";
import { DataTypes } from "sequelize";

const Reserva = sequelize.define("reservas", {
  idReserva: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  fechaReserva: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  nombreJugador: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { len: [1, 30] },
  },
  numeroCancha: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  pagada: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
  },
  importe: {
    type: DataTypes.DECIMAL(10, 2),
  },
},
{
    sequelize,
    timestamps: false
});

export default Reserva
