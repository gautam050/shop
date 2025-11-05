import { createSlice } from "@reduxjs/toolkit";

const KEY = "shopSmart_cart";

const loadState = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || { cartItems: [] };
  } catch {
    return { cartItems: [] };
  }
};

const saveState = (state) => {
  localStorage.setItem(KEY, JSON.stringify(state));
};

const cartSlice = createSlice({
  name: "cart",
  initialState: loadState(),
  reducers: {
    addToCart: (state, action) => {
      const item = state.cartItems.find((i) => i.id === action.payload.id);
      if (item) item.quantity += 1;
      else state.cartItems.push({ ...action.payload, quantity: 1 });
      saveState(state);
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter((i) => i.id !== action.payload);
      saveState(state);
    },
    changeQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.cartItems.find((i) => i.id === id);
      if (item) item.quantity = Math.max(1, quantity);
      saveState(state);
    },
    clearCart: (state) => {
      state.cartItems = [];
      saveState(state);
    },
  },
});

export const { addToCart, removeFromCart, changeQuantity, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
