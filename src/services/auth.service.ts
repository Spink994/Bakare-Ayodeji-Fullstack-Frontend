/* eslint-disable @typescript-eslint/no-explicit-any */

/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';

/**
|--------------------------------------------------
| Custom imports
|--------------------------------------------------
*/
import axiosInstance from '@/lib/axiosInstance';
import { useUserStore } from '@/zustand/userStore';
import notificationUtils from '@/utils/notification.utils';

export const useLogin = () => {
	/**
    |--------------------------------------------------
    | Navigation
    |--------------------------------------------------
    */
	const router = useRouter();

	return useMutation<any, Error, { email: string; password: string }>({
		/**
        |--------------------------------------------------
        | Mutation
        |--------------------------------------------------
        */
		mutationFn: async (payload) => {
			const response = await axiosInstance.post('/auth/login', payload);
			return response;
		},

		/**
        |--------------------------------------------------
        | On success
        |--------------------------------------------------
        */
		onSuccess: (data) => {
			/**
            |--------------------------------------------------
            | Storing accessToken in cookies
            |--------------------------------------------------
            */
			Cookies.set('access_token', data.accessToken);

			/**
            |--------------------------------------------------
            | Storing data in state
            |--------------------------------------------------
            */
			useUserStore.getState().setAuthData({
				user: data.user,
				type: data.type,
				message: data.message,
				accessToken: data.accessToken,
			});

			/**
            |--------------------------------------------------
            | Notification
            |--------------------------------------------------
            */
			notificationUtils.success('User logged in successfully');
			router.push('/');
		},

		/**
        |--------------------------------------------------
        | Is error
        |--------------------------------------------------
        */
		onError: (error) => {
			notificationUtils.error(error || 'Error login user in');
		},
	});
};

export const useRegister = () => {
	/**
    |--------------------------------------------------
    | Navigation
    |--------------------------------------------------
    */
	const router = useRouter();

	return useMutation<any, Error, { email: string; password: string; password_confirmation: string; name: string }>({
		/**
        |--------------------------------------------------
        | Mutation
        |--------------------------------------------------
        */
		mutationFn: async (payload) => {
			const response = await axiosInstance.post('/auth/register', payload);
			return response;
		},

		/**
        |--------------------------------------------------
        | On success
        |--------------------------------------------------
        */
		onSuccess: () => {
			/**
            |--------------------------------------------------
            | Notification
            |--------------------------------------------------
            */
			notificationUtils.success('User registered successfully');
			router.push('/login');
		},

		/**
        |--------------------------------------------------
        | Is error
        |--------------------------------------------------
        */
		onError: (error) => {
			notificationUtils.error(error || 'Error registering user.');
		},
	});
};
