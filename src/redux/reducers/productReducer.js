import { ActionTypes } from "../constants/actionTypes";

const initialState = {
  allProducts: [],
  selectedProduct: null,
  filter: "",
  sort: "title-desc",
};

export const productReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case ActionTypes.FETCH_PRODUCTS:
      return { ...state, allProducts: payload };
    case ActionTypes.SET_SELECTED_PRODUCT:
      return { ...state, selectedProduct: payload };
    case ActionTypes.SET_FILTER:
      return { ...state, filter: payload };
    case ActionTypes.SET_SORT:
      return { ...state, sort: payload };
    case ActionTypes.REMOVE_SELECTED_PRODUCT:
      return { ...state, selectedProduct: null };
    default:
      return state;
  }
};
