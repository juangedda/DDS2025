import { Sequelize } from "sequelize";

const sequelize = new Sequelize("Reservas", "", "", {
  dialect: "sqlite",
  storage: "./reservas.db",
});

export default sequelize
