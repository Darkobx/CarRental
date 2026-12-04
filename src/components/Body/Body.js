import React from "react";
import { Link } from "react-router-dom";
import "./Body.css";

function Body() {
    const features = [
        {
            icon: "🚘",
            title: "Premium Fleet",
            description:
                "Choose from a selection of stylish, reliable, and performance-driven vehicles."
        },
        {
            icon: "⚡",
            title: "Easy Booking",
            description:
                "Find your perfect vehicle and reserve your ride quickly and conveniently."
        },
        {
            icon: "🛡️",
            title: "Reliable Service",
            description:
                "Enjoy a smooth rental experience with service you can count on."
        }
    ];

    return (
        <main className="home-body">

            {/* Introduction */}
            <section className="intro-section">
                <div className="intro-content">
                    <span className="section-label">WELCOME TO RACERZ</span>

                    <h2>
                        More Than Just a Rental
                        <br />
                        It's An Experience
                    </h2>

                    <p>
                        Whether you're looking for a comfortable ride for the
                        weekend, a luxury vehicle for a special occasion, or
                        something built for the open road, RACERZ helps you find
                        the perfect car for your journey.
                    </p>
                </div>
            </section>


            {/* Features */}
            <section className="features-section">

                <div className="section-heading">
                    <span className="section-label">THE RACERZ EXPERIENCE</span>

                    <h2>
                        Why Choose RACERZ?
                    </h2>
                </div>


                <div className="features-container">

                    {features.map((feature, index) => (
                        <div className="feature-card" key={index}>

                            <div className="feature-icon">
                                {feature.icon}
                            </div>

                            <h3>
                                {feature.title}
                            </h3>

                            <p>
                                {feature.description}
                            </p>

                        </div>
                    ))}

                </div>

            </section>


            {/* Fleet Section */}
            <section className="fleet-preview">

                <div className="section-heading">

                    <span className="section-label">
                        OUR FLEET
                    </span>

                    <h2>
                        Find Your Perfect Ride
                    </h2>

                    <p>
                        From everyday comfort to premium performance,
                        there's a RACERZ vehicle waiting for you.
                    </p>

                </div>


                <div className="fleet-button-container">
                    <Link className="fleet-button" to="/fleet">Explore Our Fleet</Link>
                </div>

            </section>

        </main>
    );
}

export default Body;
