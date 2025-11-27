import React from "react";
import './Cart.css'

const Cart = ({ cart, handleRemoveFromCart }) => {
  return (
    <div>
      {cart.map((bottle) => (
        <div key={bottle.id} className="cart-container">
            <img src={bottle.img} alt="Bottle" />
            <button onClick={() => handleRemoveFromCart(bottle.id)}>X</button>
        </div>
      ))}
    </div>
  );
};

export default Cart;
