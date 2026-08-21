import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { userSelectors } from '@entities/user';
import { useAppSelector } from '@shared/store/utils';
import { isLiked } from '@shared/utils';
import { productsSelectors } from './productsSlice';
import { useGetProductsQuery } from '../api/productsApi';

const EMPTY_PRODUCTS: Product[] = [];

export const useProducts = () => {
	const { pathname } = useLocation();
	const params = useAppSelector(productsSelectors.getProductsState);
	const isFavoritesPage = pathname === '/favorites';
	const query = useGetProductsQuery({
		...params,
		perPage: isFavoritesPage ? undefined : params.perPage,
	});
	const user = useAppSelector(userSelectors.getUser);
	const products = useMemo(() => {
		const allProducts = query.data?.products ?? EMPTY_PRODUCTS;

		return isFavoritesPage
			? allProducts.filter(({ likes }) => isLiked(likes, user?.id))
			: allProducts;
	}, [isFavoritesPage, query.data?.products, user?.id]);

	return {
		products,
		isLoading: query.isLoading,
		isError: query.isError,
		isFetching: query.isFetching,
		error: query.error,
		productsCount: query.data?.length ?? 0,
	};
};

export const useFavoriteProductsCount = () => {
	const userId = useAppSelector(userSelectors.getUser)?.id;
	const { favoriteProductsCount } = useGetProductsQuery(
		{
			page: 1,
			sort: 'newest',
			searchText: '',
		},
		{
			selectFromResult: ({ data }) => ({
				favoriteProductsCount:
					data?.products.filter(({ likes }) => isLiked(likes, userId)).length ??
					0,
			}),
		}
	);

	return favoriteProductsCount;
};
