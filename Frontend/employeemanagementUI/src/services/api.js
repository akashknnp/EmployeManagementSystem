import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9090",
  auth: {
    username: "akash",
    password: "akash@303"
  }
});

export default api;