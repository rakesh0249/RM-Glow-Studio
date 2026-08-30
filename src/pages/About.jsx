import { motion } from "framer-motion";
import {
  Award,
  Heart,
  Sparkles,
  Users,
  ArrowRight,
} from "lucide-react";
import "./About.css";
import profileImage from "../assets/rm-glow-studio-v1.png";

const highlights = [
  {
    icon: Award,
    title: "Professional Care",
    text: "Thoughtful beauty services with attention to every detail.",
  },
  {
    icon: Heart,
    title: "Personal Touch",
    text: "Every appointment is designed around your style and comfort.",
  },
  {
    icon: Sparkles,
    title: "Premium Experience",
    text: "A relaxing beauty experience in a modern studio atmosphere.",
  },
];

function About() {
  return (
    <main className="about-page">

      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>

        <motion.div
          className="about-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span>ABOUT RM GLOW STUDIO</span>

          <h1>
            Beauty With
            <strong> A Personal Touch</strong>
          </h1>

          <p>
            Where beauty, confidence and self-care come together
            in one beautiful experience.
          </p>
        </motion.div>
      </section>

      {/* Story */}
      <section className="about-story">
        <div className="story-image">
  <div className="image-placeholder">
    <Sparkles size={42} />

    <span>RM GLOW STUDIO</span>

    <img
      src={profileImage}
      alt="RM Glow Studio"
      className="about-profile-image"
    />
  </div>
</div>

        <motion.div
          className="story-content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="about-label">OUR STORY</span>

          <h2>
            More Than
            <span> Just A Beauty Studio</span>
          </h2>

          <p>
            At RM Glow Studio, we believe beauty is not about
            changing who you are. It is about bringing out the
            confidence that is already within you.
          </p>

          <p>
            From everyday grooming to special occasions, our goal
            is to create a comfortable and personalized experience
            for every guest.
          </p>

          <a href="/services" className="about-link">
            Explore Our Services
            <ArrowRight size={17} />
          </a>
        </motion.div>
      </section>

      {/* Highlights */}
      <section className="about-highlights">
        <div className="about-section-heading">
          <span className="about-label">WHY RM GLOW STUDIO</span>

          <h2>
            Your Glow,
            <span> Our Passion</span>
          </h2>
        </div>

        <div className="highlight-grid">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="highlight-card"
                key={item.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
              >
                <div className="highlight-icon">
                  <Icon size={25} strokeWidth={1.5} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Stats */}
      <section className="about-stats">
        <div>
          <strong>10+</strong>
          <span>Beauty Services</span>
        </div>

        <div>
          <strong>500+</strong>
          <span>Happy Clients</span>
        </div>

        <div>
          <strong>5★</strong>
          <span>Beauty Experience</span>
        </div>

        <div>
          <strong>100%</strong>
          <span>Personal Care</span>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span>READY FOR YOUR GLOW?</span>

          <h2>
            Let's Make You
            <em> Shine.</em>
          </h2>

          <a href="/booking">
            Book Your Appointment
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </section>

    </main>
  );
}

export default About;