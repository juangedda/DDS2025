import Sequelize from "sequelize"

const sequelize = new Sequelize("Evento", "", "", {
    dialect: "sqlite",
    storage: "./conjunto.db"
})

export default sequelize