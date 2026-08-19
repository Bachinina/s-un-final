import { Alert, Stack } from '@mui/material';
import { useRef } from 'react';
import { Loader } from '@shared/ui/Loader';
import { useLoadMoreProducts } from '../model/useLoadMoreProducts';

export const LoadMoreProducts = () => {
	const ref = useRef<HTMLDivElement>(null);
	const { isEndOfList, isFetching } = useLoadMoreProducts(ref);
	return (
		<Stack
			ref={ref}
			direction='row'
			justifyContent='center'
			alignItems='center'
			sx={{ my: 5 }}>
			{isFetching && <Loader />}
			{isEndOfList && <Alert severity='success'>Все товары загружены</Alert>}
		</Stack>
	);
};
