import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("Pacientes", "", "", {
  dialect: "sqlite",
  storage: "./Pacientes.db",
});
