// instalar con npm express y nodemon


import express from "express"

const app = express()
const port = 3000

app.get("/", (req, res) => {
    res.send("Prueba")
})

app.get("/usuarios/:id", (req, res) => {
    res.send("Obteniendo usuario id: " + req.params.id) // declaracion de query params. Nos permite buscar via url con el parametro especifico
})

app.get("/posts", (req, res) => {
    res.send("Obteniendo post con id: " + req.query.id) // declaracion de query strings. Nos permite buscar via url con objeto especifico
})

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:$(port)`)
})