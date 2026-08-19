import { baseApi } from '@shared/store/api/baseApi';

export interface ApiErrorResponse {
	data: { statusCode: number; message: string; error: string };
	status: number;
}

interface ProductsResponse {
	products: Product[];
	length: number;
}

interface ProductRequest {
	page: number;
	perPage?: number;
	sort: Sort;
	searchText: string;
}

export const productsApi = baseApi.injectEndpoints({
	endpoints: (builder) => ({
		getProducts: builder.query<ProductsResponse, ProductRequest>({
			query: ({ searchText, sort, page, perPage }) => ({
				url: '/products',
				params: {
					sort,
					searchTerm: searchText || undefined,
					perPage: perPage ? page * perPage : undefined,
				},
			}),
			providesTags: [{ type: 'Products', id: 'list' }],
		}),
		getProduct: builder.query<Product, Pick<Product, 'id'>>({
			query: ({ id }) => ({ url: `/products/${id}` }),
			providesTags: (product) => [{ type: 'Products', id: product?.id }],
		}),
		setLikeProduct: builder.mutation<
			{ like: BaseLike; message: string },
			Pick<Product, 'id'>
		>({
			query: ({ id }) => ({ url: `/products/${id}/likes`, method: 'PUT' }),
			invalidatesTags: (response) => [
				{ type: 'Products', id: 'list' },
				{ type: 'Products', id: response?.like.productId },
			],
		}),
		deleteLikeProduct: builder.mutation<
			{ product: BaseLike; message: string },
			Pick<Product, 'id'>
		>({
			query: ({ id }) => ({ url: `/products/${id}/likes`, method: 'DELETE' }),
			invalidatesTags: (response) => [
				{ type: 'Products', id: 'list' },
				{ type: 'Products', id: response?.product.productId },
			],
		}),
	}),
});

export const {
	useGetProductQuery,
	useGetProductsQuery,
	useSetLikeProductMutation,
	useDeleteLikeProductMutation,
} = productsApi;
