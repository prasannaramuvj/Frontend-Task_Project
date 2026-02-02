// store.js
import { createStore } from "redux";

const initialState = { cart: [] };

function cartReducer(state = initialState, action) {
  if (action.type === "ADD_ITEM") {
    return { ...state, cart: [...state.cart, action.payload] };
  }
  return state;
}

const store = createStore(cartReducer);
export default store;
