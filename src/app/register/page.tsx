'use client';

/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import React from 'react';
import Link from 'next/link';

/**
 |--------------------------------------------------
 | Custom imports
 |--------------------------------------------------
 */
import { useRegister } from '@/services/auth.service';
import notificationUtils from '@/utils/notification.utils';
import { LoaderCircle } from 'lucide-react';

export default function RegisterPage() {
	/**
	|--------------------------------------------------
	| Api
	|--------------------------------------------------
	*/
	const { mutate, isPending } = useRegister();

	/**
	|--------------------------------------------------
	| States
	|--------------------------------------------------
	*/
	const [formData, setFormData] = React.useState<{
		name: string;
		email: string;
		password: string;
		password_confirmation: string;
	}>({ name: '', email: '', password: '', password_confirmation: '' });

	/**
	|--------------------------------------------------
	| Handle submit
	|--------------------------------------------------
	*/
	const handleSubmit = () => {
		const testEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
		const testPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+[\]{};:'",.<>/?\\|-]).+$/.test(
			formData.password
		);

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
		| Name
		|--------------------------------------------------
		*/
		if (formData.name.length < 3) {
			notificationUtils.error(undefined, 'Invalid name');
			return;
		}

		/**
		|--------------------------------------------------
		| If password is not empty
		|--------------------------------------------------
		*/
		if (formData.password === '' || !testPassword) {
			notificationUtils.error(undefined, 'Invalid password');
			return;
		}

		/**
		|--------------------------------------------------
		| If password is not equal to confirm password
		|--------------------------------------------------
		*/
		if (formData.password !== formData.password_confirmation) {
			notificationUtils.error(undefined, 'Password mismatch!');
			return;
		}

		/**
		|--------------------------------------------------
		| ..
		|--------------------------------------------------
		*/
		mutate({
			name: formData.name,
			email: formData.email,
			password: formData.password,
			password_confirmation: formData.password_confirmation,
		});
	};

	/**
    |--------------------------------------------------
    | Rendered View
    |--------------------------------------------------
    */
	return (
		<div className="max-w-[1440px] w-full mx-auto pt-12">
			<h1 className="text-2xl font-semibold text-center mx-auto">Sign Up</h1>
			<p className="text-center font-medium text-sm mx-auto max-w-[280px] mt-2">
				Sign up to save items to your wishlist track your orders and check!
			</p>

			{/**
            |--------------------------------------------------
            | Form
            |--------------------------------------------------
            */}
			<div className="w-full max-w-[400px] mx-auto mt-12 gap-5 flex flex-col">
				<div className="flex flex-col gap-1">
					<span className="font-medium text-sm">Name</span>
					<input
						type="text"
						value={formData.name}
						className="h-11 border border-slate-800 px-4"
						onChange={(event) => {
							setFormData((prevState) => ({ ...prevState, name: event.target.value }));
						}}
					/>
				</div>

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
					<span className="text-xs font-medium">
						Password must be atleast 8 characters, must contain an uppercase, a special character and a
						number
					</span>
				</div>

				{/**
                |--------------------------------------------------
                | PAssword
                |--------------------------------------------------
                */}
				<div className="flex flex-col gap-1">
					<span className="font-medium text-sm">Confirm Password</span>
					<input
						type="password"
						value={formData.password_confirmation}
						className="h-11 border border-slate-800 px-4"
						onChange={(event) => {
							setFormData((prevState) => ({ ...prevState, password_confirmation: event.target.value }));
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
					{isPending ? <LoaderCircle className="animate-spin" /> : 'Sign up'}
				</button>

				{/**
				|--------------------------------------------------
				| Link to register
				|--------------------------------------------------
				*/}
				<Link href="/login" className="text-sm font-medium underline underline-offset-2">
					Already have an account? Login here
				</Link>
			</div>
		</div>
	);
}
