import { Link } from "react-router";

export default function NavHeader({ isMobile = false, closeMenu }) {
  const baseStyles =
    "block text-neutral-700 hover:text-black transition duration-200 tracking-wide uppercase text-sm font-medium";

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/new", label: "New" },
    { href: "/top", label: "Featured" },
    { href: "/offers", label: "Sale" },
  ];

  return (
    <nav className={`${isMobile ? "space-y-4" : "hidden md:flex space-x-12"}`}>
      {navLinks.map(({ href, label }) => (
        <Link
          key={label}
          href={href}
          to={href}
          onClick={isMobile ? closeMenu : undefined}
          className={baseStyles}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
