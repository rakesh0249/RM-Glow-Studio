import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import "./Offers.css";

const offers = [
  {
    tag: "MOST POPULAR",
    title: "Bridal Glow",
    subtitle: "Complete Bridal Package",
    oldPrice: "₹18,000",
    price: "₹14,999",
    features: [
      "HD Bridal Makeup",
      "Hair Styling",
      "Saree Draping",
      "Eye Makeup",
      "Lashes & Accessories",
    ],
  },
  {
    tag: "SPECIAL OFFER",
    title: "Party Glam",
    subtitle: "Perfect for Every Occasion",
    oldPrice: "₹6,000",
    price: "₹4,499",
    features: [
      "Party Makeup",
      "Hair Styling",
      "Basic Saree Draping",
      "Eye Makeup",
      "Finishing Touch",
    ],
  },
  {
    tag: "BEAUTY DEAL",
    title: "Glow & Care",
    subtitle: "Beauty Care Package",
    oldPrice: "₹3,500",
    price: "₹2,499",
    features: [
      "Facial",
      "Cleanup",
      "Eyebrow",
      "Hair Spa",
      "Head Massage",
    ],
  },
];

function Offers() {
  return (
    <main className="offers-page">

      {/* HERO */}
      <section className="offers-hero">
        <motion.div
          className="offers-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="offers-eyebrow">
            RM GLOW STUDIO
          </span>

          <h1>
            Exclusive
            <strong> Beauty Offers</strong>
          </h1>

          <p>
            Discover our special beauty packages designed
            to make you glow for every occasion.
          </p>
        </motion.div>
      </section>

      {/* OFFERS */}
      <section className="offers-section">

        <div className="offers-heading">
          <span>LIMITED TIME OFFERS</span>

          <h2>
            Glow More.
            <em> Spend Less.</em>
          </h2>

          <p>
            Choose the perfect package for your special moment.
          </p>
        </div>

        <div className="offers-grid">
          {offers.map((offer, index) => (
            <motion.article
              className={`offer-card ${
                index === 0 ? "featured" : ""
              }`}
              key={offer.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              {index === 0 && (
                <div className="popular-badge">
                  <Sparkles size={14} />
                  Recommended
                </div>
              )}

              <span className="offer-tag">
                {offer.tag}
              </span>

              <h3>{offer.title}</h3>

              <p className="offer-subtitle">
                {offer.subtitle}
              </p>

              <div className="offer-price">
                <del>{offer.oldPrice}</del>
                <strong>{offer.price}</strong>
              </div>

              <div className="offer-divider" />

              <ul>
                {offer.features.map((feature) => (
                  <li key={feature}>
                    <span>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link to="/booking" className="offer-button">
                Book This Offer
                <ArrowRight size={17} />
              </Link>
            </motion.article>
          ))}
        </div>
      </section>

      {/* BANNER */}
      <section className="offer-banner">
        <div>
          <span>MAKE YOUR MOMENT SPECIAL</span>

          <h2>
            Your Beauty,
            <em> Your Glow.</em>
          </h2>

          <p>
            Offers are available for a limited time.
            Book your appointment today.
          </p>
        </div>

        <Link to="/booking">
          Book Appointment
          <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}

export default Offers;