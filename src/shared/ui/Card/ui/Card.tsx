import classNames from 'classnames';
import { Link } from 'react-router-dom';
import { useAddToCart, CartCounter } from '@features/cart';
import { LikeButton } from '@features/toggle-product-like';
import { cartSelectors } from '@entities/cart';
import { useAppSelector } from '@shared/store/utils';
import { Button } from '@shared/ui/Button';
import s from './Card.module.css';
import { Price } from './Price/ui/Price';

type CardProps = {
	product: Product;
};
export const Card = ({ product }: CardProps) => {
	const { discount, price, name, tags, id, images } = product;
	const isProductInCart = useAppSelector((state) =>
		cartSelectors.getIsProductInCart(state, id)
	);
	const { addProductToCart } = useAddToCart();

	return (
		<article className={s['card']}>
			<div
				className={classNames(
					s['card__sticky'],
					s['card__sticky_type_top-left']
				)}>
				<span className={s['card__discount']}>{discount}</span>
				{tags.length > 0 &&
					tags.map((t) => (
						<span key={t} className={classNames(s['tag'], s['tag_type_new'])}>
							{t}
						</span>
					))}
			</div>
			<div
				className={classNames(
					s['card__sticky'],
					s['card__sticky_type_top-right']
				)}>
				<LikeButton product={product} />
			</div>
			<Link className={s['card__link']} to={`/products/${id}`}>
				<img
					src={images}
					alt={name}
					className={s['card__image']}
					loading='lazy'
				/>
				<div className={s['card__desc']}>
					<Price price={price} discountPrice={discount} />
					<h3 className={s['card__name']}>{name}</h3>
				</div>
			</Link>
			{isProductInCart ? (
				<CartCounter productId={id} />
			) : (
				<Button
					variant='primary'
					onClick={() => addProductToCart({ ...product, count: 1 })}
					disabled={isProductInCart}
					className={s['card__cart']}>
					В корзину
				</Button>
			)}
		</article>
	);
};
