'use client';

/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import React from 'react';
import Image from 'next/image';

/**
 |--------------------------------------------------
 | Custom imports
 |--------------------------------------------------
 */
import { useCreateOrder, useGetCart } from '@/services/user.service';
import { LoaderCircle } from 'lucide-react';

export default function CartPage() {
	/**
    |--------------------------------------------------
    | Api
    |--------------------------------------------------
    */
	const { data: cart } = useGetCart();
	const { mutate, isPending } = useCreateOrder();

	/**
    |--------------------------------------------------
    | Rendered View
    |--------------------------------------------------
    */
	return (
		<div className="max-w-[1440px] px-[4%] mx-auto py-12">
			<h1 className="text-2xl font-semibold uppercase mr-auto">Cart</h1>

			{/**
            |--------------------------------------------------
            | Cart
            |--------------------------------------------------
            */}
			<div className="flex w-full">
				<div className="mt-12 w-[55%] gap-12">
					{/**
                    |--------------------------------------------------
                    | Header
                    |--------------------------------------------------
                    */}
					<div className="border-t gap-3 items-center border-b border-[#BDBDBD] h-[65px] w-full grid grid-cols-5">
						<span className="col-span-2 font-medium text-[18px]">Item</span>
						<span className="col-span-1 font-medium text-[18px] md:block hidden">Price</span>
						<span className="col-span-1 font-medium text-[18px] md:block hidden">Quantity</span>
						<span className="col-span-1 font-medium text-[18px] md:block hidden">Total price</span>
					</div>

					{/**
                    |--------------------------------------------------
                    | Items
                    |--------------------------------------------------
                    */}
					{cart?.map((item) =>
						item?.items?.map((cartItem) => (
							<div
								key={cartItem.id}
								className="border-b gap-3 my-4 items-start border-[#BDBDBD] h-[155px] w-full grid grid-cols-5"
							>
								<div className="flex items-start col-span-2">
									<div className="h-full p-6 bg-[#F7F7F7] max-w-[150px]">
										<Image
											width={200}
											height={200}
											alt={cartItem.product.name}
											src={cartItem.product.imageUrl || ''}
											className="object-contain max-h-[100px]"
										/>
									</div>

									<div className="h-full flex flex-col justify-between">
										{/**
                                        |--------------------------------------------------
                                        | name
                                        |--------------------------------------------------
                                        */}
										<span className="text-base font-medium ml-4">{cartItem.product.name}</span>
									</div>
								</div>

								{/**
                                |--------------------------------------------------
                                | ...
                                |--------------------------------------------------
                                */}
								<span className="font-semibold text-xl">
									₦
									{cartItem?.price?.toLocaleString(undefined, {
										maximumFractionDigits: 2,
										minimumFractionDigits: 2,
									})}
								</span>

								{/**
                                |--------------------------------------------------
                                | Quantity
                                |--------------------------------------------------
                                */}
								<span className="font-semibold text-xl">{cartItem?.quantity}</span>

								{/**
                                |--------------------------------------------------
                                | ...
                                |--------------------------------------------------
                                */}
								<span className="font-semibold text-xl">
									₦
									{cartItem?.subTotal?.toLocaleString(undefined, {
										maximumFractionDigits: 2,
										minimumFractionDigits: 2,
									})}
								</span>
							</div>
						))
					)}
				</div>

				{/**
                |--------------------------------------------------
                | Order summary
                |--------------------------------------------------
                */}
				<div className="w-[40%] flex flex-col ml-12 border p-6 max-h-[300px]">
					<h1 className="text-2xl font-semibold text-center mx-auto">Order Summary</h1>

					<div className="flex items-center justify-between mt-auto">
						<span className="text-base font-semibold">Shipping:</span>
						<span className="text-xl font-semibold">₦0.00</span>
					</div>
					<div className="flex items-center justify-between">
						<span className="text-base font-semibold">Total:</span>
						<span className="text-xl font-semibold">
							₦
							{(cart?.[0]?.cartTotal || 0).toLocaleString(undefined, {
								maximumFractionDigits: 2,
								minimumFractionDigits: 2,
							})}
						</span>
					</div>

					<button
						onClick={() => {
							mutate({ cartId: cart?.[0].id as string });
						}}
						className="h-11 mt-4 text-sm font-semibold bg-black w-full text-white cursor-pointer"
					>
						{isPending ? <LoaderCircle className="animate-spin" /> : 'Checkout'}
					</button>
				</div>
			</div>
		</div>
	);
}
