/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import Cookies from 'js-cookie';
import axios, { AxiosResponse } from 'axios';
import { useUserStore } from '@/zustand/userStore';

/**
|--------------------------------------------------
| Custom imports
|--------------------------------------------------
*/

/**
|-----------------------------------------------------------
| Initiating the axios instance with some base configuration
|-----------------------------------------------------------
*/
const axiosInstance = axios.create({
	baseURL: 'http://localhost:4100/api/v1',
	timeout: 70000,
	headers: {
		'Content-Type': 'application/json',
	},
});

/**
|------------------------------------------------------------
| Intercepting the request before it is sent and adding a few
| more properties to it
|------------------------------------------------------------
*/
axiosInstance.interceptors.request.use(
	async (req) => {
		/**
		|--------------------------------------------------
		| Adding the token to the api
		|--------------------------------------------------
		*/
		const token = Cookies.get('access_token');

		if (token) {
			req.headers['Authorization'] = `Bearer ${token}`;
		}

		return req;
	},
	(error) => Promise.reject(error)
);

/**
|------------------------------------------------------
| Intercepting the response and performing some actions
| on it based on the status code
|------------------------------------------------------
*/
axiosInstance.interceptors.response.use(
	async (response: AxiosResponse) => {
		/**
		|--------------------------------------------------
		| Process the response if necessary
		|--------------------------------------------------
		*/
		return response.data;
	},
	async (error) => {
		/**
		|--------------------------------------------------
		| Handling errors based on the status code
		|--------------------------------------------------
		*/
		if (error.response && error.response.status === 401) {
			useUserStore.getState().setAuthData(undefined);
		}

		/**
		|--------------------------------------------------
		| Return the error if not handled
		|--------------------------------------------------
		*/
		return Promise.reject(error);
	}
);

export default axiosInstance;
