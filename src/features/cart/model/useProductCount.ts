import { ChangeEvent, useState } from 'react';
import {
	MIN_PRODUCT_COUNT,
	normalizeProductCount,
} from './normalizeProductCount';

export const useProductCount = (stock: number) => {
	const [count, setCount] = useState(MIN_PRODUCT_COUNT);
	const updateCount = (value: number) =>
		setCount(normalizeProductCount(value, stock));

	return {
		count,
		handleCount: (event: ChangeEvent<HTMLInputElement>) =>
			updateCount(Number(event.target.value)),
		handleCountMinus: () => updateCount(count - 1),
		handleCountPlus: () => updateCount(count + 1),
	};
};
