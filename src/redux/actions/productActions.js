import { ActionTypes } from "../constants/actionTypes";

export const fetchProducts = () => async (dispatch) => {
  const res = await fetch(`${process.env.REACT_APP_API || "http://localhost:5000"}/api/products`).catch(console.error);
  const data = await res.json();
  dispatch({
    type: ActionTypes.FETCH_PRODUCTS,
    payload: data,
  });
};

export const setFilter = (filter) => {
  return {
    type: ActionTypes.SET_FILTER,
    payload: filter,
  };
};

export const setSort = (sort) => {
  return {
    type: ActionTypes.SET_SORT,
    payload: sort,
  };
};

export const setSelectedProduct = (product) => {
  return {
    type: ActionTypes.SET_SELECTED_PRODUCT,
    payload: product,
  };
};

export const removeSelectedProduct = () => {
  return {
    type: ActionTypes.REMOVE_SELECTED_PRODUCT,
  };
};

export const setError = (error) => {
  return {
    type: ActionTypes.SET_ERROR,
    payload: error,
  };
};
