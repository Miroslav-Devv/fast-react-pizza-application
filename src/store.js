import { configureStore, createListenerMiddleware } from "@reduxjs/toolkit";
import cartReducer from "./features/cart/cartSlice";
import userReducer, { updateName, addOrders } from "./features/user/userSlice";
import { saveToStorage } from "./utils/helpers";

const listener = createListenerMiddleware();

listener.startListening({
  predicate: (action, currentState, previousState) =>
    currentState.cart.items !== previousState.cart.items,
  effect: (action, api) => {
    saveToStorage("cart", api.getState().cart.items);
  },
});

listener.startListening({
  actionCreator: updateName,
  effect: (action, api) => {
    saveToStorage("username", api.getState().user.username);
  },
});

listener.startListening({
  predicate: (action, currentState, previousState) =>
    currentState.user.orders !== previousState.user.orders,
  effect: (action, api) => {
    saveToStorage("orders", api.getState().user.orders);
  },
});

const store = configureStore({
  reducer: {
    user: userReducer,
    cart: cartReducer,
  },
  middleware: (gDM) => gDM().prepend(listener.middleware),
});

export default store;
