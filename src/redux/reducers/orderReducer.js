import { ActionTypes } from "../constants/actionTypes";

const initialState = {
  order: null,
  orders: [],
};

const orderReducer = (state = initialState, action) => {
  switch (action.type) {
    case ActionTypes.CREATE_ORDER:
      return { order: action.payload };
    case ActionTypes.CLEAR_ORDER:
      return { order: null };
    case ActionTypes.FETCH_ORDERS:
      return { orders: action.payload };
    default:
      return state;
  }
};
export { orderReducer };
