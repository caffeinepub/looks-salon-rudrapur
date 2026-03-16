import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const ref = useScrollReveal<HTMLDivElement>();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hello! I have a query.\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nMessage: ${form.message}`,
    );
    window.open(`https://wa.me/919568055556?text=${msg}`, "_blank");
  }

  return (
    <div style={{ background: "#0a0a0a" }}>
      {/* Hero */}
      <section
        className="pt-40 pb-20 px-4 text-center"
        style={{
          background: "linear-gradient(135deg, #0a0a0a, #150f00, #0a0a0a)",
          borderBottom: "1px solid rgba(201,168,76,0.15)",
        }}
      >
        <p
          className="font-body text-xs tracking-widest uppercase mb-3"
          style={{ color: "#C9A84C" }}
        >
          Get In Touch
        </p>
        <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
          Contact <span style={{ color: "#C9A84C" }}>Us</span>
        </h1>
        <div className="gold-divider mx-auto" />
        <p className="font-body text-white/60 max-w-xl mx-auto mt-4">
          We'd love to hear from you. Reach out for bookings, queries, or
          feedback.
        </p>
      </section>

      {/* Info Cards */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: (
                <svg
                  width="28"
                  height="28"
                  fill="none"
                  stroke="#C9A84C"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              ),
              title: "Visit Us",
              info: "C 52, Rudrapur - Haldwani Rd, Near Yes Bank, Awas Vikas, Rudrapur, Jagatpura, Uttarakhand 263153",
            },
            {
              icon: (
                <svg
                  width="28"
                  height="28"
                  fill="none"
                  stroke="#C9A84C"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.12 1.18 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.08a16 16 0 006.01 6.01l.45-.45a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
              ),
              title: "Call / WhatsApp",
              info: "095680 55556",
            },
            {
              icon: (
                <svg
                  width="28"
                  height="28"
                  fill="none"
                  stroke="#C9A84C"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12,6 12,12 16,14" />
                </svg>
              ),
              title: "Working Hours",
              info: "Monday – Sunday: 10:00 AM – 9:00 PM",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="glass-card rounded-xl p-8 text-center"
            >
              <div className="flex justify-center mb-4">{card.icon}</div>
              <h3
                className="font-heading text-lg mb-2"
                style={{ color: "#C9A84C" }}
              >
                {card.title}
              </h3>
              <p className="font-body text-sm text-white/60">{card.info}</p>
            </div>
          ))}
        </div>

        {/* Form + Map */}
        <div ref={ref} className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="glass-card rounded-xl p-8 space-y-5"
          >
            <h2 className="font-heading text-2xl text-white mb-2">
              Send a Message
            </h2>
            <div className="gold-divider-left" />
            <div>
              <label
                htmlFor="contact_name"
                className="font-body text-xs tracking-wide text-white/50 uppercase mb-1.5 block"
              >
                Name
              </label>
              <input
                id="contact_name"
                type="text"
                required
                className="salon-input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="contact_email"
                className="font-body text-xs tracking-wide text-white/50 uppercase mb-1.5 block"
              >
                Email
              </label>
              <input
                type="email"
                className="salon-input"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label
                htmlFor="contact_phone"
                className="font-body text-xs tracking-wide text-white/50 uppercase mb-1.5 block"
              >
                Phone
              </label>
              <input
                id="contact_phone"
                type="tel"
                required
                className="salon-input"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
            <div>
              <label
                htmlFor="contact_message"
                className="font-body text-xs tracking-wide text-white/50 uppercase mb-1.5 block"
              >
                Message
              </label>
              <textarea
                id="contact_message"
                rows={4}
                className="salon-input resize-none"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="How can we help you?"
              />
            </div>
            <button
              type="submit"
              className="btn-gold w-full py-3.5 rounded text-sm font-semibold"
            >
              Send via WhatsApp
            </button>
          </form>

          {/* Map */}
          <div
            className="rounded-xl overflow-hidden"
            style={{ border: "1px solid rgba(201,168,76,0.2)" }}
          >
            <iframe
              src="https://maps.google.com/maps?q=C+52+Rudrapur+Haldwani+Rd+Near+Yes+Bank+Awas+Vikas+Rudrapur+Uttarakhand+263153&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 400 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Looks Salon Location"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
