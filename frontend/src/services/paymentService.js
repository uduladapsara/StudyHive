import api from "./api";

export const getPayments = async () => (await api.get("/payments")).data;
export const createPayment = async (data) => (await api.post("/payments", data)).data;
export const updatePayment = async (id, data) => (await api.put(`/payments/${id}`, data)).data;
export const deletePayment = async (id) => (await api.delete(`/payments/${id}`)).data;