// src/api/api.js
import axios from 'axios';

const API_URL = 'http://localhost:4000/api'; 

const instance = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

export default instance;
