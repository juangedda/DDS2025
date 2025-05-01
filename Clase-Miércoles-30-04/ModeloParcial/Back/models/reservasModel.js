import { sequelize } from "../data/conexionDB.js";
import { DataTypes } from "sequelize";

export const Reserva = await sequelize.define("Reserva", {
    idReserva: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { len: [1, 30]} // 30 caracteres como máximo

    },
    cancha: {
        type: DataTypes.INTEGER,
        allowNull: false,
        
    },
    pagada: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
        
    }
},
{
 timestamps: false, // para que no genere columnas de auditoría
 sequelize //lo liga a sequelize
}) 
// Nombre, clase con sus atributos, otro obj con configuraciones y atributos extra del modelo
// La clase tiene un atributo (que también será una clase) por cada columna que corresponda en la tabla.