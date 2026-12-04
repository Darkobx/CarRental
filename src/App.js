import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar/Navbar";
import Body from "./components/Body/Body";
import Footer from "./components/Footer/Footer";
import HeroCarousel from "./components/HeroCarousel/HeroCarousel";
import FleetBody from "./pages/Fleet/FleetBody";
import LocationBody from "./pages/Location/loBody";
import AbBody from "./pages/About Us/abBody";
import ConBody from "./pages/Contact Us/conBody";
import Cart from "./pages/Cart/cart";

function Home() {
  return <><Navbar /><HeroCarousel /><Body /><Footer /></>;
}

function Fleet() {
  return <><Navbar /><FleetBody /><Footer /></>;
}

function Location() {
  return <><Navbar /><LocationBody /><Footer /></>;
}

function About() {
  return <><Navbar /><AbBody /><Footer /></>;
}

function Contact() {
  return <><Navbar /><ConBody /><Footer /></>;
}

function Book() {
  return <><Navbar /><main className="booking-placeholder"><h1>Booking enquiries</h1><p>Select a vehicle from our fleet and continue through the enquiry form.</p></main><Footer /></>;
}

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/location" element={<Location />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book" element={<Book />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<><Navbar /><main className="booking-placeholder"><h1>Page not found</h1><p>The page you requested does not exist.</p></main><Footer /></>} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
