import { configureStore } from '@reduxjs/toolkit';
import AppApi from '@shared/api/ApiServise';
import { baseApi } from './api/baseApi';
import { rootReducer } from './reducers/rootReducer';

export const store = configureStore({
	reducer: rootReducer,
	devTools: process.env.NODE_ENV !== 'production',
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({
			thunk: {
				extraArgument: AppApi,
			},
		}).concat(baseApi.middleware),
});
