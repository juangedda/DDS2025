import { Sequelize } from "sequelize";

const sequelize = new Sequelize("Empresas", "", "", {
  dialect: "sqlite",
  storage: "./empresas.db",
});

export default sequelize