import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  const response = await axios.get("https://fakestoreapi.com/products");
  return response.data;
});

const productsSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    filteredItems: [],
    status: "idle",
    search: "",
    category: "all",
    priceRange: [0, 1000],
  },
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setCategory: (state, action) => {
      state.category = action.payload;
    },
    setPriceRange: (state, action) => {
      state.priceRange = action.payload;
    },
    applyFilters: (state) => {
      let filtered = [...state.items];
      if (state.category !== "all") {
        filtered = filtered.filter((p) => p.category === state.category);
      }
      filtered = filtered.filter(
        (p) => p.price >= state.priceRange[0] && p.price <= state.priceRange[1]
      );
      if (state.search.trim()) {
        const searchTerm = state.search.toLowerCase();
        filtered = filtered.filter((p) =>
          p.title.toLowerCase().includes(searchTerm)
        );
      }
      state.filteredItems = filtered;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
        state.filteredItems = action.payload;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export const { setSearch, setCategory, setPriceRange, applyFilters } =
  productsSlice.actions;
export default productsSlice.reducer;
