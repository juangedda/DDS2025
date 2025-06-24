import { Sequelize } from "sequelize";

// CONEXIÓN A BASE DE DATOS
export const sequelize = new Sequelize("reservas", "", "", {
    dialect: "sqlite",
    storage: "./reservas.db"
}) // nombre base de datos, usuario, pswd, reglas