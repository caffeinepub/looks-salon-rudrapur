import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#080808",
        borderTop: "1px solid rgba(201,168,76,0.2)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex flex-col leading-none mb-4">
              <span
                className="font-heading text-3xl font-bold"
                style={{ color: "#C9A84C" }}
              >
                LOOKS
              </span>
              <span className="font-body text-xs tracking-[0.3em] text-white/60 uppercase">
                Salon Rudrapur
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Rudrapur's premier luxury unisex salon. Where beauty meets
              excellence.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                style={{
                  background: "rgba(201,168,76,0.1)",
                  border: "1px solid rgba(201,168,76,0.3)",
                }}
                aria-label="Instagram"
              >
                <span className="sr-only">Instagram</span>
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  stroke="#C9A84C"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="#C9A84C"
                    stroke="none"
                  />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                style={{
                  background: "rgba(201,168,76,0.1)",
                  border: "1px solid rgba(201,168,76,0.3)",
                }}
                aria-label="Facebook"
              >
                <span className="sr-only">Facebook</span>
                <svg
                  width="16"
                  height="16"
                  fill="#C9A84C"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                style={{
                  background: "rgba(201,168,76,0.1)",
                  border: "1px solid rgba(201,168,76,0.3)",
                }}
                aria-label="YouTube"
              >
                <span className="sr-only">YouTube</span>
                <svg
                  width="16"
                  height="16"
                  fill="#C9A84C"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
                  <polygon
                    points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02"
                    fill="#080808"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="font-heading text-lg mb-5"
              style={{ color: "#C9A84C" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", path: "/", ocid: "footer.home.link" },
                {
                  label: "About Us",
                  path: "/about",
                  ocid: "footer.about.link",
                },
                {
                  label: "Services",
                  path: "/services",
                  ocid: "footer.services.link",
                },
                {
                  label: "Gallery",
                  path: "/gallery",
                  ocid: "footer.gallery.link",
                },
                { label: "Blog", path: "/blog", ocid: "footer.blog.link" },
                {
                  label: "Contact",
                  path: "/contact",
                  ocid: "footer.contact.link",
                },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    data-ocid={link.ocid}
                    className="text-white/50 text-sm hover:text-gold transition-colors"
                    style={{ transition: "color 0.2s" }}
                  >
                    → {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              className="font-heading text-lg mb-5"
              style={{ color: "#C9A84C" }}
            >
              Our Services
            </h4>
            <ul className="space-y-3">
              {[
                "Haircut & Styling",
                "Hair Coloring",
                "Bridal Makeup",
                "Facial & Cleanup",
                "Manicure & Pedicure",
                "Keratin Treatment",
              ].map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="text-white/50 text-sm hover:text-gold transition-colors"
                  >
                    → {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="font-heading text-lg mb-5"
              style={{ color: "#C9A84C" }}
            >
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#C9A84C"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  className="shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="text-white/50 text-sm">
                  Rudrapur, Uttarakhand, India
                </span>
              </li>
              <li className="flex gap-3">
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#C9A84C"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.12 1.18 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.08a16 16 0 006.01 6.01l.45-.45a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                <a
                  href="tel:+919568055556"
                  className="text-white/50 text-sm hover:text-gold transition-colors"
                >
                  095680 55556
                </a>
              </li>
              <li className="flex gap-3">
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#C9A84C"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12,6 12,12 16,14" />
                </svg>
                <span className="text-white/50 text-sm">
                  Monday – Sunday: 10:00 AM – 9:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <p className="text-center text-white/30 text-xs">
            © 2024 Looks Salon Rudrapur. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
