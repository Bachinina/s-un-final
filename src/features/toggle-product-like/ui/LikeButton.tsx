import classNames from 'classnames';
import { ReactComponent as LikeSvg } from '@shared/assets/icons/like.svg';
import { Button } from '@shared/ui/Button';
import s from './LikeButton.module.css';
import { useToggleProductLike } from '../model/useToggleProductLike';

type LikeButtonProps = { product: Product };

export const LikeButton = ({ product }: LikeButtonProps) => {
	const { isLiked, isLoading, toggleLike } = useToggleProductLike(product);

	return (
		<Button
			variant='icon'
			className={classNames(s.card__favorite, {
				[s['card__favorite_is-active']]: isLiked,
			})}
			disabled={isLoading}
			aria-label={isLiked ? 'Удалить из избранного' : 'Добавить в избранное'}
			onClick={toggleLike}>
			<LikeSvg />
		</Button>
	);
};
