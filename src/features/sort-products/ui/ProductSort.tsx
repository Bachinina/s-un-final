import { ChangeEvent } from 'react';
import { sortOptions, useProductSort } from '../model/useProductSort';

export const ProductSort = () => {
	const { sort, setSort } = useProductSort();
	const handleChange = (event: ChangeEvent<HTMLSelectElement>) =>
		setSort(event.target.value as Sort);
	return (
		<select
			value={sort}
			onChange={handleChange}
			aria-label='Сортировка товаров'>
			{sortOptions.map(({ title, value }) => (
				<option key={value} value={value}>
					{title}
				</option>
			))}
		</select>
	);
};
