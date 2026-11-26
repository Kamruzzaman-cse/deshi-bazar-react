import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import wishlistReducer from "./wishlistSlice";
import uiReducer from "./uiSlice";

export const store = configureStore({
  reducer: { cart: cartReducer, wishlist: wishlistReducer, ui: uiReducer },
});

store.subscribe(() => {
  const { cart, wishlist } = store.getState();
  try {
    localStorage.setItem("deshi-cart", JSON.stringify(cart.items));
    localStorage.setItem("deshi-wishlist", JSON.stringify(wishlist.ids));
  } catch {
    // storage unavailable: state stays in memory only
  }
});
