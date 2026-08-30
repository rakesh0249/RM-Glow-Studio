import { motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Gallery.css";

const galleryItems = [
  {
    title: "Bridal Makeup",
    category: "Bridal",
    image: "/gallery/bridal-image.png",
  },
  {
    title: "Elegant Saree Draping",
    category: "Saree",
    image: "/gallery/saree-drapping.jpg",
  },
  {
    title: "Party Makeup",
    category: "Makeup",
    image: "/gallery/image-pa.jpg",
  },
  {
    title: "Hair Styling",
    category: "Hair",
    image: "/gallery/make-up.jpg",
  },
  {
    title: "Bridal Look",
    category: "Bridal",
    image: "/gallery/image-pb.jpg",
  },
  {
    title: "Hair & Beauty",
    category: "Hair",
    image: "/gallery/image-p3.jpg",
  },
  {
    title: "Traditional Look",
    category: "Saree",
    image: "/gallery/image-p8.jpg",
  },
  {
    title: "Glam Look",
    category: "Makeup",
    image: "/gallery/party-2.jpg",
  },
];

const categories = ["All", "Bridal", "Makeup", "Hair", "Saree"];

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory
        );

  return (
    <main className="gallery-page">

      {/* HERO */}
      <section className="gallery-hero">
        <motion.div
          className="gallery-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span>RM GLOW STUDIO</span>

          <h1>
            Our
            <strong> Beauty Gallery</strong>
          </h1>

          <p>
            A glimpse of our beauty transformations,
            elegant styles and special moments.
          </p>
        </motion.div>
      </section>

      {/* GALLERY */}
      <section className="gallery-section">

        <div className="gallery-heading">
          <span>OUR WORK</span>

          <h2>
            Beauty That
            <em> Speaks.</em>
          </h2>
        </div>

        {/* FILTERS */}
        <div className="gallery-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div className="gallery-grid">
          {filteredItems.map((item, index) => (
            <motion.div
              className="gallery-item"
              key={item.image}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
              }}
              onClick={() => setSelectedImage(item)}
            >
              <img
                src={item.image}
                alt={item.title}
              />

              <div className="gallery-overlay">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="gallery-cta">
        <span>CREATE YOUR OWN LOOK</span>

        <h2>
          Your Moment.
          <em> Your Glow.</em>
        </h2>

        <p>
          Let RM Glow Studio create a look that's uniquely yours.
        </p>

        <Link to="/booking">
          Book Your Appointment
          <ArrowRight size={18} />
        </Link>
      </section>

      {/* LIGHTBOX */}
      {selectedImage && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            <X size={25} />
          </button>

          <img
            src={selectedImage.image}
            alt={selectedImage.title}
            onClick={(e) => e.stopPropagation()}
          />

          <div className="lightbox-caption">
            <span>{selectedImage.category}</span>
            <h3>{selectedImage.title}</h3>
          </div>
        </div>
      )}

    </main>
  );
}

export default Gallery;