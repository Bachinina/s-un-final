import classNames from 'classnames';
import { cartSelectors } from '@entities/cart';
import { useAppSelector } from '@shared/store/utils';
import { CartAmount } from './CartAmount';
import { CartList } from './CartList';
import s from './CartPage.module.css';

export const CartPage = () => {
	const productsCount = useAppSelector(cartSelectors.getCartProductsCount);

	if (!productsCount) {
		return (
			<div className='container content'>
				<h1 className='header-title'>Товаров нет корзине</h1>
			</div>
		);
	}

	return (
		<div className='container content'>
			<div className={classNames(s['content-cart'])}>
				<div className={classNames(s['cart-title'])}>
					<span>{productsCount}</span> в корзине
				</div>
				<CartList />
				<CartAmount />
			</div>
		</div>
	);
};
