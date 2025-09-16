/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import type { Metadata } from 'next';
import { DM_Sans } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';

/**
|--------------------------------------------------
| Custom imports
|--------------------------------------------------
*/
import './globals.css';
import ProviderWrapper from '@/components/Provider';

const lato = DM_Sans({
	subsets: ['latin'],
	variable: '--font-lato',
	weight: ['200', '300', '400', '500', '600', '700', '900'],
});

/**
|--------------------------------------------------
| For SEO
|--------------------------------------------------
*/
export const metadata: Metadata = {
	title: 'Get affordable products',
	description: 'SpineComm is a stop for getting all kinds of products in one place.',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	/**
	|--------------------------------------------------
	| Rendered View
	|--------------------------------------------------
	*/
	return (
		<html lang="en">
			<body className={`${lato.variable} antialiased`}>
				<ProviderWrapper>{children}</ProviderWrapper>

				{/**
				|--------------------------------------------------
				| Toast notification
				|--------------------------------------------------
				*/}
				<Toaster />
			</body>
		</html>
	);
}
