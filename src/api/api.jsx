import axios from "axios";

const API = axios.create({
    baseURL: "http://idims-assignment.local/api", // Laravel API URL
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    } else {
        delete config.headers.Authorization;
    }
    return config;
});

export default API;
