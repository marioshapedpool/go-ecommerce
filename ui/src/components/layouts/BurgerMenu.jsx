// tu imports se mantienen
import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { useCartStore } from "../../store/store";
import NavHeader from "./NavHeader";
import CartDropdown from "./../shopCart/CartDropdown";
import UserMenu from "./../user/UserMenu";
import AuthLinks from "./../user/AuthLinks";

export default function BurgerMenu({ user, handleLogout }) {
  const { items, getTotalItems, removeItem, updateQuantity, getTotalPrice } =
    useCartStore();

  const [isOpen, setIsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const menuRef = useRef(null);
  const cartRef = useRef(null);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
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

  useEffect(() => {
    const handleScroll = () => {
      if (isOpen) setIsOpen(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleQuantityChange = (itemId, newQuantity) => {
    updateQuantity(itemId, newQuantity);
  };

  const handleRemoveItem = (itemId) => {
    removeItem(itemId);
  };

  return (
    <div className="md:hidden z-50" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-md hover:bg-gray-100 transition duration-200"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl transform transition-transform duration-300 z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-screen bg-white">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 className="font-title text-xl font-medium text-gray-900 tracking-wide">
              Menu
            </h2>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-md transition"
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-8">
            {/* Navigation */}
            <div>
              <h3 className="text-sm text-gray-500 mb-2 uppercase tracking-wider font-semibold">
                Browse
              </h3>
              <NavHeader isMobile={true} closeMenu={() => setIsOpen(false)} />
            </div>

            {/* Cart Section */}
            <div>
              <h3 className="text-sm text-gray-500 mb-2 uppercase tracking-wider font-semibold">
                Your Cart
              </h3>
              <CartDropdown
                isCartOpen={isCartOpen}
                setIsCartOpen={setIsCartOpen}
                cartRef={cartRef}
                items={items}
                getTotalItems={getTotalItems}
                getTotalPrice={getTotalPrice}
                handleQuantityChange={handleQuantityChange}
                handleRemoveItem={handleRemoveItem}
                isMobile={true}
              />
            </div>

            {/* User Section */}
            <div>
              <h3 className="text-sm text-gray-500 mb-2 uppercase tracking-wider font-semibold">
                Account
              </h3>
              {user ? (
                <UserMenu
                  user={user}
                  isUserMenuOpen={isUserMenuOpen}
                  setIsUserMenuOpen={setIsUserMenuOpen}
                  userMenuRef={userMenuRef}
                  handleLogout={handleLogout}
                  isMobile={true}
                  closeMenu={() => setIsOpen(false)}
                />
              ) : (
                <AuthLinks isMobile={true} closeMenu={() => setIsOpen(false)} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
