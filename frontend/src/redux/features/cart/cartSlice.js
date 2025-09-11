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
                existingItem.quantity += 1; // 👈 Increase quantity
            } else {
                state.products.push({...action.payload, quantity: 1 });
                console.log("New item added to cart");

            }

            state.selectedItems = getSelectedItems(state);
            state.totalPrice = getTotalPrice(state);
            state.tax = getTax(state);
            state.grandTotal = getGrandTotal(state);
        }

    }
})

//utility function

export const getSelectedItems = (state) => state.products.reduce((total, product) => {
    return Number(total + product.quantity)
})


export const getTotalPrice = (state) => state.products.reduce((total, product) => {
    const price = Number(product.price) || 0;
    const quantity = Number(product.quantity) || 0;
    return total + quantity * price;
}, 0);

export const getTax = (state) => getTotalPrice(state) * state.taxRate


export const getGrandTotal = (state) => {
    return getTotalPrice(state) + getTax(state);
}
export const { addToCart } = cartSlice.actions;

export default cartSlice.reducer;