import axios from "axios";

const API = axios.create({
  baseURL: "https://complaint-gkx2.onrender.com",
});

export default API;
