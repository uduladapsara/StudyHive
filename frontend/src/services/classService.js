import api from "./api";

export const getClasses = async () => (await api.get("/classes")).data;
export const getClassById = async (id) => (await api.get(`/classes/${id}`)).data;
export const createClass = async (data) => (await api.post("/classes", data)).data;
export const updateClass = async (id, data) => (await api.put(`/classes/${id}`, data)).data;
export const deleteClass = async (id) => (await api.delete(`/classes/${id}`)).data;
export const addStudentToClass = async (id, data) => (await api.post(`/classes/${id}/add-student`, data)).data;