import React from "react";
import "./conBody.css";

const ConBody = () => {
  return (
    <section className="contact-body">

      <div className="contact-container">

        {/* Heading */}
        <div className="contact-heading">
          <p className="contact-subtitle">CONTACT RACERZ</p>

          <h1>
            Let's Get You
            <br />
            On The Road.
          </h1>

          <p className="contact-description">
            Have a question about a vehicle, booking, or our rental
            locations? Get in touch with the RACERZ team.
          </p>
        </div>


        {/* Contact Content */}
        <div className="contact-content">

          {/* Contact Information */}
          <div className="contact-info">

            <div className="contact-item">
              <h2>Visit Us</h2>
              <p>
                Lagos, Nigeria
              </p>
            </div>

            <div className="contact-item">
              <h2>Email</h2>
              <p>
                info@racerz.com
              </p>
            </div>

            <div className="contact-item">
              <h2>Phone</h2>
              <p>
                +234 800 000 0000
              </p>
            </div>

            <div className="contact-item">
              <h2>Hours</h2>
              <p>
                Monday – Saturday
                <br />
                9:00 AM – 6:00 PM
              </p>
            </div>

          </div>


          {/* Contact Form */}
          <div className="contact-form">

            <h2>Send Us A Message</h2>

            <form>

              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Your name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Your email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  placeholder="How can we help?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  rows="6"
                  placeholder="Write your message..."
                ></textarea>
              </div>

              <button type="submit" className="contact-button">
                Send Message →
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ConBody;