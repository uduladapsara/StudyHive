import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

const getStoredUser = () => {
  try {
    const rawUser = localStorage.getItem("studyhive_user");
    return rawUser ? JSON.parse(rawUser) : null;
  } catch {
    return null;
  }
};

api.interceptors.request.use((config) => {
  const user = getStoredUser();
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export default api;