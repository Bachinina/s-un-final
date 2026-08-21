import classNames from 'classnames';
import { Link } from 'react-router-dom';
import { CartCounter, RemoveFromCartButton } from '@features/cart';
import { cartSelectors } from '@entities/cart';
import { useAppSelector } from '@shared/store/utils';
import s from '../../CartPage.module.css';

type CartItemProps = {
	productId: CartProduct['id'];
};
export const CartItem = ({ productId }: CartItemProps) => {
	const product = useAppSelector((state) =>
		cartSelectors.getCartProductById(state, productId)
	);

	if (!product) return null;

	const { id, name, images, price, discount } = product;
	return (
		<div className={classNames(s['cart-item'])}>
			<div className={classNames(s['cart-item__desc'])}>
				<img
					src={images}
					alt={name}
					className={classNames(s['cart-item__image'])}
				/>

				<div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
					<div style={{ display: 'flex', gap: '20px', flexGrow: 1 }}>
						<Link
							className={classNames(s['cart-item__title'])}
							to={`/products/${id}`}>
							<h2>{name}</h2>
						</Link>

						<div style={{ display: 'flex', flexDirection: 'column' }}>
							<CartCounter productId={id} />

							<div className={classNames(s['cart-item__price'])}>
								<div className={classNames(s['price-big'], s['price-wrap'])}>
									<span
										className={classNames(s['price_old'], s['price_right'])}>
										{price}
									</span>
									<span className={classNames(s['price_discount'], s['price'])}>
										{price - discount}
									</span>
								</div>
							</div>
						</div>
						<RemoveFromCartButton
							productId={id}
							className={classNames(s['cart-item__bnt-trash'])}
						/>
					</div>
				</div>
			</div>
		</div>
	);
};
