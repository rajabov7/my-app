import { createSlice } from "@reduxjs/toolkit";

const productsSlice = createSlice({
  name: "products",
  initialState: {
    newArrivals: [],
    topSelling: [],
  },
  reducers: {
    setNewArrivals: (state, action) => {
      state.newArrivals = action.payload;
    },
    setTopSelling: (state, action) => {
      state.topSelling = action.payload;
    },
    
  },
});

export const { setNewArrivals,  setTopSelling } = productsSlice.actions;
export default productsSlice.reducer;
