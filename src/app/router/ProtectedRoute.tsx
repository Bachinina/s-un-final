import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { userSelectors } from '@entities/user';
import { RoutePath } from '@shared/constants/routes';
import { useAppSelector } from '@shared/store/utils';

export const ProtectedRoute = () => {
	const accessToken = useAppSelector(userSelectors.getAccessToken);
	const location = useLocation();

	if (!accessToken) {
		return (
			<Navigate
				to={RoutePath.signin}
				state={{ from: location.pathname }}
				replace
			/>
		);
	}

	return <Outlet />;
};
