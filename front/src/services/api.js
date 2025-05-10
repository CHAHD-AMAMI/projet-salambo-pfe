import axios from 'axios';

// Create API instance with default config
const api = axios.create({
  baseURL: 'http://localhost:4000', // Use port 3001 to match backend
  withCredentials: true,
});

// Add authentication token to all requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api; 