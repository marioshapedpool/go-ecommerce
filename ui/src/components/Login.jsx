import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, CheckCircle } from "lucide-react";
import AuthWrapper from "./AuthWrapper";
import { useAuth } from "../contexts/AuthContext";
import { forgotPassword, loginUser } from "../api/user";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showRecovery, setShowRecovery] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState("");
  const [recoverySent, setRecoverySent] = useState(false);
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(email, password);
      setUser(res.data);
      navigate("/");
    } catch (err) {
      alert("Error al iniciar sesión. Verifica tus datos.");
    }
  };

  const handleRecovery = async () => {
    try {
      await forgotPassword(recoveryEmail);
      setRecoverySent(true);
    } catch (err) {
      alert("Error al enviar correo de recuperación.");
    }
  };

  // Si se muestra el mensaje de confirmación, mostrar pantalla completa
  if (recoverySent) {
    return (
      <div className="min-h-screen font-body bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="mb-6">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              ¡Correo enviado!
            </h2>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-center mb-3">
              <Mail className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-green-700 font-medium">
                Correo enviado a:
              </span>
            </div>
            <p className="text-green-800 font-semibold text-lg break-all">
              {recoveryEmail}
            </p>
          </div>

          <p className="text-gray-600 mb-6 leading-relaxed">
            Hemos enviado un enlace de recuperación a tu correo electrónico. Por
            favor, revisa tu bandeja de entrada y sigue las instrucciones para
            restablecer tu contraseña.
          </p>

          <div className="space-y-3">
            <button
              onClick={() => {
                setRecoverySent(false);
                setShowRecovery(false);
                setRecoveryEmail("");
              }}
              className="w-full bg-[#c7a16b] hover:bg-[#b18b52] text-white font-semibold py-3 rounded transition duration-200"
            >
              Volver al login
            </button>

            <p className="text-sm text-gray-500">
              ¿No recibiste el correo? Revisa tu carpeta de spam o intenta
              nuevamente.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AuthWrapper title="Bienvenido" subtitle="Inicia sesión para continuar">
      <form onSubmit={handleSubmit} className="space-y-5">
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
        <button
          type="submit"
          className="w-full bg-[#c7a16b] hover:bg-[#b18b52] text-white font-semibold py-3 rounded transition"
        >
          Entrar
        </button>
      </form>

      <div className="text-center mt-6 text-sm text-neutral-600">
        ¿No tienes una cuenta?{" "}
        <Link to="/register" className="text-[#c7a16b] underline">
          Regístrate
        </Link>
      </div>

      <div className="mt-6 text-sm text-neutral-600 text-center">
        <button
          className="text-[#c7a16b] underline"
          onClick={() => {
            setShowRecovery(!showRecovery);
            setRecoverySent(false);
            setRecoveryEmail("");
          }}
        >
          ¿Olvidaste tu contraseña?
        </button>

        {showRecovery && (
          <div className="mt-4 space-y-3">
            <input
              type="email"
              placeholder="Tu correo electrónico"
              value={recoveryEmail}
              onChange={(e) => setRecoveryEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#c7a16b]"
              required
            />
            <button
              onClick={handleRecovery}
              disabled={!recoveryEmail.trim()}
              className="w-full bg-[#c7a16b] hover:bg-[#b18b52] disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-2 rounded transition duration-200"
            >
              Recuperar contraseña
            </button>
          </div>
        )}
      </div>
    </AuthWrapper>
  );
}
