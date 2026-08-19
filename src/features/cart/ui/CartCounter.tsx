import { Counter } from '@shared/ui/Counter';
import { useCartProductCount } from '../model/useCartProductCount';

export const CartCounter = ({ productId }: { productId: string }) => {
	const { count, stock, handleSetCount, handleIncrement, handleDecrement } =
		useCartProductCount(productId);
	return (
		<Counter
			value={count}
			max={stock}
			onChange={handleSetCount}
			onIncrement={handleIncrement}
			onDecrement={handleDecrement}
		/>
	);
};
