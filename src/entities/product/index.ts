export {
	productsApi,
	useDeleteLikeProductMutation,
	useGetProductQuery,
	useGetProductsQuery,
	useSetLikeProductMutation,
} from './api/productsApi';
export type { ApiErrorResponse } from './api/productsApi';
export {
	productsActions,
	productsSelectors,
	productsSlice,
} from './model/productsSlice';
export { useFavoriteProductsCount, useProducts } from './model/useProducts';
