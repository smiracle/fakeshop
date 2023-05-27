import { ActionTypes } from "../constants/actionTypes";

export const createOrder = (order) => (dispatch) => {
  fetch(`${process.env.REACT_APP_API || "http://localhost:5000"}/api/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(order),
  })
    .then((res) => res.json())
    .then((data) => {
      dispatch({ type: ActionTypes.CREATE_ORDER, payload: data });
      localStorage.clear("cartItems");
      dispatch({ type: ActionTypes.CLEAR_CART });
    });
};

export const clearOrder = () => (dispatch) => {
  dispatch({ type: ActionTypes.CLEAR_ORDER });
};

export const fetchOrders = () => (dispatch) => {
  fetch(`${process.env.REACT_APP_API || "http://localhost:5000"}/api/orders`)
    .then((res) => res.json())
    .then((data) => {
      dispatch({ type: ActionTypes.FETCH_ORDERS, payload: data });
    });
};
