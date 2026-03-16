import type { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen" style={{ background: "#0a0a0a" }}>
      <Navbar />
      <main>{children}</main>
      <Footer />

      {/* Floating WhatsApp button */}
      <a
        href="https://wa.me/91XXXXXXXXXX"
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="floating.whatsapp.button"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
        style={{ background: "#25D366" }}
        aria-label="Chat on WhatsApp"
      >
        <span className="sr-only">Chat on WhatsApp</span>
        <svg
          width="28"
          height="28"
          fill="white"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12.004 2C6.477 2 2 6.477 2 12.004c0 1.77.463 3.432 1.274 4.876L2 22l5.286-1.254A9.954 9.954 0 0012.004 22C17.531 22 22 17.527 22 12.004 22 6.477 17.531 2 12.004 2zm0 18.22a8.18 8.18 0 01-4.214-1.167l-.302-.18-3.138.744.787-3.066-.197-.315A8.22 8.22 0 0112.004 3.78c4.532 0 8.22 3.688 8.22 8.224 0 4.532-3.688 8.216-8.22 8.216z" />
        </svg>
      </a>

      {/* Floating call button (mobile only) */}
      <a
        href="tel:+91XXXXXXXXXX"
        data-ocid="floating.call.button"
        className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110 md:hidden"
        style={{ background: "linear-gradient(135deg, #C9A84C, #e8c97a)" }}
        aria-label="Call us"
      >
        <span className="sr-only">Call us</span>
        <svg
          width="24"
          height="24"
          fill="none"
          stroke="#0a0a0a"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.12 1.18 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.08a16 16 0 006.01 6.01l.45-.45a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
        </svg>
      </a>
    </div>
  );
}
