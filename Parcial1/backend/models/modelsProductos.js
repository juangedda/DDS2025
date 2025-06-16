import sequelize from "../data/conexionBDD.js"
import {DataTypes} from "sequelize"

const Producto = sequelize.define("producto", {
    idProducto: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    nombreProducto: {
        type: DataTypes.STRING,
        allowNull: false
    },
    marcaProducto: {
        type: DataTypes.STRING,
        allowNull: true
    },
    tipoProducto: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
    },
    precioProducto: {
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 0
    },
    a_reponer: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    }
},
{
    sequelize,
    timestamps: false
})

export default Producto