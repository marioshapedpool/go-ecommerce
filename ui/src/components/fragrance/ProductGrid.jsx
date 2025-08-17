import ProductCard from "./ProductCard";

export default function ProductGrid({ products, title }) {
  return (
    <section className="relative py-16 lg:py-24">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-amber-100/30 to-orange-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-br from-gray-100/40 to-gray-200/40 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-block relative">
            <h2 className="font-title text-3xl lg:text-5xl font-light text-gray-900 tracking-tight mb-4">
              {title}
            </h2>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto"></div>
          </div>

          <p className="text-gray-500 font-light mt-6 max-w-2xl mx-auto leading-relaxed">
            Discover our carefully curated collection of premium fragrances
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-12">
          {products.map((product, index) => (
            <div
              key={index}
              className="animate-[fadeInUp_0.6s_ease-out_forwards]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
