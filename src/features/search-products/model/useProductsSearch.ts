import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productsActions } from '@entities/product';
import { useDebounce } from '@shared/hooks/useDebounce';
import { useAppDispatch } from '@shared/store/utils';

const SEARCH_PARAM = 'q';

export const useProductsSearch = () => {
	const dispatch = useAppDispatch();
	const [searchParams, setSearchParams] = useSearchParams();
	const [searchValue, setSearchValue] = useState(
		() => searchParams.get(SEARCH_PARAM) ?? ''
	);
	const debouncedValue = useDebounce(searchValue, 500);

	useEffect(() => {
		dispatch(productsActions.setSearchText(debouncedValue));
	}, [debouncedValue, dispatch]);

	useEffect(() => {
		setSearchParams(
			(currentParams) => {
				const nextParams = new URLSearchParams(currentParams);
				if (searchValue) nextParams.set(SEARCH_PARAM, searchValue);
				else nextParams.delete(SEARCH_PARAM);
				return nextParams;
			},
			{ replace: true }
		);
	}, [searchValue, setSearchParams]);

	return { searchValue, setSearchValue };
};
