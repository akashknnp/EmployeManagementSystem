import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8081",
  auth: {
    username: "akash",
    password: "akash@303"
  }
});

export default api;