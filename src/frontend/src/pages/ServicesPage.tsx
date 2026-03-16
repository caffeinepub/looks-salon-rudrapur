import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const allServices = [
  {
    category: "Hair Services",
    id: "hair",
    color: "linear-gradient(135deg, #1a1000, #3d2800)",
    items: [
      {
        name: "Haircut & Styling",
        desc: "Precision cuts tailored to your face shape and personal style. Includes wash and blowdry.",
        price: "₹299+",
      },
      {
        name: "Hair Coloring",
        desc: "Vibrant, long-lasting colors using international brands like L'Oréal and Wella.",
        price: "₹799+",
      },
      {
        name: "Keratin Treatment",
        desc: "Professional keratin smoothing treatment for frizz-free, shiny hair lasting 3-5 months.",
        price: "₹2,999+",
      },
      {
        name: "Hair Smoothening",
        desc: "Japanese straightening and smoothening for perfectly straight, manageable hair.",
        price: "₹2,499+",
      },
      {
        name: "Hair Spa",
        desc: "Deep nourishment treatment with scalp massage and conditioning mask.",
        price: "₹599+",
      },
      {
        name: "Highlights",
        desc: "Balayage, ombre, or traditional highlights for a dimensional look.",
        price: "₹1,499+",
      },
    ],
  },
  {
    category: "Skin Services",
    id: "skin",
    color: "linear-gradient(135deg, #001a14, #003d2d)",
    items: [
      {
        name: "Facial",
        desc: "Rejuvenating skin treatment for a natural, healthy glow. Customized for your skin type.",
        price: "₹499+",
      },
      {
        name: "Cleanup",
        desc: "Deep pore cleansing and exfoliation for fresh, clear skin.",
        price: "₹299+",
      },
      {
        name: "Skin Polishing",
        desc: "Full-body polishing treatment for radiant, smooth skin from head to toe.",
        price: "₹799+",
      },
      {
        name: "Anti-aging Facial",
        desc: "Advanced anti-aging formulas to reduce fine lines and restore youthful skin.",
        price: "₹999+",
      },
      {
        name: "D-Tan Treatment",
        desc: "Remove tan and pigmentation for a brighter, even skin tone.",
        price: "₹599+",
      },
    ],
  },
  {
    category: "Makeup Services",
    id: "makeup",
    color: "linear-gradient(135deg, #1a0014, #3d0033)",
    items: [
      {
        name: "Bridal Makeup",
        desc: "Flawless bridal look designed to last all day. Includes trial session.",
        price: "₹5,999+",
      },
      {
        name: "Engagement Makeup",
        desc: "Stunning looks for your engagement ceremony with HD products.",
        price: "₹3,999+",
      },
      {
        name: "Party Makeup",
        desc: "Glamorous looks for every celebration — from subtle to bold.",
        price: "₹1,999+",
      },
      {
        name: "HD Makeup",
        desc: "Camera-ready high-definition finish using airbrush and HD products.",
        price: "₹2,499+",
      },
      {
        name: "Saree Draping",
        desc: "Professional saree draping in traditional and fusion styles.",
        price: "₹799+",
      },
    ],
  },
  {
    category: "Nail Services",
    id: "nails",
    color: "linear-gradient(135deg, #0a001a, #1a003d)",
    items: [
      {
        name: "Manicure",
        desc: "Complete nail and hand care — filing, buffing, cuticle work, and polish.",
        price: "₹299+",
      },
      {
        name: "Pedicure",
        desc: "Relaxing foot and nail care with scrub, massage, and polish.",
        price: "₹399+",
      },
      {
        name: "Nail Extensions",
        desc: "Sculpted gel or acrylic extensions for longer, stronger nails.",
        price: "₹799+",
      },
      {
        name: "Nail Art",
        desc: "Creative designs, patterns, and nail decals by skilled nail artists.",
        price: "₹499+",
      },
      {
        name: "Gel Polish",
        desc: "Long-lasting gel polish that stays chip-free for 2-3 weeks.",
        price: "₹399+",
      },
    ],
  },
  {
    category: "Men's Grooming",
    id: "men",
    color: "linear-gradient(135deg, #001a0a, #003d1a)",
    items: [
      {
        name: "Haircut",
        desc: "Classic and modern cuts for men — fade, undercut, textured, and more.",
        price: "₹149+",
      },
      {
        name: "Beard Styling",
        desc: "Precision beard trim, shape, and grooming with hot towel treatment.",
        price: "₹199+",
      },
      {
        name: "Men's Facial",
        desc: "Men-specific deep cleansing facial for clear, fresh skin.",
        price: "₹499+",
      },
      {
        name: "Hair Treatment",
        desc: "Targeted scalp treatment for hair fall, dandruff, and hair growth.",
        price: "₹799+",
      },
      {
        name: "De-Tan Facial",
        desc: "Remove tan and refresh skin with our men's de-tan treatment.",
        price: "₹399+",
      },
    ],
  },
];

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState("hair");
  const ref = useScrollReveal<HTMLDivElement>();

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
          Premium Beauty
        </p>
        <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
          Our <span style={{ color: "#C9A84C" }}>Services</span>
        </h1>
        <div className="gold-divider mx-auto" />
        <p className="font-body text-white/60 max-w-xl mx-auto mt-4">
          From hair to skin, makeup to nails — we offer a complete range of
          luxury beauty services.
        </p>
      </section>

      {/* Services */}
      <section className="py-20 px-4">
        <div ref={ref} className="max-w-6xl mx-auto">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            {allServices.map((cat) => (
              <button
                type="button"
                key={cat.id}
                data-ocid={`services.${cat.id}.tab`}
                onClick={() => setActiveTab(cat.id)}
                className="px-6 py-2.5 rounded-full font-body text-sm font-medium transition-all duration-300"
                style={{
                  background:
                    activeTab === cat.id
                      ? "linear-gradient(135deg, #C9A84C, #e8c97a)"
                      : "rgba(255,255,255,0.04)",
                  color: activeTab === cat.id ? "#0a0a0a" : "#C9A84C",
                  border:
                    activeTab === cat.id
                      ? "none"
                      : "1px solid rgba(201,168,76,0.3)",
                }}
              >
                {cat.category}
              </button>
            ))}
          </div>

          {allServices
            .filter((c) => c.id === activeTab)
            .map((cat) => (
              <div key={cat.id}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cat.items.map((svc) => (
                    <div
                      key={svc.name}
                      className="glass-card-hover rounded-xl p-7"
                    >
                      <div
                        className="w-10 h-0.5 mb-5"
                        style={{
                          background:
                            "linear-gradient(90deg, #C9A84C, #e8c97a)",
                        }}
                      />
                      <h3 className="font-heading text-lg text-white mb-2">
                        {svc.name}
                      </h3>
                      <p className="font-body text-sm text-white/50 leading-relaxed mb-5">
                        {svc.desc}
                      </p>
                      <div className="flex items-center justify-between">
                        <span
                          className="font-body text-sm font-bold"
                          style={{ color: "#C9A84C" }}
                        >
                          From {svc.price}
                        </span>
                        <a
                          href="https://wa.me/91XXXXXXXXXX"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-body text-xs px-4 py-1.5 rounded-full transition-all"
                          style={{
                            border: "1px solid rgba(201,168,76,0.4)",
                            color: "#C9A84C",
                          }}
                        >
                          Book
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 px-4 text-center"
        style={{
          background: "#0d0d0d",
          borderTop: "1px solid rgba(201,168,76,0.15)",
        }}
      >
        <h2 className="font-heading text-3xl font-bold text-white mb-4">
          Ready to Book?
        </h2>
        <p className="font-body text-white/60 mb-8 max-w-md mx-auto">
          Contact us on WhatsApp to check availability and book your preferred
          service.
        </p>
        <a
          href="https://wa.me/91XXXXXXXXXX"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold px-8 py-4 rounded text-sm font-semibold inline-block"
        >
          Book via WhatsApp
        </a>
      </section>
    </div>
  );
}
