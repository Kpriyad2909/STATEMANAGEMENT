import { createSlice } from "@reduxjs/toolkit";

// Load items from localStorage
const loadState = () => {
  try {
    const savedState = localStorage.getItem("todo_items");
    if (savedState === null) return undefined;
    return JSON.parse(savedState);
  } catch (err) {
    console.error("Error loading state:", err);
    return undefined;
  }
};

// Save items to localStorage
const saveState = (state) => {
  try {
    localStorage.setItem("todo_items", JSON.stringify(state));
  } catch (err) {
    console.error("Error saving state:", err);
  }
};

const initialState = loadState() || {
  list: [],
  filter: "all", // all | completed | pending
};

const itemsSlice = createSlice({
  name: "items",
  initialState,
  reducers: {
    addItem: (state, action) => {
      const newItem = {
        id: Date.now(),
        text: action.payload,
        completed: false, 
      };
      state.list.push(newItem);
      saveState(state);
    },
    deleteItem: (state, action) => {
      state.list = state.list.filter((item) => item.id !== action.payload);
      saveState(state);
    },
    editItem: (state, action) => {
      const { id, newText } = action.payload;
      const item = state.list.find((i) => i.id === id);
      if (item) {
        item.text = newText;
        saveState(state);
      }
    },
    toggleStatus: (state, action) => {
      const item = state.list.find((i) => i.id === action.payload);
      if (item) {
        item.completed = !item.completed;
        saveState(state);
      }
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addItem, deleteItem, editItem, toggleStatus, setFilter } =
  itemsSlice.actions;

export default itemsSlice.reducer;
