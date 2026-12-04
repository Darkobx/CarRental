import React from "react";
import { Link } from "react-router-dom";
import { IoCarSportSharp } from "react-icons/io5";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">

            {/* Main Footer */}
            <div className="footer-container">

                {/* Brand */}
                <div className="footer-brand">

                    <div className="footer-logo">
                        <IoCarSportSharp className="footer-logo-icon" />
                        <h2>RACERZ</h2>
                    </div>

                    <p>
                        Your journey starts with the right ride.
                        Discover reliable, stylish, and unforgettable
                        driving experiences with RACERZ.
                    </p>

                </div>


                {/* Quick Links */}
                <div className="footer-column">

                    <h3>Quick Links</h3>

                    <Link to="/">Home</Link>
                    <Link to="/fleet">Fleet</Link>
                    <Link to="/location">Location</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>

                </div>


                {/* Services */}
                <div className="footer-column">

                    <h3>Services</h3>

                    <Link to="/book">Car Rental</Link>
                    <Link to="/fleet">Our Fleet</Link>
                    <Link to="/location">Locations</Link>
                    <Link to="/book">Book a Car</Link>

                </div>


                {/* Contact */}
                <div className="footer-column footer-contact">

                    <h3>Contact Us</h3>

                    <p>📍 Lekki, Lagos</p>
                    <p>📞 +234 1 234 5678</p>
                    <p>✉️ hello@racerz.com</p>

                </div>

            </div>


            {/* Bottom Footer */}
            <div className="footer-bottom">

                <p>
                    © 2026 RACERZ. All rights reserved.
                </p>

                <div className="footer-bottom-links">
                    <Link to="/privacy">Privacy Policy</Link>
                    <Link to="/terms">Terms & Conditions</Link>
                </div>

            </div>

        </footer>
    );
}

export default Footer;