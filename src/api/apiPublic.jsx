// apiPublic.js
import axios from "axios";

const API_PUBLIC = axios.create({
    baseURL: "http://idims-assignment.local/api",
    withCredentials: false,
});

export default API_PUBLIC;
