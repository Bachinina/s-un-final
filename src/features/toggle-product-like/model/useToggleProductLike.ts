import { startTransition, useEffect, useOptimistic, useState } from 'react';
import { toast } from 'react-toastify';
import {
	ApiErrorResponse,
	useDeleteLikeProductMutation,
	useSetLikeProductMutation,
} from '@entities/product';
import { userSelectors } from '@entities/user';
import { useAppSelector } from '@shared/store/utils';

export const useToggleProductLike = (product: Product) => {
	const accessToken = useAppSelector(userSelectors.getAccessToken);
	const user = useAppSelector(userSelectors.getUser);
	const [setLike, setLikeState] = useSetLikeProductMutation();
	const [deleteLike, deleteLikeState] = useDeleteLikeProductMutation();
	const isLiked = product.likes.some(({ userId }) => userId === user?.id);
	const [confirmedIsLiked, setConfirmedIsLiked] = useState(isLiked);
	const [optimisticIsLiked, setOptimisticIsLiked] = useOptimistic(
		confirmedIsLiked,
		(_currentIsLiked, nextIsLiked: boolean) => nextIsLiked
	);

	useEffect(() => {
		setConfirmedIsLiked(isLiked);
	}, [isLiked]);

	const toggleLike = () => {
		if (!accessToken) {
			toast.warning('Вы не авторизованы');
			return;
		}

		startTransition(async () => {
			const nextIsLiked = !optimisticIsLiked;
			setOptimisticIsLiked(nextIsLiked);

			try {
				await (optimisticIsLiked
					? deleteLike({ id: product.id })
					: setLike({ id: product.id })
				).unwrap();
				setConfirmedIsLiked(nextIsLiked);
			} catch (error) {
				const apiError = error as ApiErrorResponse;
				toast.error(apiError.data?.message ?? 'Не удалось изменить избранное');
			}
		});
	};

	return {
		isLiked: optimisticIsLiked,
		isLoading: setLikeState.isLoading || deleteLikeState.isLoading,
		toggleLike,
	};
};
