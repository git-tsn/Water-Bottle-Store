import React from 'react';
import './Bottle.css'

const Bottle = ({bottle, handleAddToCart}) => {

    const {img, name, price, stock, category} = bottle;

    return (
        <div className='card'>
            <img src={img} alt={category} />
            <h3>{name}</h3>
            <p>Price : {price}$</p>
            <p>In stock : {stock}</p>
            <button onClick={() => handleAddToCart(bottle)}>Buy Now</button>
        </div>
    )
}

export default Bottle;