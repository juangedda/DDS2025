import service from "../service/serviceProductos.js"
import Express from "express"

const router = Express.Router()

router.get("/productos", async (req, res) => {
    const nombreProducto = req.query.nombreProducto

    if(nombreProducto != undefined && nombreProducto != ""){
        const data = await service.getAllByNombre(nombreProducto)
        res.json(data)
    } else {
        const data = await service.getAllSinReposicion()
        res.json(data)
    }
})

router.post('/productos', async (req, res) => {
    const {nombreProducto, marcaProducto, tipoProducto, precioProducto, a_reponer} = req.body
  
    if (!nombreProducto || tipoProducto == null || precioProducto == null) {
        return res.status(400).json({ error: 'Faltan campos obligatorios' })
    }
  
    const nuevoProducto = await Producto.create({
        nombreProducto,
        marcaProducto,
        tipoProducto,
        precioProducto,
        a_reponer
    })
})
    

export default router