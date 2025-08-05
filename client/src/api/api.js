// src/api/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/auth', // ajuste conforme seu backend
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
