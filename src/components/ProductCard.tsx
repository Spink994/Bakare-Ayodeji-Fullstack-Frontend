/**
|--------------------------------------------------
| Npm imports
|--------------------------------------------------
*/
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { LoaderCircle } from 'lucide-react';

/**
 |--------------------------------------------------
 | Custom imports
 |--------------------------------------------------
 */
import { cn } from '@/lib/utils';
import { Product, useAddToCart, useAddToWishlist } from '@/services/user.service';

interface Props {
	product: Product;
	isAdmin?: boolean;
	handler?: (id: string) => void;
}

export default function ProductCard({ product: _product, isAdmin = false, handler }: Props) {
	/**
	|--------------------------------------------------
	| Api
	|--------------------------------------------------
	*/
	const { mutate, isPending } = useAddToCart();
	const { mutate: addToWishlist, isPending: isAddingToWishlist } = useAddToWishlist();

	/**
	|--------------------------------------------------
	| States
	|--------------------------------------------------
	*/
	const [product, setProduct] = React.useState<Product & { quantity: number }>({ ..._product, quantity: 1 });

	/**
    |--------------------------------------------------
    | Rendered View
    |--------------------------------------------------
    */
	return (
		<div className={cn('relative', isAddingToWishlist && 'animate-pulse pointer-events-none opacity-60')}>
			{/**
            |--------------------------------------------------
            | Wishlist icon
            |--------------------------------------------------
            */}
			{!isAdmin && (
				<button
					type="button"
					onClick={() => addToWishlist({ productId: product.id })}
					className="absolute right-1 top-1 size-10 flex items-center justify-center cursor-pointer"
				>
					<svg
						width="21"
						height="19"
						viewBox="0 0 21 19"
						fill="none"
						className="pointer-events-none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M6 0C2.95898 0 0.457032 2.29102 0.082032 5.22656C0.0292965 5.4668 0 5.71875 0 6C0 9.42773 2.61914 12.5215 5.12109 14.8184C7.61719 17.1211 10.1133 18.6387 10.1133 18.6387L10.5 18.8789L10.8867 18.6387C10.8867 18.6387 13.3828 17.1211 15.8848 14.8184C18.3809 12.5215 21 9.42773 21 6C21 5.71875 20.9707 5.47266 20.9238 5.23828C20.543 2.29102 18.0469 0 15 0C13.1367 0 11.5957 0.972657 10.5 2.30859C9.4043 0.972657 7.86328 0 6 0ZM6 1.5C7.65234 1.5 9.07031 2.39062 9.85547 3.71484L10.5 4.80469L11.1445 3.71484C11.9297 2.39062 13.3477 1.5 15 1.5C17.3027 1.5 19.166 3.2168 19.4414 5.44922L19.4531 5.50781C19.4824 5.64844 19.5 5.80664 19.5 6C19.5 8.625 17.2441 11.5312 14.8652 13.7168C12.6855 15.7266 10.8457 16.8457 10.5 17.0625C10.1543 16.8457 8.31445 15.7266 6.12891 13.7168C3.75586 11.5312 1.5 8.625 1.5 6C1.5 5.80078 1.51758 5.64258 1.54688 5.50781L1.55859 5.47266V5.4375C1.83984 3.2168 3.69727 1.5 6 1.5Z"
							fill="#222222"
						/>
					</svg>
				</button>
			)}

			{/**
			|--------------------------------------------------
			| Inactive
			|--------------------------------------------------
			*/}
			{product.status === 'INACTIVE' && (
				<div className="absolute top-0 left-0 bg-gray-300 px-4 text-xs py-1 font-semibold uppercase">
					<span className="text-gray-500">Inactive</span>
				</div>
			)}

			{/**
            |--------------------------------------------------
            | Image area
            |--------------------------------------------------
            */}
			<Link
				href={isAdmin ? '' : `/product/${product.id}`}
				className="bg-[#F7F7F7] flex p-6 h-[280px] overflow-hidden"
			>
				<Image
					width={2000}
					height={1000}
					alt={product?.name || 'product'}
					className="object-contain max-h-[230px] mix-blend-multiply"
					src={product?.imageUrl || 'https://pics.clipartpng.com/Blue_T_Shirt_PNG_Clipart-2346.png'}
				/>
			</Link>

			{/**
            |--------------------------------------------------
            | Name and price
            |--------------------------------------------------
            */}
			<div className="w-full px-4 flex items-start justify-between py-2">
				<span className="font-medium text-sm max-w-[120px] text-ellipsis truncate">{product?.name}</span>
				<span className="text-xl font-semibold">
					₦{product?.price?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
				</span>
			</div>

			{/**
            |--------------------------------------------------
            | Quantity controller and add to cart button
            |--------------------------------------------------
            */}
			<div className="flex items-center justify-between gap-4">
				<div
					className={cn(
						'h-[40px] min-w-[100px] border border-slate-200 px-2 flex items-center justify-between gap-3',
						isAdmin ? '!hidden' : ''
					)}
				>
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
						<svg width="15" height="2" viewBox="0 0 15 2" fill="none" xmlns="http://www.w3.org/2000/svg">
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
									prevState.quantity < prevState.stock ? prevState.quantity + 1 : prevState.quantity,
							}));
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
                | Add to cart button
                |--------------------------------------------------
                */}
				<button
					type="button"
					onClick={() => {
						if (isAdmin) {
							handler?.(product.id);
						} else {
							mutate({ productId: product.id, quantity: product.quantity });
						}
					}}
					className="h-[40px] text-white cursor-pointer font-semibold text-sm bg-black w-full flex items-center justify-center"
				>
					{isPending ? (
						<LoaderCircle className="animate-spin" />
					) : isAdmin ? (
						product.status === 'ACTIVE' ? (
							'Update'
						) : (
							'Activate'
						)
					) : (
						'Add to cart'
					)}
				</button>
			</div>
		</div>
	);
}
