import classNames from 'classnames';
import { cartSelectors } from '@shared/store/slices/cart';
import { useAppSelector } from '@shared/store/utils';
import { CartAmount } from './CartAmount';
import { CartList } from './CartList';
import s from './CartPage.module.css';

export const CartPage = () => {
	const products = useAppSelector(cartSelectors.getCartProducts);

	if (!products.length) {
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
					<span>{products.length}</span> в корзине
				</div>
				<CartList products={products} />
				<CartAmount products={products} />
			</div>
		</div>
	);
};
