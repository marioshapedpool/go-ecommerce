import { Link } from "react-router-dom";
import { ShoppingBag, X, Minus, Plus } from "lucide-react";

export default function CartDropdown({
  isCartOpen,
  setIsCartOpen,
  cartRef,
  items,
  getTotalItems,
  getTotalPrice,
  handleQuantityChange,
  handleRemoveItem,
}) {
  return (
    <div className="relative" ref={cartRef}>
      <button
        onClick={() => setIsCartOpen(!isCartOpen)}
        className="relative p-2 text-gray-700 hover:text-gray-900 transition-colors duration-200"
      >
        <ShoppingBag size={20} strokeWidth={1.5} />
        {getTotalItems() > 0 && (
          <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-medium">
            {getTotalItems()}
          </span>
        )}
      </button>

      {isCartOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-sm shadow-lg border border-gray-200 z-50">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg">Shopping Bag</h3>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-gray-500 hover:text-gray-900 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingBag
                  size={40}
                  className="mx-auto text-gray-300 mb-3"
                  strokeWidth={1}
                />
                <p className="text-gray-500 font-light text-sm">
                  Your bag is empty
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start space-x-3 py-3 border-b border-gray-100 last:border-b-0"
                    >
                      <div className="w-12 h-12 bg-gray-100 rounded-sm overflow-hidden flex-shrink-0">
                        <img
                          src={
                            item.photos?.[0] ||
                            "/placeholder.svg?height=48&width=48"
                          }
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 truncate text-sm">
                          {item.name}
                        </h4>
                        <p className="text-xs font-display text-gray-500 font-light">
                          {item.brand}
                        </p>
                        <p className="text-xs font-medium mt-1">
                          ${item.price.toFixed(2)}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center space-x-1">
                            <button
                              onClick={() =>
                                handleQuantityChange(item.id, item.quantity - 1)
                              }
                              className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-900 transition-colors"
                              disabled={item.quantity === 1} // Deshabilita el botón si la cantidad es 1
                            >
                              <Minus size={10} />
                            </button>
                            <span className="w-6 text-center text-xs font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                handleQuantityChange(item.id, item.quantity + 1)
                              }
                              className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-900 transition-colors"
                            >
                              <Plus size={10} />
                            </button>
                          </div>
                          <button
                            onClick={() => handleRemoveItem(item.id)}
                            className="text-gray-400 hover:text-gray-900 transition-colors text-xs font-light"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-display text-base">Total</span>
                    <span className="font-display text-base">
                      ${getTotalPrice().toFixed(2)}
                    </span>
                  </div>
                  <Link
                    to="/order"
                    className="bg-gray-900 text-white w-full text-center block py-2 text-sm font-medium rounded-sm hover:bg-gray-800 transition-colors"
                    onClick={() => setIsCartOpen(false)}
                  >
                    Checkout
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
