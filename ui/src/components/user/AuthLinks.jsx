import { Link } from "react-router-dom";

export default function AuthLinks() {
  return (
    <div className="flex items-center space-x-3">
      <Link
        to="/login"
        className="text-gray-700 hover:text-gray-900 transition-colors duration-200 font-light text-sm tracking-wide uppercase"
      >
        Sign In
      </Link>
      <span className="text-gray-300">|</span>
      <Link
        to="/register"
        className="text-gray-700 hover:text-gray-900 transition-colors duration-200 font-light text-sm tracking-wide uppercase"
      >
        Register
      </Link>
    </div>
  );
}
