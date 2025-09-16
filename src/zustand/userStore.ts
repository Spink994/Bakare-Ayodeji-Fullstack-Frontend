/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
|--------------------------------------------------
| Custom imports
|--------------------------------------------------
*/
import { zustand_helper } from './helper';

export interface LoginResponse {
	type: 'BEARER';
	message: string;
	accessToken: string;
	user: { email: string; name: string; id: string; role: 'ADMIN' | 'USER' };
}

/**
|--------------------------------------------------
| User interface
|--------------------------------------------------
*/
interface UserState {
	isLoggedIn: boolean;
	authData: LoginResponse | undefined;

	/**
	|--------------------------------------------------
	| Setters
	|--------------------------------------------------
	*/
	setIsLoggedIn: (status: boolean) => void;
	setAuthData: (data: LoginResponse | undefined) => void;
}

/**
|--------------------------------------------------
| Store
|--------------------------------------------------
*/
export const useUserStore = create<UserState>()(
	/**
    |--------------------------------------------------
    | Ensures that the data is persisted
    |--------------------------------------------------
    */
	persist(
		(set) => ({
			isLoggedIn: false,
			authData: undefined,

			/**
			|--------------------------------------------------
			| Setters
			|--------------------------------------------------
			*/
			setAuthData: (data) => set({ authData: data }),
			setIsLoggedIn: (status) => set({ isLoggedIn: status }),
		}),

		/**
        |--------------------------------------------------
        | Configuration for the persistence
        |--------------------------------------------------
        */
		{
			name: 'user-storage',
			...zustand_helper,
		}
	)
);
