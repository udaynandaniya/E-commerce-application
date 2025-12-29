// Products slice - manages products state
import { createSlice } from "@reduxjs/toolkit"

const productsSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    categories: [],
    loading: false,
    error: null,
    currentPage: 1,
    totalProducts: 0,
    selectedCategory: "all",
  },
  reducers: {
    fetchProductsStart: (state) => {
      state.loading = true
      state.error = null
    },
    fetchProductsSuccess: (state, action) => {
      state.loading = false
      state.items = action.payload.products
      state.totalProducts = action.payload.total
    },
    fetchProductsFailure: (state, action) => {
      state.loading = false
      state.error = action.payload
    },
    setCategories: (state, action) => {
      state.categories = action.payload
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload
      state.currentPage = 1
    },
    // Additional reducers can be added here
  },
})

export const {
  fetchProductsStart,
  fetchProductsSuccess,
  fetchProductsFailure,
  setCategories,
  setCurrentPage,
  setSelectedCategory,
} = productsSlice.actions

export default productsSlice.reducer
