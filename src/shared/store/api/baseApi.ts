import { createApi } from '@reduxjs/toolkit/query/react';
import { customBaseQuery } from './config';

export const baseApi = createApi({
	reducerPath: 'api',
	baseQuery: customBaseQuery,
	tagTypes: ['Products'],
	endpoints: () => ({}),
});
