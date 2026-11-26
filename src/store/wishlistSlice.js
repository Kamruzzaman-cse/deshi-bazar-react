import { createSlice } from "@reduxjs/toolkit";

const loadWishlist = () => {
  try {
    return JSON.parse(localStorage.getItem("deshi-wishlist")) ?? [];
  } catch {
    return [];
  }
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: { ids: loadWishlist() },
  reducers: {
    toggleWishlist: (state, action) => {
      const id = action.payload;
      state.ids = state.ids.includes(id)
        ? state.ids.filter((x) => x !== id)
        : [...state.ids, id];
    },
  },
});

export const { toggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
