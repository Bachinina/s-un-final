import { yupResolver } from '@hookform/resolvers/yup';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import LoadingButton from '@mui/lab/LoadingButton';
import {
	Avatar,
	Box,
	Container,
	Link,
	TextField,
	Typography,
} from '@mui/material';
import { useEffect, useRef } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { userActions } from '@entities/user';
import { useAppDispatch } from '@shared/store/utils';
import { getMessageFromError } from '@shared/utils';
import { useSignInMutation, useSignUpMutation } from '../api/authApi';
import { AuthFormValues } from '../model/types';
import { authFormSchema } from '../model/validator';

type AuthFormProps = { mode: 'sign-in' | 'sign-up' };

export const AuthForm = ({ mode }: AuthFormProps) => {
	const isSignIn = mode === 'sign-in';
	const emailInputRef = useRef<HTMLInputElement>(null);
	const dispatch = useAppDispatch();
	const location = useLocation();
	const navigate = useNavigate();
	const [signIn] = useSignInMutation();
	const [signUp] = useSignUpMutation();
	const {
		control,
		handleSubmit,
		formState: { errors, isValid, isSubmitting, isSubmitted },
	} = useForm<AuthFormValues>({
		defaultValues: { email: '', password: '' },
		resolver: yupResolver(authFormSchema),
	});

	useEffect(() => {
		emailInputRef.current?.focus();
	}, []);

	const submitHandler: SubmitHandler<AuthFormValues> = async (values) => {
		try {
			const response = await (isSignIn
				? signIn(values)
				: signUp(values)
			).unwrap();
			dispatch(userActions.setUser(response.user));
			dispatch(
				userActions.setAccessToken({ accessToken: response.accessToken })
			);
			toast.success(
				isSignIn ? 'Вы успешно авторизованы!' : 'Вы успешно зарегистрированы!'
			);
			navigate(isSignIn && location.state?.from ? location.state.from : '/', {
				replace: true,
			});
		} catch (error) {
			toast.error(
				getMessageFromError(
					error,
					isSignIn ? 'Ошибка при авторизации' : 'Ошибка при регистрации'
				)
			);
		}
	};

	return (
		<Container component='main' maxWidth='xs'>
			<Box
				sx={{
					marginTop: 8,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
				}}>
				<Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
					<LockOutlinedIcon />
				</Avatar>
				<Typography component='h1' variant='h5'>
					{isSignIn ? 'Sign In' : 'Sign Up'}
				</Typography>
				<Box
					component='form'
					onSubmit={handleSubmit(submitHandler)}
					noValidate
					sx={{ my: 1, width: '100%' }}>
					<Controller
						name='email'
						control={control}
						render={({ field }) => (
							<TextField
								inputRef={emailInputRef}
								margin='normal'
								label='Email Address'
								type='email'
								fullWidth
								required
								autoComplete='email'
								error={Boolean(errors.email)}
								helperText={errors.email?.message}
								{...field}
							/>
						)}
					/>
					<Controller
						name='password'
						control={control}
						render={({ field }) => (
							<TextField
								margin='normal'
								label='Password'
								type='password'
								fullWidth
								required
								error={Boolean(errors.password)}
								helperText={errors.password?.message}
								{...field}
							/>
						)}
					/>
					<LoadingButton
						type='submit'
						disabled={isSubmitted && (!isValid || isSubmitting)}
						loading={isSubmitting}
						fullWidth
						variant='contained'
						sx={{ mt: 3, mb: 2 }}>
						{isSignIn ? 'Sign In' : 'Sign Up'}
					</LoadingButton>
					<Box display='flex' justifyContent='center'>
						<Link component={RouterLink} to={isSignIn ? '/signup' : '/signin'}>
							{isSignIn ? 'SIGN UP' : 'SIGN IN'}
						</Link>
					</Box>
				</Box>
			</Box>
		</Container>
	);
};
