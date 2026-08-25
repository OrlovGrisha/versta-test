import { http } from "@/shared/api/http";

const RESOURCE = "/api/orders";

export const orderApi = {
  create: (payload) => http.post(RESOURCE, payload),
  getById: (id) => http.get(`${RESOURCE}/${id}`),
  getAll: () => http.get(RESOURCE),
};
