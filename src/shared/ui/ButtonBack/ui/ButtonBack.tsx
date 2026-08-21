import { MouseEventHandler } from 'react';
import { ReactComponent as BackSvg } from '@shared/assets/icons/back.svg';
import { Button } from '@shared/ui/Button';

type ButtonBackProps = {
	onClick: MouseEventHandler<HTMLButtonElement>;
};

export const ButtonBack = ({ onClick }: ButtonBackProps) => {
	return (
		<Button variant='icon' aria-label='Назад' onClick={onClick}>
			<BackSvg />
		</Button>
	);
};
