import { baseApi } from '@shared/store/api/baseApi';
import { AuthFormValues } from '../model/types';

type AuthResponse = {
	user: Pick<User, 'id' | 'email'>;
	accessToken: Token['accessToken'];
};

export const authApi = baseApi.injectEndpoints({
	endpoints: (builder) => ({
		signUp: builder.mutation<AuthResponse, AuthFormValues>({
			query: (body) => ({ url: '/auth/register', method: 'POST', body }),
		}),
		signIn: builder.mutation<AuthResponse, AuthFormValues>({
			query: (body) => ({ url: '/auth/login', method: 'POST', body }),
		}),
	}),
});

export const { useSignInMutation, useSignUpMutation } = authApi;
