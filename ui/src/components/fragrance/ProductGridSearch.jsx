import ProductCard from "./ProductCard";

export default function ProductGridSearch({ products }) {
  return (
    <section className="relative py-1 lg:py-4">
      <div className="relative z-10 container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-12">
          {products.map((product, index) => (
            <div
              key={product.id || index}
              className="animate-[fadeInUp_0.6s_ease-out_forwards]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
