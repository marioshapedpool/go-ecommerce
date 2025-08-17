import React, { useState } from "react";
import { useSearchParams } from "react-router";
import AuthWrapper from "./AuthWrapper";
import { resetPassword } from "../api/user";
import { Link } from "react-router";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Obtener el token de la URL
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validaciones
    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres");
      return;
    }

    if (password !== password2) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (!token) {
      setError("Token no válido");
      return;
    }

    setLoading(true);

    try {
      const response = await resetPassword(password, token);
      if (response.status === 200) {
        setSuccess(true);
      }
    } catch (error) {
      setError("Error al cambiar la contraseña. Intenta de nuevo.");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center p-6">
        <h1 className="text-2xl font-bold text-green-600 mb-4">
          ¡Contraseña cambiada con éxito!
        </h1>
        <p className="mb-4">Ya puedes iniciar sesión con tu nueva contraseña</p>
        <Link
          to="/login"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Iniciar Sesión
        </Link>
      </div>
    );
  }

  return (
    <AuthWrapper>
      <form onSubmit={handleSubmit} className="space-y-4">
        <h1 className="font-title text-2xl mb-6">Restablecer tu contraseña</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium mb-2">
            Nueva contraseña
          </label>
          <input
            type="password"
            placeholder="Mínimo 8 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Confirma tu contraseña
          </label>
          <input
            type="password"
            placeholder="Repite tu contraseña"
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white py-3 rounded font-medium hover:bg-blue-600 disabled:bg-gray-400"
        >
          {loading ? "Cambiando contraseña..." : "Cambiar contraseña"}
        </button>
      </form>
    </AuthWrapper>
  );
}
