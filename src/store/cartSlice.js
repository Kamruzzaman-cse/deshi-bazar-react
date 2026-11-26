import { createSlice } from "@reduxjs/toolkit";

const loadCart = () => {
  try {
    return JSON.parse(localStorage.getItem("deshi-cart")) ?? [];
  } catch {
    return [];
  }
};

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: loadCart(), coupon: null },
  reducers: {
    // payload: a product, optionally with `qty` (defaults to 1)
    addToCart: (state, action) => {
      const { qty = 1, ...product } = action.payload;
      const item = state.items.find((i) => i.id === product.id);
      if (item) item.quantity += qty;
      else state.items.push({ ...product, quantity: qty });
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item && quantity > 0) item.quantity = quantity;
    },
    applyCoupon: (state, action) => {
      state.coupon = action.payload;
    },
    clearCart: (state) => {
      state.items = [];
      state.coupon = null;
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, applyCoupon, clearCart } =
  cartSlice.actions;

export const COUPONS = { DESHI10: 0.1, WELCOME20: 0.2 };

export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0);

export const selectSubtotal = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

export const selectDiscount = (state) => {
  const rate = COUPONS[state.cart.coupon] ?? 0;
  return Math.round(selectSubtotal(state) * rate);
};

export default cartSlice.reducer;
