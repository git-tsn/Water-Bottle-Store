import React, { use, useEffect, useState } from "react";
import Bottle from "../Bottle/Bottle";
import "./Bottles.css";
import { addStoredCart, getStoredCart, removedCart } from "../../utilities/localstorage";
import Cart from "../Cart/Cart";

const Bottles = ({ bottlesPromise }) => {

    const [cart, setCart] = useState([]);

  const bottles = use(bottlesPromise);


  //useEffect -- eta like Side Effect jet Parent component(Bottles) er bairer kono kichur sathe Interact korte parbe
  useEffect(() => {
    const storedCartIds = getStoredCart();
    // console.log(storedCartIds, bottles);

    const storedCart = [];

    for(const id of storedCartIds) {
      // console.log(id);
      const cartBottle = bottles.find( bottle => bottle.id === id);
      if(cartBottle) {
        storedCart.push(cartBottle);
      }
    }

    console.log('Stored Cart : ', storedCart);
    setCart(storedCart);

  }, [bottles])


  const handleAddToCart = (bottle) => {
    const newCart = [...cart, bottle];
    setCart(newCart);

    // save the bottle id in the storage
    addStoredCart(bottle.id)
  }

  const handleRemoveFromCart = id => {
    console.log('Remove item from the Cart',  id);
    const remainCart = cart.filter(bottle => bottle.id !== id);
    setCart(remainCart);
    removedCart(id);

  }

  return (
    <div>
      <h3>Bottles : {bottles.length}</h3>
      <p>Added to Cart : {cart.length}</p>
      <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart}></Cart>
      <div className="bottles-container">
        {bottles.map((bottle) => (
          <Bottle 
          key={bottle.id} 
          bottle={bottle}
          handleAddToCart={handleAddToCart}></Bottle>
        ))}
      </div>
    </div>
  );
};

export default Bottles;
