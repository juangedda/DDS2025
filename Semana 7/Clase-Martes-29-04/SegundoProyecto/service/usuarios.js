export const getUsuariosById = (req, res) => {
    try{
        res.status(200)
        res.send("Se solicitó el usuario con  id: " + req.params.id)
    }

    catch(e){
        console.log(e)
        res.status(500).json
    }
}