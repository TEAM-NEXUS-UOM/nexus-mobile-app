import api from "@/api/api";

import type { components, paths } from "@/api/schema";

export type LoginResponse = components["schemas"]["LoginResponse"];

export const login = async <LoginResponse>(email: string, password: string) => {
  console.log(email, password);
  const response = await api.post("/api/auth/login", {
    email: email,
    password: password,
  });

  return response.data;
};

export const checkAuth = async () => {
  const response = await api.get("/api/auth/me");
  return response.data;
};
