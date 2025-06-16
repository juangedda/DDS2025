import sequelize from "../data/conexionBDD.js";
import { DataTypes } from "sequelize";

const Evento = sequelize.define("evento", {
    idEvento: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nombreEvento: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {len: [1, 30]}
    },
    fechaEvento: {
        type: DataTypes.DATE,
        allowNull: false
    },
    lugarEvento: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {len: [1, 30]}
    },
    enlaceEvento: {
        type: DataTypes.STRING,
        allowNull: true
    }
})

export default Evento