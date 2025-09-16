'use client';
/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

/**
 |--------------------------------------------------
 | Custom imports
 |--------------------------------------------------
 */
import AuthGuard from './AuthGuard';
import NavSecondLayer from './NavSecondLayer';
import NavbarFirstLayer from './NavbarFirstLayer';

interface Props {
	children: React.ReactNode;
}

export default function ProviderWrapper({ children }: Props) {
	/**
	|--------------------------------------------------
	| Tanstack implmentation
	|--------------------------------------------------
	*/
	const [queryClient] = React.useState(() => new QueryClient({ defaultOptions: { queries: { retry: false } } }));

	/**
    |--------------------------------------------------
    | Rendered View
    |--------------------------------------------------
    */
	return (
		<QueryClientProvider client={queryClient}>
			{/**
			|--------------------------------------------------
			| First navbar layer
			|--------------------------------------------------
			*/}
			<NavbarFirstLayer />

			{/**
			|--------------------------------------------------
			| Second navbar layer
			|--------------------------------------------------
			*/}
			<NavSecondLayer />

			{/**
			|--------------------------------------------------
			| ...
			|--------------------------------------------------
			*/}
			<AuthGuard>{children}</AuthGuard>
		</QueryClientProvider>
	);
}
