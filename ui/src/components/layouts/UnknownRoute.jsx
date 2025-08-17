import { Link } from "react-router-dom";
import { Ghost } from "lucide-react";

export default function UnknownRoute() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-white px-6 text-center">
      <Ghost className="w-20 h-20 text-gray-400 mb-6" />
      <h1 className="text-5xl font-semibold text-gray-900 mb-3 tracking-tight">
        404
      </h1>
      <p className="text-gray-500 text-lg max-w-md mb-8">
        Oops, the page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        className="inline-block px-6 py-2.5 bg-black text-white text-sm font-medium rounded-full shadow hover:bg-gray-800 transition-all"
      >
        Go Home
      </Link>
    </section>
  );
}
