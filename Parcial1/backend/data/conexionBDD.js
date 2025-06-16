import { Sequelize } from "sequelize"

const sequelize = new Sequelize("Productos", "", "", {
    dialect: "sqlite",
    storage: "./productos.db"
})

export default sequelize