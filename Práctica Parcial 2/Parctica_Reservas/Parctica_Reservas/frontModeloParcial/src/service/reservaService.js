import axios from "axios";

const URL = "http://localhost:3001/reservas";

const getReservas = async () => {
  const { data } = await axios.get(URL);
  return data;
};

async function saveReserva(data) {
  const response = await axios.post(URL, data);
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

const deleteReserva = async (id) => {
  const response = await axios.delete(`${URL}/${id}`);
  return response;
};

const updateReserva = async (id, data) => {
  const response = await axios.put(`${URL}/${id}`, data);
  return response;
};

export default {
  getReservas,
  saveReserva,
  getReservasFiltradas,
  deleteReserva,
  updateReserva,
};
