import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const exist = state.find(item => item.id === action.payload.id);
      if (!exist) state.push({ ...action.payload, qty: 1 });
    },
    increase: (state, action) => {
      const item = state.find(i => i.id === action.payload);
      if (item) item.qty++;
    },
    decrease: (state, action) => {
      const item = state.find(i => i.id === action.payload);
      if (item && item.qty > 1) item.qty--;
    },
    remove: (state, action) => {
      return state.filter(i => i.id !== action.payload);
    },
  },
});

export const { addToCart, increase, decrease, remove } = cartSlice.actions;
export default cartSlice.reducer;
