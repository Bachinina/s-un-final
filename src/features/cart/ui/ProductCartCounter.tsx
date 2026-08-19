import { Button } from '@shared/ui/Button';
import { Counter } from '@shared/ui/Counter';
import { useAddToCart } from '../model/useAddToCart';
import { useProductCount } from '../model/useProductCount';

export const ProductCartCounter = ({ product }: { product: Product }) => {
	const { count, handleCount, handleCountMinus, handleCountPlus } =
		useProductCount(product.stock);
	const { addProductToCart } = useAddToCart();
	return (
		<div className='product__btn-wrap'>
			<Counter
				value={count}
				max={product.stock}
				onChange={handleCount}
				onIncrement={handleCountPlus}
				onDecrement={handleCountMinus}
			/>
			<Button
				variant='primary'
				onClick={() => addProductToCart({ ...product, count })}>
				В корзину
			</Button>
		</div>
	);
};
