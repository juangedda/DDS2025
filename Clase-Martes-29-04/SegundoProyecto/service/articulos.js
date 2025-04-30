export const getArticuloById = (req, res) => {
    try{
        res.status(200)
        res.send("Se solicitó el artículo con  id: " + req.params.id)
    }

    catch(e){
        console.log(e)
        res.status(500).json({message: "Error"})
    }
}