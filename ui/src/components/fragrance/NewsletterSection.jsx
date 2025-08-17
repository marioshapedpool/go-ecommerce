export default function NewsletterSection() {
  return (
    <section className="relative bg-[#f5f3ef] text-gray-900 py-24 overflow-hidden">
      {/* Soft glowing background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-5rem] left-[-5rem] w-80 h-80 bg-[#e6d5b8] rounded-full opacity-30 blur-3xl mix-blend-multiply animate-pulse" />
        <div className="absolute bottom-[-4rem] right-[-4rem] w-72 h-72 bg-[#f0cfa0] rounded-full opacity-30 blur-3xl mix-blend-multiply animate-pulse delay-500" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-title text-3xl lg:text-5xl font-light mb-6 text-gray-800">
            Stay in the Know
          </h2>
          <p className="text-gray-600 mb-12 font-light text-lg leading-relaxed">
            Be the first to discover new fragrances and exclusive offers. Join
            our community of fragrance enthusiasts.
          </p>

          <div className="max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-0">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-white/60 backdrop-blur border border-gray-300 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-[#d8b16a] focus:bg-white/80 transition-all duration-300 rounded-full sm:rounded-r-none sm:rounded-l-full"
              />
              <button className="bg-gradient-to-r from-[#f5d09c] to-[#d8b16a] hover:from-[#f0d6a9] hover:to-[#e7bf6b] text-white px-8 py-4 font-medium tracking-wide uppercase text-sm transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#e6d5b8]/50 rounded-full sm:rounded-l-none sm:rounded-r-full shadow-md">
                Subscribe
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-4 font-light">
              No spam, only the finest fragrance updates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
