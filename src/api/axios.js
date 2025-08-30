import axios from 'axios';

axios.defaults.withCredentials = true;

const API = axios.create({
  baseURL: 'http://localhost:8000/api', // or wherever your Laravel Sail is exposed
  withCredentials: true, // if you're using sanctum, keep this true
});

export default API;
