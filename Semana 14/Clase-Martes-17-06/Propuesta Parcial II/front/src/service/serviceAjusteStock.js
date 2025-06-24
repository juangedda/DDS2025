import axios from "axios"

const URL = 'http://localhost:3001/ajustes'

const getAjusteStock = async () => {
    const { data } = await axios.get(URL)
    return(data)
}

async function saveAjusteStock(data) {
    const response = await axios.post(URL, data)
    return response.data;
}

export default {getAjusteStock, saveAjusteStock}