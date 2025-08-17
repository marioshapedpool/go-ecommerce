import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";
import AuthWrapper from "./AuthWrapper";
import { loginUser } from "../api/user";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [birthday, setBirthday] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6)
      return alert("La contraseña debe tener al menos 6 caracteres.");

    try {
      const payload = {
        name,
        email,
        password,
        birthday: birthday ? new Date(birthday).toISOString() : undefined,
      };

      await axios.post("/api/v1/auth/signup", payload);

      // await loginUser(email, password);

      navigate("/");
    } catch (err) {
      alert("Error en el registro. Intenta nuevamente.");
    }
  };

  return (
    <AuthWrapper
      title="Crea tu cuenta"
      subtitle="Regístrate para recibir recomendaciones personalizadas."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#c7a16b]"
          required
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#c7a16b]"
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#c7a16b]"
          required
        />
        <input
          type="date"
          placeholder="Fecha de nacimiento"
          value={birthday}
          onChange={(e) => setBirthday(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#c7a16b]"
        />
        <button
          type="submit"
          className="w-full bg-[#c7a16b] hover:bg-[#b18b52] text-white font-semibold py-3 rounded transition"
        >
          Registrarse
        </button>
      </form>

      <div className="text-center mt-6 text-sm text-neutral-600">
        ¿Ya tienes una cuenta?{" "}
        <Link to="/login" className="text-[#c7a16b] underline">
          Inicia sesión
        </Link>
      </div>
    </AuthWrapper>
  );
}
