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

	const toggleLike = async () => {
		if (!accessToken) {
			toast.warning('Вы не авторизованы');
			return;
		}

		try {
			await (isLiked
				? deleteLike({ id: product.id })
				: setLike({ id: product.id })
			).unwrap();
		} catch (error) {
			const apiError = error as ApiErrorResponse;
			toast.error(apiError.data?.message ?? 'Не удалось изменить избранное');
		}
	};

	return {
		isLiked,
		isLoading: setLikeState.isLoading || deleteLikeState.isLoading,
		toggleLike,
	};
};
