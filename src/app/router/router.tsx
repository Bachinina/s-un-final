import { createBrowserRouter } from 'react-router-dom';
import { CartPage } from '@pages/CartPage';
import { FavoritesPage } from '@pages/FavoritesPage';
import { HomePage } from '@pages/HomePage';
import { NotFoundPage } from '@pages/NotFoundPage';
import { ProductPage } from '@pages/ProductPage';
import { ProfilePage } from '@pages/ProfilePage';
import { SignInPage } from '@pages/SignInPage';
import { SignUpPage } from '@pages/SignUpPage';
import { RoutePath } from '@shared/constants/routes';
import { ProtectedRoute } from './ProtectedRoute';
import { App } from '../App';

export const router = createBrowserRouter([
	{
		path: RoutePath.home,
		element: <App />,
		children: [
			{
				element: <ProtectedRoute />,
				children: [
					{
						path: RoutePath.favorites,
						element: <FavoritesPage />,
					},
					{
						path: RoutePath.profile,
						element: <ProfilePage />,
					},
				],
			},
			{
				index: true,
				element: <HomePage />,
			},
			{
				path: RoutePath.products,
				element: <ProductPage />,
			},
			{
				path: RoutePath.cart,
				element: <CartPage />,
			},
			{
				path: RoutePath.signup,
				element: <SignUpPage />,
			},
			{
				path: RoutePath.signin,
				element: <SignInPage />,
			},
			{
				path: RoutePath.not_found,
				element: <NotFoundPage />,
			},
		],
	},
]);
