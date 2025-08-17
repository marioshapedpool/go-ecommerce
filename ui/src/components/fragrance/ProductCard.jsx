import { Link } from "react-router";
import { ShoppingBag } from "lucide-react";
import { useCartStore as useStore } from "../../store/store";

export default function ProductCard({ product }) {
  const { addItem } = useStore();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  return (
    <div className="group relative">
      <Link to={`/product/${product.slug}`}>
        <div className="w-full aspect-square relative bg-gradient-to-br from-neutral-50 to-neutral-100 mb-6 rounded-2xl shadow-sm  transition-all duration-500">
          <img
            src={product.photos?.[0] || "/placeholder.svg?height=400&width=400"}
            alt={product.name}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
            onError={(e) => {
              e.target.src = "/placeholder.svg?height=400&width=400";
            }}
          />

          <button
            onClick={handleAddToCart}
            className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm p-3 rounded-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-white hover:scale  focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
            aria-label="Add to cart"
          >
            <ShoppingBag
              size={18}
              strokeWidth={1.5}
              className="text-neutral-900"
            />
          </button>

          {product.isNew && (
            <div className="absolute top-4 left-4 bg-gradient-to-r from-emerald-400 to-teal-500 text-white px-3 py-1 rounded-full text-xs font-medium tracking-wider">
              New
            </div>
          )}
          {product.isBestseller && (
            <div className="absolute top-4 left-4 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-medium tracking-wider">
              Bestseller
            </div>
          )}
          {product.onSale && (
            <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-medium tracking-wider">
              Sale
            </div>
          )}
        </div>

        <div className="space-y-3">
          <h3 className="text-lg lg:text-xl font-light text-neutral-900 tracking-tight group-hover:text-amber-600 transition-colors duration-300 leading-tight">
            {product.name}
          </h3>
          <p className="text-neutral-500 text-sm font-light tracking-wider uppercase opacity-80 group-hover:opacity-100 transition-opacity duration-300">
            {product.brand}
          </p>
          <div className="flex items-center justify-between pt-1">
            <p className="font-medium font-price text-lg text-neutral-900 tracking-tight">
              ${product.price.toFixed(2)}
            </p>
            {product.originalPrice && (
              <p className="text-sm text-neutral-400 line-through font-light">
                ${product.originalPrice.toFixed(2)}
              </p>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
