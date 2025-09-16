/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import React from 'react';
import { LoaderCircle } from 'lucide-react';

/**
|--------------------------------------------------
| Custom imports
|--------------------------------------------------
*/

export default function ProductForm({
	data,
	isPending,
	formHandler,
	deleteHandler,
}: {
	data?: any;
	isPending: boolean;
	deleteHandler?: () => void;
	formHandler: (data: any) => void;
}) {
	console.log(data);
	/**
    |--------------------------------------------------
    | States
    |--------------------------------------------------
    */
	const [formData, setFormData] = React.useState<{
		product_name: string;
		product_stock: string;
		product_price: string;
		product_image_url: string;
		product_description: string;
	}>({
		product_name: data?.name || '',
		product_stock: data?.stock || '',
		product_price: data?.price || '',
		product_image_url: data?.imageUrl || '',
		product_description: data?.description || '',
	});

	/**
    |--------------------------------------------------
    | Rendered View
    |--------------------------------------------------
    */
	return (
		<div className="max-w-[1440px] w-full mx-auto pt-12">
			<h1 className="text-2xl font-semibold text-center mx-auto">
				{data ? 'Update product' : 'Add new product'}
			</h1>
			<p className="text-center font-medium text-sm mx-auto max-w-[280px] mt-2">{data ? 'Update' : 'Create'}</p>

			{/**
            |--------------------------------------------------
            | Form
            |--------------------------------------------------
            */}
			<div className="w-full max-w-[400px] mx-auto mt-12 gap-5 flex flex-col">
				<div className="flex flex-col gap-1">
					<span className="font-medium text-sm">Product name</span>
					<input
						type="text"
						value={formData.product_name}
						className="h-11 border border-slate-800 px-4"
						onChange={(event) => {
							setFormData((prevState) => ({ ...prevState, product_name: event.target.value }));
						}}
					/>
				</div>

				<div className="flex flex-col gap-1">
					<span className="font-medium text-sm">Product description</span>
					<textarea
						value={formData.product_description}
						className="h-22 resize-none border border-slate-800 px-4"
						onChange={(event) => {
							setFormData((prevState) => ({ ...prevState, product_description: event.target.value }));
						}}
					/>
				</div>

				{/**
                |--------------------------------------------------
                | ...
                |--------------------------------------------------
                */}
				<div className="flex flex-col gap-1">
					<span className="font-medium text-sm">Product price</span>
					<input
						type="email"
						value={formData.product_price}
						className="h-11 border border-slate-800 px-4"
						onChange={(event) => {
							setFormData((prevState) => ({ ...prevState, product_price: event.target.value }));
						}}
					/>
				</div>

				{/**
                |--------------------------------------------------
                | ...
                |--------------------------------------------------
                */}
				<div className="flex flex-col gap-1">
					<span className="font-medium text-sm">Product stock</span>
					<input
						type="text"
						className="h-11 border border-slate-800 px-4"
						value={formData.product_stock}
						onChange={(event) => {
							setFormData((prevState) => ({ ...prevState, product_stock: event.target.value }));
						}}
					/>
				</div>

				{/**
                |--------------------------------------------------
                | ...
                |--------------------------------------------------
                */}
				<div className="flex flex-col gap-1">
					<span className="font-medium text-sm">Product image url</span>
					<input
						type="text"
						value={formData.product_image_url}
						className="h-11 border border-slate-800 px-4"
						onChange={(event) => {
							setFormData((prevState) => ({ ...prevState, product_image_url: event.target.value }));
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
					onClick={() => formHandler(formData)}
					className="w-full h-11 text-sm font-semibold mt-2 bg-black text-white flex items-center justify-center"
				>
					{isPending ? (
						<LoaderCircle className="animate-spin" />
					) : data ? (
						'Update product'
					) : (
						'Add new product'
					)}
				</button>

				{data && (
					<button
						onClick={deleteHandler}
						className="bg-transparent font-semibold w-full h-11 flex items-center justify-center text-black border"
					>
						{isPending ? (
							<LoaderCircle className="animate-spin" />
						) : data?.status === 'ACTIVE' ? (
							'Delete'
						) : (
							'Activate'
						)}
					</button>
				)}
			</div>
		</div>
	);
}
