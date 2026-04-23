import api from "./api";

export const getStudents = async () => (await api.get("/students")).data;
export const getStudentById = async (id) => (await api.get(`/students/${id}`)).data;
export const createStudent = async (data) => (await api.post("/students", data)).data;
export const updateStudent = async (id, data) => (await api.put(`/students/${id}`, data)).data;
export const deleteStudent = async (id) => (await api.delete(`/students/${id}`)).data;