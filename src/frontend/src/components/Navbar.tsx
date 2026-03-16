import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, []);

  const navLinks = [
    { label: "Home", path: "/", ocid: "nav.home.link" },
    { label: "About", path: "/about", ocid: "nav.about.link" },
    { label: "Services", path: "/services", ocid: "nav.services.link" },
    { label: "Gallery", path: "/gallery", ocid: "nav.gallery.link" },
    { label: "Blog", path: "/blog", ocid: "nav.blog.link" },
    { label: "Contact", path: "/contact", ocid: "nav.contact.link" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? "nav-scrolled" : "bg-transparent"
      }`}
      style={{ transitionDuration: "400ms" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-none">
            <span
              className="font-heading text-2xl font-bold"
              style={{ color: "#C9A84C" }}
            >
              LOOKS
            </span>
            <span className="font-body text-xs tracking-[0.3em] text-white/80 uppercase">
              Salon
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-ocid={link.ocid}
                className={`font-body text-sm font-medium tracking-wide transition-colors duration-200 hover:text-gold ${
                  location.pathname === link.path
                    ? "text-gold"
                    : "text-white/80"
                }`}
                style={{
                  color:
                    location.pathname === link.path ? "#C9A84C" : undefined,
                }}
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              data-ocid="nav.book.button"
              className="btn-gold px-5 py-2.5 rounded text-sm font-semibold"
              onClick={() => {
                if (location.pathname !== "/") {
                  return;
                }
                document
                  .getElementById("booking")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Book Now
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        <div className={`mobile-menu md:hidden ${menuOpen ? "open" : ""}`}>
          <div className="py-4 flex flex-col gap-4 border-t border-white/10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-ocid={link.ocid}
                className="font-body text-sm font-medium text-white/80 hover:text-gold px-2 py-1 transition-colors"
                style={{
                  color:
                    location.pathname === link.path ? "#C9A84C" : undefined,
                }}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://wa.me/91XXXXXXXXXX"
              className="btn-gold px-5 py-2.5 rounded text-sm font-semibold inline-block text-center mt-2"
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
