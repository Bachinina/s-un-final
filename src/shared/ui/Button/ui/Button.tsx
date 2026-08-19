import classNames from 'classnames';
import { ButtonHTMLAttributes } from 'react';
import s from './Button.module.css';
import { ButtonVariant } from './types';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: ButtonVariant;
	fullWidth?: boolean;
};

export const Button = ({
	className,
	variant = 'light',
	fullWidth,
	...props
}: ButtonProps) => (
	<button
		className={classNames(variant && s[variant], className, {
			[s.fullWidth]: fullWidth,
		})}
		{...props}
	/>
);
