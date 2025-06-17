import axios from "axios"

const URL = 'http://localhost:3001/reservas'

const getReservas = async () => {
    /* 
    EN CASO DE TENER UN FILTRO!!!!
    const URL_BASE = 'http://localhost:3001/reservas';
    let url = URL_BASE;

    if (filtro) {
      url = ${URL_BASE}?nombre=${filtro};
    } 
    */
    const { data } = await axios.get(URL);
    return(data)
  };

async function saveReserva(data) {
    const response = await axios.post(URL, data)
    return response.data;
}

const getReservasFiltradas = async (dni) => {
  let url = URL;
  if (dni) {
    url += `?dni=${dni}`;
  }
  const { data } = await axios.get(url);
  return data;
};

export default {getReservas, saveReserva, getReservasFiltradas}