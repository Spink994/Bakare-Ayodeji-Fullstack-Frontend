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
import ProductCard from './ProductCard';
import ProductCardSkeleton from './ProductCardSkeleton';
import { useGetProducts } from '@/services/user.service';

export default function Products() {
	/**
    |--------------------------------------------------
    | Api calls
    |--------------------------------------------------
    */
	const { data, isLoading, hasNextPage, hasPreviousPage, fetchNextPage, fetchPreviousPage } = useGetProducts({
		limit: 20,
	});

	/**
    |--------------------------------------------------
    | Rendered View
    |--------------------------------------------------
    */
	return (
		<div className="max-w-[1440px] px-[4%] mx-auto py-12">
			<h1 className="text-2xl text-center mx-auto font-semibold uppercase">Products</h1>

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
					data?.pages?.flatMap((page) =>
						page.items.map((product) => <ProductCard key={product.id} product={product} />)
					)}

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
