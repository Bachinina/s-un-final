import classNames from 'classnames';
import { ChangeEventHandler, memo } from 'react';
import s from './Counter.module.css';

type CounterProps = {
	value: number;
	min?: number;
	max: number;
	className?: string;
	onChange: ChangeEventHandler<HTMLInputElement>;
	onDecrement: () => void;
	onIncrement: () => void;
};

export const Counter = memo(
	({
		value,
		min = 1,
		max,
		className,
		onChange,
		onDecrement,
		onIncrement,
	}: CounterProps) => (
		<div className={classNames(s.counter, className)}>
			<button
				type='button'
				onClick={onDecrement}
				className={s.counter__button}
				aria-label='Уменьшить количество'>
				-
			</button>
			<input
				onChange={onChange}
				type='number'
				className={s.counter__input}
				value={value}
				min={min}
				max={max}
			/>
			<button
				type='button'
				onClick={onIncrement}
				className={s.counter__button}
				disabled={value >= max}
				aria-label='Увеличить количество'>
				+
			</button>
		</div>
	)
);

Counter.displayName = 'Counter';
