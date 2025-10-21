import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
  name: "filters",
  initialState: {
    searchTerm: "",
    category: "all",
    status: "all",
  },
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setCategory: (state, action) => {
      state.category = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.status = action.payload;
    },
  },
});

export const { setSearchTerm, setCategory, setStatusFilter } =
  filterSlice.actions;
export default filterSlice.reducer;
