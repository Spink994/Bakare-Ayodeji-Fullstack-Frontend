'use client';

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
import ProductCard from '@/components/ProductCard';
import { useGetWishlist } from '@/services/user.service';
import ProductCardSkeleton from '@/components/ProductCardSkeleton';

export default function WishlistPage() {
	/**
	|--------------------------------------------------
	| Api
	|--------------------------------------------------
	*/
	const { data, isLoading } = useGetWishlist({ limit: 20 });

	/**
    |--------------------------------------------------
    | Rendered View
    |--------------------------------------------------
    */
	return (
		<div className="max-w-[1440px] px-[4%] mx-auto py-12">
			<h1 className="text-2xl text-center mx-auto font-semibold uppercase">Wishlist</h1>

			{/**
			|--------------------------------------------------
			| Main content
			|--------------------------------------------------
			*/}
			<div className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] md:grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4 gap-y-12 mt-6">
				{/**
				|--------------------------------------------------
				| Products
				|--------------------------------------------------
				*/}
				{!isLoading &&
					data?.pages
						.flatMap((page) => page)
						.map((product: any) => <ProductCard key={product.id} product={product.product} />)}

				{/**
				|--------------------------------------------------
				| Loading state
				|--------------------------------------------------
				*/}
				{isLoading &&
					[...Array(8)].map((_, index) => <ProductCardSkeleton key={`skeletoon-product-${index}`} />)}
			</div>
		</div>
	);
}
