import { useEffect, useState } from "react";
import {
  getProductBySlug,
  isFavorite,
  toggleFavorite,
} from "../../api/products";
import { Navigate, useParams } from "react-router";
import Loading from "../layouts/Loading";
import StarRating from "../fragrance/StarRating";
import {
  Heart,
  ShoppingCart,
  Share2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useCartStore } from "../../store/store";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function ProductSlug() {
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mainImage, setMainImage] = useState("");
  const [isFav, setIsFavo] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (!slug) return;

    const fetchProduct = async () => {
      setIsLoading(true);
      try {
        const res = await getProductBySlug(slug);
        if (user) {
          const isFavoriteIn = await isFavorite(res.data.id);
          setIsFavo(isFavoriteIn.isFavorite);
        }

        setProduct(res.data);
        setMainImage(res.data.photos?.[0] || "");
      } catch (err) {
        console.error("Error al cargar el producto:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [slug, user]);

  const addFav = async (fragrance_id) => {
    try {
      if (user) {
        const isFavor = toggleFavorite(fragrance_id);
        setIsFavo(!isFav);
      } else {
        navigate("/login");
      }
    } catch (err) {
      console.error("Error al cargar el producto:", err);
    }
  };

  const handleImageChange = (photo, index) => {
    setMainImage(photo);
    setCurrentImageIndex(index);
  };

  const handlePrevImage = () => {
    if (product.photos && product.photos.length > 0) {
      const newIndex =
        currentImageIndex > 0
          ? currentImageIndex - 1
          : product.photos.length - 1;
      setCurrentImageIndex(newIndex);
      setMainImage(product.photos[newIndex]);
    }
  };

  const handleNextImage = () => {
    if (product.photos && product.photos.length > 0) {
      const newIndex =
        currentImageIndex < product.photos.length - 1
          ? currentImageIndex + 1
          : 0;
      setCurrentImageIndex(newIndex);
      setMainImage(product.photos[newIndex]);
    }
  };

  if (isLoading) return <Loading />;

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 font-semibold">
        Producto no encontrado.
      </div>
    );
  }

  return (
    <section className="min-h-screen  py-8 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <nav className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <span className="hover:text-amber-600 cursor-pointer transition-colors">
              Inicio
            </span>
            <span>/</span>
            <span className="hover:text-amber-600 cursor-pointer transition-colors">
              Productos
            </span>
            <span>/</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </div>
        </nav>

        <div className="grid lg:grid-cols-2 gap-16 bg-white rounded-3xl shadow-xl p-8 lg:p-12 backdrop-blur-sm">
          <div className="space-y-6">
            <div className="relative group">
              <div className="aspect-square  rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={mainImage}
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0  opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {product.photos && product.photos.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110 shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-700" />
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110 shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-700" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {product.photos && product.photos.length > 1 && (
              <div className="flex gap-4 justify-center lg:justify-start overflow-x-auto pb-2">
                {product.photos.map((photo, index) => (
                  <div
                    key={index}
                    className={`relative flex-shrink-0 w-20 h-20 rounded-xl cursor-pointer overflow-hidden transition-all duration-300 hover:scale-105 ${
                      mainImage === photo
                        ? "ring-3 ring-amber-50 shadow-lg"
                        : "ring-2 ring-transparent hover:ring-gray-300"
                    }`}
                    onClick={() => handleImageChange(photo, index)}
                  >
                    <img
                      src={photo}
                      alt={`Vista ${index + 1}`}
                      className={`w-full h-full object-cover transition-all duration-300 ${
                        mainImage === photo
                          ? "opacity-100 scale-105"
                          : "opacity-70 hover:opacity-100"
                      }`}
                    />

                    {mainImage === photo && (
                      <div className="absolute inset-0 ring-3 ring-amber-500 rounded-xl pointer-events-none">
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-orange-500/20 rounded-lg"></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium font-title text-amber-600 uppercase tracking-wider">
                    {product.brand}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => addFav(product.id)}
                      className="p-2 rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
                    >
                      {isFav ? (
                        <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                      ) : (
                        <Heart className="w-5 h-5 text-gray-400 hover:text-red-500" />
                      )}
                    </button>

                    <button className="p-2 rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300">
                      <Share2 className="w-5 h-5 text-gray-400 hover:text-blue-500 transition-colors" />
                    </button>
                  </div>
                </div>

                <h1 className="text-3xl lg:text-4xl font-light font-title text-gray-900 tracking-tight leading-tight">
                  {product.name}
                </h1>

                <div className="flex items-center gap-4 text-gray-600">
                  <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium">
                    {product.family || "Fragancia"}
                  </span>
                  <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium">
                    {product.gender || "Unisex"}
                  </span>
                </div>
              </div>

              {/* Descripción */}
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 leading-relaxed text-lg font-light">
                  Una fragancia excepcional que combina notas exquisitas para
                  crear una experiencia olfativa única. Crafted con los
                  ingredientes más finos, esta fragancia evoca elegancia y
                  sofisticación en cada aplicación. Perfecta para ocasiones
                  especiales o para añadir un toque de lujo a tu día a día.
                </p>
              </div>

              <div className="flex items-center gap-4 py-4 border-y border-gray-100">
                {product.rating > 0 ? (
                  <div className="flex items-center gap-3">
                    <StarRating rating={product.rating} />
                    <span className="text-sm text-gray-600 font-medium">
                      {product.rating} de 5 estrellas
                    </span>
                    <span className="text-sm text-gray-400">(127 reseñas)</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <StarRating rating={0} />
                    <span className="text-sm text-gray-500">
                      Aún no hay reseñas
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-baseline gap-4">
                <p className="text-4xl lg:text-5xl font-light font-price text-gray-900">
                  $
                  {new Intl.NumberFormat("es-MX", {
                    minimumFractionDigits: 2,
                  }).format(product.price)}
                </p>
                <span className="text-lg text-gray-500 font-light">MXN</span>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => console.log("add to cart")}
                  className="w-full group relative overflow-hidden bg-gradient-to-r from-gray-900 to-black text-white font-medium py-4 px-8 rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-gray-300"
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <ShoppingCart size={20} />
                    <span className="text-lg">Añadir al carrito</span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </button>

                <button className="w-full border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 font-medium py-4 px-8 rounded-2xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-gray-200">
                  Comprar ahora
                </button>
              </div>

              {/* Información adicional */}
              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-100">
                <div className="text-center">
                  <div className="text-sm text-gray-500 mb-1">Envío gratis</div>
                  <div className="text-xs text-gray-400">
                    En pedidos +$1,500
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-500 mb-1">Garantía</div>
                  <div className="text-xs text-gray-400">30 días</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
