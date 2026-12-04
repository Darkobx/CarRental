import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import flavien from "../../images/flavien.jpg";
import sanjai from "../../images/sanjai.jpg";
import joshua from "../../images/joshua.jpg";
import nischal from "../../images/nischal.jpg";
import "./HeroCarousel.css";

const images = [
  { src: flavien, alt: "Premium performance vehicle" },
  { src: sanjai, alt: "Luxury sports vehicle" },
  { src: joshua, alt: "Performance car on the road" },
  { src: nischal, alt: "Everyday vehicle from the RACERZ fleet" },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrent((previous) => (previous + 1) % images.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, []);

  const showSlide = (index) => setCurrent((index + images.length) % images.length);

  return (
    <section className="hero-carousel" aria-label="Featured RACERZ vehicles">
      {images.map((image, index) => (
        <div key={image.src} className={`slide ${index === current ? "active" : ""}`} aria-hidden={index !== current}>
          <img src={image.src} alt={image.alt} className="slide-image" />
        </div>
      ))}

      <div className="hero-shade" />
      <button className="arrow left" type="button" onClick={() => showSlide(current - 1)} aria-label="Previous slide">
        &#10094;
      </button>
      <button className="arrow right" type="button" onClick={() => showSlide(current + 1)} aria-label="Next slide">
        &#10095;
      </button>

      <div className="hero-content">
        <span className="hero-eyebrow">YOUR NEXT RIDE AWAITS</span>
        <h1>Make Every Journey<br />Worth The Drive.</h1>
        <p>Premium cars. Flexible rentals. Unforgettable journeys.</p>
        <Link className="book-now" to="/fleet">Explore the Fleet</Link>
      </div>

      <div className="dots" aria-label="Choose featured vehicle">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            className={`dot ${index === current ? "active-dot" : ""}`}
            onClick={() => showSlide(index)}
            aria-label={`Show slide ${index + 1}`}
            aria-pressed={index === current}
          />
        ))}
      </div>
    </section>
  );
}
