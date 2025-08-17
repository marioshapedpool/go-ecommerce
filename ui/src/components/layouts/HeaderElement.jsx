import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useCartStore } from "../../store/store";
import NavHeader from "./NavHeader";
import CartDropdown from "./../shopCart/CartDropdown";
import UserMenu from "./../user/UserMenu";
import AuthLinks from "./../user/AuthLinks";
import BurgerMenu from "./BurgerMenu";

export default function HeaderElement({ user, handleLogout }) {
  const { items, getTotalItems, removeItem, updateQuantity, getTotalPrice } =
    useCartStore();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cartRef = useRef(null);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setIsCartOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleQuantityChange = (itemId, newQuantity) => {
    updateQuantity(itemId, newQuantity);
  };

  const handleRemoveItem = (itemId) => {
    removeItem(itemId);
  };

  return (
    <header className="border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="font-title text-2xl tracking-wider text-gray-900 uppercase"
          >
            Fragrancisco
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <NavHeader />
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex space-x-8 justify-center items-center">
            <CartDropdown
              isCartOpen={isCartOpen}
              setIsCartOpen={setIsCartOpen}
              cartRef={cartRef}
              items={items}
              getTotalItems={getTotalItems}
              getTotalPrice={getTotalPrice}
              handleQuantityChange={handleQuantityChange}
              handleRemoveItem={handleRemoveItem}
            />
            {user ? (
              <UserMenu
                user={user}
                isUserMenuOpen={isUserMenuOpen}
                setIsUserMenuOpen={setIsUserMenuOpen}
                userMenuRef={userMenuRef}
                handleLogout={handleLogout}
              />
            ) : (
              <AuthLinks />
            )}
          </div>

          <BurgerMenu user={user} handleLogout={handleLogout} />
        </div>
      </div>
    </header>
  );
}
