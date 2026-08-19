import classNames from 'classnames';
import { InputHTMLAttributes } from 'react';
import s from './Input.module.css';

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
	variant?: 'form' | 'counter';
};

export const Input = ({ className, variant, ...props }: InputProps) => (
	<input className={classNames(variant && s[variant], className)} {...props} />
);
