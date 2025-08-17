import { Link } from "react-router-dom";
import { LogOut, User, Package } from "lucide-react";

export default function UserMenu({
  user,
  isUserMenuOpen,
  setIsUserMenuOpen,
  userMenuRef,
  handleLogout,
}) {
  return (
    <div className="relative" ref={userMenuRef}>
      <button
        onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
        className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 transition-colors duration-200 "
      >
        <User className="cursor-pointer" size={20} strokeWidth={1.5} />
        <span className="hidden md:block text-sm font-light uppercase cursor-pointer">
          {user.name || user.email}
        </span>
      </button>

      {isUserMenuOpen && (
        <div className="absolute right-0 mt-2 w-44 bg-white rounded-sm shadow-lg border border-gray-200 z-50">
          <div className="py-1">
            <Link
              to="/profile"
              className="flex items-center space-x-2 px-3 py-2 text-gray-700 hover:bg-gray-50 transition-colors font-light text-sm"
              onClick={() => setIsUserMenuOpen(false)}
            >
              <Package size={14} strokeWidth={1.5} />
              <span>My Orders</span>
            </Link>
            <button
              onClick={() => {
                handleLogout();
                setIsUserMenuOpen(false); // Cierra el menú al cerrar sesión
              }}
              className="flex items-center space-x-2 px-3 py-2 text-gray-700 hover:bg-gray-50 transition-colors w-full text-left font-light text-sm"
            >
              <LogOut size={14} strokeWidth={1.5} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
