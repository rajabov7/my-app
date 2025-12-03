import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;

      // Agar mahsulot oldin bor bo‘lsa – quantity oshadi
      const exist = state.items.find((i) => 
        i.id === item.id && i.size === item.size && i.color === item.color
      );

      if (exist) {
        exist.quantity++;
      } else {
        state.items.push({ ...item, quantity: 1 });
      }
    },

    increment: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.quantity++;
    },

    decrement: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item && item.quantity > 1) item.quantity--;
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (i) => i.id !== action.payload
      );
    },
  },
});

export const { addToCart, increment, decrement, removeFromCart } =
  cartSlice.actions;

export default cartSlice.reducer;
