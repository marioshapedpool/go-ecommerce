import { useState, useEffect } from "react";
import axios from "axios";
import FragranceItem from "./FragranceItem";
import ProductGrid from "./ProductGrid";
import { Link } from "react-router";
import NewsletterSection from "./NewsletterSection";

const FragranceShop = () => {
  const [newArrivals, setNewArrivals] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFragrances = async () => {
      try {
        setLoading(true);
        setError(null);

        const [newRes, bestRes] = await Promise.all([
          axios.get(
            "/api/v1/fragrances/search?sort_by=created_at&sort_dir=desc&limit=4"
          ),
          axios.get(
            "/api/v1/fragrances/search?sort_by=sales&sort_dir=desc&limit=4"
          ),
        ]);

        setNewArrivals(newRes.data.data);
        setBestSellers(bestRes.data.data);
      } catch (err) {
        console.error("Error fetching fragrances:", err);
        setError("Failed to fetch fragrances: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFragrances();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-gray-300 border-t-gray-900 rounded-full mx-auto mb-4"></div>
          <div className="text-xl text-gray-600 font-light">
            Cargando fragancias...
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="text-red-600 text-lg font-medium">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-body">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://medias.penhaligons.com/cdn-cgi/image/format=auto,width=920/medias/sys_master/images/he1/hfb/10540785827870/2025_Great_British_Summer_D2C_Content_Block_Gifting_Desktop_1982x1982px/2025-Great-British-Summer-D2C-Content-Block-Gifting-Desktop-1982x1982px.jpg?fmt=png-alpha&bfc=on"
            alt="Luxury fragrances collection"
            className="w-full h-full object-cover scale-105 transition-transform duration-700 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="mb-8">
            <h1 className="font-title text-5xl sm:text-6xl lg:text-8xl font-light mb-4 tracking-tight leading-tight">
              <span className="block text-white drop-shadow-2xl">
                Discover Your
              </span>
              <span className="block relative">
                <span
                  className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-400 italic font-normal"
                  style={{
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    filter: "drop-shadow(2px 2px 4px rgba(0,0,0,0.3))",
                  }}
                >
                  Signature Scent
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 opacity-0 animate-pulse"></div>
              </span>
            </h1>
          </div>

          <div className="max-w-3xl mx-auto mb-12">
            <div className="backdrop-blur-sm bg-white/10 rounded-2xl p-8 border border-white/20 shadow-2xl">
              <p className="text-lg lg:text-xl text-white/90 font-light leading-relaxed">
                Curated collection of the world's finest fragrances from luxury
                perfume houses. Experience the art of scent crafted by master
                perfumers.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/products"
              className="group relative overflow-hidden bg-white text-gray-900 px-8 py-4 rounded-full font-medium tracking-wide uppercase text-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-white/30"
            >
              <span className="relative z-10">Explore Collection</span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <span className="absolute inset-0 z-10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-medium tracking-wide uppercase text-sm">
                Explore Collection
              </span>
            </Link>

            <button className="text-white/80 hover:text-white border border-white/30 hover:border-white/60 px-6 py-3 rounded-full font-light tracking-wide uppercase text-sm transition-all duration-300 hover:bg-white/10 backdrop-blur-sm">
              Learn More
            </button>
          </div>

          <div className="mt-16 flex justify-center space-x-2">
            <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-white/40 rounded-full animate-bounce animation-delay-100"></div>
            <div className="w-2 h-2 bg-white/20 rounded-full animate-bounce animation-delay-200"></div>
          </div>
        </div>

        <div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl animate-pulse animation-delay-300"></div>
        <div className="absolute top-1/2 left-1/4 w-20 h-20 bg-white/10 rounded-full blur-lg animate-pulse animation-delay-500"></div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
          <div className="flex flex-col items-center">
            <span className="text-xs uppercase tracking-widest mb-2 font-light">
              Scroll
            </span>
            <div className="w-px h-8 bg-gradient-to-b from-white/60 to-transparent"></div>
          </div>
        </div>
      </section>

      <div className="bg-gradient-to-b from-gray-50 to-white">
        <ProductGrid products={newArrivals} title="New Arrivals" />
        <ProductGrid products={bestSellers} title="Best Sellers" />
      </div>

      <NewsletterSection />
    </div>
  );
};

export default FragranceShop;
