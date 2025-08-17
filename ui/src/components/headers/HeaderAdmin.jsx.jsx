import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import UserMenu from "./../user/UserMenu";
import BurgerMenu from "../layouts/BurgerMenu";

export default function AdminHeader({ user, handleLogout }) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between font-body uppercase">
          <Link
            to="/"
            className="font-title text-2xl tracking-wider text-gray-900 uppercase"
          >
            Fragrancisco
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 items-center">
            <Link
              to="/admin/orders"
              className="block text-neutral-700 hover:text-black transition duration-200 tracking-wide uppercase text-sm font-medium"
            >
              Manage Orders
            </Link>
            <Link
              to="/admin/fragrances"
              className="block text-neutral-700 hover:text-black transition duration-200 tracking-wide uppercase text-sm font-medium"
            >
              Manage Products
            </Link>
          </nav>

          {/* User Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {user && (
              <UserMenu
                user={user}
                isUserMenuOpen={isUserMenuOpen}
                setIsUserMenuOpen={setIsUserMenuOpen}
                userMenuRef={userMenuRef}
                handleLogout={handleLogout}
              />
            )}
          </div>

          {/* Mobile */}
          <BurgerMenu user={user} handleLogout={handleLogout} />
        </div>
      </div>
    </header>
  );
}
