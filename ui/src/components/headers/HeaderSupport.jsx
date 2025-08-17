import { Link } from "react-router-dom";

export default function HeaderSupport() {
  return (
    <nav className="bg-gray-800 text-white p-4 flex gap-4">
      <h1>Soporte</h1>
      <Link to="/">Inicio</Link>
      <Link to="/manage-products">Manejar usuarios</Link>
      <Link to="/orders">Manejar pedidos</Link>
      <Link to="/logout">Salir</Link>
    </nav>
  );
}
