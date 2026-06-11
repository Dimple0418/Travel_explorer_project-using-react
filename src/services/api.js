import axios from "axios";

const api = axios.create({
 baseURL: "https://travel-api-h8g7.onrender.com"
});

export default api;