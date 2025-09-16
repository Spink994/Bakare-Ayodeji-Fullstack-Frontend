'use client';

/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import React from 'react';
import { usePathname, redirect } from 'next/navigation';

/**
|--------------------------------------------------
| Custom imports
|--------------------------------------------------
*/
import { useUserStore } from '@/zustand/userStore';

interface Props {
	children: React.ReactNode;
}

/**
|--------------------------------------------------
| Routes
|--------------------------------------------------
*/
const PROTECTED_ROUTES = ['/wishlist', '/orders', '/cart'];

export default function AuthGuard({ children }: Props) {
	/**
	|--------------------------------------------------
	| Path name
	|--------------------------------------------------
	*/
	const pathname = usePathname();

	/**
	|--------------------------------------------------
	| States
	|--------------------------------------------------
	*/
	const { authData } = useUserStore();
	const userRole = authData?.user?.role;
	const isAuthenticated = Boolean(authData?.accessToken);

	/**
	|--------------------------------------------------
	| Local state to prevent flicker / premature redirect
	|--------------------------------------------------
	*/
	const [shouldBlockRender, setShouldBlockRender] = React.useState(true);

	/**
	|--------------------------------------------------
	|
	|--------------------------------------------------
	*/
	React.useEffect(() => {
		/**
		|--------------------------------------------------
		| Once auth loading is done, unblock render
		|--------------------------------------------------
		*/
		if (!authData) {
			setShouldBlockRender(false);
		}
	}, [authData]);

	/**
	|--------------------------------------------------
	| While loading / initial state, show nothing
	| or a spinner
	|--------------------------------------------------
	*/
	if (shouldBlockRender) {
		return null;
	}

	/**
	|--------------------------------------------------
	| If not authenticated and trying to access
	| protected route, redirect
	|--------------------------------------------------
	*/
	if (!isAuthenticated && PROTECTED_ROUTES.includes(pathname)) {
		redirect('/login');
	}

	/**
	|--------------------------------------------------
	| If authenticated but trying to access admin-only
	| but not admin
	|--------------------------------------------------
	*/
	if (isAuthenticated && pathname.startsWith('/admin') && userRole !== 'ADMIN') {
		redirect('/login');
	}

	/**
	|--------------------------------------------------
	| Rendered view
	|--------------------------------------------------
	*/
	return <>{children}</>;
}
