import { motion } from "framer-motion";
import {
  Crown,
  Sparkles,
  Scissors,
  Heart,
  Hand,
  Flower2,
  Palette,
  Star,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Services.css";

const services = [
  {
    icon: Crown,
    title: "Bridal Makeup",
    description:
      "Elegant bridal makeup designed to make your special day unforgettable.",
    price: "Starting ₹4,999",
  },
  {
    icon: Sparkles,
    title: "Saree Draping",
    description:
      "Professional saree draping for weddings, bridal looks and special occasions.",
    price: "Starting ₹399",
  },
  {
    icon: Scissors,
    title: "Hair Styling",
    description:
      "Beautiful hair styling from classic looks to modern occasion-ready styles.",
    price: "Starting ₹499",
  },
  {
    icon: Heart,
    title: "Facial & Skin Care",
    description:
      "Relaxing facial treatments designed to refresh and nourish your skin.",
    price: "Starting ₹699",
  },
  {
    icon: Hand,
    title: "Manicure & Pedicure",
    description:
      "Complete hand and foot care for a clean, polished and refreshed look.",
    price: "Starting ₹499",
  },
  {
    icon: Flower2,
    title: "Spa & Relaxation",
    description:
      "Take a break and enjoy a calming beauty and relaxation experience.",
    price: "Starting ₹999",
  },
  {
    icon: Palette,
    title: "Hair Colour",
    description:
      "Professional hair colouring with styles that complement your personality.",
    price: "Starting ₹1,499",
  },
  {
    icon: Star,
    title: "Party Makeup",
    description:
      "Glamorous makeup looks for parties, celebrations and special events.",
    price: "Starting ₹1,999",
  },
];

function Services() {
  return (
    <main className="services-page">

      {/* HERO */}
      <section className="services-hero">
        <div className="services-hero-glow"></div>

        <motion.div
          className="services-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span>RM GLOW STUDIO</span>

          <h1>
            Our
            <strong> Beauty Services</strong>
          </h1>

          <p>
            Discover beauty treatments crafted to enhance your
            natural glow and make every occasion special.
          </p>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section className="services-section">

        <div className="services-heading">
          <span>WHAT WE OFFER</span>

          <h2>
            Beauty Made
            <em> Beautiful.</em>
          </h2>

          <p>
            From everyday grooming to your most special moments,
            RM Glow Studio is here to make you feel confident.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                className="service-card"
                key={service.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
              >
                <div className="service-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="service-icon">
                  <Icon size={28} strokeWidth={1.5} />
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="service-bottom">
                  <span>{service.price}</span>

                  <Link to="/booking">
                    Book Now
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span>YOUR BEAUTY JOURNEY STARTS HERE</span>

          <h2>
            Ready to
            <em> Glow?</em>
          </h2>

          <p>
            Choose your service and reserve your appointment today.
          </p>

          <Link to="/booking">
            Book Your Appointment
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>

    </main>
  );
}

export default Services;