import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./cart.css";

const Cart = () => {
  const { items, removeItem, clearCart } = useCart();

  return (
    <main className="cart-page">
      <div className="cart-container">
        <header className="cart-header">
          <p>RACERZ</p>
          <h1>Your Selection</h1>
          <span>{items.length} {items.length === 1 ? "vehicle" : "vehicles"} selected</span>
        </header>

        {items.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty-icon" aria-hidden="true">🚘</span>
            <h2>Your selection is empty</h2>
            <p>Explore the RACERZ fleet and choose a vehicle to start your booking enquiry.</p>
            <Link className="cart-continue-button" to="/fleet">Explore the Fleet</Link>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img className="cart-item-image" src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <h2>{item.name}</h2>
                    <p>{item.engine}</p>
                    <button className="cart-remove" type="button" onClick={() => removeItem(item.id)}>
                      Remove
                    </button>
                  </div>
                  <span className="cart-selected-label">Selected</span>
                </article>
              ))}
              <button className="cart-clear" type="button" onClick={clearCart}>Clear selection</button>
            </div>

            <aside className="cart-summary">
              <h2>Booking enquiry</h2>
              <p>Your selected vehicles are ready to include in a booking enquiry. Rental rates and availability can be confirmed by the RACERZ team.</p>
              <div className="summary-total">
                <span>Vehicles selected</span>
                <strong>{items.length}</strong>
              </div>
              <Link className="checkout-button" to="/contact">Continue to enquiry <span aria-hidden="true">→</span></Link>
              <Link className="cart-back-link" to="/fleet">Continue exploring</Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
};

export default Cart;
