// apiPublic.js
import axios from "axios";

const API_PUBLIC = axios.create({
    baseURL: "http://localhost:8000/api",
    withCredentials: false,
});

export default API_PUBLIC;
