import React from "react";
import "./loBody.css";

const LoBody = () => {
  return (
    <section className="location-body">

      <div className="location-content">

        <div className="location-heading">
          <p className="location-subtitle">FIND YOUR RIDE</p>
          <h1>Choose Your Location</h1>
          <p className="location-description">
            Explore our available locations and find the perfect
            starting point for your next journey.
          </p>
        </div>

        <div className="location-grid">

          <div className="location-card">
            <div className="location-card-content">
              <h2>Lagos</h2>
              <p>Lagos, Nigeria</p>
              <button>Explore Location</button>
            </div>
          </div>

          <div className="location-card">
            <div className="location-card-content">
              <h2>Abuja</h2>
              <p>Abuja, Nigeria</p>
              <button>Explore Location</button>
            </div>
          </div>

          <div className="location-card">
            <div className="location-card-content">
              <h2>Coming Soon</h2>
              <p>More locations coming soon</p>
              <button>Stay Updated</button>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default LoBody;