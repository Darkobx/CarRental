import React from "react";
import { Link } from "react-router-dom";
import "./abBody.css";

const AbBody = () => {
  return (
    <section className="about-body">

      <div className="about-container">

        {/* Introduction */}
        <div className="about-intro">
          <p className="about-subtitle">ABOUT RACERZ</p>

          <h1>
            Drive Beyond
            <br />
            Expectations.
          </h1>

          <p className="about-description">
            RACERZ is built for drivers who want more than just a car.
            We provide a premium driving experience by bringing together
            exceptional vehicles, convenience, and unforgettable journeys.
          </p>
        </div>


        {/* About Content */}
        <div className="about-content">

          <div className="about-text">
            <h2>More Than Just A Rental</h2>

            <p>
              At RACERZ, we believe that the right vehicle can transform
              an ordinary journey into an experience worth remembering.
              Our collection is carefully selected for drivers who value
              performance, style, comfort, and quality.
            </p>

            <p>
              Whether you're looking for a vehicle for a special occasion,
              a weekend escape, or simply want to experience something
              extraordinary, RACERZ makes finding your next ride simple.
            </p>

            <Link className="about-button" to="/fleet">Explore Our Fleet →</Link>
          </div>


          {/* Stats */}
          <div className="about-stats">

            <div className="about-stat">
              <h3>01</h3>
              <p>Premium Experience</p>
            </div>

            <div className="about-stat">
              <h3>02</h3>
              <p>Exceptional Vehicles</p>
            </div>

            <div className="about-stat">
              <h3>03</h3>
              <p>Unforgettable Journeys</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default AbBody;
