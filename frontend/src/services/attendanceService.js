import api from "./api";

export const getAttendance = async () => (await api.get("/attendance")).data;
export const markAttendance = async (data) => (await api.post("/attendance", data)).data;
export const updateAttendance = async (id, data) => (await api.put(`/attendance/${id}`, data)).data;
export const deleteAttendance = async (id) => (await api.delete(`/attendance/${id}`)).data;