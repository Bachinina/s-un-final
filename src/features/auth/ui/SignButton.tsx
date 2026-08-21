import { useNavigate } from 'react-router-dom';
import { userActions } from '@entities/user';
import { useAppDispatch } from '@shared/store/utils';
import { Button } from '@shared/ui/Button';

export const SignButton = ({
	className,
	isAuth,
}: {
	className?: string;
	isAuth: boolean;
}) => {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();
	return (
		<Button
			className={className}
			onClick={() => {
				if (isAuth) {
					dispatch(userActions.clearUser());
				}
				navigate('/signin');
			}}>
			{isAuth ? 'Выйти' : 'Войти'}
		</Button>
	);
};
