import { useScrollReveal } from "../hooks/useScrollReveal";

const posts = [
  {
    slug: "best-salon-rudrapur",
    category: "Salon Guide",
    date: "December 15, 2024",
    title: "Best Salon in Rudrapur: Why Looks Salon is the Top Choice",
    excerpt: `When searching for the best salon in Rudrapur, Uttarakhand, one name consistently stands out — Looks Salon Rudrapur. Since 2015, we have been dedicated to providing world-class hair, skin, makeup, and nail services to the residents of Rudrapur and surrounding areas.

Our team of certified stylists stays updated with the latest international trends and techniques. Whether you are looking for a precision haircut, a vibrant hair color, or a relaxing facial, Looks Salon delivers exceptional results every time.

What sets us apart from other salons in Rudrapur is our commitment to using only premium international brands like L'Oréal, Wella, and Schwarzkopf. Combined with our hygienic, luxurious environment and personalized service, it's no wonder clients from across Uttarakhand choose Looks Salon as their go-to beauty destination.

Book your appointment today and experience why we are consistently rated the best salon in Rudrapur.`,
    readTime: "3 min read",
    color: "linear-gradient(135deg, #1a1000, #3d2800)",
  },
  {
    slug: "hair-treatments-rudrapur",
    category: "Hair Care",
    date: "December 10, 2024",
    title: "Top Hair Treatments Available at Looks Salon Rudrapur",
    excerpt: `If you have been struggling with frizzy, damaged, or dull hair, Looks Salon Rudrapur has the perfect solution for you. As the leading hair salon in Rudrapur, Uttarakhand, we offer a comprehensive range of professional hair treatments designed to restore and enhance your natural beauty.

Our most popular treatments include Keratin Treatment, which delivers frizz-free, silky smooth hair for up to 5 months. Hair Smoothening is ideal for those seeking permanently straight hair with a natural shine. Our Hair Spa treatment provides deep nourishment and scalp care using premium conditioning products.

For those looking to add color and dimension, our Hair Coloring service uses international brands to deliver vibrant, long-lasting results. Our expert colorists create everything from subtle highlights to bold transformations.

Visit Looks Salon — the best hair salon in Rudrapur — and let our specialists recommend the ideal treatment for your hair type.`,
    readTime: "4 min read",
    color: "linear-gradient(135deg, #001a14, #003d2d)",
  },
  {
    slug: "bridal-makeup-rudrapur",
    category: "Bridal Beauty",
    date: "December 5, 2024",
    title: "Bridal Makeup in Rudrapur: Complete Guide by Looks Salon",
    excerpt: `Your wedding day is one of the most special moments of your life, and your makeup should be nothing short of perfect. Looks Salon Rudrapur is proud to be the most trusted destination for bridal makeup in Rudrapur, Uttarakhand.

Our bridal makeup services are comprehensive. We offer traditional bridal looks for Indian ceremonies, contemporary HD makeup for photoshoots, and personalized makeup consultations to create the perfect look for your face shape and skin tone.

We use only the finest HD makeup products that ensure your look is flawless, long-lasting, and camera-ready throughout the entire celebration. Our bridal packages include a trial session so you can preview and perfect your look before the big day.

From engagement ceremonies to wedding functions and reception parties, Looks Salon has helped hundreds of brides look their absolute best. Book your bridal consultation today — because you deserve to feel like royalty on your special day.`,
    readTime: "5 min read",
    color: "linear-gradient(135deg, #1a0014, #4d0033)",
  },
];

export default function BlogPage() {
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
          Tips & Insights
        </p>
        <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
          Beauty <span style={{ color: "#C9A84C" }}>Blog</span>
        </h1>
        <div className="gold-divider mx-auto" />
        <p className="font-body text-white/60 max-w-xl mx-auto mt-4">
          Expert tips, beauty guides, and the latest trends from Looks Salon
          Rudrapur.
        </p>
      </section>

      {/* Posts */}
      <section className="py-20 px-4">
        <div ref={ref} className="max-w-5xl mx-auto space-y-10">
          {posts.map((post) => (
            <article
              key={post.title}
              className="glass-card rounded-2xl overflow-hidden"
            >
              {/* Header image */}
              <div className="relative h-48" style={{ background: post.color }}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <span
                      className="font-body text-xs tracking-widest uppercase px-4 py-1.5 rounded-full"
                      style={{
                        background: "rgba(201,168,76,0.2)",
                        border: "1px solid rgba(201,168,76,0.4)",
                        color: "#C9A84C",
                      }}
                    >
                      {post.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <span className="font-body text-xs text-white/40">
                    {post.date}
                  </span>
                  <span className="font-body text-xs text-white/40">•</span>
                  <span className="font-body text-xs text-white/40">
                    {post.readTime}
                  </span>
                </div>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-5 leading-snug">
                  {post.title}
                </h2>
                <div className="font-body text-sm text-white/55 leading-relaxed whitespace-pre-line line-clamp-6 mb-6">
                  {post.excerpt}
                </div>
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    className="font-body text-sm font-medium px-6 py-2.5 rounded-full transition-all"
                    style={{
                      border: "1px solid rgba(201,168,76,0.4)",
                      color: "#C9A84C",
                    }}
                    onClick={() => alert("Full article coming soon!")}
                  >
                    Read More
                  </button>
                  <a
                    href="https://wa.me/91XXXXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold px-5 py-2.5 rounded-full text-xs font-semibold"
                  >
                    Book Appointment
                  </a>
                </div>
              </div>
            </article>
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
          Ready for Your Transformation?
        </h2>
        <p className="font-body text-white/60 mb-8">
          Visit Looks Salon Rudrapur and experience premium beauty services
          firsthand.
        </p>
        <a
          href="/contact"
          className="btn-gold px-8 py-4 rounded text-sm font-semibold inline-block"
        >
          Get in Touch
        </a>
      </section>
    </div>
  );
}
