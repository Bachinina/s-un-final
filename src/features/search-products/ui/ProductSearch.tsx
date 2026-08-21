import { Button } from '@shared/ui/Button';
import { Input } from '@shared/ui/Input';
import s from './ProductSearch.module.css';
import { useProductsSearch } from '../model/useProductsSearch';

export const ProductSearch = () => {
	const { searchValue, setSearchValue } = useProductsSearch();
	return (
		<form className={s.search} onSubmit={(event) => event.preventDefault()}>
			<Input
				type='search'
				className={s.search__input}
				placeholder='Поиск'
				value={searchValue}
				onChange={(event) => setSearchValue(event.target.value)}
			/>
			{searchValue && (
				<Button
					variant='icon'
					className={s.search__btn}
					aria-label='Очистить поиск'
					onClick={() => setSearchValue('')}>
					<span aria-hidden='true'>×</span>
				</Button>
			)}
		</form>
	);
};
