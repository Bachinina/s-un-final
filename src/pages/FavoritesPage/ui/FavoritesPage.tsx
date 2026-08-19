import { useNavigate } from 'react-router-dom';
import { CardList } from '@widgets/CardList';
import { useProducts } from '@entities/product';
import { WithQuery } from '@shared/store/HOCs/WithQuery';
import { ButtonBack } from '@shared/ui/ButtonBack';

const CardListWithQuery = WithQuery(CardList);

export const FavoritesPage = () => {
	const navigate = useNavigate();
	const { isLoading, isError, products, error } = useProducts();

	return (
		<div className='container content'>
			<ButtonBack onClick={() => navigate(-1)} />
			<CardListWithQuery
				title='Избранные'
				isLoading={isLoading}
				isError={isError}
				products={products}
				error={error}
			/>
		</div>
	);
};
