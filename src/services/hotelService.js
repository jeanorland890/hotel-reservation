import { api } from "./api";

export const clientsApi = {
  list: () => api.get("/clients"),
  create: (data) => api.post("/clients", data),
  update: (id, data) => api.patch(`/clients/${id}`, data),
  remove: (id) => api.delete(`/clients/${id}`),
};

export const chambresApi = {
  list: () => api.get("/chambres"),
  create: (data) => api.post("/chambres", data),
  update: (id, data) => api.patch(`/chambres/${id}`, data),
  remove: (id) => api.delete(`/chambres/${id}`),
};

export const reservationsApi = {
  list: () => api.get("/reservations"),
  create: (data) => api.post("/reservations", data),
  update: (id, data) => api.patch(`/reservations/${id}`, data),
  remove: (id) => api.delete(`/reservations/${id}`),
};

export const paiementsApi = {
  list: () => api.get("/paiements"),
  create: (data) => api.post("/paiements", data),
  update: (id, data) => api.patch(`/paiements/${id}`, data),
  remove: (id) => api.delete(`/paiements/${id}`),
};