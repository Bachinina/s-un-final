import { useNavigate } from 'react-router-dom';
import { userActions } from '@entities/user';
import { useAppDispatch } from '@shared/store/utils';
import { Button } from '@shared/ui/Button';

export const SignOutButton = ({ className }: { className?: string }) => {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();
	return (
		<Button
			className={className}
			onClick={() => {
				dispatch(userActions.clearUser());
				navigate('/signin');
			}}>
			Выйти
		</Button>
	);
};
