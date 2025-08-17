import { useAuth } from "../contexts/AuthContext";

import HeaderUser from "./headers/HeaderUser";
import HeaderAdmin from "./headers/HeaderAdmin.jsx";
import HeaderSupport from "./headers/HeaderSupport.jsx";

export default function Header() {
  const { user } = useAuth();

  if (!user) return <HeaderUser />;

  console.log(user.role);

  const renderByRole = () => {
    switch (user.role) {
      case "admin":
        return <HeaderAdmin />;
      case "support":
        return <HeaderSupport />;
      default:
        return <HeaderUser />;
    }
  };

  return <>{renderByRole()}</>;
}
