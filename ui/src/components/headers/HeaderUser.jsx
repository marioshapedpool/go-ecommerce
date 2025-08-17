import { Link } from "react-router";
import { useCartStore } from "../../store/store";
import { useState } from "react";
import ShopCartDropdown from "../shopCart/CartDropdown";
import IconCart from "../shopCart/IconCart";
import UserSectionHeader from "../userHeader/UserSectionHeader";

const HeaderUser = ({ user, onLogout }) => {
  const { items, getTotalItems } = useCartStore();
  const [showCart, setShowCart] = useState(false);
  const totalItems = getTotalItems();

  return (
    <header className="bg-white shadow-sm border-b relative">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">FragranceShop</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <IconCart
                totalItems={totalItems}
                showCart={showCart}
                setShowCart={setShowCart}
              />
              {showCart && <ShopCartDropdown items={items} />}
            </div>

            <UserSectionHeader user={user} onLogout={onLogout} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderUser;
