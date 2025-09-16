/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import React from 'react';
import Image from 'next/image';
import { CartItemWithSubtotal, useRemoveCartItem, useUpdateCartItem } from '@/services/user.service';
import { cn } from '@/lib/utils';

/**
|--------------------------------------------------
| Custom imports
|--------------------------------------------------
*/

export default function CartItem({ cartItem }: { cartItem: CartItemWithSubtotal }) {
	/**
    |--------------------------------------------------
    | Api
    |--------------------------------------------------
    */
	const { mutate, isPending } = useUpdateCartItem();
	const { mutate: removeCartItem, isPending: isRemoving } = useRemoveCartItem(cartItem.id);

	/**
    |--------------------------------------------------
    | Rendered View
    |--------------------------------------------------
    */
	return (
		<div
			className={cn(
				'w-full h-[141px] flex gap-4',
				(isPending || isRemoving) && 'pointer-events-none opacity-50 animate-pulse'
			)}
		>
			{/**
            |--------------------------------------------------
            | Image
            |--------------------------------------------------
            */}
			<div className="bg-slate-100 p-6 w-[137px]">
				<Image
					width={300}
					height={400}
					alt={cartItem.product.name}
					src={cartItem.product.imageUrl || ''}
					className="object-contain h-[100px] mix-blend-multiply"
				/>
			</div>

			{/**
            |--------------------------------------------------
            | ...
            |--------------------------------------------------
            */}
			<div className="flex flex-col gap-2">
				<span className="truncate text-ellipsis max-w-[100px] text-sm font-semibold">
					{cartItem.product.name}
				</span>
				<span className="text-xl font-bold">
					₦
					{cartItem?.product?.price.toLocaleString(undefined, {
						maximumFractionDigits: 2,
						minimumFractionDigits: 2,
					})}
				</span>

				<div className="h-[30px] mt-3 min-w-[100px] border border-slate-200 px-2 flex items-center justify-between gap-3">
					{/**
                    |--------------------------------------------------
                    | Subtract button
                    |--------------------------------------------------
                    */}
					<button
						type="button"
						className="size-4"
						onClick={() => {
							mutate({ itemId: cartItem.id, quantity: cartItem.quantity - 1, cartId: cartItem.cartId });
						}}
					>
						<svg width="15" height="2" viewBox="0 0 15 2" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M0 0.164062V1.83073H15V0.164062H0Z" fill="#464646" />
						</svg>
					</button>

					{/**
                    |--------------------------------------------------
                    | Quantity
                    |--------------------------------------------------
                    */}
					<span>{cartItem.quantity}</span>

					{/**
                    |--------------------------------------------------
                    | Add button
                    |--------------------------------------------------
                    */}
					<button
						type="button"
						className="size-4"
						onClick={() => {
							mutate({ itemId: cartItem.id, quantity: cartItem.quantity + 1, cartId: cartItem.cartId });
						}}
					>
						<svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path
								d="M5.66602 5.16797V0.167969H7.33268V5.16797H12.3327V6.83464H7.33268V11.8346H5.66602V6.83464H0.666016V5.16797H5.66602Z"
								fill="#464646"
							/>
						</svg>
					</button>
				</div>

				{/**
                |--------------------------------------------------
                | Remove and add to wishlist
                |--------------------------------------------------
                */}
				<div className="flex items-center gap-5 mt-auto">
					<button
						type="button"
						onClick={() => removeCartItem()}
						className="text-sm font-medium underline underline-offset-4"
					>
						Remove
					</button>
				</div>
			</div>
		</div>
	);
}
