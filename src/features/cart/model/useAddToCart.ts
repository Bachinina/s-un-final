import { cartActions } from '@entities/cart';
import { useAppDispatch } from '@shared/store/utils';

export const useAddToCart = () => {
	const dispatch = useAppDispatch();
	return {
		addProductToCart: (product: CartProduct) =>
			dispatch(cartActions.addCartProduct(product)),
	};
};
