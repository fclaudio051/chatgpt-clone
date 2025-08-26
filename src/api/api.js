import axios from "axios";

const URL_API = "http://localhost:5555/prompt";

export const makeRequest = async (message) => {
  if (!message || typeof message !== "string") {
    throw new Error("Mensagem inválida. Deve ser uma string.");
  }

  const { data } = await axios.post(URL_API, { text: message });
  return data;
};
