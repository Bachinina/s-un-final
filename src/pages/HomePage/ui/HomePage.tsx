import { CardList } from '@widgets/CardList';
import { LoadMoreProducts } from '@features/load-more-products';
import { ProductSort } from '@features/sort-products';
import { useProducts } from '@entities/product';
import { WithQuery } from '@shared/store/HOCs/WithQuery';

const CardListWithQuery = WithQuery(CardList);

export const HomePage = () => {
	const { products, isLoading, isError, error } = useProducts();

	return (
		<div className={'container content'}>
			{/* TODO: доработать сортировку */}
			<ProductSort />

			<CardListWithQuery
				title='Лакомства'
				isLoading={isLoading}
				isError={isError}
				products={products}
				error={error}
			/>
			<LoadMoreProducts />
		</div>
	);
};
