import { Outlet } from "react-router-dom";
import HeaderElement from "./HeaderElement";
import { useAuth } from "../../contexts/AuthContext";
import HeaderAdmin from "../headers/HeaderAdmin.jsx";
import HeaderSupport from "../headers/HeaderSupport";
import Footer from "../Footer.jsx";
import { logoutUser } from "../../api/user.js";

export default function HeaderLayout() {
  const { user, setUser, isLoading } = useAuth();

  const handleLogout = () => {
    setUser(null);
    logoutUser();
    localStorage.removeItem("user");
    window.location.reload();
  };

  const renderByRole = () => {
    if (isLoading) {
      return <div>Cargando...</div>;
    }

    if (!user) {
      return <HeaderElement handleLogout={handleLogout} />;
    }

    switch (user.role) {
      case "admin":
        return <HeaderAdmin user={user} handleLogout={handleLogout} />;
      case "support":
        return <HeaderSupport />;
      default:
        return <HeaderElement user={user} handleLogout={handleLogout} />;
    }
  };

  return (
    <div>
      {renderByRole()}
      <Outlet />
      <Footer />
    </div>
  );
}
