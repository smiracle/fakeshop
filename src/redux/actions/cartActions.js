import { ActionTypes } from "../constants/actionTypes";

export const addToCart = (product) => (dispatch, getState) => {
  const cartItems = getState().cart.cartItems.slice();
  let alreadyExists = false;
  cartItems.forEach((x) => {
    if (x._id === product._id) {
      alreadyExists = true;
      x.count++;
    }
  });
  if (!alreadyExists) {
    cartItems.push({ ...product, count: 1 });
  }
  dispatch({
    type: ActionTypes.ADD_PRODUCT_TO_CART,
    payload: { cartItems },
  });
  localStorage.setItem("cartItems", JSON.stringify(cartItems));
};

export const setCountOnCartItem = (count, itemId) => (dispatch, getState) => {
  const cartItems = getState().cart.cartItems.slice();
  cartItems.forEach((x) => {
    if (x._id === itemId) {
      x.count = count;
    }
  });
  dispatch({
    type: ActionTypes.SET_COUNT_ON_CART_ITEM,
    payload: { cartItems },
  });
};

export const removeFromCart = (product) => (dispatch, getState) => {
  const cartItems = getState()
    .cart.cartItems.slice()
    .filter((x) => {
      if (x._id === product._id) {
        return false;
      }
      return true;
    });

  dispatch({
    type: ActionTypes.REMOVE_PRODUCT_FROM_CART,
    payload: { cartItems },
  });
  localStorage.setItem("cartItems", JSON.stringify(cartItems));
};
