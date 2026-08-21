import { RefObject, useCallback, useLayoutEffect } from 'react';
import {
	productsActions,
	productsSelectors,
	useProducts,
} from '@entities/product';
import { useAppDispatch, useAppSelector } from '@shared/store/utils';

export const useLoadMoreProducts = (ref: RefObject<HTMLDivElement | null>) => {
	const dispatch = useAppDispatch();
	const { products, isFetching, productsCount } = useProducts();
	const page = useAppSelector(productsSelectors.getPage);
	const isEndOfList = products.length >= productsCount;
	const fetchMoreProducts = useCallback(() => {
		if (!isEndOfList && !isFetching)
			dispatch(productsActions.setPage(page + 1));
	}, [dispatch, isEndOfList, isFetching, page]);

	useLayoutEffect(() => {
		if (isEndOfList || !products.length || !ref.current) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) fetchMoreProducts();
			},
			{ threshold: 0.5 }
		);
		observer.observe(ref.current);
		return () => observer.disconnect();
	}, [fetchMoreProducts, isEndOfList, products.length, ref]);

	return { isEndOfList, isFetching };
};
