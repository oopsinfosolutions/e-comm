import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    products: [],
    selectedItems: 0,
    totalPrice: 0,
    tax: 0,
    taxRate: 0.05,
    grandTotal: 0
}

const cartSlice = createSlice({
    name: 'cart',

    initialState,
    reducers: {

        addToCart: (state, action) => {
            const existingItem = state.products.find(
                (product) => product._id === action.payload._id
            );

            if (existingItem) {
                existingItem.quantity += 1; // Increase quantity
            } else {
                state.products.push({...action.payload, quantity: 1 });
                console.log("New item added to cart");
            }

            state.selectedItems = getSelectedItems(state);
            state.totalPrice = getTotalPrice(state);
            state.tax = getTax(state);
            state.grandTotal = getGrandTotal(state);
        },

        removeFromCart: (state, action) => {
            state.products = state.products.filter(
                (product) => product._id !== action.payload._id
            );

            state.selectedItems = getSelectedItems(state);
            state.totalPrice = getTotalPrice(state);
            state.tax = getTax(state);
            state.grandTotal = getGrandTotal(state);
        },

        incrementQuantity: (state, action) => {
            const item = state.products.find(product => product._id === action.payload._id);
            if (item) {
                item.quantity += 1;
            }
            state.selectedItems = getSelectedItems(state);
            state.totalPrice = getTotalPrice(state);
            state.tax = getTax(state);
            state.grandTotal = getGrandTotal(state);
        },

        decrementQuantity: (state, action) => {
            const item = state.products.find(product => product._id === action.payload._id);
            if (item) {
                if (item.quantity > 1) {
                    item.quantity -= 1;
                } else {
                    state.products = state.products.filter(product => product._id !== action.payload._id);
                }
            }
            state.selectedItems = getSelectedItems(state);
            state.totalPrice = getTotalPrice(state);
            state.tax = getTax(state);
            state.grandTotal = getGrandTotal(state);
        },
    },
});

// Utility functions to calculate totals
export const getSelectedItems = (state) =>
    state.products.reduce((total, product) => total + Number(product.quantity || 0), 0);

export const getTotalPrice = (state) =>
    state.products.reduce((total, product) => {
        const price = Number(product.price) || 0;
        const quantity = Number(product.quantity) || 0;
        return total + quantity * price;
    }, 0);

export const getTax = (state) => getTotalPrice(state) * state.taxRate;

export const getGrandTotal = (state) => getTotalPrice(state) + getTax(state);

export const {
    addToCart,
    removeFromCart,
    incrementQuantity,
    decrementQuantity
} = cartSlice.actions;

export default cartSlice.reducer;