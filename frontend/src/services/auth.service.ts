import { apiRequest } from "./api";

export type UserRole = "admin" | "collaborator";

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
  },

  // Guardar los datos de la sesión
  saveSession: (response: LoginResponse): void => {
    const role = response.user.role;

    if (role !== "admin" && role !== "collaborator") {
      throw new Error("Rol de usuario desconocido");
    }

    localStorage.setItem("token", response.token);
    localStorage.setItem("role", role);
    localStorage.setItem("email", response.user.email);
  },

  // Obtener el token
  getToken: (): string | null => {
    return localStorage.getItem("token");
  },

  // Obtener el rol del usuario
  getRole: (): UserRole | null => {
    const role = localStorage.getItem("role");

    if (role === "admin" || role === "collaborator") {
      return role;
    }

    return null;
  },

  // Comprobar si existe una sesión local
  isAuthenticated: (): boolean => {
    return Boolean(
      AuthService.getToken() && AuthService.getRole()
    );
  },

  // Comprobar si el usuario es administrador
  isAdmin: (): boolean => {
    return AuthService.getRole() === "admin";
  },

  // Cerrar sesión
  logout: (): void => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("email");
  }

};