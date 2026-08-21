import classNames from 'classnames';
import { useGetProductQuery } from '@entities/product';
import { Rating } from '@shared/ui/Rating';
import { ReviewForm } from './ReviewForm/ReviewForm';
import s from './ReviewList.module.css';

type ReviewListProps = {
	productId: Product['id'];
};
export const ReviewList = ({ productId }: ReviewListProps) => {
	const { productName, reviews } = useGetProductQuery(
		{ id: productId },
		{
			selectFromResult: ({ data }) => ({
				productName: data?.name,
				reviews: data?.reviews,
			}),
		}
	);

	return (
		<div className={classNames(s['product__reviews'])}>
			{reviews?.map((review) => (
				<div className={s['review']} key={review.id}>
					<div className={s['review__header']}>
						<div className={s['review__name']}>{review.user.name}</div>
						<div className={s['review__date']}>
							{new Date(review.createdAt).toLocaleDateString('ru-RU')}
						</div>
					</div>
					<Rating rating={review.rating} />
					<p className={s['review__text']}>{review.text}</p>
				</div>
			))}

			<h2>Отзыв о товаре {productName}</h2>
			<ReviewForm />
		</div>
	);
};
