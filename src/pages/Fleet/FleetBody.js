import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import flavien from "../../images/flavien.jpg";
import sanjai from "../../images/sanjai.jpg";
import joshua from "../../images/joshua.jpg";
import nischal from "../../images/nischal.jpg";
import "./FleetBody.css";

const products = [
  {
    id: "mclaren-600lt",
    image: flavien,
    name: "McLaren 600LT Coupe",
    engine: "3.8L Twin-Turbo V8",
    transmission: "7-Speed Seamless Shift Dual-Clutch Gearbox",
    price: "$242,500",
  },
  {
    id: "bugatti-chiron-sport",
    image: sanjai,
    name: "Bugatti Chiron Sport",
    engine: "8.0L Quad-Turbocharged W16",
    transmission: "7-Speed Dual-Clutch Automatic",
    price: "$3,000,000",
  },
  {
    id: "ferrari-laferrari-aperta",
    image: joshua,
    name: "Ferrari LaFerrari Aperta",
    engine: "6.3L Naturally Aspirated V12 + HY-KERS Electric Motor",
    transmission: "7-Speed Dual-Clutch Automatic",
    price: "$3,800,000",
  },
  {
    id: "hyundai-i20",
    image: nischal,
    name: "Hyundai i20",
    engine: "1.4L Turbocharged I4",
    transmission: "6-Speed Manual",
    price: "$24,500",
  },
];

export default function FleetBody() {
  const navigate = useNavigate();
  const { addItem } = useCart();

  const selectVehicle = (product) => {
    addItem({
      id: product.id,
      name: product.name,
      image: product.image,
      engine: product.engine,
    });
    navigate("/cart");
  };

  return (
    <main className="fleet-body">
      <section className="fleet-header">
        <span className="fleet-label">RACERZ FLEET</span>
        <h1>Find Your Perfect Ride</h1>
        <p>Explore our collection of performance, luxury, and everyday vehicles and find the car that's right for your journey.</p>
      </section>

      <section className="fleet-catalog" aria-label="Available vehicles">
        {products.map((product) => (
          <article className="car-card" key={product.id}>
            <div className="car-image-container">
              <img src={product.image} alt={product.name} className="car-image" loading="lazy" />
            </div>
            <div className="car-info">
              <h2>{product.name}</h2>
              <div className="car-specs">
                <div className="spec">
                  <span className="spec-label">ENGINE</span>
                  <span className="spec-value">{product.engine}</span>
                </div>
                <div className="spec">
                  <span className="spec-label">TRANSMISSION</span>
                  <span className="spec-value">{product.transmission}</span>
                </div>
              </div>
              <div className="car-bottom">
                <div className="price">
                  <span className="price-label">LISTED VALUE</span>
                  <span className="price-value">{product.price}</span>
                </div>
                <button className="rent-button" type="button" onClick={() => selectVehicle(product)}>
                  Select Vehicle
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
