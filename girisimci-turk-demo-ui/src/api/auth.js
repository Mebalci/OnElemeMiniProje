import axios from "axios";

const API_URL = "https://localhost:7197/api/auth"; 
export const loginRequest = async (username, password) => {
  const response = await axios.post(`${API_URL}/login`, {
    username,
    password,
  });
  return response.data;
};
