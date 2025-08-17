import { ShoppingBag } from "lucide-react";

export default function IconCart({ totalItems, showCart, setShowCart }) {
  return (
    <button
      onClick={() => setShowCart(!showCart)}
      className="relative p-2 text-gray-600 hover:text-gray-800"
    >
      <ShoppingBag size={22} strokeWidth={1.5} />
      {totalItems > 0 && (
        <span className="absolute -top-1 -right-1 bg-neutral-900 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
          {totalItems}
        </span>
      )}
    </button>
  );
}
