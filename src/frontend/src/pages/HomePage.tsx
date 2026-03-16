import { useEffect, useRef, useState } from "react";
import { useCountUp } from "../hooks/useCountUp";
import { useScrollReveal } from "../hooks/useScrollReveal";

// ── SVG Icons ──────────────────────────────────────────────────────────────
const ScissorsIcon = () => (
  <svg
    width="28"
    height="28"
    fill="none"
    stroke="#C9A84C"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <line x1="20" y1="4" x2="8.12" y2="15.88" />
    <line x1="14.47" y1="14.48" x2="20" y2="20" />
    <line x1="8.12" y1="8.12" x2="12" y2="12" />
  </svg>
);
const PaletteIcon = () => (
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
    <circle cx="8" cy="14" r="1" fill="#C9A84C" />
    <circle cx="12" cy="9" r="1" fill="#C9A84C" />
    <circle cx="16" cy="14" r="1" fill="#C9A84C" />
    <path d="M20.83 14a9 9 0 10-17.66 0" />
  </svg>
);
const SparkleIcon = () => (
  <svg
    width="28"
    height="28"
    fill="none"
    stroke="#C9A84C"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
  </svg>
);
const PersonIcon = () => (
  <svg
    width="28"
    height="28"
    fill="none"
    stroke="#C9A84C"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
const StarIcon = ({
  filled = true,
  size = 16,
}: { filled?: boolean; size?: number }) => (
  <svg
    width={size}
    height={size}
    fill={filled ? "#C9A84C" : "none"}
    stroke="#C9A84C"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
);
const ShieldIcon = () => (
  <svg
    width="32"
    height="32"
    fill="none"
    stroke="#C9A84C"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const AwardIcon = () => (
  <svg
    width="32"
    height="32"
    fill="none"
    stroke="#C9A84C"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);
const _ClockIcon = () => (
  <svg
    width="32"
    height="32"
    fill="none"
    stroke="#C9A84C"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12,6 12,12 16,14" />
  </svg>
);
const ZapIcon = () => (
  <svg
    width="32"
    height="32"
    fill="none"
    stroke="#C9A84C"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <polygon points="13,2 3,14 12,14 11,22 21,10 12,10" />
  </svg>
);
const HeartIcon = () => (
  <svg
    width="32"
    height="32"
    fill="none"
    stroke="#C9A84C"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
  </svg>
);

// ── Service data ───────────────────────────────────────────────────────────
const serviceCategories = [
  {
    id: "hair",
    label: "Hair",
    services: [
      {
        name: "Haircut & Styling",
        desc: "Precision cuts tailored to your face shape",
        price: "₹299",
        icon: <ScissorsIcon />,
      },
      {
        name: "Hair Coloring",
        desc: "Vibrant colors with international brands",
        price: "₹799",
        icon: <PaletteIcon />,
      },
      {
        name: "Keratin Treatment",
        desc: "Frizz-free smooth hair for months",
        price: "₹2,999",
        icon: <SparkleIcon />,
      },
      {
        name: "Hair Smoothening",
        desc: "Japanese straightening & smoothening",
        price: "₹2,499",
        icon: <SparkleIcon />,
      },
      {
        name: "Hair Spa",
        desc: "Deep nourishment and scalp therapy",
        price: "₹599",
        icon: <HeartIcon />,
      },
    ],
  },
  {
    id: "skin",
    label: "Skin",
    services: [
      {
        name: "Facial",
        desc: "Rejuvenating skin treatment for a natural glow",
        price: "₹499",
        icon: <HeartIcon />,
      },
      {
        name: "Cleanup",
        desc: "Deep pore cleansing and exfoliation",
        price: "₹299",
        icon: <ShieldIcon />,
      },
      {
        name: "Skin Polishing",
        desc: "Full body polishing for radiant skin",
        price: "₹799",
        icon: <SparkleIcon />,
      },
      {
        name: "Anti-aging Facial",
        desc: "Advanced anti-aging formulas for youthful skin",
        price: "₹999",
        icon: <AwardIcon />,
      },
    ],
  },
  {
    id: "makeup",
    label: "Makeup",
    services: [
      {
        name: "Bridal Makeup",
        desc: "Flawless bridal look for your special day",
        price: "₹5,999",
        icon: <AwardIcon />,
      },
      {
        name: "Engagement Makeup",
        desc: "Stunning engagement ceremony looks",
        price: "₹3,999",
        icon: <SparkleIcon />,
      },
      {
        name: "Party Makeup",
        desc: "Glamorous looks for every celebration",
        price: "₹1,999",
        icon: <HeartIcon />,
      },
      {
        name: "HD Makeup",
        desc: "Camera-ready high-definition finish",
        price: "₹2,499",
        icon: <PaletteIcon />,
      },
    ],
  },
  {
    id: "nails",
    label: "Nails",
    services: [
      {
        name: "Manicure",
        desc: "Complete nail and hand care treatment",
        price: "₹299",
        icon: <SparkleIcon />,
      },
      {
        name: "Pedicure",
        desc: "Relaxing foot and nail care",
        price: "₹399",
        icon: <HeartIcon />,
      },
      {
        name: "Nail Extensions",
        desc: "Sculpted gel or acrylic extensions",
        price: "₹799",
        icon: <ZapIcon />,
      },
      {
        name: "Nail Art",
        desc: "Creative designs and intricate patterns",
        price: "₹499",
        icon: <PaletteIcon />,
      },
    ],
  },
  {
    id: "men",
    label: "Men",
    services: [
      {
        name: "Haircut",
        desc: "Classic and modern cuts for men",
        price: "₹149",
        icon: <ScissorsIcon />,
      },
      {
        name: "Beard Styling",
        desc: "Precision beard trim and grooming",
        price: "₹199",
        icon: <ShieldIcon />,
      },
      {
        name: "Facial",
        desc: "Men-specific deep cleansing facial",
        price: "₹499",
        icon: <HeartIcon />,
      },
      {
        name: "Hair Treatment",
        desc: "Targeted scalp and hair treatment",
        price: "₹799",
        icon: <SparkleIcon />,
      },
    ],
  },
];

// ── Reviews ────────────────────────────────────────────────────────────────
const reviews = [
  {
    name: "Priya Sharma",
    label: "Bride",
    text: "Absolutely loved my bridal makeup! The team made me feel like a queen on my special day. Every detail was perfect.",
    stars: 5,
  },
  {
    name: "Rahul Verma",
    label: "Regular Client",
    text: "Best haircut I have ever had in Rudrapur. The stylists truly understand what you want and deliver beyond expectations.",
    stars: 5,
  },
  {
    name: "Anjali Singh",
    label: "Loyal Customer",
    text: "The keratin treatment completely transformed my frizzy hair. I cannot believe how smooth and shiny it looks now!",
    stars: 5,
  },
  {
    name: "Neha Gupta",
    label: "Regular Client",
    text: "Amazing facial experience. My skin glowed for weeks after the treatment. The products they use are top quality.",
    stars: 5,
  },
  {
    name: "Vikram Rawat",
    label: "Regular Client",
    text: "Clean, hygienic, and luxurious. The absolute best salon experience in Uttarakhand. Highly recommend to everyone.",
    stars: 5,
  },
  {
    name: "Pooja Bisht",
    label: "Nail Art Fan",
    text: "My nail art was absolutely perfect! Exactly the design I wanted. The staff is incredibly talented and detail-oriented.",
    stars: 5,
  },
];

// ── Why Choose Us ──────────────────────────────────────────────────────────
const features = [
  {
    icon: <PersonIcon />,
    title: "Professional Stylists",
    desc: "Certified and internationally trained beauty experts",
  },
  {
    icon: <AwardIcon />,
    title: "Premium Products",
    desc: "L'Oréal, Wella, Schwarzkopf & other international brands",
  },
  {
    icon: <HeartIcon />,
    title: "Luxury Experience",
    desc: "Comfortable, relaxing ambiance for ultimate pampering",
  },
  {
    icon: <ShieldIcon />,
    title: "Hygienic Environment",
    desc: "Sterilized tools and sanitized workstations always",
  },
  {
    icon: <ZapIcon />,
    title: "Latest Equipment",
    desc: "State-of-the-art tools and modern techniques",
  },
];

// ── Gallery items ──────────────────────────────────────────────────────────
const galleryItems = [
  {
    label: "Hair Styling",
    color: "linear-gradient(135deg, #1a0a00, #3d2200)",
    image: "/assets/generated/gallery-hair-styling.dim_800x600.jpg",
  },
  {
    label: "Makeup Looks",
    color: "linear-gradient(135deg, #1a0014, #3d0033)",
    image: "/assets/generated/gallery-makeup.dim_800x600.jpg",
  },
  {
    label: "Salon Interior",
    color: "linear-gradient(135deg, #0a0a1a, #1a1a3d)",
    image: "/assets/generated/gallery-salon-interior.dim_800x600.jpg",
  },
  {
    label: "Nail Art",
    color: "linear-gradient(135deg, #001a0a, #003d1a)",
    image: "/assets/generated/gallery-nail-art.dim_800x600.jpg",
  },
  {
    label: "Bridal Makeup",
    color: "linear-gradient(135deg, #1a0a00, #4d2a00)",
    image: "/assets/generated/gallery-makeup.dim_800x600.jpg",
  },
  {
    label: "Client Transformation",
    color: "linear-gradient(135deg, #0a001a, #1a003d)",
    image: "/assets/generated/gallery-transformation.dim_800x600.jpg",
  },
  {
    label: "Hair Coloring",
    color: "linear-gradient(135deg, #1a1000, #3d2800)",
    image: "/assets/generated/gallery-hair-coloring.dim_800x600.jpg",
  },
  {
    label: "Skin Care",
    color: "linear-gradient(135deg, #001a14, #003d2d)",
    image: "/assets/generated/gallery-transformation.dim_800x600.jpg",
  },
];

// ── Stat Counter ───────────────────────────────────────────────────────────
function StatCounter({
  target,
  suffix,
  label,
  icon,
}: { target: number; suffix: string; label: string; icon: React.ReactNode }) {
  const { count, ref } = useCountUp(target);
  return (
    <div ref={ref} className="flex flex-col items-center text-center p-6">
      <div className="mb-3">{icon}</div>
      <div
        className="font-heading text-4xl md:text-5xl font-bold mb-1"
        style={{ color: "#C9A84C" }}
      >
        {count}
        {suffix}
      </div>
      <div className="font-body text-sm text-white/60 tracking-wide uppercase">
        {label}
      </div>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────
export default function HomePage() {
  const [activeService, setActiveService] = useState("hair");
  const [lightboxItem, setLightboxItem] = useState<number | null>(null);
  const [beforeAfterIdx, setBeforeAfterIdx] = useState(0);
  const [bookForm, setBookForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });

  const statsRef = useScrollReveal<HTMLDivElement>();
  const aboutRef = useScrollReveal<HTMLDivElement>();
  const servicesRef = useScrollReveal<HTMLDivElement>();
  const transformRef = useScrollReveal<HTMLDivElement>();
  const galleryRef = useScrollReveal<HTMLDivElement>();
  const reviewsRef = useScrollReveal<HTMLDivElement>();
  const whyRef = useScrollReveal<HTMLDivElement>();
  const bookingRef = useScrollReveal<HTMLDivElement>();
  const contactRef = useScrollReveal<HTMLDivElement>();

  const beforeAfterItems = [
    {
      title: "Hair Color Transformation",
      before: "linear-gradient(135deg, #1a1008, #2d2010)",
      after: "linear-gradient(135deg, #8B0000, #C9A84C)",
    },
    {
      title: "Keratin Treatment",
      before: "linear-gradient(135deg, #0a0a0a, #1a1200)",
      after: "linear-gradient(135deg, #C9A84C, #e8c97a)",
    },
    {
      title: "Bridal Makeup",
      before: "linear-gradient(135deg, #1a1018, #0a0a0a)",
      after: "linear-gradient(135deg, #8B0057, #C9A84C)",
    },
    {
      title: "Haircut & Style",
      before: "linear-gradient(135deg, #0d0d0d, #1a1808)",
      after: "linear-gradient(135deg, #3d2200, #C9A84C)",
    },
  ];

  function handleBookSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hello! I'd like to book an appointment.\nName: ${bookForm.name}\nPhone: ${bookForm.phone}\nService: ${bookForm.service}\nDate: ${bookForm.date}\nTime: ${bookForm.time}\nThank you!`,
    );
    window.open(`https://wa.me/919568055556?text=${msg}`, "_blank");
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <div>
      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{
          backgroundImage:
            "url('/assets/uploads/Screenshot_2026-03-14-14-49-02-98_3d9111e2d3171bf4882369f490c087b4-1.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Dark overlay for text visibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.75) 100%)",
          }}
        />
        {/* Subtle gold glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 65%, rgba(201,168,76,0.07) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 text-center px-4 sm:px-8 max-w-5xl mx-auto">
          {/* Badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-8 animate-fade-in">
            {["Est. 2015", "Rudrapur's #1 Salon", "Unisex Salon"].map((b) => (
              <span
                key={b}
                className="text-xs font-body font-medium tracking-widest uppercase px-4 py-1.5 rounded-full"
                style={{
                  border: "1px solid rgba(201,168,76,0.5)",
                  color: "#C9A84C",
                  background: "rgba(0,0,0,0.35)",
                  backdropFilter: "blur(4px)",
                }}
              >
                {b}
              </span>
            ))}
          </div>

          <h1
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-in-up"
            style={{
              color: "#ffffff",
              textShadow: "0 2px 20px rgba(0,0,0,0.5)",
            }}
          >
            Luxury Hair, Beauty &
            <span className="block gold-gradient-text">
              Grooming Experience
            </span>
          </h1>

          <p
            className="font-body text-base sm:text-lg text-white/80 mb-10 max-w-2xl mx-auto animate-fade-in-up delay-200"
            style={{ textShadow: "0 1px 8px rgba(0,0,0,0.6)" }}
          >
            Professional Hair Styling, Makeup &amp; Grooming Services in
            Rudrapur
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-400">
            <a
              href="https://wa.me/919568055556"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="hero.book.button"
              className="btn-gold px-8 py-4 rounded text-sm font-semibold inline-block"
            >
              Book Appointment
            </a>
            <a
              href="tel:+919568055556"
              data-ocid="hero.call.button"
              className="btn-outline-gold px-8 py-4 rounded text-sm font-semibold inline-block"
            >
              Call Now
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-y">
          <span className="font-body text-xs text-white/50 tracking-widest uppercase">
            Scroll
          </span>
          <svg
            width="20"
            height="20"
            fill="none"
            stroke="#C9A84C"
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <polyline points="6,9 12,15 18,9" />
          </svg>
        </div>
      </section>

      {/* ── STATS ── */}
      <section
        style={{
          background: "#0d0d0d",
          borderTop: "1px solid rgba(201,168,76,0.15)",
          borderBottom: "1px solid rgba(201,168,76,0.15)",
        }}
      >
        <div
          ref={statsRef}
          className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <StatCounter
            target={1000}
            suffix="+"
            label="Happy Clients"
            icon={<PersonIcon />}
          />
          <StatCounter
            target={47}
            suffix=""
            label="Star Rating (×10)"
            icon={<StarIcon />}
          />
          <StatCounter
            target={10}
            suffix="+"
            label="Professional Stylists"
            icon={<ScissorsIcon />}
          />
          <StatCounter
            target={20}
            suffix="+"
            label="Premium Products"
            icon={<SparkleIcon />}
          />
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="py-20 px-4" style={{ background: "#0a0a0a" }}>
        <div
          ref={aboutRef}
          className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Image placeholder */}
          <div
            className="rounded-lg overflow-hidden relative"
            style={{
              minHeight: 400,
              background:
                "linear-gradient(135deg, #1a1000 0%, #3d2800 50%, #1a0d00 100%)",
              border: "1px solid rgba(201,168,76,0.2)",
            }}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-center">
                <div
                  className="font-heading text-7xl font-bold mb-2"
                  style={{ color: "rgba(201,168,76,0.15)" }}
                >
                  2015
                </div>
                <div className="gold-gradient-text font-heading text-2xl">
                  EST.
                </div>
                <div
                  className="w-16 h-px mx-auto my-4"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #C9A84C, transparent)",
                  }}
                />
                <div className="font-body text-xs tracking-widest text-white/30 uppercase">
                  Looks Salon Rudrapur
                </div>
              </div>
            </div>
            <div
              className="absolute bottom-0 left-0 right-0 h-1"
              style={{
                background: "linear-gradient(90deg, #C9A84C, #e8c97a, #C9A84C)",
              }}
            />
          </div>

          {/* Text */}
          <div>
            <p
              className="font-body text-xs tracking-widest uppercase mb-3"
              style={{ color: "#C9A84C" }}
            >
              About Us
            </p>
            <div className="gold-divider-left" />
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mt-4 mb-6">
              Rudrapur's Premier
              <br />
              <span className="gold-gradient-text">Luxury Salon</span>
            </h2>
            <p className="font-body text-white/60 leading-relaxed mb-8">
              Looks Salon Rudrapur is a premium unisex beauty destination that
              brings world-class hair, skin, and beauty services to Uttarakhand.
              Since 2015, we have been dedicated to transforming looks and
              boosting confidence with the finest techniques and products
              available.
            </p>
            <ul className="space-y-4">
              {[
                "Highly trained and certified stylists",
                "International beauty brands — L'Oréal, Wella, Schwarzkopf",
                "Modern state-of-the-art equipment",
                "Hygienic and regularly sanitized environment",
                "Comfortable luxury experience from start to finish",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-1 shrink-0" style={{ color: "#C9A84C" }}>
                    ✓
                  </span>
                  <span className="font-body text-sm text-white/70">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <a
                href="/about"
                className="btn-gold px-7 py-3 rounded text-sm font-semibold inline-block"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-20 px-4" style={{ background: "#0d0d0d" }}>
        <div ref={servicesRef} className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="font-body text-xs tracking-widest uppercase mb-3"
              style={{ color: "#C9A84C" }}
            >
              What We Offer
            </p>
            <div className="gold-divider" />
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mt-4">
              Our Premium Services
            </h2>
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {serviceCategories.map((cat) => (
              <button
                type="button"
                key={cat.id}
                data-ocid={`services.${cat.id}.tab`}
                onClick={() => setActiveService(cat.id)}
                className="px-6 py-2.5 rounded-full font-body text-sm font-medium transition-all duration-300"
                style={{
                  background:
                    activeService === cat.id
                      ? "linear-gradient(135deg, #C9A84C, #e8c97a)"
                      : "rgba(255,255,255,0.04)",
                  color: activeService === cat.id ? "#0a0a0a" : "#C9A84C",
                  border:
                    activeService === cat.id
                      ? "none"
                      : "1px solid rgba(201,168,76,0.3)",
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Service cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCategories
              .find((c) => c.id === activeService)
              ?.services.map((svc) => (
                <div key={svc.name} className="glass-card-hover rounded-xl p-6">
                  <div className="mb-4">{svc.icon}</div>
                  <h3 className="font-heading text-lg font-semibold text-white mb-2">
                    {svc.name}
                  </h3>
                  <p className="font-body text-sm text-white/50 mb-4 leading-relaxed">
                    {svc.desc}
                  </p>
                  <div
                    className="font-body text-sm font-semibold"
                    style={{ color: "#C9A84C" }}
                  >
                    From {svc.price}
                  </div>
                </div>
              ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="/services"
              className="btn-outline-gold px-8 py-3 rounded text-sm font-semibold inline-block"
            >
              View All Services
            </a>
          </div>
        </div>
      </section>

      {/* ── BEFORE/AFTER ── */}
      <section className="py-20 px-4" style={{ background: "#0a0a0a" }}>
        <div ref={transformRef} className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="font-body text-xs tracking-widest uppercase mb-3"
              style={{ color: "#C9A84C" }}
            >
              Our Work
            </p>
            <div className="gold-divider" />
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mt-4">
              Stunning Transformations
            </h2>
          </div>

          <div className="relative">
            {/* Cards wrapper */}
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500"
                style={{ transform: `translateX(-${beforeAfterIdx * 100}%)` }}
              >
                {beforeAfterItems.map((item) => (
                  <div
                    key={item.title || item.before}
                    className="min-w-full sm:min-w-[50%] lg:min-w-[25%] px-3 flex-shrink-0"
                  >
                    <div
                      className="rounded-xl overflow-hidden"
                      style={{ border: "1px solid rgba(201,168,76,0.2)" }}
                    >
                      <div className="flex" style={{ height: 240 }}>
                        <div
                          className="flex-1 relative flex items-center justify-center"
                          style={{ background: item.before }}
                        >
                          <span className="font-body text-xs tracking-widest uppercase text-white/50">
                            Before
                          </span>
                        </div>
                        <div
                          className="w-px"
                          style={{
                            background:
                              "linear-gradient(to bottom, transparent, #C9A84C, transparent)",
                          }}
                        />
                        <div
                          className="flex-1 relative flex items-center justify-center"
                          style={{ background: item.after }}
                        >
                          <span className="font-body text-xs tracking-widest uppercase text-black/70">
                            After
                          </span>
                        </div>
                      </div>
                      <div className="p-4" style={{ background: "#111" }}>
                        <h3 className="font-heading text-base text-white">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prev/Next */}
            <button
              type="button"
              data-ocid="before_after.prev.button"
              onClick={() => setBeforeAfterIdx((p) => Math.max(0, p - 1))}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 rounded-full flex items-center justify-center transition-all"
              style={{
                background: "rgba(201,168,76,0.2)",
                border: "1px solid rgba(201,168,76,0.4)",
              }}
            >
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="#C9A84C"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <polyline points="15,18 9,12 15,6" />
              </svg>
            </button>
            <button
              type="button"
              data-ocid="before_after.next.button"
              onClick={() =>
                setBeforeAfterIdx((p) =>
                  Math.min(beforeAfterItems.length - 1, p + 1),
                )
              }
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 rounded-full flex items-center justify-center transition-all"
              style={{
                background: "rgba(201,168,76,0.2)",
                border: "1px solid rgba(201,168,76,0.4)",
              }}
            >
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="#C9A84C"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <polyline points="9,18 15,12 9,6" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="py-20 px-4" style={{ background: "#0d0d0d" }}>
        <div ref={galleryRef} className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <p
                className="font-body text-xs tracking-widest uppercase mb-2"
                style={{ color: "#C9A84C" }}
              >
                Portfolio
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
                Our Work
              </h2>
            </div>
            <a
              href="/gallery"
              className="btn-outline-gold px-6 py-2.5 rounded text-sm font-semibold"
            >
              View All
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryItems.map((item) => (
              <button
                type="button"
                key={item.label}
                className="relative rounded-xl overflow-hidden cursor-pointer group text-left"
                style={{
                  height: 220,
                  background: item.color,
                  width: "100%",
                  display: "block",
                  padding: 0,
                  border: "none",
                }}
                onClick={() => setLightboxItem(galleryItems.indexOf(item))}
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.label}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
                <div
                  className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                  }}
                >
                  <span className="font-body text-xs text-white font-medium">
                    {item.label}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Lightbox */}
        {lightboxItem !== null && (
          <button
            type="button"
            className="lightbox-overlay"
            onClick={() => setLightboxItem(null)}
          >
            <div
              className="relative rounded-xl overflow-hidden"
              style={{
                width: "90vw",
                maxWidth: 600,
                height: 400,
                background: galleryItems[lightboxItem].color,
              }}
            >
              {galleryItems[lightboxItem].image && (
                <img
                  src={galleryItems[lightboxItem].image}
                  alt={galleryItems[lightboxItem].label}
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
                  {galleryItems[lightboxItem].label}
                </p>
              </div>
              <button
                type="button"
                data-ocid="gallery.lightbox.close_button"
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.1)" }}
                onClick={() => setLightboxItem(null)}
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
      </section>

      {/* ── REVIEWS ── */}
      <section className="py-20 px-4" style={{ background: "#0a0a0a" }}>
        <div ref={reviewsRef} className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="font-body text-xs tracking-widest uppercase mb-3"
              style={{ color: "#C9A84C" }}
            >
              Testimonials
            </p>
            <div className="gold-divider" />
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mt-4">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <div key={rev.name} className="glass-card rounded-xl p-6">
                <div className="flex gap-1 mb-4">
                  {(["1", "2", "3", "4", "5"] as const)
                    .slice(0, rev.stars)
                    .map((n) => (
                      <StarIcon key={n} />
                    ))}
                </div>
                <p className="font-body text-sm text-white/60 leading-relaxed mb-6 italic">
                  "{rev.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-body font-bold text-sm"
                    style={{
                      background: "linear-gradient(135deg, #C9A84C, #e8c97a)",
                      color: "#0a0a0a",
                    }}
                  >
                    {rev.name[0]}
                  </div>
                  <div>
                    <div className="font-body text-sm font-semibold text-white">
                      {rev.name}
                    </div>
                    <div className="font-body text-xs text-white/40">
                      {rev.label}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-20 px-4" style={{ background: "#0d0d0d" }}>
        <div ref={whyRef} className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="font-body text-xs tracking-widest uppercase mb-3"
              style={{ color: "#C9A84C" }}
            >
              Our Advantage
            </p>
            <div className="gold-divider" />
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mt-4">
              Why Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="glass-card-hover rounded-xl p-6 text-center"
              >
                <div className="flex justify-center mb-4">{f.icon}</div>
                <h3 className="font-heading text-base font-semibold text-white mb-2">
                  {f.title}
                </h3>
                <p className="font-body text-xs text-white/50 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOOK APPOINTMENT ── */}
      <section
        id="booking"
        className="py-20 px-4"
        style={{
          background: "#0a0a0a",
          borderTop: "1px solid rgba(201,168,76,0.15)",
        }}
      >
        <div ref={bookingRef} className="max-w-5xl mx-auto">
          <div
            className="grid md:grid-cols-2 rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(201,168,76,0.2)" }}
          >
            {/* Info panel */}
            <div
              className="p-10"
              style={{
                background: "linear-gradient(135deg, #1a1000, #2d1f00)",
              }}
            >
              <p
                className="font-body text-xs tracking-widest uppercase mb-3"
                style={{ color: "#C9A84C" }}
              >
                Reserve Your Spot
              </p>
              <h2 className="font-heading text-3xl font-bold text-white mb-4">
                Book Your Appointment Today
              </h2>
              <div
                className="w-12 h-0.5 mb-6"
                style={{
                  background: "linear-gradient(90deg, #C9A84C, #e8c97a)",
                }}
              />
              <p className="font-body text-sm text-white/60 leading-relaxed mb-8">
                Fill in your details and we'll confirm your booking via
                WhatsApp. Experience the luxury you deserve.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(201,168,76,0.15)" }}
                  >
                    <svg
                      width="14"
                      height="14"
                      fill="none"
                      stroke="#C9A84C"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.12 1.18 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.08a16 16 0 006.01 6.01l.45-.45a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                  </div>
                  <a
                    href="tel:+919568055556"
                    className="font-body text-sm text-white/70"
                  >
                    095680 55556
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(201,168,76,0.15)" }}
                  >
                    <svg
                      width="14"
                      height="14"
                      fill="none"
                      stroke="#C9A84C"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12,6 12,12 16,14" />
                    </svg>
                  </div>
                  <span className="font-body text-sm text-white/70">
                    Monday – Sunday: 10:00 AM – 9:00 PM
                  </span>
                </div>
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={handleBookSubmit}
              className="p-10"
              style={{ background: "#111" }}
            >
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="booking_name"
                    className="font-body text-xs tracking-wide text-white/50 uppercase mb-1.5 block"
                  >
                    Full Name
                  </label>
                  <input
                    id="booking_name"
                    type="text"
                    required
                    className="salon-input"
                    data-ocid="booking.name.input"
                    value={bookForm.name}
                    onChange={(e) =>
                      setBookForm({ ...bookForm, name: e.target.value })
                    }
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking_phone"
                    className="font-body text-xs tracking-wide text-white/50 uppercase mb-1.5 block"
                  >
                    Phone Number
                  </label>
                  <input
                    id="booking_phone"
                    type="tel"
                    required
                    className="salon-input"
                    data-ocid="booking.phone.input"
                    value={bookForm.phone}
                    onChange={(e) =>
                      setBookForm({ ...bookForm, phone: e.target.value })
                    }
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking_service"
                    className="font-body text-xs tracking-wide text-white/50 uppercase mb-1.5 block"
                  >
                    Service
                  </label>
                  <select
                    id="booking_service"
                    required
                    className="salon-input"
                    data-ocid="booking.service.select"
                    value={bookForm.service}
                    onChange={(e) =>
                      setBookForm({ ...bookForm, service: e.target.value })
                    }
                  >
                    <option value="">Select a service</option>
                    <optgroup label="Hair Services">
                      <option>Haircut &amp; Styling</option>
                      <option>Hair Coloring</option>
                      <option>Keratin Treatment</option>
                      <option>Hair Smoothening</option>
                      <option>Hair Spa</option>
                    </optgroup>
                    <optgroup label="Skin Services">
                      <option>Facial</option>
                      <option>Cleanup</option>
                      <option>Skin Polishing</option>
                      <option>Anti-aging Facial</option>
                    </optgroup>
                    <optgroup label="Makeup Services">
                      <option>Bridal Makeup</option>
                      <option>Engagement Makeup</option>
                      <option>Party Makeup</option>
                      <option>HD Makeup</option>
                    </optgroup>
                    <optgroup label="Nail Services">
                      <option>Manicure</option>
                      <option>Pedicure</option>
                      <option>Nail Extensions</option>
                      <option>Nail Art</option>
                    </optgroup>
                    <optgroup label="Men's Grooming">
                      <option>Men's Haircut</option>
                      <option>Beard Styling</option>
                      <option>Men's Facial</option>
                      <option>Hair Treatment</option>
                    </optgroup>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking_date"
                      className="font-body text-xs tracking-wide text-white/50 uppercase mb-1.5 block"
                    >
                      Date
                    </label>
                    <input
                      id="booking_date"
                      type="date"
                      required
                      min={today}
                      className="salon-input"
                      data-ocid="booking.date.input"
                      value={bookForm.date}
                      onChange={(e) =>
                        setBookForm({ ...bookForm, date: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking_time"
                      className="font-body text-xs tracking-wide text-white/50 uppercase mb-1.5 block"
                    >
                      Time
                    </label>
                    <select
                      id="booking_time"
                      required
                      className="salon-input"
                      data-ocid="booking.time.select"
                      value={bookForm.time}
                      onChange={(e) =>
                        setBookForm({ ...bookForm, time: e.target.value })
                      }
                    >
                      <option value="">Select time</option>
                      {[
                        "10:00 AM",
                        "10:00 AM",
                        "11:00 AM",
                        "12:00 PM",
                        "1:00 PM",
                        "2:00 PM",
                        "3:00 PM",
                        "4:00 PM",
                        "5:00 PM",
                        "6:00 PM",
                        "7:00 PM",
                        "8:00 PM",
                      ].map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  data-ocid="booking.submit.button"
                  className="btn-gold w-full py-4 rounded text-sm font-semibold mt-2"
                >
                  Book via WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ── MAP ── */}
      <div style={{ borderTop: "2px solid #C9A84C" }}>
        <iframe
          src="https://maps.google.com/maps?q=Rudrapur,Uttarakhand,India&output=embed"
          width="100%"
          height="400"
          style={{ border: 0, display: "block" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Looks Salon Rudrapur Location"
        />
      </div>

      {/* ── CONTACT INFO ── */}
      <section className="py-16 px-4" style={{ background: "#0d0d0d" }}>
        <div
          ref={contactRef}
          className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8"
        >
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
              title: "Our Location",
              lines: ["Rudrapur, Uttarakhand", "India"],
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
              lines: ["095680 55556", "Mon–Sun: 10 AM – 9 PM"],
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
              title: "Opening Hours",
              lines: ["Monday – Sunday", "10:00 AM – 9:00 PM"],
            },
          ].map((card) => (
            <div
              key={card.title}
              className="glass-card rounded-xl p-8 text-center"
            >
              <div className="flex justify-center mb-4">{card.icon}</div>
              <h3
                className="font-heading text-lg text-white mb-3"
                style={{ color: "#C9A84C" }}
              >
                {card.title}
              </h3>
              {card.lines.map((l) => (
                <p key={l} className="font-body text-sm text-white/60">
                  {l}
                </p>
              ))}
            </div>
          ))}
        </div>

        {/* Social links */}
        <div className="flex justify-center gap-6 mt-12">
          {[
            {
              label: "Instagram",
              href: "https://instagram.com",
              icon: (
                <svg
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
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
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              ),
            },
            {
              label: "Facebook",
              href: "https://facebook.com",
              icon: (
                <svg
                  width="20"
                  height="20"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              ),
            },
            {
              label: "YouTube",
              href: "https://youtube.com",
              icon: (
                <svg
                  width="20"
                  height="20"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
                  <polygon
                    points="9.75,15.02 15.5,12 9.75,8.98"
                    fill="#0a0a0a"
                  />
                </svg>
              ),
            },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{
                background: "rgba(201,168,76,0.1)",
                border: "1px solid rgba(201,168,76,0.3)",
                color: "#C9A84C",
              }}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
