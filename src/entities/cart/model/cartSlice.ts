import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CartState {
	products: CartProduct[];
}

const initialState: CartState = { products: [] };

export const cartSlice = createSlice({
	name: 'cart',
	initialState,
	reducers: {
		addCartProduct(state, action: PayloadAction<CartProduct>) {
			state.products.push(action.payload);
		},
		deleteCartProduct(state, action: PayloadAction<CartProduct['id']>) {
			state.products = state.products.filter(({ id }) => id !== action.payload);
		},
		setCartProductCount(
			state,
			action: PayloadAction<Pick<CartProduct, 'id' | 'count'>>
		) {
			const product = state.products.find(({ id }) => id === action.payload.id);
			if (product) product.count = action.payload.count;
		},
	},
	selectors: {
		getCartProducts: (state: CartState) => state.products,
		getCartProductIds: createSelector(
			[(state: CartState) => state.products],
			(products) => products.map(({ id }) => id)
		),
		getCartProductsCount: (state: CartState) => state.products.length,
		getCartProductById: (state: CartState, productId: CartProduct['id']) =>
			state.products.find(({ id }) => id === productId),
		getIsProductInCart: (state: CartState, productId: CartProduct['id']) =>
			state.products.some(({ id }) => id === productId),
		getCartTotalPrice: (state: CartState) =>
			state.products.reduce((total, product) => {
				return total + product.price * product.count;
			}, 0),
		getCartTotalDiscount: (state: CartState) =>
			state.products.reduce((total, product) => {
				return total + product.discount * product.count;
			}, 0),
		getCartOrder: createSelector(
			[(state: CartState) => state.products],
			(products) => products.map(({ id, count }) => ({ id, count }))
		),
	},
});

export const cartActions = cartSlice.actions;
export const cartSelectors = cartSlice.selectors;
