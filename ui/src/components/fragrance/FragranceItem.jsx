import { useCartStore } from "../../store/store";

export default function FragranceItem({ fragrance }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(fragrance);
  };

  return (
    <div
      key={fragrance.id}
      className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
    >
      <img
        src={fragrance.photos[0]}
        alt={`foto de ${fragrance.name}`}
        srcSet=""
      />

      <div className="p-4">
        <h3 className="font-medium text-gray-800 mb-1">{fragrance.name}</h3>
        <p className="text-gray-600 text-sm mb-3">{fragrance.brand}</p>
        <p className="text-xl m-1 text-gray-900">
          ${fragrance.price}
          <span className="text-sm font-price mx-3 text-gray-700 line-through">
            ${Math.round(fragrance.price + (fragrance.price * 20) / 100)}
          </span>
        </p>

        <button
          onClick={handleAddToCart}
          className="w-full bg-black text-white py-2 px-4 rounded hover:bg-gray-800 transition-colors"
        >
          Añadir al Carrito
        </button>
      </div>
    </div>
  );
}
