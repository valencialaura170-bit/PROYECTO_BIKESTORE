import axios from 'axios';

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const api = axios.create({ baseURL: `${API_URL}/api` });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const imgUrl = (p) => (p ? (p.startsWith('http') ? p : `${API_URL}${p}`) : null);
export const errMsg = (e) => e?.response?.data?.message || 'Servicio no disponible temporalmente';

export default api;
