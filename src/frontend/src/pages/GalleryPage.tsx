import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const filters = ["All", "Hair", "Makeup", "Nails", "Skin", "Interior"];

const galleryItems = [
  {
    label: "Hair Styling",
    category: "Hair",
    color: "linear-gradient(135deg, #1a1008, #3d2800)",
    height: 280,
    image: "/assets/generated/gallery-hair-styling.dim_800x600.jpg",
  },
  {
    label: "Bridal Makeup",
    category: "Makeup",
    color: "linear-gradient(135deg, #1a0014, #4d0033)",
    height: 220,
    image: "/assets/generated/gallery-makeup.dim_800x600.jpg",
  },
  {
    label: "Salon Interior",
    category: "Interior",
    color: "linear-gradient(135deg, #0a0a1a, #1a1a3d)",
    height: 300,
    image: "/assets/generated/gallery-salon-interior.dim_800x600.jpg",
  },
  {
    label: "Nail Art Design",
    category: "Nails",
    color: "linear-gradient(135deg, #001a0a, #003d1a)",
    height: 220,
    image: "/assets/generated/gallery-nail-art.dim_800x600.jpg",
  },
  {
    label: "Hair Coloring",
    category: "Hair",
    color: "linear-gradient(135deg, #3d1000, #8B0000)",
    height: 240,
    image: "/assets/generated/gallery-hair-coloring.dim_800x600.jpg",
  },
  {
    label: "Party Makeup",
    category: "Makeup",
    color: "linear-gradient(135deg, #1a000a, #3d0020)",
    height: 280,
    image: "/assets/generated/gallery-makeup.dim_800x600.jpg",
  },
  {
    label: "Manicure",
    category: "Nails",
    color: "linear-gradient(135deg, #0a1a00, #1a3d00)",
    height: 220,
    image: "/assets/generated/gallery-nail-art.dim_800x600.jpg",
  },
  {
    label: "Skin Facial",
    category: "Skin",
    color: "linear-gradient(135deg, #001a14, #003d2d)",
    height: 260,
    image: "/assets/generated/gallery-transformation.dim_800x600.jpg",
  },
  {
    label: "Keratin Treatment",
    category: "Hair",
    color: "linear-gradient(135deg, #1a1500, #3d3000)",
    height: 240,
    image: "/assets/generated/gallery-hair-styling.dim_800x600.jpg",
  },
  {
    label: "Engagement Makeup",
    category: "Makeup",
    color: "linear-gradient(135deg, #1a0010, #3d0028)",
    height: 280,
    image: "/assets/generated/gallery-makeup.dim_800x600.jpg",
  },
  {
    label: "Luxury Interior",
    category: "Interior",
    color: "linear-gradient(135deg, #0d0d1a, #1a1a4d)",
    height: 220,
    image: "/assets/generated/gallery-salon-interior.dim_800x600.jpg",
  },
  {
    label: "Pedicure",
    category: "Nails",
    color: "linear-gradient(135deg, #001a10, #004d2a)",
    height: 240,
    image: "/assets/generated/gallery-nail-art.dim_800x600.jpg",
  },
  {
    label: "Hair Spa",
    category: "Hair",
    color: "linear-gradient(135deg, #1a0f00, #4d2800)",
    height: 260,
    image: "/assets/generated/gallery-hair-styling.dim_800x600.jpg",
  },
  {
    label: "HD Makeup",
    category: "Makeup",
    color: "linear-gradient(135deg, #1a0018, #3d003d)",
    height: 220,
    image: "/assets/generated/gallery-makeup.dim_800x600.jpg",
  },
  {
    label: "Anti-aging Facial",
    category: "Skin",
    color: "linear-gradient(135deg, #001a16, #004d3d)",
    height: 280,
    image: "/assets/generated/gallery-transformation.dim_800x600.jpg",
  },
  {
    label: "Nail Extensions",
    category: "Nails",
    color: "linear-gradient(135deg, #0a1a08, #1a4d15)",
    height: 240,
    image: "/assets/generated/gallery-nail-art.dim_800x600.jpg",
  },
  {
    label: "Smoothening",
    category: "Hair",
    color: "linear-gradient(135deg, #1a1200, #4d3600)",
    height: 220,
    image: "/assets/generated/gallery-hair-styling.dim_800x600.jpg",
  },
  {
    label: "Makeup Station",
    category: "Interior",
    color: "linear-gradient(135deg, #0d0a1a, #231a4d)",
    height: 260,
    image: "/assets/generated/gallery-salon-interior.dim_800x600.jpg",
  },
  {
    label: "Highlights",
    category: "Hair",
    color: "linear-gradient(135deg, #3d2000, #C9A84C)",
    height: 240,
    image: "/assets/generated/gallery-hair-coloring.dim_800x600.jpg",
  },
  {
    label: "Skin Polishing",
    category: "Skin",
    color: "linear-gradient(135deg, #001814, #004d40)",
    height: 280,
    image: "/assets/generated/gallery-transformation.dim_800x600.jpg",
  },
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const ref = useScrollReveal<HTMLDivElement>();

  const filtered =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((i) => i.category === activeFilter);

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
          Portfolio
        </p>
        <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
          Our <span style={{ color: "#C9A84C" }}>Gallery</span>
        </h1>
        <div className="gold-divider mx-auto" />
        <p className="font-body text-white/60 max-w-xl mx-auto mt-4">
          A showcase of our finest work — transformations, styles, and artistry.
        </p>
      </section>

      {/* Gallery */}
      <section className="py-20 px-4">
        <div ref={ref} className="max-w-6xl mx-auto">
          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((f) => (
              <button
                type="button"
                key={f}
                onClick={() => setActiveFilter(f)}
                className="px-5 py-2 rounded-full font-body text-sm font-medium transition-all duration-300"
                style={{
                  background:
                    activeFilter === f
                      ? "linear-gradient(135deg, #C9A84C, #e8c97a)"
                      : "rgba(255,255,255,0.04)",
                  color: activeFilter === f ? "#0a0a0a" : "#C9A84C",
                  border:
                    activeFilter === f
                      ? "none"
                      : "1px solid rgba(201,168,76,0.3)",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((item) => (
              <button
                type="button"
                key={item.label}
                className="relative rounded-xl overflow-hidden cursor-pointer group text-left"
                style={{
                  height: item.height,
                  background: item.color,
                  width: "100%",
                  display: "block",
                  padding: 0,
                  border: "none",
                }}
                onClick={() => setLightbox(filtered.indexOf(item))}
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.label}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.85), transparent)",
                  }}
                >
                  <div>
                    <p className="font-body text-xs text-white font-medium">
                      {item.label}
                    </p>
                    <p
                      className="font-body text-xs mt-0.5"
                      style={{ color: "#C9A84C" }}
                    >
                      {item.category}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <button
          type="button"
          className="lightbox-overlay"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative rounded-xl overflow-hidden"
            style={{
              width: "90vw",
              maxWidth: 640,
              height: 420,
              background: filtered[lightbox]?.color,
            }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            {filtered[lightbox]?.image && (
              <img
                src={filtered[lightbox]!.image}
                alt={filtered[lightbox]?.label}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            <div
              className="absolute inset-0 flex flex-col items-end justify-end p-6"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
              }}
            >
              <p className="font-heading text-2xl text-white">
                {filtered[lightbox]?.label}
              </p>
              <p
                className="font-body text-sm mt-1"
                style={{ color: "#C9A84C" }}
              >
                {filtered[lightbox]?.category}
              </p>
            </div>
            <button
              type="button"
              data-ocid="gallery.lightbox.close_button"
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.1)" }}
            >
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="white"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </button>
      )}
    </div>
  );
}
