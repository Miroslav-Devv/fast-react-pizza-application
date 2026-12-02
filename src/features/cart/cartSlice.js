import { createSlice } from "@reduxjs/toolkit";
import { loadFromStorage } from "../../utils/helpers";

const savedCart = loadFromStorage("cart", []);

const initialState = {
  items: Array.isArray(savedCart) ? savedCart : [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action) {
      state.items.push(action.payload);
    },
    deleteItem(state, action) {
      state.items = state.items.filter((item) => {
        return item.pizzaId !== action.payload;
      });
    },
    increaseItemQuantity(state, action) {
      const item = state.items.find((cartItem) => {
        return cartItem.pizzaId === action.payload;
      });

      if (!item) return;

      item.quantity++;
      item.totalPrice = item.quantity * item.unitPrice;
    },
    decreaseItemQuantity(state, action) {
      const item = state.items.find(
        (cartItem) => cartItem.pizzaId === action.payload,
      );
      if (!item) return;

      item.quantity--;
      item.totalPrice = item.quantity * item.unitPrice;

      if (item.quantity === 0) {
        cartSlice.caseReducers.deleteItem(state, action);
      }
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const {
  addItem,
  deleteItem,
  increaseItemQuantity,
  decreaseItemQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

export const getTotalCartQuantity = (state) => {
  const quantity = state.cart.items.reduce((sum, item) => {
    return item.quantity + sum;
  }, 0);

  return quantity;
};

export const getTotalCartPrice = (state) => {
  const price = state.cart.items.reduce((sum, item) => {
    return item.totalPrice + sum;
  }, 0);

  return price;
};

export const getCart = (state) => {
  return state.cart.items;
};

export const getCurrentQuantityById = (id) => {
  return (state) => {
    const el = state.cart.items.find((item) => {
      return item.pizzaId === id;
    });

    const quantity = el?.quantity ?? 0;

    return quantity;
  };
};
