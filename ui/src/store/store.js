import { create } from "zustand";

const getSavedCart = () => {
  if (typeof window === "undefined") return [];
  const saved = localStorage.getItem("cart");
  return saved ? JSON.parse(saved) : [];
};

export const useCartStore = create((set, get) => ({
  items: getSavedCart(),

  addItem: (fragrance) => {
    const { items } = get();
    const existingItem = items.find((item) => item.id === fragrance.id);

    let newItems;
    if (existingItem) {
      newItems = items.map((item) =>
        item.id === fragrance.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      newItems = [...items, { ...fragrance, quantity: 1 }];
    }

    set({ items: newItems });
    localStorage.setItem("cart", JSON.stringify(newItems));
  },

  removeItem: (id) => {
    const newItems = get().items.filter((item) => item.id !== id);
    set({ items: newItems });
    localStorage.setItem("cart", JSON.stringify(newItems));
  },

  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      get().removeItem(id);
      return;
    }

    const newItems = get().items.map((item) =>
      item.id === id ? { ...item, quantity } : item
    );
    set({ items: newItems });
    localStorage.setItem("cart", JSON.stringify(newItems));
  },

  clearCart: () => {
    set({ items: [] });
    localStorage.removeItem("cart");
  },

  getTotalItems: () => {
    const { items } = get();
    return items.reduce((total, item) => total + item.quantity, 0);
  },

  getTotalPrice: () => {
    const { items } = get();
    return items.reduce(
      (total, item) => total + (item.price || 0) * item.quantity,
      0
    );
  },
}));
