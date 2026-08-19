import classNames from 'classnames';
import { shallowEqual } from 'react-redux';
import { cartSelectors } from '@entities/cart';
import { useAppSelector } from '@shared/store/utils';
import { CartItem } from '../../CartItem';
import s from '../../CartPage.module.css';

export const CartList = () => {
	const productIds = useAppSelector(
		cartSelectors.getCartProductIds,
		shallowEqual
	);

	return (
		<div className={classNames(s['cart-list'])}>
			{productIds.map((productId) => (
				<CartItem productId={productId} key={productId} />
			))}
		</div>
	);
};
