import React from "react";
import { useCartStore } from "../../store/store";

export default function QuickResume() {
  const { items, getTotalPrice } = useCartStore();

  const taxRate = 0.16;
  const total = getTotalPrice();

  return (
    <div className="bg-white font-body p-8 rounded-xl shadow-lg  max-w-2xl mx-10">
      <h1 className="text-2xl font-semibold font-title uppercase text-gray-800 mb-2 tracking-wide">
        Quick Resume
      </h1>
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center space-x-3 py-3 border-b border-gray-100 last:border-b-0"
        >
          <div className="w-12 h-12 bg-gray-100 rounded-sm overflow-hidden flex-shrink-0">
            <img
              src={item.photos?.[0] || "/placeholder.svg?height=48&width=48"}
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
            <p className="text-xs font-price mt-1">${item.price.toFixed(2)}</p>
            <span className="w-6 text-center text-xs font-medium">
              x{item.quantity}
            </span>
          </div>
        </div>
      ))}
      <h1 className="text-lg font-light px-3 mx-3">
        Total <span className="font-price">${total}</span>
      </h1>
      <h1 className="text-sm font-light px-3 mx-3">
        Include taxes for ${(total * taxRate).toFixed(2)} (16%)
      </h1>
    </div>
  );
}
