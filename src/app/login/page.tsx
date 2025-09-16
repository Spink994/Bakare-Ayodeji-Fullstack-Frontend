'use client';

/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import React from 'react';
import Link from 'next/link';
import { LoaderCircle } from 'lucide-react';

/**
 |--------------------------------------------------
 | Custom imports
 |--------------------------------------------------
 */
import { useLogin } from '@/services/auth.service';
import notificationUtils from '@/utils/notification.utils';

export default function LoginPage() {
	/**
	|--------------------------------------------------
	| Api
	|--------------------------------------------------
	*/
	const { mutate, isPending } = useLogin();

	/**
	|--------------------------------------------------
	| States
	|--------------------------------------------------
	*/
	const [formData, setFormData] = React.useState<{ email: string; password: string }>({ email: '', password: '' });

	/**
	|--------------------------------------------------
	| Handle submit
	|--------------------------------------------------
	*/
	const handleSubmit = () => {
		const testEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
		/**
		|--------------------------------------------------
		| Checking if user supplied a valid email
		|--------------------------------------------------
		*/
		if (!testEmail) {
			notificationUtils.error(undefined, 'Invalid email address');
			return;
		}

		/**
		|--------------------------------------------------
		| If password is not empty
		|--------------------------------------------------
		*/
		if (formData.password === '') {
			notificationUtils.error(undefined, 'Invalid password');
			return;
		}

		/**
		|--------------------------------------------------
		| ..
		|--------------------------------------------------
		*/
		mutate({ email: formData.email, password: formData.password });
	};

	/**
    |--------------------------------------------------
    | Rendered View
    |--------------------------------------------------
    */
	return (
		<div className="max-w-[1440px] w-full mx-auto pt-12">
			<h1 className="text-2xl font-semibold text-center mx-auto">Sign In</h1>
			<p className="text-center font-medium text-sm mx-auto max-w-[280px] mt-2">
				Sign in to save items to your wishlist track your orders and check!
			</p>

			{/**
            |--------------------------------------------------
            | Form
            |--------------------------------------------------
            */}
			<div className="w-full max-w-[400px] mx-auto mt-12 gap-5 flex flex-col">
				{/**
				|--------------------------------------------------
				| Email address
				|--------------------------------------------------
				*/}
				<div className="flex flex-col gap-1">
					<span className="font-medium text-sm">Email address</span>
					<input
						type="email"
						value={formData.email}
						className="h-11 border border-slate-800 px-4"
						onChange={(event) => {
							setFormData((prevState) => ({ ...prevState, email: event.target.value }));
						}}
					/>
				</div>

				{/**
				|--------------------------------------------------
				| PAssword
				|--------------------------------------------------
				*/}
				<div className="flex flex-col gap-1">
					<span className="font-medium text-sm">Password</span>
					<input
						type="password"
						value={formData.password}
						className="h-11 border border-slate-800 px-4"
						onChange={(event) => {
							setFormData((prevState) => ({ ...prevState, password: event.target.value }));
						}}
					/>
				</div>

				{/**
				|--------------------------------------------------
				| Submit
				|--------------------------------------------------
				*/}
				<button
					type="button"
					onClick={handleSubmit}
					className="w-full h-11 text-sm font-semibold mt-2 bg-black text-white flex items-center justify-center"
				>
					{isPending ? <LoaderCircle className="animate-spin" /> : 'Sign in'}
				</button>

				{/**
				|--------------------------------------------------
				| Link to register
				|--------------------------------------------------
				*/}
				<Link href="/register" className="text-sm font-medium underline underline-offset-2">
					Don't have an account? Register here
				</Link>
			</div>
		</div>
	);
}
