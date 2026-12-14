
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import LoginComponent from "../components/LoginComponent";
import { AuthService } from "../services/auth.service";

function LoginContainer() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (): Promise<void> => {
    try {
      if (!email.trim() || !password) {
        alert("Ingresá tu correo y contraseña");
        return;
      }

      // Autenticación contra nuestro backend
      const response = await AuthService.login(
        email.trim(),
        password
      );

      if (!response.token) {
        throw new Error("El servidor no devolvió un token");
      }

      // Guardamos temporalmente el JWT para esta demo
      localStorage.setItem("token", response.token);

      setPassword("");

      // Vamos directamente al inventario para probarlo
      navigate("/stock", { replace: true });

    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Error al iniciar sesión";

      alert(message);
    }
  };

  return (
    <LoginComponent
      email={email}
      password={password}
      setEmail={setEmail}
      setPassword={setPassword}
      handleLogin={handleLogin}
    />
  );
}

export default LoginContainer;
