function CartSummary({ items, total }) {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-medium mb-3">Productos en el carrito</h2>
      <ul className="divide-y">
        {items.map((item) => (
          <li key={item.id} className="py-2 flex justify-between text-sm">
            <span>
              {item.name} × {item.quantity}
            </span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 text-right font-semibold text-lg">
        Total: ${total.toFixed(2)}
      </div>
    </div>
  );
}

export default CartSummary;
