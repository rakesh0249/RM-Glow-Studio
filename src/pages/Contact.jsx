import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Contact.css";

function Contact() {
  return (
    <main className="contact-page">

      {/* HERO */}
      <section className="contact-hero">
        <motion.div
          className="contact-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span>RM GLOW STUDIO</span>

          <h1>
            Let's Create
            <strong>Your Glow.</strong>
          </h1>

          <p>
            Have a question, want to book an appointment,
            or simply want to know more? We'd love to hear from you.
          </p>
        </motion.div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-section">

        <div className="contact-heading">
          <span>GET IN TOUCH</span>

          <h2>
            We'd Love To
            <em> Hear From You.</em>
          </h2>
        </div>

        <div className="contact-layout">

          {/* LEFT INFO */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <div className="contact-card">
              <div className="contact-icon">
                <MapPin size={20} />
              </div>

              <div>
                <span>VISIT US</span>
                <h3>Our Studio</h3>
                <p>
                  Chennai, Tamil Nadu<br />
                  India
                </p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <Phone size={20} />
              </div>

              <div>
                <span>CALL US</span>
                <h3>Phone</h3>
                <p>
                  +91 88386 25387
                </p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <Mail size={20} />
              </div>

              <div>
                <span>EMAIL US</span>
                <h3>Email</h3>
                <p>
                 monster85721@gmail.com
                </p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <Clock3 size={20} />
              </div>

              <div>
                <span>OPENING HOURS</span>
                <h3>Working Hours</h3>
                <p>
                  Monday – Sunday<br />
                  9:00 AM – 8:00 PM
                </p>
              </div>
            </div>

          </motion.div>

          {/* FORM */}
          <motion.div
            className="contact-form-box"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <div className="form-heading">
              <span>SEND A MESSAGE</span>

              <h3>
                Tell Us How
                <em> We Can Help.</em>
              </h3>
            </div>

            <form>

              <div className="form-row">
                <div className="form-group">
                  <label>Your Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address</label>

                <input
                  type="email"
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-group">
                <label>Message</label>

                <textarea
                  rows="5"
                  placeholder="How can we help you?"
                />
              </div>

              <button type="submit">
                Send Message
                <ArrowRight size={17} />
              </button>

            </form>

          </motion.div>

        </div>
      </section>

      {/* WHATSAPP CTA */}
      <section className="contact-whatsapp">

        <div>
          <span>QUICK RESPONSE</span>

          <h2>
            Prefer WhatsApp?
            <em> Chat With Us.</em>
          </h2>

          <p>
            Message us directly for appointments,
            enquiries and service details.
          </p>
        </div>

        <a
          href="https://wa.me/918838625387"
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={19} />
          Chat on WhatsApp
        </a>

      </section>

      {/* MAP */}
      <section className="contact-map-section">

        <div className="map-heading">
          <span>FIND US</span>

          <h2>
            Visit Our
            <em> Studio.</em>
          </h2>
        </div>

        <div className="map-box">
          <iframe
            title="RM Glow Studio Location"
            src="https://www.google.com/maps?q=Chennai,Tamil Nadu&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

      </section>

      {/* BOOKING CTA */}
      <section className="contact-cta">

        <span>READY FOR YOUR GLOW?</span>

        <h2>
          Your Beauty Journey
          <em> Starts Here.</em>
        </h2>

        <p>
          Book your appointment and let RM Glow Studio
          take care of the rest.
        </p>

        <Link to="/booking">
          Book Appointment
          <ArrowRight size={18} />
        </Link>

      </section>

    </main>
  );
}

export default Contact;