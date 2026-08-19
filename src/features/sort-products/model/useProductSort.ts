import { productsActions, productsSelectors } from '@entities/product';
import { useAppDispatch, useAppSelector } from '@shared/store/utils';

export const sortOptions: Array<{ title: string; value: Sort }> = [
	{ title: 'Дешевые', value: 'low-price' },
	{ title: 'Дорогие', value: 'high-price' },
	{ title: 'Новые', value: 'newest' },
	{ title: 'Старые', value: 'oldest' },
];

export const useProductSort = () => {
	const dispatch = useAppDispatch();
	return {
		sort: useAppSelector(productsSelectors.getSort),
		setSort: (sort: Sort) => dispatch(productsActions.setSort(sort)),
	};
};
