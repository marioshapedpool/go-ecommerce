import { Outlet, Navigate } from "react-router-dom";

export default function AuthLayout() {
  const isLoggedIn = false; // Aquí podrías revisar el estado global, cookies, etc.

  if (isLoggedIn) {
    return <Navigate to="/" />; // Si ya está autenticado, redirige al home
  }

  return (
    <div className="auth-layout">
      <Outlet />
    </div>
  );
}
