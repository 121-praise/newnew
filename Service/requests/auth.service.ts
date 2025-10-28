import { LoginData } from "@/models/Auth";
import http from "../http";

export const AuthService = {
  loginUser(data: LoginData) {
    return http.post("/auth/sign-in", data);
  },
};
