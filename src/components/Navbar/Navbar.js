import { useState } from "react";
import { NavLink } from "react-router-dom";
import { IoCarSportSharp } from "react-icons/io5";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { useCart } from "../../context/CartContext";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemCount } = useCart();

  const closeMenu = () => setMenuOpen(false);
  const navClass = ({ isActive }) => (isActive ? "active" : undefined);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <NavLink to="/" className="logo" onClick={closeMenu} aria-label="RACERZ home">
          <IoCarSportSharp className="logo-icon" aria-hidden="true" />
          <span>RACERZ</span>
        </NavLink>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div id="primary-navigation" className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <NavLink to="/" end className={navClass} onClick={closeMenu}>Home</NavLink>
          <NavLink to="/fleet" className={navClass} onClick={closeMenu}>Fleet</NavLink>
          <NavLink to="/location" className={navClass} onClick={closeMenu}>Location</NavLink>
          <NavLink to="/about" className={navClass} onClick={closeMenu}>About Us</NavLink>
          <NavLink to="/contact" className={navClass} onClick={closeMenu}>Contact Us</NavLink>
          <NavLink to="/cart" className={navClass} onClick={closeMenu} aria-label={`Shopping bag, ${itemCount} vehicles`}>
            <FaShoppingCart aria-hidden="true" />
            <span className="cart-count">{itemCount}</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
