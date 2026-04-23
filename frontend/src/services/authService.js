import api from "./api";

const register = async (data) => {
  const res = await api.post("/auth/register", data);
  return res.data;
};

const login = async (data) => {
  const res = await api.post("/auth/login", data);
  return res.data;
};

const getProfile = async () => {
  const res = await api.get("/auth/profile");
  return res.data;
};

export default { register, login, getProfile };