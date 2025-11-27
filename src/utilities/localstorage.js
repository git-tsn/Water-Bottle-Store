/**
 * 1. To get something from Local Storage , it will be in String...
 * 2. Convert it to Js Array or Objact
 */

const getCartFromLocalStorage = () => {
    const storedCartString = localStorage.getItem('cart');

    if(storedCartString) {
        const storedCart = JSON.parse(storedCartString);
        return storedCart;
    }
    return [];
}

const saveCartToLocalStorage = cart => {
    const cartStringified = JSON.stringify(cart);
    localStorage.setItem('cart',cartStringified);
}

const addItemToCartLocalStorage = id => {
    const cart = getCartFromLocalStorage();
    const newCart = [...cart, id];

    // save the new cart to local storage
    saveCartToLocalStorage(newCart);
}

const removeFromLocalStorage = id => {
    const storedCart = getCartFromLocalStorage();
    const remainCart = storedCart.filter( storedId => storedId !==  id);
    saveCartToLocalStorage(remainCart);
}

export { getCartFromLocalStorage as getStoredCart, 
    addItemToCartLocalStorage as addStoredCart,
removeFromLocalStorage as removedCart};