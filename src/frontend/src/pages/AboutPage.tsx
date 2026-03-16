import { useScrollReveal } from "../hooks/useScrollReveal";

const team = [
  {
    name: "Priya Negi",
    role: "Senior Hair Stylist",
    exp: "8+ years",
    initial: "P",
  },
  { name: "Arjun Rawat", role: "Makeup Artist", exp: "6+ years", initial: "A" },
  {
    name: "Sunita Bisht",
    role: "Skin Care Expert",
    exp: "5+ years",
    initial: "S",
  },
  {
    name: "Ravi Kumar",
    role: "Men's Grooming Specialist",
    exp: "7+ years",
    initial: "R",
  },
];

export default function AboutPage() {
  const ref1 = useScrollReveal<HTMLDivElement>();
  const ref2 = useScrollReveal<HTMLDivElement>();
  const ref3 = useScrollReveal<HTMLDivElement>();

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
          Who We Are
        </p>
        <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
          About <span style={{ color: "#C9A84C" }}>Looks Salon</span>
        </h1>
        <div className="gold-divider mx-auto" />
        <p className="font-body text-white/60 max-w-xl mx-auto mt-4">
          Rudrapur's most trusted luxury unisex beauty salon since 2015.
        </p>
      </section>

      {/* Story */}
      <section className="py-20 px-4">
        <div
          ref={ref1}
          className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center"
        >
          <div
            className="rounded-xl relative overflow-hidden"
            style={{
              minHeight: 360,
              background: "linear-gradient(135deg, #1a1000, #3d2800)",
              border: "1px solid rgba(201,168,76,0.2)",
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div
                  className="font-heading text-6xl font-bold mb-2"
                  style={{ color: "rgba(201,168,76,0.15)" }}
                >
                  2015
                </div>
                <div className="gold-gradient-text font-heading text-xl">
                  Our Journey
                </div>
              </div>
            </div>
          </div>
          <div>
            <p
              className="font-body text-xs tracking-widest uppercase mb-3"
              style={{ color: "#C9A84C" }}
            >
              Our Story
            </p>
            <h2 className="font-heading text-3xl font-bold text-white mb-6">
              A Legacy of{" "}
              <span className="gold-gradient-text">Beauty Excellence</span>
            </h2>
            <p className="font-body text-white/60 leading-relaxed mb-4">
              Founded in 2015, Looks Salon Rudrapur was born out of a passion
              for delivering world-class beauty services to the people of
              Uttarakhand. What started as a modest salon has grown into the
              region's most sought-after luxury beauty destination.
            </p>
            <p className="font-body text-white/60 leading-relaxed mb-4">
              Our mission is simple: to help every client look and feel their
              absolute best. We combine international techniques with
              personalized care to create transformative experiences.
            </p>
            <p className="font-body text-white/60 leading-relaxed">
              Today, Looks Salon serves thousands of happy clients across
              Rudrapur and neighboring cities, maintaining the highest standards
              of hygiene, quality, and customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4" style={{ background: "#0d0d0d" }}>
        <div ref={ref2} className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
              Our <span className="gold-gradient-text">Mission & Vision</span>
            </h2>
            <div className="gold-divider mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-card rounded-xl p-8">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-5"
                style={{ background: "rgba(201,168,76,0.15)" }}
              >
                <svg
                  width="24"
                  height="24"
                  fill="none"
                  stroke="#C9A84C"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                  <polyline points="22,4 12,14.01 9,11.01" />
                </svg>
              </div>
              <h3
                className="font-heading text-xl text-white mb-4"
                style={{ color: "#C9A84C" }}
              >
                Our Mission
              </h3>
              <p className="font-body text-sm text-white/60 leading-relaxed">
                To deliver premium, personalized beauty services that empower
                every client to look and feel their best — using world-class
                products and techniques in a clean, welcoming environment.
              </p>
            </div>
            <div className="glass-card rounded-xl p-8">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-5"
                style={{ background: "rgba(201,168,76,0.15)" }}
              >
                <svg
                  width="24"
                  height="24"
                  fill="none"
                  stroke="#C9A84C"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <h3
                className="font-heading text-xl text-white mb-4"
                style={{ color: "#C9A84C" }}
              >
                Our Vision
              </h3>
              <p className="font-body text-sm text-white/60 leading-relaxed">
                To be recognized as Uttarakhand's leading luxury beauty brand —
                expanding our services while maintaining the personal touch that
                has made us Rudrapur's most trusted salon.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4">
        <div ref={ref3} className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="font-body text-xs tracking-widest uppercase mb-3"
              style={{ color: "#C9A84C" }}
            >
              The Experts
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
              Meet Our Team
            </h2>
            <div className="gold-divider mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="glass-card-hover rounded-xl p-8 text-center"
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 font-heading text-3xl font-bold"
                  style={{
                    background: "linear-gradient(135deg, #C9A84C, #e8c97a)",
                    color: "#0a0a0a",
                  }}
                >
                  {member.initial}
                </div>
                <h3 className="font-heading text-lg text-white mb-1">
                  {member.name}
                </h3>
                <p className="font-body text-xs text-white/40 mb-2 uppercase tracking-wide">
                  {member.role}
                </p>
                <p className="font-body text-sm" style={{ color: "#C9A84C" }}>
                  {member.exp} experience
                </p>
              </div>
            ))}
          </div>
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
          Ready to Experience the Difference?
        </h2>
        <p className="font-body text-white/60 mb-8">
          Book your appointment today and let our experts take care of you.
        </p>
        <a
          href="https://wa.me/91XXXXXXXXXX"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold px-8 py-4 rounded text-sm font-semibold inline-block"
        >
          Book Appointment
        </a>
      </section>
    </div>
  );
}
