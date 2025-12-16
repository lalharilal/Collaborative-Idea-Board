import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

export const IdeaApi = {
  list: (params = {}) => api.get("/ideas", { params }),
  get: (id) => api.get(`/ideas/${id}`),
  create: (payload) => api.post("/ideas", payload),
  vote: (id, payload) => api.post(`/ideas/${id}/vote`, payload),
  comment: (id, payload) => api.post(`/ideas/${id}/comments`, payload),
  updateStatus: (id, payload, adminKey) =>
    api.patch(`/ideas/${id}/status`, payload, {
      headers: { "x-admin-key": adminKey },
    }),
  remove: (id, adminKey) =>
    api.delete(`/ideas/${id}`, { headers: { "x-admin-key": adminKey } }),
  analytics: () => api.get("/analytics/summary"),
};

