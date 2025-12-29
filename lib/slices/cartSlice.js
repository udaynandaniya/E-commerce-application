// Cart slice - manages shopping cart state
import { createSlice } from "@reduxjs/toolkit"

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    totalItems: 0,
    totalPrice: 0,
  },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload
      const existingItem = state.items.find((item) => item.id === product.id)

      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.items.push({ ...product, quantity: 1 })
      }

      state.totalItems += 1
      state.totalPrice += product.price
    },
    removeFromCart: (state, action) => {
      const productId = action.payload
      const item = state.items.find((item) => item.id === productId)

      if (item) {
        state.totalItems -= item.quantity
        state.totalPrice -= item.price * item.quantity
        state.items = state.items.filter((item) => item.id !== productId)
      }
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload
      const item = state.items.find((item) => item.id === id)

      if (item) {
        const difference = quantity - item.quantity
        item.quantity = quantity
        state.totalItems += difference
        state.totalPrice += item.price * difference
      }
    },
    clearCart: (state) => {
      state.items = []
      state.totalItems = 0
      state.totalPrice = 0
    },
    // Additional reducer for handling cart item updates
    updateCartItem: (state, action) => {
      const { id, updatedFields } = action.payload
      const itemIndex = state.items.findIndex((item) => item.id === id)

      if (itemIndex !== -1) {
        state.items[itemIndex] = { ...state.items[itemIndex], ...updatedFields }
      }
    },
  },
})

export const { addToCart, removeFromCart, updateQuantity, clearCart, updateCartItem } = cartSlice.actions
export default cartSlice.reducer
