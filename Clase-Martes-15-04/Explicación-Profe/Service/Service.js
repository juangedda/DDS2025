import datos from "../Data/Post_data.js"

async function obtenerPosts(){
    const result = await datos.obtenerPosts()
    return result
}

function obtenerUsers(){

}

export default{
    obtenerPosts,
    obtenerUsers
} //exporta funciones