import { CardList } from '@widgets/CardList';
import { WithProtection } from '@shared/store/HOCs/WithProtection';
import { WithQuery } from '@shared/store/HOCs/WithQuery';
import { useProducts } from '@shared/store/hooks/useProducts';
import { LoadMore } from '@shared/ui/LoadMore';
import { Sort } from '@shared/ui/Sort';

const CardListWithQuery = WithQuery(CardList);

export const HomePage = WithProtection(() => {
	const { products, isLoading, isError, error } = useProducts();

	return (
		<div className={'container content'}>
			{/* TODO: доработать сортировку */}
			<Sort />

			<CardListWithQuery
				title='Лакомства'
				isLoading={isLoading}
				isError={isError}
				products={products}
				error={error}
			/>
			<LoadMore />
		</div>
	);
});
