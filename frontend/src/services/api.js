import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://new-year-ylig.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

export const uploadImages = async (files) => {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append('images', file);
  });

  const { data } = await api.post('/surprises/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data.urls;
};

export const createSurprise = async (payload) => {
  const { data } = await api.post('/surprises', payload);
  return data.data;
};

export const getSurpriseById = async (id) => {
  const { data } = await api.get(`/surprises/${id}`);
  return data.data;
};

export default api;

