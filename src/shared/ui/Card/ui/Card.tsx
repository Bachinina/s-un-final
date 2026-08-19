import classNames from 'classnames';
import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import s from './Card.module.css';
import { Price } from './Price/ui/Price';

type CardProps = {
	name: string;
	image: string;
	tags: string[];
	price: number;
	discount: number;
	href: string;
	favoriteAction: ReactNode;
	cartAction: ReactNode;
};
export const Card = ({
	name,
	image,
	tags,
	price,
	discount,
	href,
	favoriteAction,
	cartAction,
}: CardProps) => {
	return (
		<article className={s['card']}>
			<div
				className={classNames(
					s['card__sticky'],
					s['card__sticky_type_top-left']
				)}>
				<span className={s['card__discount']}>{discount}</span>
				{tags.length > 0 &&
					tags.map((t) => (
						<span key={t} className={classNames(s['tag'], s['tag_type_new'])}>
							{t}
						</span>
					))}
			</div>
			<div
				className={classNames(
					s['card__sticky'],
					s['card__sticky_type_top-right']
				)}>
				{favoriteAction}
			</div>
			<Link className={s['card__link']} to={href}>
				<img
					src={image}
					alt={name}
					className={s['card__image']}
					loading='lazy'
				/>
				<div className={s['card__desc']}>
					<Price price={price} discountPrice={discount} />
					<h3 className={s['card__name']}>{name}</h3>
				</div>
			</Link>
			<div className={s['card__cart']}>{cartAction}</div>
		</article>
	);
};
