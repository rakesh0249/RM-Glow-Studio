import { useState } from "react";
import "./Booking.css";

function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    notes: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Appointment:", formData);

    alert("Appointment request submitted successfully! ✨");
  };

  return (
    <section className="booking-page">
      <div className="booking-container">

        <div className="booking-heading">
          <span>RM GLOW STUDIO</span>
          <h1>Book Your Appointment</h1>
          <p>
            Reserve your beauty session with us and let your glow begin.
          </p>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>

          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Select Service</label>

            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">Choose a service</option>
              <option value="Saree Draping">Saree Draping</option>
              <option value="Bridal Makeup">Bridal Makeup</option>
              <option value="Party Makeup">Party Makeup</option>
              <option value="Hair Styling">Hair Styling</option>
              <option value="Facial">Facial</option>
              <option value="Hair Care">Hair Care</option>
            </select>
          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Preferred Date</label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Preferred Time</label>

              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              >
                <option value="">Choose time</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="01:00 PM">01:00 PM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="03:00 PM">03:00 PM</option>
                <option value="04:00 PM">04:00 PM</option>
                <option value="05:00 PM">05:00 PM</option>
                <option value="06:00 PM">06:00 PM</option>
              </select>
            </div>

          </div>

          <div className="form-group">
            <label>Special Request</label>

            <textarea
              name="notes"
              placeholder="Tell us anything you'd like us to know..."
              value={formData.notes}
              onChange={handleChange}
              rows="5"
            />
          </div>

          <button type="submit" className="confirm-booking">
            Confirm Appointment ✨
          </button>

        </form>
      </div>
    </section>
  );
}

export default Booking;