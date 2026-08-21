import { useCallback, useState } from 'react';
import { cartActions } from '@entities/cart';
import { ReactComponent as TrashIcon } from '@shared/assets/icons/trash.svg';
import { useAppDispatch } from '@shared/store/utils';
import { Button } from '@shared/ui/Button';
import { Modal } from '@shared/ui/Modal';
import s from './RemoveFromCartButton.module.css';

type Props = { productId: string; className?: string };
export const RemoveFromCartButton = ({ productId, className }: Props) => {
	const dispatch = useAppDispatch();
	const [isModalOpen, setIsModalOpen] = useState(false);
	const closeModal = useCallback(() => setIsModalOpen(false), []);
	const handleDelete = () => {
		dispatch(cartActions.deleteCartProduct(productId));
	};

	return (
		<>
			<Button
				variant='icon'
				className={className}
				aria-label='Удалить из корзины'
				onClick={() => setIsModalOpen(true)}>
				<TrashIcon />
			</Button>

			<Modal isOpen={isModalOpen} title='Удалить товар?' onClose={closeModal}>
				<p className={s.description}>
					Вы уверены, что хотите удалить этот товар из корзины?
				</p>
				<div className={s.actions}>
					<Button type='button' variant='secondary' onClick={closeModal}>
						Отмена
					</Button>
					<Button type='button' variant='primary' onClick={handleDelete}>
						Удалить
					</Button>
				</div>
			</Modal>
		</>
	);
};
