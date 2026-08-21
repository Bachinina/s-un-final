import { combineReducers } from 'redux';
import { cartSlice } from '@entities/cart';
import { productsSlice } from '@entities/product';
import { userSlice } from '@entities/user';
import { baseApi } from '@shared/store/api/baseApi';

export const rootReducer = combineReducers({
	[userSlice.name]: userSlice.reducer,
	[cartSlice.name]: cartSlice.reducer,
	[productsSlice.name]: productsSlice.reducer,
	[baseApi.reducerPath]: baseApi.reducer,
});
