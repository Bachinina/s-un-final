import { ChangeEvent, useCallback } from 'react';
import { cartActions, cartSelectors } from '@entities/cart';
import { useAppDispatch, useAppSelector } from '@shared/store/utils';
import {
	MAX_PRODUCT_COUNT,
	MIN_PRODUCT_COUNT,
	normalizeProductCount,
} from './normalizeProductCount';

export const useCartProductCount = (productId: string) => {
	const dispatch = useAppDispatch();
	const product = useAppSelector((state) =>
		cartSelectors.getCartProductById(state, productId)
	);
	const count = product?.count ?? MIN_PRODUCT_COUNT;
	const stock = product?.stock ?? MAX_PRODUCT_COUNT;
	const updateCount = useCallback(
		(nextCount: number) => {
			const normalizedCount = normalizeProductCount(nextCount, stock);
			dispatch(
				cartActions.setCartProductCount({
					id: productId,
					count: normalizedCount,
				})
			);
		},
		[dispatch, productId, stock]
	);
	const handleSetCount = useCallback(
		(event: ChangeEvent<HTMLInputElement>) =>
			updateCount(Number(event.target.value)),
		[updateCount]
	);
	const handleIncrement = useCallback(
		() => updateCount(count + 1),
		[count, updateCount]
	);
	const handleDecrement = useCallback(
		() => updateCount(count - 1),
		[count, updateCount]
	);

	return {
		count,
		stock,
		handleSetCount,
		handleIncrement,
		handleDecrement,
	};
};
