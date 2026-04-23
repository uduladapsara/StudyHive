import api from "./api";

export const getExams = async () => (await api.get("/exams")).data;
export const createExam = async (data) => (await api.post("/exams", data)).data;
export const updateExam = async (id, data) => (await api.put(`/exams/${id}`, data)).data;
export const deleteExam = async (id) => (await api.delete(`/exams/${id}`)).data;
export const addMarks = async (id, data) => (await api.post(`/exams/${id}/add-marks`, data)).data;