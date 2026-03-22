import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/tasks';

const api = axios.create({
  baseURL: API_BASE_URL
});

export const fetchTasks = (search = '') => api.get(search ? `?q=${encodeURIComponent(search)}` : '');
export const addTask = (taskData) => api.post('', taskData);
export const updateTask = (id, taskData) => api.put(`/${id}`, taskData);
export const deleteTask = (id) => api.delete(`/${id}`);
