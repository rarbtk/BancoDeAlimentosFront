
import { apiRequest } from "./api";

export interface LoginResponse {
  token: string;
  expiresIn: number;
  user: {
    id: string;
    email: string;
    role: string;
  };
}

export const AuthService = {
  login: async (
    email: string,
    password: string
  ): Promise<LoginResponse> => {
    return apiRequest<LoginResponse>(
      "/api/auth/login",
      {
        method: "POST",
        body: JSON.stringify({
          email,
          password
        })
      }
    );
  }
};
