import { cartActions } from '@entities/cart';
import { ReactComponent as TrashIcon } from '@shared/assets/icons/trash.svg';
import { useAppDispatch } from '@shared/store/utils';
import { Button } from '@shared/ui/Button';

type Props = { productId: string; className?: string };
export const RemoveFromCartButton = ({ productId, className }: Props) => {
	const dispatch = useAppDispatch();
	return (
		<Button
			variant='icon'
			className={className}
			aria-label='Удалить из корзины'
			onClick={() => dispatch(cartActions.deleteCartProduct(productId))}>
			<TrashIcon />
		</Button>
	);
};
