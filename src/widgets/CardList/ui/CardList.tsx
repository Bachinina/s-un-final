import classNames from 'classnames';
import { memo } from 'react';
import { CartCounter, useAddToCart } from '@features/cart';
import { LikeButton } from '@features/toggle-product-like';
import { cartSelectors } from '@entities/cart';
import { useAppSelector } from '@shared/store/utils';
import { Button } from '@shared/ui/Button';
import { Card } from '@shared/ui/Card';
import s from './CardList.module.css';

type CardListProps = {
	title: string;
	products: Product[];
};

const ProductCard = memo(({ product }: { product: Product }) => {
	const isProductInCart = useAppSelector((state) =>
		cartSelectors.getIsProductInCart(state, product.id)
	);
	const { addProductToCart } = useAddToCart();

	return (
		<Card
			name={product.name}
			image={product.images}
			tags={product.tags}
			price={product.price}
			discount={product.discount}
			href={`/products/${product.id}`}
			favoriteAction={<LikeButton product={product} />}
			cartAction={
				isProductInCart ? (
					<CartCounter productId={product.id} />
				) : (
					<Button
						variant='primary'
						onClick={() => addProductToCart({ ...product, count: 1 })}>
						В корзину
					</Button>
				)
			}
		/>
	);
});

ProductCard.displayName = 'ProductCard';

export const CardList = ({ title, products }: CardListProps) => {
	if (!products.length) {
		return <h1 className='header-title'>Товар не найден</h1>;
	}

	return (
		<div className={classNames(s['card-list'], s['container'])}>
			<div className={s['card-list__header']}>
				<h2 className={s['card-list__title']}>{title}</h2>
			</div>
			<div className={s['card-list__items']}>
				{products.map((product) => (
					<ProductCard key={product.id} product={product} />
				))}
			</div>
		</div>
	);
};
