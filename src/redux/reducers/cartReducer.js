import { ActionTypes } from "../constants/actionTypes";

const initialState = {
  cartItems: JSON.parse(localStorage.getItem("cartItems")) || [],
};

export const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ActionTypes.ADD_PRODUCT_TO_CART:
      return { cartItems: action.payload.cartItems };
    case ActionTypes.REMOVE_PRODUCT_FROM_CART:
      return { cartItems: action.payload.cartItems };
    case ActionTypes.CLEAR_CART:
      return { cartItems: [] };
    case ActionTypes.SET_COUNT_ON_CART_ITEM:
      return { cartItems: action.payload.cartItems };
    default:
      return state;
  }
};
