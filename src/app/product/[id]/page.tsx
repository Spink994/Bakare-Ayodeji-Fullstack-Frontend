'use client';

import { Product, useAddToCart, useAddToWishlist, useGetProduct } from '@/services/user.service';
import { LoaderCircle } from 'lucide-react';
import Image from 'next/image';
/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import React from 'react';

/**
|--------------------------------------------------
| Custom imports
|--------------------------------------------------
*/

export default function ProductPage({ params }: { params: { id: string } }) {
	/**
	|--------------------------------------------------
	|
	|--------------------------------------------------
	*/
	const { id } = React.use(params as any) as any;

	/**
	|--------------------------------------------------
	|
	|--------------------------------------------------
	*/
	const { data } = useGetProduct(id);
	const { mutate, isPending } = useAddToCart();
	const { mutate: addToWishlist, isPending: isAddingToWishlist } = useAddToWishlist();

	/**
	|--------------------------------------------------
	| States
	|--------------------------------------------------
	*/
	const [product, setProduct] = React.useState<Product & { quantity: number }>({
		...(data as Product),
		quantity: 1,
	});

	/**
	|--------------------------------------------------
	| UseEffect
	|--------------------------------------------------
	*/
	React.useEffect(() => {
		if (data) setProduct({ ...(data as Product), quantity: 1 });
	}, [data]);

	/**
    |--------------------------------------------------
    | Rendered View
    |--------------------------------------------------
    */
	return (
		<div className="max-w-[1440px] px-[4%] mx-auto py-12">
			<h1 className="text-2xl font-semibold uppercase mr-auto mb-6">Product</h1>

			{/**
			|--------------------------------------------------
			| Content
			|--------------------------------------------------
			*/}
			<div className="flex items-start gap-12">
				{/**
				|--------------------------------------------------
				| Product image
				|--------------------------------------------------
				*/}
				<div className="bg-[#F7F7F7] max-h-[620px] w-full max-w-[700px] flex justify-center items-center">
					<Image
						alt="product"
						width={2000}
						height={2000}
						className="object-contain h-full max-h-[550px] mix-blend-multiply w-full max-w-[700px]"
						src={product?.imageUrl || 'https://earlyyears.ng/wp-content/uploads/2021/01/alo.jpg'}
					/>
				</div>

				{/**
				|--------------------------------------------------
				| Product details
				|--------------------------------------------------
				*/}
				<div className="flex flex-col gap-4 h-auto w-full">
					{/**
					|--------------------------------------------------
					| Name
					|--------------------------------------------------
					*/}
					<div className="flex items-start gap-1 flex-col">
						<span className="font-medium">Name:</span>
						<span>{product?.name}</span>
					</div>

					{/**
					|--------------------------------------------------
					| Description
					|--------------------------------------------------
					*/}
					<div className="flex items-start gap-1 flex-col">
						<span className="font-medium">Description:</span>
						<span>{product?.description}</span>
					</div>

					{/**
					|--------------------------------------------------
					| Price
					|--------------------------------------------------
					*/}
					<div className="flex items-start gap-1 flex-col">
						<span className="font-medium">Price:</span>
						<span className="text-xl font-semibold">₦{product?.price?.toLocaleString()}</span>
					</div>

					<div className="h-[40px] mt-[20px] min-w-[200px] border border-slate-200 px-2 flex items-center justify-between gap-3">
						{/**
						|--------------------------------------------------
						| Subtract button
						|--------------------------------------------------
						*/}
						<button
							type="button"
							className="size-4"
							onClick={() => {
								setProduct((prevState) => ({
									...prevState,
									quantity: prevState.quantity !== 1 ? prevState.quantity - 1 : prevState.quantity,
								}));
							}}
						>
							<svg
								width="15"
								height="2"
								viewBox="0 0 15 2"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path d="M0 0.164062V1.83073H15V0.164062H0Z" fill="#464646" />
							</svg>
						</button>

						{/**
						|--------------------------------------------------
						| Quantity
						|--------------------------------------------------
						*/}
						<span>{product.quantity}</span>

						{/**
						|--------------------------------------------------
						| Add button
						|--------------------------------------------------
						*/}
						<button
							type="button"
							className="size-4"
							onClick={() => {
								setProduct((prevState) => ({
									...prevState,
									quantity:
										prevState.quantity < prevState.stock
											? prevState.quantity + 1
											: prevState.quantity,
								}));
							}}
						>
							<svg
								width="13"
								height="12"
								viewBox="0 0 13 12"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									d="M5.66602 5.16797V0.167969H7.33268V5.16797H12.3327V6.83464H7.33268V11.8346H5.66602V6.83464H0.666016V5.16797H5.66602Z"
									fill="#464646"
								/>
							</svg>
						</button>
					</div>
					{/**
					|--------------------------------------------------
					| Add to cart button
					|--------------------------------------------------
					*/}
					<button
						type="button"
						onClick={() => mutate({ productId: id, quantity: product.quantity })}
						className="h-[40px] text-white font-semibold text-sm bg-black w-full flex items-center justify-center"
					>
						{isPending ? <LoaderCircle className="animate-spin" /> : 'Add to cart'}
					</button>
					{/**
					|--------------------------------------------------
					| Add to wishlist
					|--------------------------------------------------
					*/}
					<button
						type="button"
						onClick={() => addToWishlist({ productId: id })}
						className="h-[40px] text-black font-semibold text-sm bg-white border w-full flex items-center justify-center"
					>
						{isAddingToWishlist ? <LoaderCircle className="animate-spin" /> : 'Add to wishlist'}
					</button>
				</div>
			</div>
		</div>
	);
}
